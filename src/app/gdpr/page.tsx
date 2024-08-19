import React from "react"
import Link from "next/link"
import "../globals.scss"

const GDPR: React.FC = () => {
  return (
    <div>
      <h1>gdpr privacy notice</h1>
      <section>
        <h3>introduction</h3>
        <p>
          female:pressure is committed to preserving the privacy of every
          visitor to its Website. However, the main purpose of the
          female:pressure database on the Website is to raise the visibility of
          artists and make links to their work publicly available. Please read
          this privacy policy to understand how we use and protect the personal
          information that you provide to us. All references in this privacy
          policy: to the “Website” refer to this website; to “we”, “us” and
          “our” refer to female:pressure; and to “you” and “your” are to you,
          the visitor.
        </p>
        <p>
          By registering on this Website or by sending an email to us, you
          consent to the collection, use, and transfer of your information under
          the terms of this privacy policy.
        </p>
      </section>

      <section>
        <h3>gdpr</h3>
        <p>
          The EU General Data Protection Regulation (GDPR), effective from May
          2018, gives all EU citizens more rights and protections for their
          personal data, to minimize the possibility of theft and fraud. These
          regulations include provisions for the following areas:
        </p>
        <ul>
          <li>
            The right to be informed: Organisations must publish a privacy
            notice, in addition to explaining transparently how they use this
            personal data.
          </li>
          <li>
            The right of access: Individuals will have the right to demand
            details of any of their data that an organisation may hold. This
            information must be provided within one month of request at no
            charge to the individual.
          </li>
          <li>
            The right to rectification: If a person’s data is incorrect or
            incomplete, they have the right to have it corrected. If the
            organisation that holds the information has passed any of that
            information to third parties, the organisation must inform the third
            party of the correction and inform the person which third parties
            have their personal data.
          </li>
          <li>
            The right to be forgotten: A person may request the removal of their
            personal data in specific circumstances.
          </li>
          <li>
            The right to restrict processing: Under certain circumstances, an
            individual can block the processing of their personal data.
          </li>
          <li>
            The right to data portability: A person can access their data for
            their own use anywhere they prefer.
          </li>
          <li>
            The right to object: A person can object to the use of their
            personal data for most purposes.
          </li>
        </ul>
      </section>

      <section>
        <h3>controller</h3>
        <p>
          female:pressure is the controller and responsible for your personal
          data (collectively referred to as “female:pressure”, “we”, “us” or
          “our” in this privacy notice). If you have any questions about this
          privacy notice, including any requests to exercise your legal rights,
          please contact us at{" "}
          <a href="mailto:info@femalepressure.net">info@femalepressure.net</a>.
        </p>
        <p>
          You have the right to make a complaint at any time to your{" "}
          <Link
            href="https://ec.europa.eu/info/law/law-topic/data-protection/reform/rights-citizens/redress/what-should-i-do-if-i-think-my-personal-data-protection-rights-havent-been-respected_en"
            passHref
            target="_blank"
            rel="noopener noreferrer"
          >
            national Data Protection Authority (DPA)
          </Link>
          . We would, however, appreciate the chance to deal with your concerns
          before you approach a DPA, so please contact us in the first instance.
        </p>
        <p>
          It is important that the personal data we hold about you is accurate
          and current. Please keep us informed if your personal data changes
          during your relationship with us.
        </p>
      </section>
    </div>
  )
}

export default GDPR
