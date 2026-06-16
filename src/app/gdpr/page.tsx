import React from "react"
import Link from "next/link"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "the female:pressure gdpr privacy notice",
})

const GDPR: React.FC = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <h1>gdpr privacy notice</h1>
        <section>
          <h2>introduction</h2>
          <p>
            female:pressure is committed to preserving the privacy of every
            visitor to its Website. However, the main purpose of the database on
            the Website is to raise the visibility of artists and make links to
            their work publicly available. Please read this privacy policy to
            understand how we use and protect the personal information that you
            provide to us. All references in this privacy policy: to the
            &quot;Website&quot; refer to this website; to &quot;we&quot;,
            &quot;us&quot; and &quot;our&quot; refer to female:pressure; and to
            &quot;you&quot; and &quot;your&quot; are to you, the visitor.
          </p>
          <p>
            By registering on this Website or by sending an email to us, you
            consent to the collection, use and transfer of your information
            under the terms of this privacy policy.
          </p>
        </section>

        <section>
          <h2>gdpr</h2>
          <p>
            The EU General Data Protection Regulation [GDPR] effective from May
            2018 gives all EU citizens more rights and protections for their
            personal data, to minimize the possibility of theft and fraud. These
            regulations include provisions for the following areas:
          </p>
          <ul>
            <li>
              the right to be informed: Organizations must publish a privacy
              notice, in addition to explaining transparently how they use this
              personal data.
            </li>
            <li>
              the right of access: Individuals will have the right to demand
              details of any of their data that an organization may hold. This
              information must be provided within one month of request at no
              charge to the individual.
            </li>
            <li>
              the right to rectification: If a person’s data is incorrect or
              incomplete, they have the right to have it corrected. If the
              organization that holds the information has passed any of that
              information to third parties, the Organisation must inform the
              third party of the correction and inform the person which third
              parties have their personal data.
            </li>
            <li>
              the right to be forgotten: A person may request the removal of
              their personal data in specific circumstances.
            </li>
            <li>
              the right to restrict processing: Under certain circumstances, an
              individual can block the processing of their personal data.
            </li>
            <li>
              the right to data portability: A person can access their data for
              their own use anywhere they prefer.
            </li>
            <li>
              the right to object: A person can object to the use of their
              personal data for most purposes.
            </li>
          </ul>
        </section>

        <section>
          <h2>controller</h2>
          <p>
            female:pressure is the controller and responsible for your personal
            data [collectively referred to as &quot;female:pressure&quot;,
            &quot;we&quot;, &quot;us&quot; or &quot;our&quot; in this privacy
            notice]. If you have any questions about this privacy notice,
            including any requests to exercise your legal rights, please contact
            us at{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              info@femalepressure.net
            </Link>
            .
          </p>
          <p>
            You have the right to make a complaint at any time to your{" "}
            <Link
              href="https://ec.europa.eu/info/law/law-topic/data-protection/reform/rights-citizens/redress/what-should-i-do-if-i-think-my-personal-data-protection-rights-havent-been-respected_en"
              passHref
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
            >
              national Data Protection Authority [DPA]
            </Link>
            . We would, however, appreciate the chance to deal with your
            concerns before you approach a DPA, so please contact us in the
            first instance.
          </p>
          <p>
            It is important that the personal data we hold about you is accurate
            and current. Please keep us informed if your personal data changes
            during your relationship with us.
          </p>
        </section>

        <section>
          <h2>how we collect data</h2>
          <p>
            We use different methods to collect data from and about you
            including through direct interactions. You may give us your identity
            and contact by filling in forms or by corresponding with us by post,
            email or otherwise. This includes personal data you provide when
            you:
          </p>

          <ul>
            <li>join the network on our Website;</li>
            <li>create and edit your profile on our Website;</li>
            <li>subscribe to our mailing list;</li>
            <li>enter a survey; or</li>
            <li>give us some feedback</li>
          </ul>
        </section>

        <section>
          <h2>information we collect from you</h2>
          <p>We collect and process the following data about you:</p>

          <ul>
            <li>
              Information that you provide when you fill in forms on our site,
              such as your name, email address, city of residence, website,
              social media channels, pronouns, and phone number. We ask you to
              consent to this privacy notice when you create a profile in our
              database before submitting your information. One of the purposes
              of collecting this data is to ensure we can provide appropriate
              and purposeful data on our Website. We may also ask you for
              information when you register for our mailing list and when you
              provide feedback for our site.
            </li>
            <li>
              If you contact us, we may keep a record of that correspondence.
            </li>
            <li>
              We or our agents on our behalf may also ask you to complete
              surveys that we use for research purposes, although you do not
              have to respond to them.
            </li>
          </ul>
        </section>

        <section>
          <h2>use of information</h2>
          <p>
            a. When you create a profile on the Website, you are asked to
            provide certain information about yourself including your name and
            contact details. We may collect additional information about you
            from emails or other correspondence that you send to us.
          </p>
          <p>
            b. With your consent to this privacy notice when creating a profile
            in our database you agree to make the following information about
            you publicly available in search results or in the &quot;featured
            artist&quot; section:
          </p>
          <ul>
            <li>your artist name</li>
            <li>your location</li>
            <li>your work fields</li>
            <li>
              your website and/or links to social media profiles [if applicable]
            </li>
            <li>your music genres [if applicable]</li>
            <li>your email address [if you choose to disclose it publicly]</li>
            <li>your affiliations [if applicable]</li>
            <li>your booking information [if applicable]</li>
            <li>any other information you choose to make public</li>
          </ul>
          <p>
            c. With your consent to this privacy notice you also agree to make
            additional information available to other signed in members of the
            female:pressure network if you choose to do so in the settings of
            your profile. This includes the following:
          </p>

          <ul>
            <li>a short info text or &quot;blurb&quot;</li>
            <li>
              your personal pronouns [if you choose to disclose it to other
              members]
            </li>
            <li>
              your email address [if you choose to disclose it to other members]
            </li>
            <li>
              your first name [if you choose to disclose it to other members]
            </li>
            <li>
              your last name [if you choose to disclose it to other members]
            </li>
            <li>
              your nickname [if you choose to disclose it to other members]
            </li>
            <li>
              your telephone number [if you choose to disclose it to other
              members]
            </li>
          </ul>
          <p>
            d. Your information will enable us to supply to you the information
            or services that you have requested by registering with us or by
            sending an email to us. We may also use your personal information to
            contact you for your views on our services and to notify you
            occasionally about important changes or developments to the Website
            or our services. We will also use and analyze information collected
            so that we can administer, support, improve and develop our
            services.
          </p>
          <p>
            e. We may contact you in regard to various services and events
            operated and run by us and various services and events operated by
            third parties who are in partnership with us. This Website may
            include links to third-party websites, plug-ins and applications.
            Clicking on those links or enabling those connections may allow
            third parties to collect or share data about you. We do not control
            these third-party websites and are not responsible for their privacy
            statements. When you leave our Website, we encourage you to read the
            privacy notice of every website you visit.
          </p>
          <p>
            f. We will fully cooperate with any law enforcement authorities or
            court order requesting or directing us to disclose the identity of
            or locate anyone posting any defamatory, obscene or otherwise
            illegal material onto the Website.
          </p>
        </section>

        <section>
          <h2>storage of information</h2>
          <p>
            a. The information you provide to us will be held on our server. We
            and our Internet Service Provider employ security measures to
            protect your information from access by unauthorized persons and
            against unlawful processing, accidental loss, destruction and
            damage. We will only retain your information for a reasonable period
            or for so long as either you or legislation permits.
          </p>
          <p>
            b. If your personal information changes, please advise us of the
            relevant changes as soon as possible by emailing us at{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              info@femalepressure.net
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>cookies</h2>
          <p>
            We only use strictly necessary, first-party session cookies during
            user sessions and for authentication. If you just browse the site
            without logging in, you are not receiving any cookie.
          </p>
        </section>

        <section>
          <h2>changes to our privacy policy</h2>
          <p>
            Any changes to our privacy policy in the future will be posted to
            the Website and, where appropriate, sent to you by email
            notification.
          </p>
        </section>

        <section>
          <h2>contact</h2>
          <p>
            All comments, queries and requests relating to our use of your
            information are welcomed and should be emailed to us at{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              info@femalepressure.net
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>access to your personal information</h2>
          <p>
            You have the right to request a copy of the personal information we
            hold about you and to have any inaccuracies corrected. Please
            address{" "}
            <Link className="clickLink" href="mailto:info@femalepressure.net">
              info@femalepressure.net
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>users 16 and under</h2>
          <p>
            If you are aged 16 or under, please get your parent/guardian’s
            permission beforehand whenever you provide personal information to
            our website. Users without this consent are not allowed to provide
            us with personal information.
          </p>
        </section>
      </div>
    </>
  )
}

export default GDPR
