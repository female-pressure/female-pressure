import type { Route } from "next"

import Link from "next/link"
import Image from "next/image"
import { connection } from "next/server"
import { cacheLife } from "next/cache"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import FempressAnchorRedirect from "@/components/shared/FempressAnchorRedirect"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import { buildAssetUrl } from "@/lib/app"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import {
  getTopTaxonomyMetrics,
  getTopLocationMetrics,
} from "@/db/models/adminInfoModel"

import styles from "./about.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "about",
  description: "information about the female:pressure network and database",
})

async function getAboutStats() {
  "use cache"
  cacheLife("days")
  const [topTaxonomy, topLocations] = await Promise.all([
    getTopTaxonomyMetrics(),
    getTopLocationMetrics(),
  ])
  return {
    topWorkFields: topTaxonomy.top_work_fields,
    topMusicGenres: topTaxonomy.top_music_genres,
    countriesWithMostMembers: topLocations.countries_with_most_members,
    citiesWithMostMembers: topLocations.cities_with_most_members,
  }
}

export default async function AboutPage() {
  await connection()
  const [
    memberCount,
    countries,
    {
      topWorkFields,
      topMusicGenres,
      countriesWithMostMembers,
      citiesWithMostMembers,
    },
  ] = await Promise.all([
    getMemberCount(),
    getMembersPerCountry(),
    getAboutStats(),
  ])
  const countryCount = countries.length

  const numberTiles = [
    { title: "top 3 work fields", rows: topWorkFields },
    { title: "top 3 music genres", rows: topMusicGenres },
    {
      title: "countries with the most members",
      rows: countriesWithMostMembers,
    },
    { title: "cities with the most members", rows: citiesWithMostMembers },
  ]

  return (
    <>
      <ScrollToTopOnMount />
      <FempressAnchorRedirect />
      <div className="contentWidth">
        <section>
          <h1>about</h1>
          <h2>visibility</h2>
          <p>
            female:pressure is a transnational online database and network for
            marginalized gender groups in the realms of music, sound practice,
            creative technology, club culture, and the related visual arts. it
            is a publicly accessible source of information, a means of
            communication, and a tool to make visible the existence and the work
            of women, afab, transgender, transfeminine, transmasculine, intersex
            [+gender optional], genderqueer, gender nonconforming, agender
            and/or non-binary djs, musicians, composers, producers, visual
            artists, agents, journalists, and researchers. to keep this
            information useful, we regularly check all links on the site and fix
            the broken ones.
          </p>

          <p>
            founded by vienna based{" "}
            <Link
              className="clickLink"
              href="https://indigo-inc.at/"
              passHref
              target="_blank"
              rel="noopener noreferrer"
              title="https://indigo-inc.at/"
            >
              electric indigo
            </Link>{" "}
            in 1998, female:pressure started as the technological answer to an
            alleged lack of female artists in electronic music. the project
            began as a simple html list until viennese media artist{" "}
            <Link
              className="clickLink"
              href="https://www.turtlestitch.org/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.turtlestitch.org/"
            >
              andrea mayr
            </Link>{" "}
            programmed the first database in 2001. since 2022 we have been
            working on a completely overhauled and redesigned website and
            database, and in november 2026 we were finally able to launch it. it
            is an enormous leap in speed and usability: much quicker search,
            direct links to search results and member profiles, and a playful,
            interactive world map to explore our network. from 176 listed
            artists in 19 countries back in 2001, we have grown to{" "}
            <span className={styles.stat}>
              {memberCount} members in {countryCount} countries
            </span>{" "}
            today.
          </p>

          <p>
            in 2024, we received the{" "}
            <Link
              className="clickLink"
              href="https://www.keychange.eu/award-winners-2/female-pressure"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.keychange.eu/award-winners-2/female-pressure"
            >
              keychange inspiration award
            </Link>{" "}
            recognizing our impactful collaborations, enabling inclusivity on a
            global scale. while we think that the widely perceived lack of
            gender diversity is caused by a complex combination of societal
            factors, experience shows that women, non-binary, transgender and
            gender fluid people are hardly less active. in fact, their
            activities are less recognised and additionally often forgotten in
            historiography. raising visibility [and audibility] of players in
            these scenes is therefore one of our main goals.
          </p>
        </section>

        <section>
          <h2>female:pressure in numbers</h2>
          <div className={styles.numbers}>
            {numberTiles.map((tile) => (
              <article className={styles.card} key={tile.title}>
                <h3 className={styles.title}>{tile.title}</h3>
                <div className={styles.separator} />
                <div>
                  {tile.rows.map((item) => (
                    <span className={styles.row} key={item.name}>
                      {item.name}
                      {item.country && (
                        <span className={styles.detail}> - {item.country}</span>
                      )}{" "}
                      <span className={styles.count}>[{item.memberCount}]</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>vision</h2>
          <p>
            the female:pressure project is continuously growing and advancing.
            initially planned as a mere insight into the status quo, it now also
            serves an archival purpose with links to works of artists who are no
            longer active or who are sadly deceased. over the years, we
            broadened the simple focus on women in favour of an explicit
            inclusion of transgender and non-binary members. we practice an
            intersectional and anti-racist approach to our work and try to
            listen to and learn from each other on the female:pressure mailing
            list.
          </p>

          <p>
            the mailing list has been the primary medium of communication within
            the network since 2004 and about one third of the artists listed in
            the database are subscribed to it. important results of the list's
            activities are our{" "}
            <Link className="clickLink" href="/projects/facts-2024">
              facts reports
            </Link>{" "}
            [2013-2024], the{" "}
            <Link
              className="clickLink"
              href="https://femalepressure.tumblr.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://femalepressure.tumblr.com/"
            >
              visibility
            </Link>{" "}
            tumblr [2015-2019], our{" "}
            <Link className="clickLink" href="/projects/rojava">
              #rojava compilation
            </Link>{" "}
            [2016], and our{" "}
            <Link className="clickLink" href="/projects/podcast">
              female:pressure podcast
            </Link>{" "}
            [since 2018]. for more information about the network, please see our{" "}
            <Link className="clickLink" href="/faq" scroll>
              frequently asked questions
            </Link>
            .
          </p>
          <p>you never walk alone!</p>
        </section>

        <section>
          <h2>support</h2>
          <p>
            female:pressure has no legal body and the maintenance work is
            unpaid, but the running costs for hosting, mailing list, domains and
            tools have to be covered. you can help keep the project online with
            a one-time or recurring donation via{" "}
            <Link
              className="clickLink"
              href="https://liberapay.com/female_pressure"
              target="_blank"
              rel="noopener noreferrer"
              title="https://liberapay.com/female_pressure"
            >
              liberapay
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>website credits</h2>
          <p>
            <Link
              className="clickLink"
              href="https://www.linkedin.com/in/alexdohm/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.linkedin.com/in/alexdohm/"
            >
              alex dohm
            </Link>
            : first structure, ux/ui design
            <br />
            <Link
              className="clickLink"
              href="https://kirchmayr.biz/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://kirchmayr.biz/"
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
              title="https://www.linkedin.com/in/daniela-putz-44b56843/"
            >
              datz
            </Link>
            : logo design
            <br />
            <Link
              className="clickLink"
              href="https://indigo-inc.at/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://indigo-inc.at/"
            >
              electric indigo
            </Link>
            : project direction, content, coding
            <br />
            <Link
              className="clickLink"
              href="https://marinedrouan.eu/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://marinedrouan.eu/"
            >
              marine drouan
            </Link>
            : visual design
            <br />
            <Link
              className="clickLink"
              href="https://www.instagram.com/karlusus"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.instagram.com/karlusus"
            >
              max kossatz
            </Link>
            : devops, consulting
            <br />
            <Link
              className="clickLink"
              href="https://www.linkedin.com/in/mihalypodobni/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.linkedin.com/in/mihalypodobni/"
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
              title="https://sansculotte.net/"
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
              title="https://sansculotte.net/"
            >
              ulrich berthold
            </Link>
            : backend, frontend, devops
          </p>
          <p>
            source code on{" "}
            <Link
              className="clickLink"
              href="https://github.com/female-pressure/female-pressure"
              target="_blank"
              rel="noopener noreferrer"
              title="https://github.com/female-pressure/female-pressure"
            >
              github
            </Link>{" "}
            under the{" "}
            <Link
              className="clickLink"
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.gnu.org/licenses/agpl-3.0.html"
            >
              agpl-3.0
            </Link>{" "}
            license
            <br />
            geodata provided by{" "}
            <Link
              className="clickLink"
              href="https://www.geonames.org/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.geonames.org/"
            >
              geonames
            </Link>{" "}
            under a{" "}
            <Link
              className="clickLink"
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              title="creative commons attribution 4.0 international"
            >
              cc by 4.0
            </Link>{" "}
            license
            <br />
            rotating globe provided by{" "}
            <Link
              className="clickLink"
              href="https://www.amcharts.com/javascript-maps/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.amcharts.com/javascript-maps/"
            >
              amcharts 5
            </Link>
            <br />
            website hosted in the european union by{" "}
            <Link
              className="clickLink"
              href="https://www.hetzner.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.hetzner.com/"
            >
              hetzner
            </Link>
            <br />
            mailing list hosted in the european union by{" "}
            <Link
              className="clickLink"
              href="https://mailman3.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://mailman3.com/"
            >
              mailman3.com
            </Link>
          </p>
        </section>

        <section>
          <div>
            <h2>contact</h2>
            <p>
              to get in touch you can use our{" "}
              <Link
                className="clickLink"
                scroll={true}
                href={"/feedback" as Route}
              >
                feedback
              </Link>{" "}
              form or email us at{" "}
              <PublicEmail className="clickLink" {...EMAILS.info} />.
            </p>
          </div>
        </section>

        <section>
          <div>
            <h2>funded by</h2>
            <p>
              the development of this website was made possible by the
              institutions below and by the donors of our{" "}
              <Link
                className="clickLink"
                href="https://www.gofundme.com/f/femalepressure"
                target="_blank"
                rel="noopener noreferrer"
                title="https://www.gofundme.com/f/femalepressure"
              >
                crowdfunding campaign
              </Link>
              . thank you!
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "40px",
                alignItems: "center",
              }}
            >
              <Image
                src={buildAssetUrl("images/about/BMWKMS_Logo_EN.svg")}
                alt="Federal Ministry Housing, Arts, Culture, Media and Sport, Republic of Austria"
                width={167}
                height={62}
              />
              <Image
                src={buildAssetUrl("images/about/tagderclubkultur.svg")}
                alt="Tag der Klubkultur 2020"
                width={107}
                height={53}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
