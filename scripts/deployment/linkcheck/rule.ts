// what every rules/<name>.ts exports; the rule's name is its file name

export type Result = "alive" | "dead"

// the results a rule may reach; the runner refuses anything else
export type MayConclude = "alive" | "dead" | "both"

// api rules run first, website rules next, the host default last: rule C1
export type Checker = "api" | "website" | "host"

// the host's answer to an invented page, from linkcheck_hosts: rules H1 to H3
export type HostVerdict = "strict" | "soft404" | "redirect" | "no host verdict"

// target: where a redirect host sends a page that does not exist
export interface Host {
  verdict: HostVerdict
  target: string | null
}

export interface Request {
  url: string
  method?: "GET" | "HEAD" | "POST"
  headers?: Record<string, string>
  body?: string
}

// one answer in a redirect chain
export interface Hop {
  status: number
  headers: Headers
  location: string | null
}

// status, headers and body are the last hop's. website and host rules see
// every redirect, api rules none: rules C4, C5
export interface Answer {
  status: number
  headers: Headers
  // empty for HEAD
  body: string
  // every answer in order, the last one included
  hops: Hop[]
}

export interface Judgement {
  result: Result | null
  // what the rule saw: a marker, a byte count, a header set
  evidence?: string
}

export interface Rule {
  // null: any medium, only host-default. "": links without a medium
  medium: string | null
  checker: Checker
  // among the medium's rules with the same checker, lowest first
  order: number
  // which links the rule is for, in plain words, for the rules page
  links: string
  // what it asks and how it decides, in plain words, for the rules page
  checks: string
  applies: RegExp
  appliesNot?: RegExp
  mayConclude: MayConclude
  // null: this link cannot be asked about, so it falls through, rule C3
  request(link: string): Request | null
  judge(answer: Answer, link: string, host: Host): Judgement
  // a request that got no answer at all; without this it concludes nothing
  judgeFailure?(failure: { message: string; hops: Hop[] }): Judgement
  testLinks: { alive: string; dead: string }
}
