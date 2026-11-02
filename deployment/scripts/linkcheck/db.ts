import { execFileSync } from "node:child_process"
import type { LinkRow, Outcome } from "./checklink.ts"
import { outages, refusals } from "./judge.ts"
import type { Probe } from "./probe.ts"

// psql, connected by the PG* variables like every script here. the statements
// run in order and in one transaction; a failing one ends psql with an error,
// which rolls back all of them and ends the run. input: data for a copy from
// stdin
function psql(statements: string[], input = ""): string[] {
  const args = ["-qtAX", "-1", "-v", "ON_ERROR_STOP=1", "-F", "\t"]
  for (const statement of statements) {
    args.push("-c", statement)
  }
  return execFileSync("psql", args, {
    encoding: "utf8",
    input,
    maxBuffer: 64 * 1024 * 1024,
  })
    .split("\n")
    .filter(Boolean)
}

// every statement of the link check. rule names are safe to quote: they are
// checked on load, and --from is local or server

const quoted = (names: string[]) => names.map((name) => `'${name}'`).join(",")

// adds a linkcheck_rules row for each rule file that has none yet. returns the
// rules switched off, and the rows whose file is gone: reported, never deleted
export function register(names: string[]) {
  psql([
    `insert into fp_admin.linkcheck_rules (rule)
     values ${names.map((name) => `('${name}')`).join(",")}
     on conflict do nothing`,
  ])
  return {
    inactive: new Set(
      psql(["select rule from fp_admin.linkcheck_rules where not active"])
    ),
    orphans: psql([
      `select rule from fp_admin.linkcheck_rules
        where rule not in (${quoted(names)}) order by rule`,
    ]),
  }
}

export function passed(names: string[]) {
  psql([
    `update fp_admin.linkcheck_rules set checked_on = current_date
      where rule in (${quoted(names)})`,
  ])
}

// podcast_embed rebuilt from the podcasts' texts, as its table comment says,
// which repairs it where its triggers were bypassed. then sourcelinks from
// sources_cat, and linkchecks from sourcelinks. a source that loses more than
// half its links rolls all of it back
export const refreshSources = () =>
  psql([
    "set search_path to fp_admin",
    "alter table podcast_embed disable trigger update_podcast_embed",
    "truncate podcast_embed",
    `insert into podcast_embed (number, is_special, desc_link, cnt)
     select number, is_special, ret_link, ret_cnt
       from podcasts join get_embed_links(description) on true`,
    `insert into podcast_embed (number, is_special, track_link, cnt)
     select number, is_special, ret_link, ret_cnt
       from podcasts
       join get_embed_links(array_to_string(tracklist, '<no such 🤪 tag>')) on true`,
    `insert into podcast_embed (number, is_special, comment_link, cnt)
     select number, is_special, ret_link, ret_cnt
       from podcasts join get_embed_links(comment) on true`,
    "alter table podcast_embed enable trigger update_podcast_embed",
    `create temp table before_cnt on commit drop as
       select table_name, fld_name, count(*) as n
         from sourcelinks group by table_name, fld_name`,
    "truncate sourcelinks",
    `do $$
     declare
       stmt text;
     begin
       select 'insert into sourcelinks (link, table_name, fld_name, cnt) '
         || string_agg(
              format('select %I as link, %L as table_name, %1$L as fld_name, count(*) as cnt from %2$I where %1$I is not null%3$s group by %1$I',
                fld_name, table_name,
                case when excl_regex is not null
                       then format(' and %I !~ %L', fld_name, excl_regex)
                     else ''
                end),
              ' union ')
         into stmt
         from sources_cat;
       execute stmt;
     end $$`,
    `do $$
     declare
       dropped text;
     begin
       select string_agg(format('%s.%s %s -> %s', b.table_name, b.fld_name, b.n, coalesce(a.n, 0)), ', ')
         into dropped
         from before_cnt b
         left join (select table_name, fld_name, count(*) as n
                      from sourcelinks group by table_name, fld_name) a
           using (table_name, fld_name)
        where coalesce(a.n, 0) < b.n / 2.0;
       if dropped is not null then
         raise exception 'sources dropped, nothing refreshed: %', dropped;
       end if;
     end $$`,
    `with added as (
       insert into linkchecks (link) select distinct link from sourcelinks
       on conflict do nothing returning 1
     ) select 'added', count(*) from added`,
    `with removed as (
       delete from linkchecks l
        where not exists (select from sourcelinks s where s.link = l.link)
       returning 1
     ) select 'removed', count(*) from removed`,
    `select table_name || '.' || fld_name, count(*)
       from sourcelinks group by table_name, fld_name order by 1`,
  ])

// every link with its medium and its host's verdict. the host normalised as
// in linkcheck_hosts
export function readLinks(): LinkRow[] {
  const host = `regexp_replace(lower((regexp_match(l.link, '^https?://([^/?#]+)'))[1]), '^[^@]*@|:(80|443)$', '', 'g')`
  return psql([
    `select l.link, coalesce(${host}, ''), coalesce(h.verdict, 'no host verdict'),
            coalesce(h.location_invented, ''), coalesce(l.link_sm, ''),
            case when l.result is not null and l.check_ts > now() - coalesce(
                   (select m.interval from fp_admin.max_catalog m
                     where m.table_name = 'linkchecks' and m.type = 'result'),
                   interval '0') then l.check_from else '' end,
            coalesce(l.check_from, ''), coalesce(l.result, ''),
            coalesce(l.status::text, '')
       from fp_admin.linkchecks l
       left join fp_admin.linkcheck_hosts h on h.host = ${host}
      order by l.link`,
  ]).map((line) => {
    const [
      link = "",
      host = "",
      hostVerdict = "",
      hostTarget = "",
      medium = "",
      resultFrom = "",
      lastFrom = "",
      lastResult = "",
      lastStatus = "",
    ] = line.split("\t")
    return {
      link,
      host,
      hostVerdict,
      hostTarget,
      medium,
      resultFrom,
      lastFrom,
      lastResult,
      lastStatus: lastStatus ? Number(lastStatus) : null,
    }
  })
}

// every rule's row: whether it is active, and when it last passed its test
// links. read only, for the rules page
export function readRuleStates() {
  return new Map(
    psql([
      `select rule, active, coalesce(checked_on::text, '')
         from fp_admin.linkcheck_rules`,
    ]).map((line): [string, { active: boolean; checkedOn: string }] => {
      const [rule = "", active = "", checkedOn = ""] = line.split("\t")
      return [rule, { active: active === "t", checkedOn }]
    })
  )
}

// the hosts with a verdict, and the link their verdict was probed with
export function readProbedHosts() {
  return psql([
    `select host, verdict, coalesce(probe_url, '')
       from fp_admin.linkcheck_hosts
      where verdict in ('strict', 'soft404', 'redirect')
      order by host`,
  ]).map((line) => {
    const [host = "", verdict = "", probeUrl = ""] = line.split("\t")
    return { host, verdict, probeUrl }
  })
}

// copy text format: \N for null, no tab, newline or backslash inside a field
const field = (value: string | number | null) =>
  value === null
    ? "\\N"
    : String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\t/g, "\\t")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")

// isRefusal in sql, for a column
const refusal = (column: string) =>
  `coalesce(${column} in (${[...refusals, ...outages].join(", ")}) or ${column} >= 800, false)`

// the results into linkchecks, and a row in linkcheck_changes for each link
// whose result or status changed or that was never checked before. a status
// change from or to a refusal is no change: the two locations get 403 and 200
// for the same page, and a verdict would not hold [djguide.nl, 2026-10-27].
// since moves only when the result changes. a location that is not a valid
// link is dropped
export function writeResults(outcomes: Outcome[], from: string) {
  if (!outcomes.length) {
    return
  }
  const rows = outcomes.map((o) =>
    [o.link, o.result, o.rule, o.evidence, o.status, o.error, o.redir]
      .concat([o.location, o.checkTs])
      .map(field)
      .join("\t")
  )
  psql(
    [
      "set search_path to fp_admin",
      `create temp table r (
         link text primary key, result text, rule text, evidence text,
         status smallint, error text, redir text, location text,
         check_ts timestamptz
       ) on commit drop`,
      "copy r from stdin",
      `insert into linkcheck_changes (link, ts, result, status, rule, check_from)
       select r.link, r.check_ts, r.result, r.status, r.rule, '${from}'
         from r join linkchecks l on l.link = r.link
        where l.check_ts is null
           or l.result is distinct from r.result
           or (l.status is distinct from r.status
               and not ${refusal("l.status")} and not ${refusal("r.status")})`,
      `update linkchecks l set
         result = r.result, rule = r.rule, evidence = r.evidence,
         status = r.status, error = r.error, redir = r.redir,
         location = case when check_cast(r.location, 'link') then r.location end,
         check_ts = r.check_ts, check_from = '${from}',
         since = case when l.check_ts is null or l.result is distinct from r.result
                      then r.check_ts::date else l.since end
         from r
        where l.link = r.link`,
    ],
    rows.join("\n") + "\n\\.\n"
  )
}

// the probe's verdicts into linkcheck_hosts. a soft404 stays unless overwrite;
// overwrite also deletes the row of a host that gave no verdict this time. a
// redirect whose target is not a valid link counts as no verdict. returns
// "<verdict> <n>" and "soft404 kept <n>"
export function writeHosts(probes: Probe[], from: string, overwrite: boolean) {
  if (!probes.length) {
    return []
  }
  const rows = probes.map((p) =>
    [p.host, p.verdict, p.live?.status ?? null, p.twin?.status ?? null]
      .concat([p.live?.location ?? null, p.twin?.location ?? null])
      .concat([p.finalLive, p.finalTwin, p.link, p.invented])
      .map(field)
      .join("\t")
  )
  return psql(
    [
      "set search_path to fp_admin",
      `create temp table p (
         host text primary key, verdict text,
         status_live smallint, status_invented smallint,
         location_live text, location_invented text,
         final_live smallint, final_invented smallint,
         probe_url text, invented_url text
       ) on commit drop`,
      "copy p from stdin",
      `update p set verdict = null
        where verdict = 'redirect'
          and not check_cast(location_invented, 'link')`,
      `select coalesce(verdict, 'no verdict'), count(*) from p group by 1 order by 1`,
      `select 'soft404 kept', count(*)
         from p join linkcheck_hosts h using (host)
        where not ${overwrite} and h.verdict = 'soft404'
          and p.verdict <> 'soft404'`,
      `delete from linkcheck_hosts h using p
        where ${overwrite} and h.host = p.host and p.verdict is null`,
      `insert into linkcheck_hosts (host, verdict, status_live, status_invented,
         location_live, location_invented, final_live, final_invented,
         probe_url, invented_url, checked_from, checked_on)
       select host, verdict, status_live, status_invented,
              case when check_cast(location_live, 'link') then location_live end,
              case when check_cast(location_invented, 'link')
                   then location_invented end,
              final_live, final_invented, probe_url, invented_url, '${from}',
              current_date
         from p
        where verdict is not null
       on conflict (host) do update set
         verdict = excluded.verdict, status_live = excluded.status_live,
         status_invented = excluded.status_invented,
         location_live = excluded.location_live,
         location_invented = excluded.location_invented,
         final_live = excluded.final_live,
         final_invented = excluded.final_invented,
         probe_url = excluded.probe_url, invented_url = excluded.invented_url,
         checked_from = excluded.checked_from, checked_on = excluded.checked_on
        where ${overwrite} or linkcheck_hosts.verdict <> 'soft404'
           or excluded.verdict = 'soft404'`,
    ],
    rows.join("\n") + "\n\\.\n"
  )
}
