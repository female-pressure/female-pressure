"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"

import CopyIcon from "@/components/shared/CopyIcon"
import type { StatusNote } from "@/db/models/linkChecksModel"
import styles from "./page.module.scss"

type Page = "linkCheck" | "memberLinkCheck" | "memberLinkRepair" | "staticLinks"

const Pill = ({ n }: { n: number }) => (
  <span className={styles.legendPill}>{n}</span>
)

// links in the wireframe go nowhere
const FakeLink = ({ children }: { children: ReactNode }) => (
  <span className="clickLink">{children}</span>
)

// the parts every row shows after the link: 3 to 10 on the queues
const answerLine = (from: number, rule = true) => (
  <div className={styles.statusLine}>
    <span>
      <Pill n={from} /> <span className={styles.status}>404</span>
    </span>
    <span>
      <Pill n={from + 1} /> Not Found
    </span>
    <span>
      <Pill n={from + 2} /> <span className={styles.msg}>connect timeout</span>
    </span>
    {rule && (
      <span>
        <Pill n={from + 3} /> redirects: 301
      </span>
    )}
    <span>
      <Pill n={from + (rule ? 4 : 3)} /> rule: soundcloud-profile-status
    </span>
    <span>
      <Pill n={from + (rule ? 5 : 4)} /> 404
    </span>
    <span>
      <Pill n={from + (rule ? 6 : 5)} /> broken since 2026-10-25
    </span>
  </div>
)

const ANSWER_NOTES = [
  "the last answer's status. none when a platform's api decided",
  "the status in words",
  "the error, when the request failed [8xx]",
  "the redirects the link went through, in order",
  "the rule that decided ok or broken",
  "what the rule saw; if no rule decided, each rule's answer",
  "since when the check's result has stayed the same",
  "“goes to”: the new address of a permanent redirect [301, 308], a temporary redirect is not shown\n“alternative”: the same address with the other protocol [http or https], where only that one works or https works too",
]

// a suggested new link, with or without the copy icon
const suggestionLine = (n: number, copy = false) => (
  <div className={styles.suggestionLine}>
    <Pill n={n} /> suggested:{" "}
    {copy && <CopyIcon copied={false} className={styles.suggestionCopy} />}
    <FakeLink>https://soundcloud.com/example-label-new</FakeLink>
    <span className={styles.medium}>[example admin, 2026-10-26]</span>
  </div>
)

const SUGGESTION_NOTE = "a suggested new link: who suggested it and when"

const REPLACED_NOTE = (instead: number) =>
  `instead of ${instead}, after “use new link” or “replace”: the new link. the row goes with the next check`

const MEMBERS_NOTE =
  "members who carry the same link. “member profile” opens the member link check"

// the member link repair rows carry no redirect codes
const REPAIR_ANSWER_NOTES = ANSWER_NOTES.filter((_, i) => i !== 3)

const LEGENDS: Record<
  Page,
  { frame: ReactNode; notes: string[]; greyed: string }
> = {
  linkCheck: {
    frame: (
      <div className={styles.row}>
        <div className={styles.rowMain}>
          <div className={styles.linkLine}>
            <Pill n={1} />{" "}
            <FakeLink>https://soundcloud.com/example-label</FakeLink>
            <span className={styles.medium}>
              <Pill n={2} /> [soundcloud]
            </span>
          </div>
          {answerLine(3)}
          <div className={styles.locationLine}>
            <Pill n={10} /> goes to / alternative:{" "}
            <FakeLink>https://soundcloud.com/example-label-new</FakeLink>
          </div>
          {suggestionLine(11)}
          <div className={styles.membersLine}>
            <Pill n={12} /> also on a{" "}
            <span className={styles.lineLink}>member profile</span>: example
            artist
          </div>
          <div className={styles.targets}>
            <span className={styles.target}>
              <Pill n={13} /> open in podcast: #150 [description]
            </span>
            <span className={styles.noTarget}>
              <Pill n={14} /> no longer in any source: fixed or removed there
              since the check of 2026-10-25
            </span>
            <span className={styles.noTarget}>
              <Pill n={15} /> replaced with{" "}
              <FakeLink>https://soundcloud.com/example-label-new</FakeLink>
            </span>
          </div>
        </div>
      </div>
    ),
    notes: [
      "the link",
      "its medium, if it has one",
      ...ANSWER_NOTES,
      SUGGESTION_NOTE,
      MEMBERS_NOTE,
      "where the link is used: fix or remove it there",
      "when the link was changed or removed everywhere since the last check",
      REPLACED_NOTE(14),
    ],
    greyed:
      "a greyed row: marked ok, or nothing left to do. a row marked broken stays, it waits for its repair",
  },
  memberLinkCheck: {
    frame: (
      <div className={styles.row}>
        <div className={styles.rowMain}>
          <div className={styles.linkLine}>
            <Pill n={1} /> <FakeLink>http://example-artist.net</FakeLink>
            <span className={styles.medium}>
              <Pill n={2} /> [cargo]
            </span>
          </div>
          {answerLine(3)}
          <div className={styles.locationLine}>
            <Pill n={10} /> goes to / alternative:{" "}
            <FakeLink>https://example-artist.net/</FakeLink>
            <span className={styles.medium}>
              <Pill n={11} /> [only https, www or a slash]
            </span>
          </div>
          {suggestionLine(12)}
          <div className={styles.membersLine}>
            <Pill n={13} /> also in:{" "}
            <span className={styles.lineLink}>links</span>,{" "}
            <span className={styles.lineLink}>podcast [description]</span>
          </div>
          <div className={styles.targets}>
            <span className={styles.memberEntry}>
              <span className={styles.target}>
                <Pill n={14} /> example artist [web links]
              </span>
              <span className={styles.target}>
                <Pill n={15} /> open in admin members
              </span>
              <span className={styles.noTarget}>
                <Pill n={16} /> no other working link
              </span>
            </span>
            <span className={styles.noTarget}>
              <Pill n={17} /> no profile carries this link any more: fixed or
              removed since the check of 2026-10-25
            </span>
            <span className={styles.noTarget}>
              <Pill n={18} /> replaced with{" "}
              <FakeLink>https://example-artist.net/</FakeLink>
            </span>
          </div>
        </div>
      </div>
    ),
    notes: [
      "the link",
      "its medium, if it has one",
      ...ANSWER_NOTES,
      "the address changes in nothing else, so any admin may use the new link. other new addresses are for superadmins",
      SUGGESTION_NOTE,
      "where else the link is used: press review, links, podcast, events, projects or the app's code. each opens the link check, the app's code opens static links",
      "the member and the field type [web links, affiliation, booking contact]. opens the profile",
      "for superadmins",
      "none of the member's web links works. a link counts as working when it is ok or not checked yet",
      "when every profile has changed or removed the link since the last check",
      REPLACED_NOTE(17),
    ],
    greyed:
      "a greyed row: marked ok, or nothing left to do. a row marked broken stays, it waits for its repair",
  },
  memberLinkRepair: {
    frame: (
      <div className={styles.repairRow}>
        <div className={styles.repairHead}>
          <span className={styles.repairName}>
            <Pill n={1} /> example artist
          </span>
          <span className={styles.medium}>
            <Pill n={2} /> [admin only]
          </span>
          <span className={styles.target}>
            <Pill n={3} /> open in admin members
          </span>
          <span className={styles.noTarget}>
            <Pill n={4} /> no working link
          </span>
          <span className={styles.noTarget}>
            <Pill n={5} /> 1 link broken
          </span>
        </div>
        <div className={styles.repairLinks}>
          <div className={styles.rowMain}>
            <div className={styles.linkLine}>
              <Pill n={6} />{" "}
              <FakeLink>https://www.instagram.com/example.artist/</FakeLink>
              <span className={styles.medium}>
                <Pill n={7} /> [web links]
              </span>
            </div>
            <div className={styles.statusLine}>
              <span>
                <Pill n={8} /> <span className={styles.status}>broken</span>
              </span>
            </div>
            {answerLine(9, false)}
            <div className={styles.locationLine}>
              <Pill n={15} /> goes to / alternative: …
            </div>
            {suggestionLine(16)}
          </div>
        </div>
      </div>
    ),
    notes: [
      "the member. opens the profile",
      "her status, when it is deceased, admin only or applicant",
      "for superadmins",
      "none of her web links works. a link counts as working when it is ok or not checked yet",
      "her broken links, of any field type",
      "a link to review: broken, undecided or redirected. ok links are not listed",
      "the field type [web links, affiliation, booking contact]",
      "the link's state. on the other pages the tab shows it",
      ...REPAIR_ANSWER_NOTES,
      SUGGESTION_NOTE,
    ],
    greyed:
      "a greyed link: ok, it stays until the page is reloaded. a greyed member: nothing left to fix",
  },
  staticLinks: {
    frame: (
      <div className={styles.row}>
        <div className={styles.rowMain}>
          <div className={styles.linkLine}>
            <Pill n={1} />{" "}
            <FakeLink>https://soundcloud.com/example-label</FakeLink>
            <span className={styles.medium}>
              <Pill n={2} /> [soundcloud]
            </span>
          </div>
          {answerLine(3)}
          <div className={styles.locationLine}>
            <Pill n={10} /> goes to / alternative:{" "}
            <CopyIcon copied={false} className={styles.suggestionCopy} /> …
          </div>
          {suggestionLine(11, true)}
          <div className={styles.membersLine}>
            <Pill n={12} /> also on a{" "}
            <span className={styles.lineLink}>member profile</span>: example
            artist
          </div>
          <div className={styles.membersLine}>
            <Pill n={13} /> also in:{" "}
            <span className={styles.lineLink}>press review</span>
          </div>
          <div className={styles.targets}>
            <span className={styles.legendPlace}>
              <Pill n={14} />{" "}
              <span className={styles.legendPlaceLink}>
                src/app/projects/dvd1/page.tsx [2x]
              </span>
            </span>
          </div>
        </div>
      </div>
    ),
    notes: [
      "the link",
      "its medium, if it has one",
      ...ANSWER_NOTES.slice(0, -1),
      `${ANSWER_NOTES[ANSWER_NOTES.length - 1]}. superadmins copy it for the fix in the code`,
      `${SUGGESTION_NOTE}. superadmins copy it for the fix in the code`,
      MEMBERS_NOTE,
      "where else in the database the link is used. each opens the link check",
      "the files in the code that hold the link, [2x] when it is there twice. underlined: opens the affected page",
    ],
    greyed:
      "a greyed row: no longer belongs on this tab, until the page is reloaded",
  },
}

type Panel = "legend" | "codes"

// one of two panels at a time, opened from a line of two toggles
const Toggle = ({
  open,
  label,
  onClick,
  className = "",
}: {
  open: boolean
  label: string
  onClick: () => void
  className?: string
}) => (
  <button
    type="button"
    className={`${styles.legendSummary} ${open ? styles.legendOpen : ""} ${className}`}
    aria-expanded={open}
    onClick={onClick}
  >
    <Image
      className={styles.legendArrow}
      src="/symbols/dropdown-arrow-filled.svg"
      alt=""
      width={6}
      height={12}
    />
    {label}
  </button>
)

const LinkCheckLegend = ({
  page,
  statusNotes,
}: {
  page: Page
  statusNotes: StatusNote[]
}) => {
  const [open, setOpen] = useState<Panel | null>(null)
  const toggle = (panel: Panel) =>
    setOpen((current) => (current === panel ? null : panel))
  const { frame, notes, greyed } = LEGENDS[page]
  return (
    <div className={styles.legend}>
      <div className={styles.legendToggles}>
        <Toggle
          open={open === "legend"}
          label="legend"
          onClick={() => toggle("legend")}
          className={styles.desktopOnly}
        />
        <Toggle
          open={open === "codes"}
          label="status codes"
          onClick={() => toggle("codes")}
        />
      </div>
      {open === "legend" && (
        <>
          <div
            className={`${styles.legendFrame} ${styles.desktopOnly}`}
            aria-hidden="true"
          >
            {frame}
          </div>
          <ol className={`${styles.legendNotes} ${styles.desktopOnly}`}>
            {notes.map((note, i) => (
              <li key={note}>
                <span>{i + 1}:</span>
                <span className={styles.noteLines}>
                  {note.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </li>
            ))}
            <li className={styles.legendGreyed}>{greyed}</li>
          </ol>
        </>
      )}
      {open === "codes" && (
        <ol className={`${styles.legendNotes} ${styles.statusNotes}`}>
          {statusNotes.map((note) => (
            <li key={note.status}>
              <span className={styles.statusCode}>{note.status}</span>
              <span>
                {note.msg}: {note.admin_msg}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default LinkCheckLegend
