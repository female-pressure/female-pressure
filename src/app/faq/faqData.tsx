import Link from "next/link"
import PublicEmail from "@/components/shared/PublicEmail"
import PublicEmailText from "@/components/shared/PublicEmailText"
import { EMAILS } from "@/lib/publicEmail"

// more than one paragraph: wrap the whole answer in <> and </>
// the page search finds only text between the tags: words a component prints
// itself or takes as a prop (as PublicEmail takes the address) are not found

const faqData = [
  {
    catTitle: "membership & database",
    items: [
      {
        question: "can anyone become a member of female:pressure?",
        answer: (
          <>
            <p>
              if you identify as a woman, AFAB [assigned female at birth],
              transgender, transfeminine, transmasculine, intersex [+gender
              optional], genderqueer, gender nonconforming, a-gender and/or
              non-binary, you are very welcome to join the network.
            </p>
            <p>
              from experience we can tell that people who work in the realms of
              dj-ing, music production, creative technology, club culture, or
              the related visual arts benefit most from a membership because
              they share more common interests with the other members of the
              network than people from other fields.
            </p>
            <p>
              you don't have to be a musician or dj. we welcome booking agents,
              promoters, curators, cultural workers, researchers, journalists,
              dancers, and many more professionals whose work is centered around
              music and its culture.
            </p>
          </>
        ),
      },
      {
        question: "can a label, brand, company, or collective be listed?",
        answer: (
          <p>
            no. female:pressure is a directory of individual people, not labels,
            brands, companies, or collectives. if you run or belong to one,
            you're welcome to join as a person and then add it under
            "affiliations" in your profile [this field is meant for a crew or
            collective you are part of, a record label, an agency etc.], along
            with any related websites under "web links".
          </p>
        ),
      },
      {
        question: "how can i join the network?",
        answer: (
          <p>
            just click on the{" "}
            <Link scroll={true} href="/join" className="clickLink">
              join button
            </Link>{" "}
            and fill out the form. our admin team will then review your
            application, and you'll receive a create account link if it is
            approved.
          </p>
        ),
      },
      {
        question: "what does it imply to be a member?",
        answer: (
          <p>
            first and foremost it means that your name is listed in our database
            and that people who search for matching criteria can find your
            profile. secondly, you can choose to subscribe to our mailing list,
            which is our primary medium of communication within the network.
            about one third of the artists listed in the database are also
            subscribers of the mailing list.
          </p>
        ),
      },
      {
        question: "how do you treat member data?",
        answer: (
          <>
            <p>
              apart from what you choose to show on your profile, your data
              reaches only our host in germany [it stays in the eu], the admins
              who run the network, and authorities where the law requires it. we
              do not sell member data and we do not share it for advertising.
            </p>
            <p>
              keep in mind that anything public can be read by anyone, search
              engines included, and they may keep a copy for a while after you
              change or delete it.
            </p>
            <p>
              what we collect, why, how long we keep it, and how to have it
              removed is all in our{" "}
              <Link scroll={true} href="/privacy" className="clickLink">
                privacy notice
              </Link>
              .
            </p>
          </>
        ),
      },
      {
        question: "can men become members, too?",
        answer: <p>yes, transgender men are very welcome to join.</p>,
      },
      {
        question: "how much does the membership cost?",
        answer: <p>a membership with female:pressure is free of charge.</p>,
      },
      {
        question:
          "i'm not sure if i ever joined female:pressure. how can i find out?",
        answer: (
          <p>
            you can search for your name in our{" "}
            <Link scroll={true} href="/search" className="clickLink">
              member search
            </Link>
            . if you can't find yourself there, feel free to reach out to{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        ),
      },
      {
        question:
          "i know a dj who is not listed in the database. how can they be added?",
        answer: (
          <p>
            please tell them to fill out the application form using the{" "}
            <Link scroll={true} href="/join" className="clickLink">
              join button
            </Link>
            . we only list people who explicitly want to be included in the
            database. we don't list artists whom we haven't been in touch with
            and who did not consent to being listed.
          </p>
        ),
      },
      {
        question:
          "i'm in a female:pressure social media group. why am i not in the database?",
        answer: (
          <p>
            the database on femalepressure.net is not connected with any of our
            social media outlets [e.g. a facebook group]. if you want to be
            listed on our website, please click on the{" "}
            <Link scroll={true} href="/join" className="clickLink">
              join button
            </Link>{" "}
            and fill out the application form.
          </p>
        ),
      },
      {
        question: "why is [famous female dj] not listed in your database?",
        answer: (
          <p>
            we only list people who consented to being added to our website.
            there are a lot of great female, non-binary, and transgender artists
            who are not part of this network. this might be because they don't
            know about female:pressure, they prefer not to be associated with
            it, or they simply forgot to join.
          </p>
        ),
      },
      {
        question:
          "why is an artist who's no longer active or deceased still listed?",
        answer: (
          <p>
            the female:pressure project is continuously growing. initially
            planned as a mere insight into the status quo, it now also serves an
            archival purpose with links to works of artists who are no longer
            active or who are sadly deceased.
          </p>
        ),
      },
      {
        question: "what can i do if an artist's contact links don't work?",
        answer: (
          <p>
            unfortunately, many links become obsolete really quickly. if you
            come across a dead link, please let us know. we will try to get in
            touch with the person and ask them to update their entry or find a
            working link or contact information.
          </p>
        ),
      },
      {
        question: "can i leave the network and delete my profile?",
        answer: (
          <>
            <p>
              you can log in and delete your profile in your{" "}
              <Link
                scroll={true}
                href="/member/account-settings"
                className="clickLink"
              >
                account settings
              </Link>
              . in case you can't remember your login credentials, please use
              the{" "}
              <Link
                scroll={true}
                href="/member/forgot-password"
                className="clickLink"
              >
                forgot password
              </Link>{" "}
              link.
            </p>
            <p>
              the mailing list is separate. if you are subscribed and no longer
              want to receive it, unsubscribe there as well.
            </p>
          </>
        ),
      },
    ],
  },
  {
    catTitle: "mailing list",
    items: [
      {
        question: "is the female:pressure mailing list a newsletter?",
        answer: (
          <p>
            no, our mailing list is a discussion list as described in{" "}
            <Link
              href="https://en.wikipedia.org/wiki/Mailing_list#Electronic_mailing_list"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://en.wikipedia.org/wiki/Mailing_list#Electronic_mailing_list"
            >
              wikipedia
            </Link>
            . it is our main tool for communication within the network, and all
            our network's{" "}
            <Link scroll={true} href="/projects" className="clickLink">
              projects
            </Link>{" "}
            and various collaborations stem from exchanges we've had on the
            list.
          </p>
        ),
      },
      {
        question:
          "can i subscribe to your mailing list if i'm not a female:pressure member?",
        answer: (
          <p>
            usually, only people who are listed in the database are subscribed
            to the mailing list. we do make exceptions sometimes, though. if you
            want to subscribe to the list but don't want to have a profile on
            the website, please let us know why.
          </p>
        ),
      },
      {
        question: "is your mailing list moderated?",
        answer: (
          <p>
            yes, in april 2024 we decided to change from an unmoderated to a
            moderated list and installed a voluntary team of female:pressure
            members [aka the mod squad] who either accept, reject, or discard
            messages to the list.
          </p>
        ),
      },
      {
        question: "what are the rules for the mailing list?",
        answer: (
          <p>
            we have a set of rules for the list, our "netiquette". you can find
            it in our{" "}
            <Link
              scroll={true}
              href="/code-of-conduct#netiquette"
              className="clickLink"
            >
              code of conduct
            </Link>
            .
          </p>
        ),
      },
      {
        question: "what if my topic doesn't fit the list?",
        answer: (
          <p>
            please post anyway. our mailing list is a discussion list, not a
            narrow-topic channel, and it lives on a range of voices and concerns
            [including ones that come from experiences much of the network may
            not share]. if something matters to you as a member of this
            community, it most likely belongs here. we only ask that you follow
            our{" "}
            <Link
              scroll={true}
              href="/code-of-conduct#netiquette"
              className="clickLink"
            >
              netiquette
            </Link>
            : speak from your own experience and keep the tone friendly and to
            the point. if you are still unsure, you can always ask the list
            itself, the people here are welcoming.
          </p>
        ),
      },
      {
        question: "do you have an archive of the list? how can i access it?",
        answer: (
          <p>
            yes, our mailing list has an archive that goes back to 2004.
            subscribers [also called list members] can access the archive via
            mailman's{" "}
            <Link
              href="https://mailman.femalepressure.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://mailman.femalepressure.net/"
            >
              postorius
            </Link>{" "}
            web interface.
          </p>
        ),
      },
      {
        question: "how do i send a message to the mailing list?",
        answer: (
          <p>
            to send a message to all list subscribers, simply send an email to{" "}
            <PublicEmail className="clickLink" {...EMAILS.list} /> from your
            subscription address. please do not add any attachments as the
            maximum message size is 40 kb.
          </p>
        ),
      },
      {
        question: "how can i unsubscribe from the mailing list?",
        answer: (
          <p>
            to unsubscribe or change your subscription settings, please sign in
            to mailman's{" "}
            <Link
              href="https://mailman.femalepressure.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://mailman.femalepressure.net/"
            >
              postorius
            </Link>{" "}
            web interface. you can also send an email to{" "}
            <PublicEmail className="clickLink" {...EMAILS.listLeave} /> from
            your subscription address.
          </p>
        ),
      },
      {
        question:
          "i'd like to stay in touch but the list sends too many emails. what should i do?",
        answer: (
          <>
            <p>
              there are a couple things you can do. first of all, it is
              advisable to create a dedicated mailbox for the list in your
              desktop app and then create a filter rule that moves emails from
              the list to this mailbox. one possible filter rule is to filter by
              recipient which is the list's address [
              <PublicEmailText {...EMAILS.list} />
              ].
            </p>
            <p>
              if you sign in to{" "}
              <Link
                href="https://mailman.femalepressure.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://mailman.femalepressure.net/"
              >
                postorius
              </Link>
              , you can change your delivery mode setting to "digest" which will
              reduce the number of emails you'll get. in the same settings you
              can also set the delivery status to disabled to take a pause from
              the list without unsubscribing. if you disabled your delivery you
              can still visit the archive of the list that looks and works
              pretty much like a forum.
            </p>
            <p>
              if the above doesn't do it for you, you could join our{" "}
              <Link
                href="https://discord.gg/vUP6rxYUTH"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://discord.gg/vUP6rxYUTH"
              >
                discord server
              </Link>{" "}
              instead which has fewer members and different dynamics.
            </p>
          </>
        ),
      },
      {
        question:
          "if i unsubscribe from the mailing list, will i still be listed in the database?",
        answer: (
          <p>
            yes, the database and the mailing list work independently from each
            other. unsubscribing from the mailing list does not affect your
            entry in the database. if you also want to delete your profile on
            femalepressure.net, please log in and delete your profile in your
            account settings.
          </p>
        ),
      },
      {
        question:
          "where do i find the mailing list settings when i'm logged in here?",
        answer: (
          <p>
            this website works independently from the mailing list. therefore,
            you can't change your mailing list settings in your
            femalepressure.net profile. to change your subscription settings,
            please sign in to mailman's{" "}
            <Link
              href="https://mailman.femalepressure.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://mailman.femalepressure.net/"
            >
              postorius
            </Link>{" "}
            web interface.
          </p>
        ),
      },
      {
        question: "i forgot my mailing list login. how do i recover it?",
        answer: (
          <p>
            please visit mailman's{" "}
            <Link
              href="https://mailman.femalepressure.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://mailman.femalepressure.net/"
            >
              postorius
            </Link>{" "}
            web interface, click on the "sign in" menu bar item and follow the
            forgot password instructions there.
          </p>
        ),
      },
    ],
  },
  {
    catTitle: "login and member profile",
    items: [
      {
        question: "my profile has outdated info. can i update it?",
        answer: (
          <p>
            yes, every member listed in the database can log in and update their
            profile in the{" "}
            <Link
              scroll={true}
              href="/member/profile-settings"
              className="clickLink"
            >
              profile settings
            </Link>
            .
          </p>
        ),
      },
      {
        question: "who can see the information in my profile?",
        answer: (
          <>
            <p>
              you decide field by field, in your{" "}
              <Link
                scroll={true}
                href="/member/profile-settings"
                className="clickLink"
              >
                profile settings
              </Link>
              . there are three levels:
            </p>
            <p>
              public: anyone visiting the site, and search engines with them. a
              profile always shows your display name, your primary web link,
              your location, and your work fields; they are mandatory. your
              music genres, further web links, affiliations, and booking
              information are public as well, if you add them.
            </p>
            <p>members: signed in members of the network and the admins.</p>
            <p>
              private: only the admins. something you fill in but choose not to
              share sits here: it is stored, and no visitor and no other member
              sees it.
            </p>
            <p>
              your email address can sit at any of the three levels, whichever
              you choose.
            </p>
          </>
        ),
      },
      {
        question:
          "i was a member on the old female:pressure website. can i still use my old login?",
        answer: (
          <>
            <p>
              yes. if you had a profile on the old website, we migrated it to
              the new site, so there's no need to apply again or create a new
              account.
            </p>
            <p>
              the first time, enter your old username and password in the login
              window. you'll then be taken to an email verification step. after
              that, please log in with that verified email address and your
              existing password. the email address replaces your old username.
              your password stays the same until you update it in the account
              settings.
            </p>
          </>
        ),
      },
      {
        question: "i forgot my femalepressure.net login. how do i recover it?",
        answer: (
          <p>
            please click on the{" "}
            <Link
              scroll={true}
              href="/member/forgot-password"
              className="clickLink"
            >
              forgot password
            </Link>{" "}
            link in the login menu item and follow the instructions.
          </p>
        ),
      },
      {
        question:
          "if i make my email or booking contact public, will it get scraped or spammed?",
        answer: (
          <>
            <p>
              a public address can be picked up by automated bots that harvest
              addresses for spam. we display addresses in a way that makes them
              harder for those bots to collect automatically, but no method is
              100% safe. anything you publish should be treated as public.
            </p>
            <p>
              if you want to be reachable without exposing your main inbox, we
              recommend a separate, dedicated address for your public contact.
              any spam then stays in an address you can filter or replace, and
              it keeps your public contact separate from the address you log in
              with elsewhere.
            </p>
          </>
        ),
      },
      {
        question: "can my email account be hacked if my address is public?",
        answer: (
          <p>
            showing your address does not put your email account at risk. you
            hand it out every time you write to someone. accounts get
            compromised through weak or reused passwords and phishing, not
            because someone knows the address. a strong, unique password and
            two-factor authentication on your mailbox are what protect your
            account.
          </p>
        ),
      },
    ],
  },
  {
    catTitle: "participation in female:pressure",
    items: [
      {
        question:
          "i want to organize a female:pressure event. how should i proceed?",
        answer: (
          <p>
            wonderful! please follow our{" "}
            <Link scroll={true} href="/event-guidelines" className="clickLink">
              event guidelines
            </Link>{" "}
            and let us know about your plans at{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        ),
      },
      {
        question: "i want to play at female:pressure events. what should i do?",
        answer: (
          <p>
            we don't have a central organization for female:pressure events.
            they all happen on initiative of proactive members of this
            decentralized network. to reach out to the organizer of an event, we
            recommend that you post a message to our mailing list, ask for the
            person responsible, and add a link to your work.
          </p>
        ),
      },
      {
        question:
          "i'd like to make a mix for the female:pressure podcast. what should i do?",
        answer: (
          <>
            <p>
              our{" "}
              <Link
                href="https://soundcloud.com/femalepressure/sets/podcast"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://soundcloud.com/femalepressure/sets/podcast"
              >
                podcast series
              </Link>{" "}
              was created to uplift and highlight voices that often go unheard.
              it's not just a platform to "be featured", it's a community space
              that values intention and genuine contribution. before reaching
              out about being part of the podcast, please make sure you've
              actually listened to it and followed us on{" "}
              <Link
                href="https://soundcloud.com/femalepressure"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://soundcloud.com/femalepressure"
              >
                soundcloud
              </Link>
              .
            </p>
            <p>
              please send an application to{" "}
              <PublicEmail className="clickLink" {...EMAILS.podcast} /> with
              links to recent mixes and a bio. our podcast curator will get back
              to you with the requirements of the podcast and slots available.
            </p>
          </>
        ),
      },
      {
        question:
          "i want to be featured in a female:pressure radio show. what should i do?",
        answer: (
          <p>
            the various female:pressure radio shows are created independently
            and by different hosts. we recommend reaching out to them via our
            mailing list with links to your work and a specification in which
            broadcast you would like to be included.
          </p>
        ),
      },
      {
        question:
          "i have an idea for a female:pressure project. what should i do?",
        answer: (
          <p>
            great! please share your idea on our mailing list and let's see how
            it resonates with other members. please keep in mind that you should
            not expect others to realize your idea without you working on it as
            well.
          </p>
        ),
      },
    ],
  },
  {
    catTitle: "female:pressure community",
    items: [
      {
        question: "what kind of network is female:pressure?",
        answer: (
          <p>
            female:pressure is a loose, non-hierarchical, grassroots, DIY
            network that runs on a completely voluntary basis and depends very
            much on the initiative of proactive network members. female:pressure
            does not have a legal entity, it is not an association or
            corporation. we have neither a budget nor an office. we operate
            mostly online and only sometimes some of us meet in person.
          </p>
        ),
      },
      {
        question: "can i put female:pressure behind my artist name?",
        answer: (
          <p>
            yes, please do. we are happy when members associate themselves with
            the network and represent it, and putting female:pressure behind
            your artist name is a great way to do that. it also helps make the
            network and its many members more visible.
          </p>
        ),
      },
      {
        question: "do you have a code of conduct?",
        answer: (
          <p>
            yes, we do have a{" "}
            <Link scroll={true} href="/code-of-conduct" className="clickLink">
              code of conduct
            </Link>{" "}
            and an awareness team that deals with breaches of it. the code of
            conduct specifies our rules.
          </p>
        ),
      },
      {
        question: "how can i stay in touch with other members?",
        answer: (
          <>
            <p>
              our main internal tool of communication and exchange is our{" "}
              <Link
                href="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/"
              >
                mailing list
              </Link>
              , which is a classic discussion list. please see the mailing list
              section above for further information.
            </p>
            <p>
              alternatively, members can join our{" "}
              <Link
                href="https://discord.gg/vUP6rxYUTH"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLink"
                title="https://discord.gg/vUP6rxYUTH"
              >
                discord server
              </Link>{" "}
              for non-linear types of communication. this might also suit you
              better if you look for neurodivergent-inclusive spaces.
            </p>
          </>
        ),
      },
      {
        question: "which languages do you use within the network?",
        answer: (
          <p>
            our common language is english. we sometimes have conversations in
            german and occasionally in spanish or french, too. overcoming the
            language barriers in this widespread network is one of our biggest
            challenges. we therefore recommend the{" "}
            <Link
              href="https://www.deepl.com/en/translator"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://www.deepl.com/en/translator"
            >
              deepl translator
            </Link>
            . it's one of the best free services and covers a wide range of
            languages.
          </p>
        ),
      },
      {
        question: "what is the member area on femalepressure.net?",
        answer: (
          <>
            <p>
              when you log in to the femalepressure.net website, the word
              "login" in the main menu changes to a member icon. clicking on
              this icon opens a specific dropdown menu which we call the member
              area. there you can access your profile settings, account
              settings, your saved profiles [please see below], and also log out
              again.
            </p>
            <p>
              female:pressure members can make certain information available to
              other logged-in members if they like. this includes first name,
              last name, nickname, preferred pronouns, contact email, telephone
              number, and a short text called "blurb". in your settings, you can
              change the level of disclosure for these information items. for
              example, you can choose whether your email address is shown on
              your public profile, whether only other logged-in members can see
              it, or whether it is private and just used for your login.
            </p>
            <p>
              consequently, a logged-in member sees more information about other
              members compared to page visitors who are not logged in.
              additionally, once you are logged in, you will see heart icons on
              member profiles and in search results lists. clicking on these
              hearts means you "bookmark" or "save" a member's profile for quick
              access from your member area dropdown menu and as a sort option in{" "}
              <Link scroll={true} href="/search" className="clickLink">
                member search
              </Link>{" "}
              results lists.
            </p>
          </>
        ),
      },
      {
        question: "i need more bookings. can female:pressure help me get gigs?",
        answer: (
          <p>
            female:pressure consists mostly of people who are artists as well.
            all activities of the community are based on proactive, voluntary
            work of individual members. we are not a booking agency. however, we
            are into mutual support and it can happen that you will find
            opportunities to play through the network.
          </p>
        ),
      },
      {
        question:
          "i have a new record / new video out. will you promote my music?",
        answer: (
          <p>
            we used to have a monthly playlist on{" "}
            <Link
              href="https://a.currents.fm/c/femalepresure"
              rel="noopener noreferrer"
              target="_blank"
              className="clickLink"
              title="https://a.currents.fm/c/femalepresure"
            >
              currents.fm
            </Link>{" "}
            for our members' new releases. unfortunately, this platform is on
            hiatus. but if you are a member, you are welcome to post news about
            your works and releases to our mailing list.
          </p>
        ),
      },
      {
        question:
          "i have a conflict with a female:pressure member. can you help?",
        answer: (
          <p>
            if a member of the network violated our{" "}
            <Link scroll={true} href="/code-of-conduct" className="clickLink">
              code of conduct
            </Link>
            , please let our awareness team know at{" "}
            <PublicEmail className="clickLink" {...EMAILS.concierge} />. please
            also see the chapter "consequences" in the code of conduct.
          </p>
        ),
      },
      {
        question: "does female:pressure have a boss or a steering group?",
        answer: (
          <p>
            we don't have a boss. but we have people who step up and do
            voluntary work for the community. people who either take care of one
            or several of our social media channels, or who initiate or operate
            our{" "}
            <Link scroll={true} href="/projects" className="clickLink">
              projects
            </Link>
            . power in decision-making is often proportionate to a participant's
            labor for the community.
          </p>
        ),
      },
      {
        question: "what is the business model of female:pressure?",
        answer: (
          <p>
            there is no business model. running costs are covered by the founder{" "}
            <Link
              href="https://indigo-inc.at/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title="https://indigo-inc.at/"
            >
              electric indigo
            </Link>{" "}
            and they are relatively low. there is no membership fee, no regular
            funding, no office, no legal entity like an association or similar
            form of organization. we were awarded a prize from{" "}
            <Link
              href="https://2020.tagderclubkultur.berlin/"
              rel="noopener noreferrer"
              target="_blank"
              className="clickLink"
              title="https://2020.tagderclubkultur.berlin/"
            >
              tag der clubkultur 2020
            </Link>{" "}
            and finally had some money to start with the redesigning of our
            website. in 2024 we got additional funding for development of the
            new website from the austrian federal ministry for arts, culture,
            the civil service and sport.
          </p>
        ),
      },
    ],
  },
  {
    catTitle: "similar projects, third party involvement",
    items: [
      {
        question: "are there comparable networks and collectives?",
        answer: (
          <p>
            yes, there are many! some are local, others international; some are
            genre-specific, others intersectional. please see the "networks,
            collectives, indices" section in our{" "}
            <Link scroll={true} href="/links" className="clickLink">
              links collection
            </Link>
            . if you know a network, index, or collective that isn't listed,
            please let us know.
          </p>
        ),
      },
      {
        question:
          "we run a similar project. can you add us to your links section?",
        answer: (
          <p>
            yes, sure, the more, the better! we love to extend our links
            collection. please send your link and a short description to{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        ),
      },
      {
        question:
          "who do i contact to invite a female:pressure representative to my event?",
        answer: (
          <p>
            please send the event details to{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />, including
            location, date, budget, and what exactly you want us to present or
            talk about.
          </p>
        ),
      },
      {
        question:
          "we want to form a partnership with female:pressure. are you open to that?",
        answer: (
          <p>
            yes, we occasionally engage in partnerships if we see a mutual
            benefit. please send your proposal to{" "}
            <PublicEmail className="clickLink" {...EMAILS.info} />.
          </p>
        ),
      },
    ],
  },
]

export { faqData }
