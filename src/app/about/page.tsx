import React from "react"
import Link from "next/link"
import "../globals.scss"

export default function AboutPage() {
  return (
    <div>
      <section>
        <h1>about</h1>
        <h2>visibility</h2>
        <p>
          female:pressure is a transnational online database and network of
          women, AFAB, transgender, transfeminine, transmasculine, intersex
          [+gender optional], genderqueer, gender nonconforming, a-gender and/or
          non-binary DJs, musicians, composers, producers, visual artists,
          agents, journalists and researchers working in the realms of
          electronic music and visual arts. It is a publicly accessible source
          of information, a means of communication and a tool to disclose the
          existence and the work of women, non-binary, transgender and gender
          fluid people in this seemingly cis-male dominated field.
        </p>

        <p>
          Founded by Vienna based{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            passHref
            target="_blank"
            rel="noopener noreferrer"
          >
            Electric Indigo
          </Link>{" "}
          in 1998, female:pressure is the technological answer to the recurring
          assertions of an alleged lack of female artists in this field. The
          project started out as a simple html list until Viennese media artist
          and open source expert{" "}
          <Link
            className="clickLink"
            href="https://twitter.com/turtlestitch"
            passHref
            target="_blank"
            rel="noopener noreferrer"
          >
            Andrea Mayr
          </Link>{" "}
          programmed the first database in 2001. Growing from about 180 listed
          artists in 19 countries back then, female:pressure can now be proud of
          including over 3100 members in 86 countries [May 2024]. Members can
          log in and update their individual profile, most of the profiles link
          to the artists&apos; web pages and contain contact information.
        </p>

        <p>
          &quot;Why are there still not so many women in the electronic music scene?&quot;
          We have heard this question countless times. While we think that the
          perceived lack of gender diversity is caused by a complex combination
          of societal factors, experience shows that women are hardly less
          active. In fact, their activities are less recognised and additionally
          often forgotten in historiography. Raising visibility [and audibility]
          of players in the electronic music scenes is therefore one of our main
          goals.
        </p>
      </section>

      <section>
        <h2>vision</h2>
        <p>
          The female:pressure project is continuously growing and advancing.
          Initially planned as a mere insight into the status quo, it now also
          serves an archival purpose with links to works of artists who are no
          longer active or who are sadly deceased. Over the years, we broadened
          the simple focus on women in favour of an explicit inclusion of
          transgender and non-binary members. We practice an intersectional and
          anti-racist approach to our work and try to listen to and learn from
          each other on the female:pressure mailing list.
        </p>

        <p>
          The mailing list has been the primary medium of communication within
          the network since 2004 and about half of the artists listed in the
          database are subscribed to it. Important results of the list{"'"}s
          activities are our{" "}
          <Link
            className="clickLink"
            href="https://femalepressure.wordpress.com/FACTS/"
            target="_blank"
            rel="noopener noreferrer"
          >
            FACTS Surveys
          </Link>{" "}
          [2013, 2015, 2017 and 2020], a call for diversity{" "}
          <Link
            className="clickLink"
            href="http://femalepressure.net/pressrelease.html"
          >
            #female:pressure{" "}
          </Link>{" "}
          [2013], our{" "}
          <Link
            className="clickLink"
            href="https://femalepressure.wordpress.com/festival2013/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            Perspectives Festival{" "}
          </Link>{" "}
          in Berlin [2013, 2015], the{" "}
          <Link
            className="clickLink"
            href="https://femalepressure.tumblr.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            VISIBILITY
          </Link>{" "}
          tumblr [2015-2019], our{" "}
          <Link
            className="clickLink"
            href="http://www.femalepressure.net/rojava.html"
          >
            #Rojava awareness & solidarity compilation
          </Link>{" "}
          [2016] and the{" "}
          <Link
            className="clickLink"
            href="https://femalepressure.wordpress.com/podcast/"
            target="_blank"
            rel="noopener noreferrer"
          >
            female:pressure podcast
          </Link>{" "}
          series [since 2018].
        </p>
        <p>You never walk alone!</p>
      </section>

      <section>
        <h2>press</h2>
        <b>
          <Link
            className="clickLink"
            href="https://femalepressure.wordpress.com/press-review/"
            target="_blank"
            rel="noopener noreferrer"
          >
            our press review
          </Link>
        </b>
        [as of 2013]
        <p>
          <Link
            className="clickLink"
            href="http://www.femalepressure.net/pictures.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            see some pictures from the archive
          </Link>
        </p>
      </section>
      <section>
        <h2>credits</h2>
        <p>
          <Link
            className="clickLink"
            href="https://www.linkedin.com/in/alexdohm/"
            target="_blank"
            rel="noopener noreferrer"
          >
            alex dohm
          </Link>
          : first concept, ux/ui design
          <br />
          <Link
            className="clickLink"
            href="https://kirchmayr.biz/"
            target="_blank"
            rel="noopener noreferrer"
          >
            andreas kirchmayr
          </Link>
          : database design, data migration
          <br />
          <Link
            className="clickLink"
            href="https://www.linkedin.com/in/daniela-putz-44b56843/"
            target="_blank"
            rel="noopener noreferrer"
          >
            datz
          </Link>
          : logo design
          <br />
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
          >
            electric indigo
          </Link>
          : general content
          <br />
          <Link
            className="clickLink"
            href="http://marinedrouan.eu/"
            target="_blank"
            rel="noopener noreferrer"
          >
            marine drouan
          </Link>
          : graphic design
          <br />
          <Link
            className="clickLink"
            href="https://www.linkedin.com/in/mihalypodobni/"
            target="_blank"
            rel="noopener noreferrer"
          >
            mihály podobni
          </Link>
          : frontend programming
          <br />
          <Link
            className="clickLink"
            href="https://sansculotte.net/"
            target="_blank"
            rel="noopener noreferrer"
          >
            sandra dollo
          </Link>
          : graphic design, ux/ui design
          <br />
          <Link
            className="clickLink"
            href="https://sansculotte.net/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ulrich berthold
          </Link>
          : backend & frontend programming
        </p>
      </section>
      <div>
        <h2>contact</h2>
        <p>info@femalepressure.net</p>
      </div>
    </div>
  )
}
