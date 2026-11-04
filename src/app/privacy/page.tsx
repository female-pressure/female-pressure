import React from "react"
import Link from "next/link"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"

export const metadata: Metadata = GenerateMetaData({
  title: "the female:pressure privacy notice",
})

const GDPR: React.FC = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <h1>privacy notice</h1>
        <p>last updated: 4 november 2026</p>
        <section>
          <h2>introduction</h2>
          <p>
            female:pressure is committed to preserving the privacy of every
            visitor to its Website. However, the main purpose of the database on
            the Website is to raise the visibility of artists and make links to
            their work publicly available. Please read this privacy notice to
            understand how we use and protect the personal information that you
            provide to us. All references in this privacy notice: to the
            "Website" refer to this website; to "we", "us" and "our" refer to
            female:pressure; and to "you" and "your" are to you, the visitor.
          </p>
          <p>
            We process your personal data on different grounds depending on what
            the processing is for. Some of it we need in order to run your
            membership at all: your login, your session, and the emails we send
            you about your account [Art. 6(1)(b) GDPR, performance of a
            contract]. Some of it we process only because you have told us we
            may, by ticking the consent box when you apply to join, and that
            includes publishing your profile [Art. 6(1)(a) GDPR, consent]. A
            small amount we process because we have a legitimate interest in
            keeping the Website running safely, preventing misuse, and being
            able to administer the network, such as the records our server keeps
            of requests made to it and the notes our admins keep about members
            [Art. 6(1)(f) GDPR, legitimate interests]. Wherever we rely on your
            consent, you can withdraw it at any time, and the section on
            withdrawing your consent explains how.
          </p>
        </section>

        <section>
          <h2>gdpr</h2>
          <p>
            The EU General Data Protection Regulation [GDPR] effective from May
            2018 gives everyone in the EU and the EEA more rights and
            protections for their personal data, whatever their citizenship, to
            minimize the possibility of theft and fraud. These regulations
            include provisions for the following areas:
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
            The controller responsible for your personal data is Susanne
            Kirchmayr, Vienna, Austria. In this privacy notice she is referred
            to as "female:pressure", "we", "us" or "our". If you have any
            questions about this privacy notice, including any requests to
            exercise your legal rights, please contact us at{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
          <p>
            You have the right to make a complaint at any time to your{" "}
            <Link
              href="https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"
              passHref
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en"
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
            <li>subscribe to our independent discussion mailing list; or</li>
            <li>give us some feedback via our website contact form</li>
          </ul>
        </section>

        <section>
          <h2>information we collect from you</h2>
          <p>We collect and process the following data about you:</p>

          <ul>
            <li>
              Information that you provide when you fill in forms on our site,
              such as your name, email address, city of residence, website,
              social media channels, pronouns, and phone number. We ask for your
              consent in the join application, before you send us any of this.
              Members who joined before this Website existed were asked for it
              the first time they signed in here. One of the purposes of
              collecting this data is to ensure we can provide appropriate and
              purposeful data on our Website. We may also ask you for
              information when you register for our mailing list and when you
              provide feedback for our site.
            </li>
            <li>
              We record your answer to the gender question we ask when you join
              only as a yes or a no. We do not ask which part of it applies to
              you, and we do not store your gender identity. If you answer no,
              we also store the reasons you give for wanting to join anyway. If
              we do not accept your application, that text is deleted with the
              rest of your application data within a year. If we do accept you,
              we keep it, because those are the cases that might one day lead us
              to rethink who the network is open to.
            </li>
            <li>
              When you apply to join or choose to delete your profile, you can
              optionally provide your reasons for joining or leaving. We collect
              this feedback to understand what draws people to the network and
              what makes them leave, and it helps us decide what to change.
            </li>
            <li>
              If you contact us, we may keep a record of that correspondence.
            </li>
            <li>
              Our admins may keep notes about members, for example about a join
              request or a conversation with you. We use them to run the network
              and to keep track of things over time. You can ask us at any time
              what the notes about you say, and we will tell you.
            </li>
            <li>
              When you are signed in, you can save other members' profiles for
              quick access by clicking the heart icon. We store which profiles
              you have saved. Only you can see your own saved list, nobody is
              notified that you saved their profile, and the record disappears
              if either profile is deleted.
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
            b. When you apply to join, you tick a box to give your consent. On
            that basis, the following information about you is made publicly
            available in search results or in the "featured artist" section:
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
            <li>
              your affiliations and any links you add to them [if applicable]
            </li>
            <li>your booking information [if applicable]</li>
            <li>any other information you choose to make public</li>
          </ul>
          <p>
            c. You can also choose, in the settings of your profile, to make
            further information visible to other signed in members of the
            female:pressure network. None of it is shown unless you choose to
            show it. This includes the following:
          </p>

          <ul>
            <li>a short info text or "blurb"</li>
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
            so that we can administer, support, improve, and develop our
            services.
          </p>
          <p>
            e. This Website may include links to third-party websites, plug-ins
            and applications. Clicking on those links or enabling those
            connections may allow third parties to collect or share data about
            you. We do not control these third-party websites and are not
            responsible for their privacy statements. When you leave our
            Website, we encourage you to read the privacy notice of every
            website you visit.
          </p>
          <p>
            f. Where we are required to do so by law, or by a binding order from
            a court or public authority, we will disclose the information we
            hold. We will not hand over member data on an informal request.
          </p>
        </section>

        <section>
          <h2>storage of information</h2>
          <p>
            a. The information you provide to us will be held on our server. We
            and our Internet Service Provider employ security measures to
            protect your information from access by unauthorized persons and
            against unlawful processing, accidental loss, destruction and
            damage.
          </p>
          <p>
            b. If your personal information changes, please advise us of the
            relevant changes as soon as possible by emailing us at{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
          <p>
            c. When you delete your profile, we remove it from the Website and
            from the member database. For one year afterwards we keep the full
            record of your membership in an internal log, so that we can
            recognise you if you come back, uphold our code of conduct, and
            answer questions about past decisions [Art. 6(1)(f) GDPR, legitimate
            interests]. Only the admins of the network can see it. After that
            year we erase everything in it that could identify you personally:
            your email address, your real name, your nickname, your contact
            details, anything you wrote about why you left, and any notes our
            admins made about you. What stays is a small record that you were
            once part of the network: your artist name, the period of your
            membership, your work fields, your primary web link, and, if you
            answered no to our gender question, the explanation you gave.
            female:pressure has existed since 1998, and this record is what lets
            us describe our own history accurately [Art. 89(1) GDPR, archiving
            in the public interest]. If you would rather not appear even in that
            record, write to us and we will remove you from it.
          </p>
          <p>
            d. If we do not accept your application, we delete it. For one year
            we keep a record of the request itself, so that we can see how many
            people applied and notice if someone keeps reapplying after we have
            said no. After that year we remove everything that identifies you,
            and all that remains is that an application was made and when, which
            we use to keep count over time.
          </p>
        </section>

        <section>
          <h2>how long we keep your data</h2>
          <ul>
            <li>
              Your profile and your account, for as long as you are a member.
              What happens when you delete your profile is described above.
            </li>
            <li>
              A join application we did not accept, for one year, and after that
              only as a count.
            </li>
            <li>
              Notes our admins keep about you, for as long as you are a member,
              and for one year after you leave.
            </li>
            <li>
              The records our server keeps of requests made to it, for 90 days.
              We keep them so that we can notice and investigate technical
              problems and misuse, and we delete them after that.
            </li>
            <li>
              Emails you send us are deleted once the matter they concern is
              dealt with. We do not work to a fixed schedule, so some
              correspondence stays longer than that. If you would like something
              you sent us removed, write to us and we will remove it.
            </li>
            <li>Your mailing list subscription, until you unsubscribe.</li>
          </ul>
        </section>

        <section>
          <h2>who else sees your data</h2>
          <p>
            We do not sell your data and we do not share it for advertising.
            Beyond what you choose to make public on your profile, it reaches
            only:
          </p>
          <ul>
            <li>
              Hetzner Online GmbH in Germany, which hosts the server the Website
              and its database run on, and which also carries the account emails
              we send you. Your data stays within the EU.
            </li>
            <li>
              the members of the female:pressure team who administer the network
              and can see profile data in the admin area.
            </li>
            <li>
              authorities, where we are required by law or by a binding order to
              disclose something.
            </li>
          </ul>
          <p>
            Anything you choose to make public on your profile can be read by
            anyone on the internet, including search engines such as Google,
            which may keep a copy in their index for some time after you change
            or delete it. Please bear that in mind when choosing what to make
            public.
          </p>
        </section>

        <section>
          <h2>cookies</h2>
          <p>
            We only use strictly necessary, first-party session cookies during
            user sessions and for authentication. If you just browse the site
            without logging in, you are not receiving any cookie from us.
          </p>
        </section>

        <section>
          <h2>embedded media players</h2>
          <p>
            Some pages on our Website present music and video hosted by third
            parties: SoundCloud, YouTube, Vimeo, and Bandcamp. These players do
            not load automatically. In their place we show a still image with a
            button, and nothing at all is requested from the provider until you
            press it.
          </p>
          <p>
            If you press the button, the player is loaded directly from the
            provider. At that moment your IP address, information about your
            browser and device, and the address of the page you are viewing are
            transmitted to that provider, and the provider may set its own
            cookies or read information already stored on your device. If you
            hold an account with that provider and are signed in, it may connect
            this activity to your account. This processing takes place under the
            provider’s own responsibility. We have no control over it and no
            access to the data collected.
          </p>
          <p>
            The legal basis is your consent [Art. 6(1)(a) GDPR]. Giving it is
            entirely voluntary and the rest of the page works without it. These
            providers are based in the United States, so your consent also
            covers the transfer of your data to a third country [Art. 49(1)(a)
            GDPR], where the level of data protection may be lower than in the
            EU and access by local authorities cannot be ruled out.
          </p>
          <p>
            You consent to one provider at a time, and only for as long as you
            are on the site: your choice is kept in your browser’s session
            storage and is discarded when you close the tab, after which every
            player asks again. Nothing about it reaches our server. You can
            withdraw your consent at any time with effect for the future by
            closing the tab, or by clearing this site’s storage in your browser.
            Withdrawing does not affect the lawfulness of anything processed
            beforehand. Cookies the provider itself has already set stay on your
            device until you delete them in your browser.
          </p>
          <p>
            To see what each provider does with your data, please read their
            privacy notices:
          </p>
          <ul>
            <li>
              <Link
                href="https://soundcloud.com/pages/privacy"
                passHref
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://soundcloud.com/pages/privacy"
              >
                SoundCloud
              </Link>
            </li>
            <li>
              <Link
                href="https://policies.google.com/privacy"
                passHref
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://policies.google.com/privacy"
              >
                YouTube [Google]
              </Link>
            </li>
            <li>
              <Link
                href="https://vimeo.com/legal/privacy/policy"
                passHref
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://vimeo.com/legal/privacy/policy"
              >
                Vimeo
              </Link>
            </li>
            <li>
              <Link
                href="https://bandcamp.com/privacy"
                passHref
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://bandcamp.com/privacy"
              >
                Bandcamp
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h2>withdrawing your consent</h2>
          <p>
            Where we rely on your consent, you can withdraw it at any time.
            Withdrawing does not make anything we did beforehand unlawful.
          </p>
          <ul>
            <li>
              To stop your profile being publicly visible, change the disclosure
              settings in your profile, or delete your profile entirely in your
              account settings.
            </li>
            <li>
              To leave the mailing list, use the unsubscribe link in any of our
              emails, or write to us.
            </li>
            <li>
              To withdraw consent for an embedded player, see the section above.
            </li>
            <li>
              For anything else, write to us at{" "}
              <PublicEmail className="clickLink" {...EMAILS.info} /> and we will
              act on it.
            </li>
          </ul>
        </section>

        <section>
          <h2>changes to our privacy notice</h2>
          <p>
            Any changes to our privacy notice in the future will be posted to
            the Website and, where appropriate, sent to you by email
            notification.
          </p>
        </section>

        <section>
          <h2>contact</h2>
          <p>
            All comments, queries, and requests relating to our use of your
            information are welcomed and should be emailed to us at{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        </section>

        <section>
          <h2>access to your personal information</h2>
          <p>
            You have the right to request a copy of the personal information we
            hold about you and to have any inaccuracies corrected. Please
            address <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        </section>

        <section>
          <h2>young members</h2>
          <p>
            There is no minimum age for joining female:pressure. If you are 16
            or younger, please ask a parent or guardian to agree before you send
            us any personal information. The age at which you can decide this
            for yourself differs from country to country, so if you are unsure,
            write to us and we will work it out with you.
          </p>
        </section>
      </div>
    </>
  )
}

export default GDPR
