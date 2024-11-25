import React from "react"
import Link from "next/link"
import "../globals.scss"

const EventGuidelines = () => {
  return (
    <>
      <h1>event guidelines</h1>
      <section>
        <h2>precondition</h2>
        <p>
          members of the female:pressure network who organize, curate, or
          contribute to f:p associated events are representatives of our network
          and they are accountable for their actions in the context of the
          respective events.
        </p>

        <p>
          the idea behind f.p events should be around strengthening the local
          community. That said, no one artist should stand out above another,
          including whoever is hosting or promoting the event.
        </p>
        <p>being accountable includes:</p>
        <ul>
          <li>
            being open for dialog and reasonable criticism and discussing
            matters in a respectful manner
          </li>
          <li>
            transparency regarding the process of the curation of the lineup
          </li>
          <li>
            transparency regarding the event&apos;s budgeting communicating your
            plans to organize an event via the f:p mailing list
          </li>
          <li>
            communicating these guidelines clearly to the club owner, booker,
            and/or event manager and other cooperation partners
          </li>
        </ul>
      </section>
      <section>
        <h2>requirements</h2>
        <p>
          female:pressure events must have inclusive lineups with representation
          from varied ancestral and cultural identities. If we are unable to
          represent a full spectrum of inclusivity, due to any reason or
          resources out of f:p&apos;s control in collaboration with the industry, the
          main f:p organizer keeps a simple documentation on this for each event
          as a self-supportive action.
        </p>{" "}
        <p>
          f:p events should strengthen the local community and therefore have to
          include a majority of local artists.
        </p>
        <p>
          all artists, lecturers, panelists, moderators etc. get paid with
          transparent fees and cost breakdown.
        </p>
        <p>
          promoters and/or club owners have to communicate the door prices and
          costing split of event in advance and follow up upon adaptations.{" "}
        </p>
        <p>
          xwe want sliding scale options of the door prices for network members.
        </p>
        <p>
          all text for promotion must be approved in advance by a
          female:pressure representative, e.g. the f:p member who organizes the
          event.
        </p>
        <p>
          {" "}
          the primary representatives from the f:p network who are curating the
          lineup have open access and the support of the female:pressure
          awareness team at{" "}
          <span className="clickLink">
            <strong>concierge@femalepressure.net</strong>
          </span>
          , to help sorting mediations between artists, collaborators or venues
          shall it be needed.
        </p>
        <p>
          {" "}
          the venue&apos;s manager, booker, and/or promoter [i.e. the main
          collaborator to hold the event] must agree to these requirements and
          additional points below.
        </p>
        <p>
          {" "}
          f:p event organizers are asked to share what events are happening
          where and when with the f:p administration at info@femalepressure.net.
          this is helpful to align for promotion and to potentially have support
          for ethical/organisation matters.
        </p>
      </section>
      <section>
        <h2>additional points</h2>
        <p>
          the lineup can include
          female/transgender/non-binary/gender-nonconforming collaborators who
          are not f:p members.
        </p>
        <p>
          the lineup can include cis men - preferably b2b with a f:p member.
        </p>
        <p>
          the venue should have an intersectional anti-discrimination policy in
          place, including clearly communicated procedures and contact persons
          in case of harassment or other incidents that compromise the health or
          safety of guests and participants. please see for example{" "}
          <Link
            className="clickLink"
            target="_blank"
            rel="noopener noreferrer"
            href="https://sexismfreenight.eu/wp-content/uploads/2022/12/Standards-Sexism-Free-Night.pdf"
          >
            Sexism Free Night Standards
          </Link>{" "}
          and{" "}
          <Link
            href="https://awareness-akademie.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLink"
          ></Link>{" "}
          Awareness Academy Berlin.
        </p>
        <p>
          communicating these guidelines clearly to the club owner, booker,
          and/or event manager and other cooperation partners at f:p events, the{" "}
          <Link href="/coc" className="clickLink">
            female:pressure Code of Conduct is in place.
          </Link>{" "}
        </p>
      </section>
    </>
  )
}

export default EventGuidelines
