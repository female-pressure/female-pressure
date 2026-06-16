import React from "react"
import Link from "next/link"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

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
            members of the female:pressure network who organize, curate, or
            contribute to events associated with female:pressure are
            representatives of our network and they are accountable for their
            actions in the context of the respective events.
          </p>
          <p>
            the idea behind female:pressure events should be around
            strengthening the local community. that said, no one artist should
            stand out above another, including whoever is hosting or promoting
            the event.
          </p>
          being accountable includes:
          <ul>
            <li>
              being open for dialog and reasonable criticism and discussing
              matters in a respectful manner;
            </li>
            <li>transparency regarding the process of the line-up curation;</li>
            <li>transparency regarding the event&apos;s budgeting; </li>
            <li>
              communicating the plans to organize an event via the
              female:pressure mailing list;
            </li>
            <li>
              communicating these guidelines clearly to the club owner, booker,
              and/or event manager and other cooperation partners.
            </li>
          </ul>
        </section>
        <section>
          <h2>requirements</h2>
          <p>
            female:pressure events must have inclusive line-ups with
            representation from varied ancestral and cultural identities. if we
            are unable to represent a full spectrum of inclusivity, due to any
            reason or resources out of our control in collaboration with the
            industry, the main female:pressure organizer keeps a simple
            documentation on this for each event as a self-supportive action.
          </p>
          <p>
            female:pressure events should strengthen the local community and
            therefore have to include a majority of local artists.
          </p>
          <p>
            all artists, lecturers, panelists, moderators etc. get paid with
            transparent fees and cost breakdown.
          </p>
          <p>
            promoters and/or club owners have to communicate the door prices and
            costing split of the event in advance and follow up upon
            adaptations.
          </p>
          <p>
            we want sliding scale options of the door prices for network
            members.
          </p>
          <p>
            all text for promotion must be approved in advance by a
            female:pressure representative, e.g. the network member who
            organizes the event.
          </p>
          <p>
            the primary representatives from our network who curate the line-up
            have open access and the support of our awareness team at{" "}
            <Link
              className="clickLink"
              href="mailto:concierge@femalepressure.net"
            >
              concierge@femalepressure.net
            </Link>
            , to help sorting mediation between artists, collaborators or venues
            shall it be needed.
          </p>
          <p>
            the venue&apos;s manager, booker, and/or promoter [i.e. the main
            collaborator to hold the event] must agree to these requirements and
            additional points below.
          </p>
          <p>
            female:pressure event organizers are asked to share what events are
            happening where and when with the network&apos;s administration at{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              info@femalepressure.net
            </Link>
            . this is helpful to align for promotion and to potentially have
            support for ethical or organisation matters.
          </p>
        </section>
        <section>
          <h2>additional points</h2>
          <p>
            the line-up can include female, transgender, non-binary, and/or
            gender-nonconforming collaborators who are not female:pressure
            members.
          </p>
          <p>
            the line-up can include cis men, preferably back-to-back with a
            female:pressure member.
          </p>
          <p>
            the venue should have an intersectional anti-discrimination policy
            in place, including clearly communicated procedures and contact
            persons in case of harassment or other incidents that compromise the
            health or safety of guests and participants. please see for example{" "}
            <Link
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.fsyc.org/wp-content/uploads/Standards-Sexism-Free-Night.pdf"
            >
              sexism free night standards
            </Link>{" "}
            and{" "}
            <Link
              className="clickLink"
              target="_blank"
              rel="noopener noreferrer"
              href="https://awareness-akademie.de/"
            >
              awareness academy berlin.
            </Link>
          </p>
          <p>
            it is essential to communicate clearly to the club owner, booker,
            event manager, and/or other cooperation partners, as well as the
            attendants of the event that the{" "}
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
