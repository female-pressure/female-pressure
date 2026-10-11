import React from "react"
import Link from "next/link"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"

export const metadata: Metadata = GenerateMetaData({
  title: "event guidelines",
  description:
    "information and guidelines for organizing female:pressure events",
})

const EventGuidelines = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <h1>event guidelines</h1>
        <section>
          <h2>precondition</h2>
          <p>
            members who organize, curate, or contribute to events associated
            with female:pressure represent the network, and are accountable for
            their actions at those events.
          </p>
          <p>
            female:pressure events are about strengthening the local community.
            no single artist should stand out above the others, including
            whoever hosts or promotes the event.
          </p>
          <p>being accountable includes:</p>
          <ul>
            <li>
              being open to dialogue and reasonable criticism, and discussing
              matters respectfully;
            </li>
            <li>transparency about how the lineup is curated;</li>
            <li>transparency about the event's budget;</li>
            <li>
              sharing plans to organize an event on the female:pressure mailing
              list;
            </li>
            <li>
              communicating these guidelines clearly to the club owner, booker,
              event manager, and any other partners.
            </li>
          </ul>
        </section>
        <section>
          <h2>requirements</h2>
          <p>
            female:pressure events must have inclusive lineups that represent
            varied ancestral and cultural identities. where a full spectrum of
            inclusivity is not possible, for reasons or resources beyond our
            control, the main female:pressure organizer keeps a simple record of
            this for each event, as a self-supportive measure.
          </p>
          <p>
            because female:pressure events should strengthen the local
            community, their lineups have to include a majority of local
            artists.
          </p>
          <p>
            all artists, lecturers, panelists, moderators, and so on are paid,
            with transparent fees and a clear cost breakdown.
          </p>
          <p>
            promoters and club owners have to share the door prices and how the
            event's costs are split in advance, and keep everyone updated if
            these change.
          </p>
          <p>we want sliding-scale door prices for network members.</p>
          <p>
            all promotional text must be approved in advance by a
            female:pressure representative, for example the network member
            organizing the event.
          </p>
          <p>
            the network representatives who curate the lineup have open access
            to and the support of our awareness team at{" "}
            <PublicEmail className="clickLink" {...EMAILS.concierge} />, who can
            help mediate between artists, collaborators, or venues if needed.
          </p>
          <p>
            the venue's manager, booker, or promoter [the main collaborator
            hosting the event] must agree to these requirements and the
            additional points below.
          </p>
          <p>
            female:pressure event organizers are asked to tell the network's
            administration at{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} /> what is
            happening, where, and when. this helps us coordinate promotion and
            offer support on ethical or organizational matters.
          </p>
        </section>
        <section>
          <h2>additional points</h2>
          <p>
            the lineup can include female, transgender, non-binary, and
            gender-nonconforming collaborators who are not female:pressure
            members.
          </p>
          <p>
            it can also include cis men, preferably playing back-to-back with a
            female:pressure member.
          </p>
          <p>
            the venue should have an intersectional anti-discrimination policy
            in place, with clearly communicated procedures and named contact
            persons for cases of harassment or other incidents that compromise
            the health or safety of guests and participants. please see for
            example{" "}
            <Link
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.fsyc.org/wp-content/uploads/Standards-Sexism-Free-Night.pdf"
              title="https://www.fsyc.org/wp-content/uploads/Standards-Sexism-Free-Night.pdf"
            >
              sexism free night standards
            </Link>{" "}
            and{" "}
            <Link
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
              href="https://awareness-akademie.de/"
              title="https://awareness-akademie.de/"
            >
              awareness academy berlin.
            </Link>
          </p>
          <p>
            it is essential to communicate clearly to the club owner, booker,
            event manager, and any other partners, as well as to everyone
            attending, that the{" "}
            <Link href="/code-of-conduct" className="clickLink">
              female:pressure code of conduct
            </Link>{" "}
            is in place.
          </p>
        </section>
      </div>
    </>
  )
}

export default EventGuidelines
