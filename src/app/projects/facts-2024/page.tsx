import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { buildAssetUrl } from "@/lib/app"

import styles from "./facts-2024.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2024",
  description:
    "female:pressure FACTS 2024: the sixth edition of the study quantifying gender distribution of artists performing at electronic music festivals worldwide.",
})

export default () => {
  return (
    <div className={styles.facts2024}>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>FACTS 2024</h1>
        <Image
          src="/project-logos/2024-FACTS.svg"
          alt="FACTS 2024 logo"
          width={100}
          height={100}
          className="logoImage"
        />
      </div>
      <section>
        <figure className="figurePictures">
          <Image
            className={styles.factsCover}
            src={buildAssetUrl("images/facts2024/facts2024-cover.png")}
            alt="FACTS 2024 cover"
            width={1400}
            height={466}
            unoptimized={true}
            priority
          />
        </figure>
        <div className={styles.factsSummaryWrapper}>
          <h2>summary</h2>
          <p>
            the female:pressure FACTS study quantifies the gender distribution
            of artists performing at electronic music festivals worldwide and
            has published reports since 2013. over the past decade, FACTS has
            revealed a rise in the proportion of female acts from{" "}
            <span className={styles.factsStat}>9.2%</span> in 2012 to{" "}
            <span className={styles.factsStat}>30.0%</span> in 2023. the data on
            non-binary artists shows an increase from{" "}
            <span className={styles.factsStat}>0.4%</span> in 2017 to{" "}
            <span className={styles.factsStat}>3.3%</span> in 2023.
          </p>
          <div className={styles.factsDownloadLinks}>
            <a
              href={buildAssetUrl("pdfs/FACTS2024-femalepressure.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2024 pdf [1.4 mb]"
            >
              download low res pdf
            </a>
            <a
              href={buildAssetUrl("pdfs/FACTS2024-femalepressure-print.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2024 pdf [30 mb]"
            >
              download print resolution pdf
            </a>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingBackground}>background</h3>
            <p className={styles.factsSummaryTextBackground}>
              The female:pressure FACTS report has been a continuous project
              undertaken by volunteer members of the female:pressure network to
              quantify the gender distribution of artists performing at
              electronic music festivals worldwide. FACTS 2024 is the sixth
              edition of the report, which was first published in 2013, and
              updated in 2015, 2017, 2020, and 2022.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingMethods}>methods</h3>
            <p className={styles.factsSummaryTextMethods}>
              Data was provided by the female:pressure Trouble Makers,
              female:pressure members, and festival organizers. Gender
              proportions for each festival are assessed for female, male,
              non-binary [starting 2017], and mixed acts [group of two or more
              artists of different genders]. The number of acts are counted per
              slot of stage time. &quot;Acts&quot; include musical and visual
              artists or bands who appear on stage/on screen, as they are listed
              in the festival&apos;s program.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingResults}>results</h3>
            <p className={styles.factsSummaryTextResults}>
              We collected data for 175 festival editions [of 110 unique
              festivals] that took place in 2022 and 2023. Adding this to the
              previous data, female:pressure has collected data for 1008
              festival editions [281 unique festivals in total] from 2012 to
              2023 from 50 countries. The proportion of female acts rose from
              9.2% in 2012 to 29.8% in the current reporting period of 2022 to
              2023. In 2022/23, 2.5% of all acts surveyed were non-binary and
              6.9% were mixed in comparison to 58.4% male acts. Larger festivals
              tend to have lower proportions of female and non-binary acts.
              Publicly funded festivals and festivals with female artistic
              directors have higher proportions of female acts.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingConclusion}>conclusion</h3>
            <p className={styles.factsSummaryTextConclusion}>
              We see a slow but steady rise in female and non-binary acts in
              electronic music festivals over the past decade, comprising almost
              a third of all artists booked. However, there is also a continued
              trend of the largest festivals booking the fewest female and
              non-binary acts. Indeed, the smaller the festival the more gender
              diverse its line-up is likely to be. There is clearly still a
              significant imbalance in gender representation on electronic music
              festival stages today.
            </p>
          </div>

          <h3 className={styles.factsSummaryHeadingConclusion}>quick links</h3>
          <div className={styles.factsSectionNav}>
            <span>
              FACTS 2024 –{" "}
              <Link href="#introduction" className={styles.clickLinkFacts}>
                introduction
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#methods" className={styles.clickLinkFacts}>
                methods
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#results" className={styles.clickLinkFacts}>
                results
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#discussion" className={styles.clickLinkFacts}>
                discussion
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#action" className={styles.clickLinkFacts}>
                call to action
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#credits" className={styles.clickLinkFacts}>
                credits and provisions
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#appendices" className={styles.clickLinkFacts}>
                appendices
              </Link>
            </span>
          </div>
        </div>
      </section>
      <section>
        <div className={styles.factsInfographicGrid}>
          <div>
            <Image
              className={styles.factsInfographic}
              unoptimized={true}
              src={buildAssetUrl(
                "images/facts2024/FACTS2024-infographic-1.png"
              )}
              alt="FACTS 2024 infographic 1"
              width={1080}
              height={1080}
            />
            <p className={styles.factsFigureDescription}>
              infographic by{" "}
              <Link
                href="https://elisametz.de/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://elisametz.de/"
              >
                Elisa Metz
              </Link>
            </p>
          </div>
          <div>
            <Image
              className={styles.factsInfographic}
              unoptimized={true}
              src={buildAssetUrl(
                "images/facts2024/FACTS2024-infographic-2.png"
              )}
              alt="FACTS 2024 infographic 2"
              width={1080}
              height={1080}
            />
            <p className={styles.factsFigureDescription}>
              infographic by{" "}
              <Link
                href="https://elisametz.de/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://elisametz.de/"
              >
                Elisa Metz
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.factsChapter1}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter1.svg")}
            alt="chapter one"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="introduction">1. introduction</h2>
        <p>
          The female:pressure FACTS report is a continuous project that
          quantifies the gender distribution of artists performing at electronic
          music festivals worldwide. The study is undertaken by volunteer
          members of the female:pressure network. FACTS 2024 is the sixth
          edition of the report, which was first published in 2013 and updated
          in 2015, 2017, 2020, and 2022.
        </p>
        <p>
          The FACTS project was initiated in 2012 to address and quantify the
          lack of equal opportunity and visibility for female artists in the
          electronic music scene, with the first edition published in March
          2013. The results of FACTS 2013 indicated that barely 10% of acts at
          electronic music festivals worldwide were women, opening up an
          international discussion about the state of women&apos;s opportunities
          in electronic music.
        </p>
        <p>
          In 2015 and 2017, we updated and extended the report. Although the
          inequities within the industry had become a popular topic of debate
          since the 2013 edition, FACTS 2015 demonstrated the continued
          under-representation of women artists at electronic music festivals.
          FACTS 2017 marked a new, more thorough approach to conducting and
          presenting the study as the methods of data collection and analysis
          were more explicitly defined. The report was more comprehensive than
          previous reports [including more festivals than previously], and the
          results showed an improving situation regarding the gender balance.
          Newly introduced in FACTS 2020 were the non-binary gender category, as
          well as data on: the attendance numbers of a festival, whether or not
          it received public funding, and the gender[s] of its artistic
          director[s]. In order to quantify the response of festival organisers
          to the COVID-19 pandemic, the FACTS 2022 and 2024 editions also
          collected data on how the festival was presented [onsite, online, or
          hybrid].
        </p>
        <p>
          Over the course of 2022 and 2023 our team reached out to all of the
          festivals included in the study, inviting festival organisers to
          participate by submitting their data. We always appreciate having
          organisers respond to our call, as it reduces the amount of data that
          we need to collect ourselves. However, we have seen a gradual decline
          in responses over the past three editions: For FACTS 2024, 22 festival
          organisers responded to our call for data, while 28 festival
          organisers submitted gender data for FACTS 2022, and 30 submitted data
          for the FACTS 2020 edition. It is unclear what has caused this decline
          in responses from festival organisers.
        </p>
        <p>
          By observing how slowly the percentage of female and non-binary
          artists has increased over the past decade of FACTS surveys, we see
          the extent to which inequality is a systemic issue. Structural sexism
          perpetuates inequality by creating barriers and disincentives for
          artists of marginalized genders, limiting success in the arts to the
          status quo. While this phenomenon is receiving more media coverage
          today, we believe that measuring trends through the FACTS study is
          necessary to understand developments in the electronic music industry
          and to hold decision-makers accountable.
        </p>
        <p>
          In adding the{" "}
          <Link
            href="https://en.wikipedia.org/wiki/Non-binary_gender"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://en.wikipedia.org/wiki/Non-binary_gender"
          >
            non-binary
          </Link>{" "}
          category to the 2020 edition of the study, we confronted an important
          question in our data collection process: How should we address
          systemic bias in a direct manner without inadvertently reinforcing the
          reductive language commonly used? We had many discussions regarding
          the use of the terms &quot;female,&quot; &quot;non-binary,&quot; and
          &quot;male,&quot; delving into the meanings that societies place upon
          these terms, and whether it was useful at all to categorize artists
          this way. Ultimately, we adopted these three terms, despite being an
          organization that recognizes many more genders beyond these
          categories, because the industry as a whole generally does not. To
          address the industry&apos;s inequality, therefore, necessitates the
          use of the language of the industry.
        </p>
        <p>
          The FACTS project, like the female:pressure network, is the result of
          grassroots activism, conducted independently from any organization and
          without external funding. The 2024 edition of the report was
          undertaken by a small group of core volunteers, nicknamed the
          &quot;Trouble Makers,&quot; with the aid of 16 helpers.
        </p>
        <p>
          FACTS is a completely volunteer-run project, which means it is not
          beholden to any governmental agency, grant-awarding institution, or
          company with regard to the scope of the project. The project receives
          no institutional support or funding. In recent years FACTS has
          suffered from a decline in volunteers. The current core team of
          Trouble Makers, who have undertaken the many tasks necessary for FACTS
          to exist over the past several years, have all experienced life
          changes that have required them to minimise the amount of time
          dedicated to the project, or, in some cases, to stop working on the
          project altogether. Efforts to find a new team of Trouble Makers have
          so far been unsuccessful. Until/unless such volunteers come forward to
          take over, FACTS will likely be put on indefinite hiatus. The good
          news is that if such people do come forward, the Trouble Makers have
          compiled extensive documentation of procedures and methodology that a
          new team of TMs could use to continue the work.
        </p>
      </section>

      <section className={styles.factsChapter2}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter2.svg")}
            alt="chapter two"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="methods">2. methods</h2>

        <h3 className={styles.factsSubheadingMethods}>aims and objectives</h3>
        <p>
          The aim of the present study was to assess the gender distribution
          among artists performing at electronic music festivals around the
          world. Gender proportions are assessed for female, male, non-binary,
          and mixed acts [non-binary only for data starting in 2017].
        </p>

        <p>Specifically, we wanted to assess:</p>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
        >
          <li>
            gender proportions among artists performing at electronic music
            festivals taking place in the years 2022 and 2023,
          </li>
          <li>trends in gender proportions from 2012 to 2023,</li>
          <li>
            differences in these gender proportions for regions, countries, and
            other festival characteristics.
          </li>
        </ul>

        <h3 className={styles.factsSubheadingMethods}>data collection</h3>
        <p>
          Data was collected for countries worldwide with no restrictions. We
          used a standardised online form to collect sets of data for each
          festival edition. The survey&apos;s focus is on electronic music
          festivals. The Trouble Makers assembled the list of festivals from
          previous FACTS reports, lists of electronic music festivals found
          online, and suggestions from the female:pressure network and the
          general public. Festivals were included if they featured a mainly
          electronic music program. Once a festival was included, all acts were
          counted regardless of their musical genre.
        </p>
        <p>
          Additionally, artists&apos; names were collected in June and December
          2023 using Python libraries Requests and BeautifulSoup. We utilized a
          list of Resident Advisor event URLs to retrieve raw event data through
          the Requests library, subsequently parsing it with Beautiful Soup.
          Data cleaning involved basic Python text cleaning methods and regular
          expressions. The final dataset comprised individual tables for each
          event, featuring one row for each artist or b2b act, along with
          essential event details [name, year, city, country, event URL, custom
          event ID]. Additionally, Resident Advisor artist links were included
          if available. This data collection process was supported by a
          Berlin-based feminist data scientist. These data sets [one per
          festival] were then further used to assess the gender of the artists
          manually.
        </p>
        <p>For each festival, the following data were collected:</p>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
        >
          <li>name of festival</li>
          <li>world region</li>
          <li>country</li>
          <li>city [starting in 2017]</li>
          <li>year</li>
          <li>number of female acts in the line-up</li>
          <li>number of male acts in the line-up</li>
          <li>number of non-binary acts in the line-up [starting in 2017]</li>
          <li>
            number of mixed acts in the line-up [two or more genders in one time
            slot]
          </li>
          <li>
            number of unidentified acts in the line-up [gender unknown /
            non-determinable]
          </li>
          <li>whether public funding was received [starting in 2017]</li>
          <li>number of attendees [starting in 2017]</li>
          <li>gender of artistic directors [starting in 2017]</li>
          <li>
            how the festival was presented: onsite, online, or hybrid [starting
            in 2020]
          </li>
        </ul>
        <p>
          The number of acts were counted per slot of stage time. For example:
          Dasha Rush and Donato Dozzy back-to-back DJ set: categorised as one
          mixed act. Electric Indigo & Thomas Wagensommerer a/v set: categorised
          as one mixed act. Justine Perry & Paula Koski live: categorised as one
          female act. &quot;Acts&quot; include musical and visual artists or
          bands who appear on stage/on screen, as they are listed in the
          festival&apos;s program. We did not count installations, film
          screenings, or conference programs.
        </p>
        <p>
          For the purpose of this study, gender data is distinguished and
          collected as female [persons using the pronouns she/her], non-binary
          [persons using the pronouns they/them, or other combinations], and
          male [persons using the pronouns he/him]. Transgender artists are
          categorised according to the gender pronouns used in artist bios,
          social media, etc. We used publicly available biographical data about
          the artists to determine what pronouns they used, either by visiting
          their websites and/or social media pages, or by searching for articles
          about the artist. Cis-male artists with female aliases/monikers were
          categorised as male artists if they use the pronouns he/him. In cases
          where an artist&apos;s pronouns or identity could not be found, the
          artist was categorised as &quot;unidentified.&quot;
        </p>
        <p>
          Data was provided by the Trouble Makers, female:pressure members, and
          festival organisers. Festival organisers were emailed standardised
          letters over the course of two years explaining the background and the
          purpose of the study along with an invitation to enter their festival
          data into a short online form. To reduce data entry errors, we
          verified as much as possible the newly collected data [2022 to 2023]
          with a second or third data count. A margin of tolerance was set at 5%
          of the mean total number of acts per festival edition. The difference
          between the first and second count for each gender category should be
          equal to or less than the tolerance margin, otherwise a third [final]
          count was done by an experienced group member.
        </p>

        <h3 className={styles.factsSubheadingMethods}>data analysis</h3>
        <p>
          Data was analyzed descriptively. Female, male, non-binary, mixed, and
          unidentified gender proportions are presented numerically and
          graphically: overall, by year, by country, by region, and by other
          festival characteristics. In addition, trends over time for specific
          festivals [with data for several time points] are presented. Mean
          [i.e. average] percentages are calculated by adding the number of acts
          for the specific gender divided by the total number of acts [times
          100] for each festival. Due to rounding, numbers presented throughout
          this document may not precisely add up to 100%.
        </p>
        <p>
          Festivals were also categorized and analyzed by the total number of
          acts. To see if gender proportions vary with the size of the festival,
          we categorized festivals into three groups: small [up to 25 acts],
          medium [26 to 50 acts], and large [more than 50 acts], as well as into
          five more refined groups: very small [less than 20 acts], small [20 to
          29 acts], medium [30 to 45 acts], large [46 to 90 acts], and very
          large [more than 90 acts].
        </p>
        <p>
          For data from 2017 onwards, gender proportions were analysed by
          characteristics: whether public funding was received, the audience
          size [attendance numbers], and the gender of the festival&apos;s
          artistic directors. For data from 2020 onwards, gender proportions are
          presented according to how the festivals were performed [onsite,
          online, or hybrid].
        </p>
      </section>

      <section className={styles.factsChapter3}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter3.svg")}
            alt="chapter three"
            width={1200}
            height={1967}
          />
        </figure>
        <h2 id="results">3. results</h2>

        <h3 className={styles.factsSubheadingResults}>
          number of festivals and festival type
        </h3>
        <p>
          In this edition of the study, we collected data for 175 festival
          editions [of 110 different festivals] from 2022 to 2023. This includes
          103 festival editions in 2022 and 72 in 2023. Adding this to the
          previous data, female:pressure has collected data for 1008 festival
          editions [281 festivals] from 2012 to 2023.
        </p>
        <p className={styles.factsTableDescription}>
          table 1. number of festivals [n, %] by year
        </p>
        <Image
          className={styles.factsTableImageThird}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/table1.svg")}
          alt="table 1: number of festivals by year"
          width={500}
          height={636}
        />

        <p>
          The dimensions of the FACTS reports grew over time. In the first
          report [2013], 3,970 artists from 53 festivals were included, while in
          the 2015 report 2,096 artists from 44 festivals were included.
          Starting in 2017, new artists and festivals were added to the previous
          data. For the current report [2024], we added 11,353 artists from 175
          new festival editions to obtain a total of 56,457 artists from 1008
          festival editions.
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure1-1.png")}
          alt="figure 1.1: growth of the reports - festivals"
          width={1200}
          height={800}
        />
        <p className={styles.factsFigureDescription}>
          figure 1.1 growth of the reports by number of festivals
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure1-2.png")}
          alt="figure 1.2: growth of the reports - festival editions"
          width={1200}
          height={743}
        />
        <p className={styles.factsFigureDescription}>
          figure 1.2 growth of the reports by number of festival editions
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure1-3.png")}
          alt="figure 1.3: growth of the reports - artists"
          width={1200}
          height={800}
        />
        <p className={styles.factsFigureDescription}>
          figure 1.3 growth of the reports by number of artists
        </p>

        <p>
          For 2022 to 2023, festivals from 35 countries were included with 126
          [72.0%] festival editions from Europe and 25 [14.3%] from North
          America. The 24 [13.7%] remaining festival editions were from other
          regions. For 2012 to 2023, festivals from 50 countries were included.
          Data for 110 festivals were collected for only one time point, while
          data for 34 festivals were collected at two time points [i.e. two
          yearly editions]. For 137 festivals, data are available for 3 or more
          years between 2012 and 2023, including 4 festivals with data for 11
          years.
        </p>

        <p className={styles.factsTableDescription}>
          table 2. number of festivals with amount of editions counted [n, %]
        </p>
        <Image
          className={styles.factsTableImageThird}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/table2.svg")}
          alt="table 2: number of festivals by amount of editions"
          width={500}
          height={608}
        />

        <p>
          For the years 2022 and 2023, we categorized festival editions as
          either online [no in-person events], onsite [all events take place
          in-person], or hybrid [a mixture of online and in-person events]. The
          majority of festival editions [85.7%] took place onsite [Table 3].
          Compared with FACTS 2022, which included 17.6% online editions, only
          3.4% of festival editions took place exclusively online in 2022/23.
        </p>

        <p className={styles.factsTableDescription}>
          table 3. type of festival [n, %] [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImageThird}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/table3.svg")}
          alt="table 3: type of festival [2020-2021]"
          width={500}
          height={296}
        />

        <p>
          Overall, the mean [i. e., average] festival size was 56 acts with a
          minimum of 2 and a maximum of 726 acts per festival. In total, 56,457
          acts are included [2012 to 2023]. For the current period of 2022 to
          2023, festivals have a mean of 64.9 acts [minimum of 6, maximum of
          458] and a total of 11,353 acts. During the pandemic years, the number
          of acts was significantly reduced.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure2.png")}
          alt="figure 2: mean festival size over time"
          width={1200}
          height={702}
        />
        <p className={styles.factsFigureDescription}>
          figure 2. mean festival size in number of acts over time [2012 to
          2023]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions of festival acts
        </h3>
        <p>
          For the period from 2012 to 2023,{" "}
          <span className={styles.factsStat}>20.9%</span> of all acts are
          female, while <span className={styles.factsStat}>69.3%</span> are
          male, <span className={styles.factsStat}>7.1%</span> are mixed acts,{" "}
          <span className={styles.factsStat}>1.3%</span> are non-binary acts
          [starting from 2017], and{" "}
          <span className={styles.factsStat}>1.9%</span> are unidentified. For
          the newly collected data for festivals from 2022 to 2023, there are{" "}
          <span className={styles.factsStat}>29.8%</span> female acts,{" "}
          <span className={styles.factsStat}>2.5%</span> non-binary acts,{" "}
          <span className={styles.factsStat}>58.4%</span> male acts,{" "}
          <span className={styles.factsStat}>6.9%</span> mixed, and{" "}
          <span className={styles.factsStat}>2.3%</span> unidentified acts.
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure3-1.svg")}
          alt="figure 3.1: gender proportions of festival acts 2012-2023"
          width={1360}
          height={910}
        />
        <p className={styles.factsFigureDescription}>
          figure 3.1. gender proportions of festival acts 2012-2023
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure3-2.svg")}
          alt="figure 3.2: gender proportions of festival acts 2022-2023"
          width={1360}
          height={910}
        />
        <p className={styles.factsFigureDescription}>
          figure 3.2. gender proportions of festival acts 2022-2023
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions over time
        </h3>
        <p>
          From 2012 to 2023, there is an increase in the number of female
          artists and a decrease in the number of male artists.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure4.png")}
          alt="figure 4: female acts in % over time"
          width={1255}
          height={487}
        />
        <p className={styles.factsFigureDescription}>
          figure 4. female acts in % over time [2012 to 2023]
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure5.png")}
          alt="figure 5: female, male, non-binary, and mixed acts over time"
          width={1255}
          height={640}
        />
        <p className={styles.factsFigureDescription}>
          figure 5. female, male, non-binary, and mixed acts in % over time
          [2012 to 2023]
        </p>

        <p>
          Table 4 shows the proportions of female, male, non-binary, mixed, and
          unidentified acts for each year from 2012 to 2023.
        </p>

        <p className={styles.factsTableDescription}>
          table 4. female, male, non-binary, mixed, and unidentified acts in %
          over time
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table4.svg")}
          alt="table 4: gender proportions over time"
          width={1200}
          height={715}
        />

        <p>
          For festivals with data for 10 or 11 years, we assessed changes over
          time per festival. Figure 6 shows the percentage of female acts for
          each festival. Results for all festivals by year are shown in Appendix
          1.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure6.png")}
          alt="figure 6: female acts for festivals with 10 or 11 years of data"
          width={1200}
          height={810}
        />
        <p className={styles.factsFigureDescription}>
          figure 6. female acts in % for festivals with data for 10 or 11 years
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions for different regions
        </h3>
        <p>
          Comparing festivals across regions from 2022 to 2023, there were 31.3%
          female acts at European festivals and 25.9% female acts at North
          American festivals.
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          src={buildAssetUrl("images/facts2024/figure7-1.svg")}
          alt="figure 7.1: gender proportions for European festivals"
          width={1230}
          height={910}
        />
        <p className={styles.factsFigureDescription}>
          figure 7.1. gender proportions for European festivals [2022 to 2023]
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          src={buildAssetUrl("images/facts2024/figure7-2.svg")}
          alt="figure 7.2: gender proportions for North American festivals"
          width={1230}
          height={910}
        />
        <p className={styles.factsFigureDescription}>
          figure 7.2. gender proportions for North American festivals [2022 to
          2023]
        </p>

        <p>
          In addition, we analyzed the proportions of female acts for European
          and North American festivals over time.
        </p>

        <Image
          className={styles.factsFigureImageFull}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure8.png")}
          alt="figure 8: female proportions for European and North American festivals over time"
          width={1235}
          height={487}
        />
        <p className={styles.factsFigureDescription}>
          figure 8. female proportions for European and North American festivals
          in % over time [2012 to 2023]
        </p>

        <p className={styles.factsTableDescription}>
          table 5. gender proportions for all regions [2022 to 2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table5.svg")}
          alt="table 5: gender proportions for all regions"
          width={1200}
          height={540}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by country
        </h3>
        <p>
          Gender proportions are quite different when comparing across countries
          [comparing only countries with ten or more festivals]. For example,
          from 2012 to 2023, festivals in Portugal, Mexico, and Russia have the
          lowest percentages of female acts [less than 13%] while festivals in
          Slovenia and Sweden have the highest percentage [over 36%]. Table 6
          shows the proportions of female, non-binary, male, mixed, and
          unidentified acts by country for 2012 to 2023 [only for countries with
          ten or more festivals, ranked by proportion of female acts].
        </p>

        <p className={styles.factsTableDescription}>
          table 6. gender proportion of acts by country [2012 to 2023], for
          countries with ten or more festivals
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table6.svg")}
          alt="table 6: gender proportions by country 2012-2023"
          width={1200}
          height={1270}
        />

        <p>
          In the current counting period from 2020 to 2021 we did not have as
          many countries with ten or more festival editions as in previous
          counting periods. Table 7 shows the proportions of female, non-binary,
          male, mixed, and unidentified acts by country [again only for
          countries with ten or more festival editions].
        </p>

        <p className={styles.factsTableDescription}>
          table 7. gender proportion of acts by country [2022 to 2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table7.svg")}
          alt="table 7: gender proportions by country 2022-2023"
          width={1200}
          height={340}
        />

        <p>
          We also analyzed the proportions of female acts over time for the
          countries with data for the most festival editions: Austria, France,
          Spain, UK, USA [Figure 9]. Results for all countries are shown in
          Appendix 2 and results for all countries and respective festivals are
          shown in Appendix 3.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure9.png")}
          alt="figure 9: female proportions for selected countries over time"
          width={1200}
          height={585}
        />
        <p className={styles.factsFigureDescription}>
          figure 9. female proportions for selected countries in % over time
          [2012 to 2023]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by size of line-up
        </h3>
        <p>
          To assess if gender proportions vary with the size of the current
          festival program, the number of total acts was used to categorise
          festivals into three groups [Figure 10, top], as well as into five
          more refined groups [Figure 10, bottom]. In general, the smaller a
          festival line-up, the higher the percentage of female acts.
          Conversely, larger festivals tend to have higher percentages of male
          acts. Results for all festivals from 2012 to 2023 by size of line-ups
          are shown in Appendix 4.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure10-1.png")}
          alt="figure 10.1: gender proportions by festival size in 3 categories"
          width={1200}
          height={596}
        />
        <p className={styles.factsFigureDescription}>
          figure 10.1. female, male, non-binary and mixed acts by festival size
          in three categories [2022 to 2023]
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/figure10-2.png")}
          alt="figure 10.2: gender proportions by festival size in 5 categories"
          width={1200}
          height={622}
        />
        <p className={styles.factsFigureDescription}>
          figure 10.2. female, male, non-binary and mixed acts by festival size
          in five categories [2022 to 2023]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by audience size
        </h3>
        <p>
          In addition to categorising festivals by the number of acts, we used
          the approximate number of visitors [attendance] to classify festivals
          according to size. Table 8 shows gender proportions by the number of
          visitors for festivals taking place in 2022 and 2023. As we saw in the
          comparison of festival size by line-up, similarly, festivals with
          larger audience sizes also have higher proportions of male acts.
        </p>

        <p className={styles.factsTableDescription}>
          table 8. gender proportions by audience size [attendance] [2022 to
          2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table8.svg")}
          alt="table 8: gender proportions by audience size"
          width={1200}
          height={365}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by gender of curators
        </h3>
        <p>
          To assess an association between the gender of a festival&apos;s
          artistic directors and the gender of the performing acts, Table 9
          shows data for 2022 to 2023. The proportion of female acts is highest
          for festivals with an all female team [62.7%], while festivals with an
          all male team only have 27.0% female acts. The proportion of
          non-binary acts is also highest for festivals with an all female team
          [6.7%]. Notably, for 94 out of 175 festival editions that we counted
          for 2022 and 2023 we could not find information on who curated the
          line-ups. More transparency from electronic music festival organizers
          about who is curating their line-ups would be beneficial.
        </p>

        <p className={styles.factsTableDescription}>
          table 9. gender proportions by the gender of festival&apos;s artistic
          directors [2022 to 2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table9.svg")}
          alt="table 9: gender proportions by gender of artistic directors"
          width={1200}
          height={284}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by funding
        </h3>
        <p>
          We also assessed whether gender proportions differ when festivals
          receive public funding. Table 10 shows data for 2022 to 2023. For
          festivals with public funding the percentage of female acts is 34.6%,
          while for festivals with no public funding the percentage of female
          acts is 28.0%. Again, for 61 out of 175 of festival editions [2022 and
          2023] we could not determine whether public funding was used; more
          transparency on how festivals are funded would also be beneficial.
        </p>

        <p className={styles.factsTableDescription}>
          table 10. gender proportions by public funding [2022 to 2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table10.svg")}
          alt="table 10: gender proportions by public funding"
          width={1200}
          height={242}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by presentation type
        </h3>
        <p>
          In 2022 and 2023 only a few festivals were held online or hybrid. The
          percentage of female acts from 2022 to 2023 was fairly similar for
          online, onsite, or hybrid events [28.5% – 32.8%].
        </p>

        <p className={styles.factsTableDescription}>
          table 11. gender proportions by festival type [2022 to 2023]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2024/table11.svg")}
          alt="table 11: gender proportions by festival type"
          width={1200}
          height={282}
        />

        <h3 className={styles.factsSubheadingResults}>
          top 10 festivals with the highest proportions of female acts
        </h3>

        <p>
          For the years 2022 and 2023, we assessed the festivals with the
          highest proportion of female acts and ranked them. This was only done
          for festivals with 20 or more acts. Results for the ten highest
          ranking festivals are shown in Tables 12 and 13. Results for all
          festivals are shown in Appendix 5.
        </p>

        <p className={styles.factsTableDescription}>
          table 12. top ten festivals by female proportion in 2022 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2024/table12.svg")}
          alt="table 12: top ten festivals by female proportion in 2022"
          width={1200}
          height={372}
        />

        <p className={styles.factsTableDescription}>
          table 13. top ten festivals by female proportion in 2023 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2024/table13.svg")}
          alt="table 13: top ten festivals by female proportion in 2023"
          width={1200}
          height={372}
        />

        <h3 className={styles.factsSubheadingResults}>
          top 10 festivals with the highest proportions of male acts
        </h3>

        <p>
          Similarly, we assessed the festivals with the highest proportion of
          male acts [for festivals with 20 or more acts only]. Results for the
          ten highest ranking festivals are shown in Tables 14 and 15. Results
          for all festivals are shown in Appendix 6.
        </p>

        <p className={styles.factsTableDescription}>
          table 14. top ten festivals by male proportion in 2022 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2024/table14.svg")}
          alt="table 14: top ten festivals by male proportion in 2022"
          width={1200}
          height={372}
        />

        <p className={styles.factsTableDescription}>
          table 15. top ten festivals by male proportion in 2023 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2024/table15.svg")}
          alt="table 15: top ten festivals by male proportion in 2023"
          width={1200}
          height={396}
        />
      </section>

      <section className={styles.factsChapter4}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter4.svg")}
            alt="chapter four"
            width={1200}
            height={1967}
          />
        </figure>
        <h2 id="discussion">4. discussion</h2>

        <h3 className={styles.factsSubheadingDiscussion}>
          summary of the results and conclusion
        </h3>
        <p>
          In our present study assessing festival acts from 2022 to 2023, we
          found that <span className={styles.factsStat}>29.8%</span> of all acts
          were female, <span className={styles.factsStat}>58.4%</span> were
          male, <span className={styles.factsStat}>2.5%</span> were non-binary,
          and <span className={styles.factsStat}>6.9%</span> were mixed. The
          proportion of female acts overall rose from 9.2% in 2012 to 29.8% in
          the 2022 to 2023 counting period. We see a steady rise in female acts
          in electronic music festivals over the past ten years. However,
          currently only 29.8% of all acts are female in comparison to 58.4%
          male acts.
        </p>

        <h3 className={styles.factsSubheadingDiscussion}>
          comparison with other studies
        </h3>
        <p>
          <Link
            href="https://www.wikidata.org/wiki/User:PAC2/Gender_diversity"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.wikidata.org/wiki/User:PAC2/Gender_diversity"
          >
            gender diversity in Wikipedia articles
          </Link>{" "}
          [ongoing]
          <br />
          This is a project that measures the gender diversity of the authors
          cited in Wikipedia articles. Its aims and methods are similar to those
          of FACTS in that it examines the list of citations in a Wikipedia
          article [its &quot;line-up&quot;], associates a gender with the
          author[s] [&quot;artist&quot;] of each citation, and then visualizes
          the gender statistics graphically.
        </p>
        <p>
          <Link
            href="https://www.bookmorewomen.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.bookmorewomen.com/about"
          >
            #bookmorewomen
          </Link>{" "}
          [ongoing]
          <br />
          The goal of the initiative #bookmorewomen is to provide a visual
          representation of the gender imbalance of artists performing at music
          festivals by removing male artists from line-up posters. Any band,
          group, or solo artist who is or features at least one woman or
          nonbinary musician as an &quot;official&quot; permanent member remains
          on the poster. Book More Women was created in 2018; since then, over
          375 festival line-ups in the US have been researched. In 2023, the
          results show that all-male acts made up 60 percent of major US music
          festival line-ups. Starting in 2024 each individual
          &quot;official&quot; musician of an act will be sorted into three
          groups: women, non-binary [may include gender-queer, agender, gender
          fluid, and other identities], and men.
        </p>
        <p>
          The Book More Women website provides a{" "}
          <Link
            href="https://www.bookmorewomen.com/organizations"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.bookmorewomen.com/organizations"
          >
            helpful list of organizations
          </Link>{" "}
          who are fighting for equality and championing women in music.
        </p>
        <p>
          <Link
            href="https://www.midiaresearch.com/reports/be-the-change-gender-equity-in-music"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.midiaresearch.com/reports/be-the-change-gender-equity-in-music"
          >
            BE THE CHANGE: Gender Euqity in Music
          </Link>{" "}
          [2023]
          <br />
          Amongst other findings, this 2023 study by Believe and TuneCore in
          collaboration with Luminate shows that there is a &quot;perception
          gap&quot;; less than 60 percent of the 1656 artists and industry
          professionals who took part in the survey believe gender
          discrimination is a major issue in the industry. When taking the
          gender of the respondents into account women and non-binary artists
          and professionals are more likely to see gender discrimination as a
          problem compared to male individuals. The report also points out that
          &quot;gender discrimination is disproportionately experienced by women
          and gender expansive individuals. Women are +25% more likely to report
          being told that their gender is not a good fit for a job. Non-binary
          individuals are +200% and transgender individuals are +250% more
          likely to report being told the same&quot;.
        </p>
        <p>
          <Link
            href="https://data.europa.eu/doi/10.2766/46315"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://data.europa.eu/doi/10.2766/46315"
          >
            Open Method for Coordination
          </Link>{" "}
          [2023]
          <br />
          The OMC [Open Method for Coordination] working group of EU member
          states experts in the field of the arts, culture and creative sector
          published a work plan for culture [2019-2022] based on information and
          data from a survey. The survey focuses on the status and working
          conditions of artists and cultural and creative professionals. The
          results show among other things that one of the areas and points for
          action is fair practice. Besides precariousness as a key issue in the
          context of fair practices for those artists and professionals the
          report also refers to power dynamics that leave artists in a weak
          negotiating position. To address unfair practices the report calls for
          fair opportunity, equality and diversity and fair representation. The
          results and assumptions of the OMC with regard to unfair practices is
          in line with our results over the years in the context of gender
          misrepresentation at electronic music festivals. There is an
          improvement in the representation of female artists but a lot more has
          to be done to realize fair practices towards equality and diversity.
        </p>
        <p>
          <Link
            href="https://www.keychange.eu/s/Keychange-Pledge-2018-2022-Research-Report-Erasmus-University-of-Rotterdamdocx.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.keychange.eu/s/Keychange-Pledge-2018-2022-Research-Report-Erasmus-University-of-Rotterdamdocx.pdf"
          >
            Keychange Pledge Research Report
          </Link>{" "}
          [2022]
          <br />
          The Keychange Pledge Research Report shows, among other things, that
          almost 200 signatories of the Keychange Pledge focus on balancing
          50/50 gender representation in programming and bookings, staff and
          leadership positions, representatives, educators, content,
          participants and audience and partners. But if you look at the numbers
          of those signatories who provided data the gender balance achievement
          increased by approximately 25 percent [from 2,7% in 2018 to 28,5% in
          2018] but overall, the gender balance is only 28,5 percent in 2021.
        </p>
        <p>
          <Link
            href="https://cdn-p.smehost.net/sites/005297e5d91d4996984e966fac4389ea/wp-content/uploads/2025/09/progressing_gender_representation_report_the_jaguar_foundation_final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://cdn-p.smehost.net/sites/005297e5d91d4996984e966fac4389ea/wp-content/uploads/2025/09/progressing_gender_representation_report_the_jaguar_foundation_final.pdf"
          >
            Progressing Gender Representation In UK Dance Music
          </Link>{" "}
          [2022]
          <br />
          The 2022 report Progressing Gender Representation In UK Dance Music
          was commissioned by The Jaguar Foundation with financial support from
          the Sony Music UK Social Justice Fund. The report presents findings
          based on both quantitative analysis and qualitative analysis.
          Quantitative analysis was undertaken to identify gender percentages of
          event line-ups, radio airplay, Spotify playlists, charts, and
          employment in the music industry using Chartmetric&apos;s pronoun and
          gender dataset. Qualitative analysis was based on interviews and
          discussions with artists and industry stakeholders. Like FACTS their
          findings indicate a gradual increase in non-male representation over
          time in line-ups, but they also point to the staying power of an
          industry &quo;boy&apos;s club&quot; in the live music scene.
        </p>

        <p>
          <Link
            href="https://eprints.leedsbeckett.ac.uk/id/eprint/7251/1/DoingGenderInCriticalEventStudiesADualAgendaForResearchAM-DASHPER.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://eprints.leedsbeckett.ac.uk/id/eprint/7251/1/DoingGenderInCriticalEventStudiesADualAgendaForResearchAM-DASHPER.pdf"
          >
            Doing gender in Event and Festival Management
          </Link>{" "}
          [2020]
          <br />A research project [conceptual discussion] in the field of
          critical gender studies and events studies from 2020 with the aim to
          adopt a feminist and intersectional perspective for events
          environments and to change the dominant heteronormative and
          patriarchal power structures and practices points out that it is
          important to incorporate &quot;feminist and/or gender-aware
          frameworks&quot; within the research about event management and
          improve praxis in the field. Katherine Daspher and Rebecca Finkel
          point out that events can be perceived as gendered spaces and
          practices, in which women and minorities experience prejudice and
          marginalization. To improve the events culture with regards to gender
          equality the authors suggest that &quot;the professional event
          manager&quot; has to have a well-developed sense of ethics and
          professional responsibility which includes gender-aware perspectives
          and inclusive practices for festivals and events. They conclude that
          &quot;more widespread critical engagement with inequalities in
          festivals and events contexts is needed to build legitimacy and
          improve both scholarship and praxis&quot; and that it is important to
          research and understand the ways &quot;in which events-related gender,
          equality, and diversity policies have an impact on people and
          places&quot;.
        </p>

        <h3 className={styles.factsSubheadingDiscussion}>
          strengths and limitations of the survey
        </h3>
        <p>
          Categorising festival line-up slots by gender is not as simple as it
          may seem, so we developed guidelines for counting as accurately and
          consistently as possible. Nonetheless, some not-so-easy-to- answer
          questions inevitably arise. For example: How should we count a slot
          that is announced under a single, easy to identify artist name who
          actually performed with other musicians, singers, or visual artists
          with different genders who are not listed in the line-up?
          Additionally, even if you were present at the performance, you may not
          have seen everybody on stage. How does one ensure accuracy in these
          instances? Such questions often depend upon insider accounts, leading
          to varying results for the same festival edition.
        </p>
        <p>
          Another very frequent phenomenon is the presence of different
          information about the same festival edition in different media
          sources. For instance, a festival&apos;s Resident Advisor page often
          lists a different number of acts than the Facebook event. In addition,
          programs are frequently updated as plans change, thus various versions
          can be found online. Quite a few websites or single web pages
          disappear, or substantially change over time, making it difficult to
          find the line-up in instances where initial gender counts were
          submitted a year or two ago.
        </p>
        <p>
          On the other hand, it is a huge benefit to have many helpers who are
          directly involved in local music communities, and therefore can
          supplement online research with first-hand knowledge. With twelve
          years of data collection, we have a better look at trends over time,
          and have a significant advantage over studies initiated more recently.
        </p>
        <p>
          Because of the reduction in volunteer hours, we were not able to
          conduct as much data verification as we would have liked. Our
          volunteers provided two independent counts of 11% of the festival
          editions but we were only able to verify 2% of those for the current
          study. For comparison, we were able to verify 34% of festival editions
          for FACTS 2022.
        </p>
        <p>
          When counts could not be verified we prioritized data provided by
          festival organisers, assuming it to be more accurate than our own
          counts. We assume that any potential errors in counting festival acts
          are random rather than systematic. Thus, errors should not
          systematically bias the results in any one direction, but instead even
          each other out.
        </p>
        <p>
          We counted the number of acts for each festival, not the number of
          persons on stage. Assuming no systematic gender difference in the
          number of persons in female, non-binary, and male acts, the analysis
          would yield similar gender proportions if acts or persons are counted.
          Whether this assumption holds for electronic music is unclear.
          Collecting data about the number of persons and not the number of acts
          [as we did] might lead to different results.
        </p>
        <p>
          Assessing the categories of attendance, curators, and public funding
          is extremely difficult without the help of the festival organisers.
          The publicly available information about these categories is very
          limited. Most festivals do not disclose the names of their artistic
          direction team. This again illustrates the importance of communication
          with festival organisers. We believe that by involving curators and
          organisers, we can raise awareness and foster reflection about
          festival curation. In general, we often face a lack of transparency
          that limits gathering and analyzing data, as well as our ability to
          catalyse positive action to make the electronic music industry more
          representative.
        </p>
        <p>
          Selection bias is probably one of the most significant causes for
          possible distortion of the results. For example, organisers of
          festivals with a higher number of female acts might be more willing to
          take part in the study, leading to an overestimation of female acts
          overall. Remedying this bias by counting all electronic music
          festivals in existence is unfortunately not achievable. In addition,
          publicly available data for festivals in some countries or regions are
          sparse and thus not representative.
        </p>
        <p>
          One reason that we are interested in ascertaining whether a festival
          received public funding is to see if there is any relationship between
          public funding and the number of female and non-binary artists on the
          line-up. For example, the{" "}
          <Link
            href="https://www.musicboard-berlin.de/en/funding/festival-funding/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.musicboard-berlin.de/en/funding/festival-funding/"
          >
            Musicboard Berlin
          </Link>{" "}
          conditions festival funding on the following: &quot;…ensure the
          participation of at least 50 percent female, non-binary, and queer
          artists.&quot; We do not assume all institutional public funding has
          such requirements, but there are indications in our data that publicly
          funded festivals have higher proportions of female acts.
        </p>
      </section>

      <section className={styles.factsChapter5}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter5.svg")}
            alt="chapter five"
            width={1200}
            height={1967}
          />
        </figure>
        <h2 id="action">5. call to action</h2>
        <p>
          Despite the rise in gender diversity at electronic music festivals
          over the past decade, the proportion of female and non-binary acts is
          still significantly lower than that of male acts. We would thus like
          to share some suggestions from our own experience and that of many
          friends and colleagues to help improve the gender diversity among
          music festivals.
        </p>
        <p>
          In addition to presenting gender data, we also wish to promote
          improvements for the future and suggest actions for festival
          organizers, artists, journalists, policy advocacy groups and
          politicians, and festival attendees. These lists comprise actions
          suggested by the Trouble Makers as well as members of the larger
          female:pressure community.
        </p>

        <h3 className={styles.factsSubheadingAction}>
          points of action for festival organizers
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--action"]}`}
        >
          <li>
            Members of majority groups should actively show solidarity with
            minorities in the field; see, for example, the{" "}
            <Link
              href="https://recordingacademy.com/inclusion/inclusion-rider"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://recordingacademy.com/inclusion/inclusion-rider"
            >
              GRAMMY Awards Show Inclusion Rider
            </Link>
            .
          </li>
          <li>
            Festivals, in particular larger festivals, should consider a
            diversity, equity, and inclusion committee.
          </li>
          <li>
            Book more people of different genders. Book more people of colour.
            If you believe they are unfamiliar to your audience and/or
            won&apos;t bring in enough money, use your resources to invest in
            good press work and consider installing local/underground stages and
            promote a general ethos of inclusivity at your events. Network and
            collaborate with booking agencies that have diverse rosters and
            inform yourself about and/or connect with festivals around the world
            that have diverse line-ups.
          </li>
          <li>
            Delegate your curating power. Inform yourself about maker spaces and
            workshops that serve underrepresented groups in music production and
            skills. These types of community spaces have important knowledge to
            share. See, for example, Hyperreality Festival&apos;s invitation of
            crews, clubs, and collectives to curate different time slots.
          </li>
          <li>
            On the organizational level, install a mixed-gender team to program
            your festival&apos;s line-up.
          </li>
          <li>
            Make public calls for participation and specifically make diverse
            representation a criterion for selection.Be intentional and
            transparent about your inclusivity goals.
          </li>
          <li>
            Support your local underground scene by connecting with record
            dealers and music journalists who are experts in the field.
          </li>
          <li>
            Include discussion panels and skill-sharing activities to promote
            diversity and inclusion in the electronic music industry. Host
            workshops about music production, gear selection, music promotion,
            and other music business skills. By facilitating such workshops, you
            can also foster a community where artists can connect with one
            another and the scene. We believe that the relationship between
            artists and festival promoters will change for the better as a
            result. Workshops and discussions can be funded in a variety of
            ways, from ticket sales to donations to institutional funding from
            socio-cultural programs, for example.
          </li>
          <li>
            Ensure safe working conditions and accountability at your festival
            by training personnel in cultural sensitivity and inclusion, so that
            all artists are treated with respect, regardless of race or gender.
          </li>
          <li>
            Consider often-overlooked details such as cooperative and safe
            childcare for the families of artists and staff and gender-neutral
            toilet facilities.
          </li>
          <li>
            We would like to see widespread adoption of a code of Conduct by
            electronic music festivals, a guideline for best practices for
            festivals to accommodate the societal and cultural implications that
            their programs, advertising, and publications produce.We believe it
            is never &quot;just about the music.&quot; Festivals have interests
            such as: obtaining fame or relevance, having economic success, or
            promoting particular agendas such as the advancement of a genre or
            political worldview, among others. A good example of such a code of
            conduct was posted in 2018 by{" "}
            <Link
              href="https://toomanyorg.wordpress.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://toomanyorg.wordpress.com/"
            >
              We Have a Voice
            </Link>
            .
          </li>
          <li>
            Initiatives like the{" "}
            <Link
              href="https://awareness-akademie.de/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://awareness-akademie.de/"
            >
              Awareness Akademie
            </Link>{" "}
            in cooperation with stakeholders could develop guidelines to create
            a certificate for clubs and festivals. If a festival complies with
            such guidelines, they would be able to promote their events with the
            logo and certification.
          </li>
        </ul>

        <h3 className={styles.factsSubheadingAction}>
          points of action for artists
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--action"]}`}
        >
          <li>
            Connect yourself with local and/or global networks and seek out
            resources for female and non-binary artists, many of which are
            listed on our{" "}
            <Link
              href="/links"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
            >
              links page
            </Link>
            .
          </li>
          <li>
            To artists in positions of relative cultural power, in particular
            white cis-men, we applaud those of you who have shown solidarity
            with female and non-binary colleagues by boycotting festivals when
            their line-ups fail to be diverse or inclusive. We think strategies
            such as this are effective at making promoters and curators question
            their policies.
          </li>
          <li>
            Learn what it means to be an ally. Make the effort to understand and
            overcome your biases. Consider how you can use your position to
            empower gender minorities and marginalized artists in the scene,
            listen, and take action consistently.
          </li>
          <li>
            Inclusion riders can be powerful tools. See, for example,
            DJ/Producer{" "}
            <Link
              href="https://pirate.com/en/blog/news/seven-percent-of-artists-have-an-inclusion-rider/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://pirate.com/en/blog/news/seven-percent-of-artists-have-an-inclusion-rider/"
            >
              Om Unit&apos;s inclusion rider
            </Link>
            . More on inclusion riders can be found on here:{" "}
            <Link
              href="https://www.dazeddigital.com/music/article/53396/1/what-are-inclusion-riders-and-why-are-djs-talking-about-them"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.dazeddigital.com/music/article/53396/1/what-are-inclusion-riders-and-why-are-djs-talking-about-them"
            >
              What are inclusion riders and why are DJs talking about them?
            </Link>
          </li>
          <li>
            If you are offered a gig but cannot accept it, consider recommending
            to the hiring person an artist from an underrepresented community
            that you know [or know of]. Please, though, be sure only to do so
            for gigs where you feel this person will be relatively safe, both
            physically and psychologically.
          </li>
        </ul>

        <h3 className={styles.factsSubheadingAction}>
          points of action for journalists
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--action"]}`}
        >
          <li>
            Make sure that the pieces you pitch reflect the diversity of the
            scene.
          </li>
          <li>Cover equality initiatives within the scene.</li>
          <li>
            Cover collectives, communities, and events that continue to do
            excellent work in regards to gender and racial diversity; to show
            that it&apos;s possible, more so when these initiatives are
            successful.
          </li>
          <li>
            Provide a broader perspective on women DJs and artists, such as
            their technical acuity, whether they work in other areas such as
            production or promoting events.
          </li>
          <li>
            Incorporate women into other commemorative initiatives outside of
            Women&apos;s History Month.
          </li>
          <li>
            Include commentary from artists of marginalized genders on a range
            of topics, not just equality and race.
          </li>
          <li>
            Ask the crucial questions about booking agencies and funding
            opportunities within the scene: In what ways are booking agencies
            diverse with respect to their staff, ownership, and rosters? Who is
            receiving funding?
          </li>
          <li>
            Do your own internal work. Biases regarding race, gender, age,
            ability, and so on, will show up in the way you ask questions and
            how you communicate stories.
          </li>
          <li>
            Ask questions of artists and relevant industry people about gender
            and racial diversity in interviews. Put them on the spot! Normalize
            talking more freely and frequently about these issues.{" "}
          </li>
          <li>
            If you know that an artist subscribes to sexist or racist views,
            reconsider writing about them or promoting their work.
          </li>
          <li>
            Think more critically about who and what you are writing about and
            whether this person/topic is having a positive influence on the
            scene.
          </li>
          <li>
            Aim to promote artists of marginalized gender and non-white artists
            as often as possible.
          </li>
        </ul>

        <h3 className={styles.factsSubheadingAction}>
          points of action for policy advocacy groups and politicians
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--action"]}`}
        >
          <li>
            Determine whether or not your local public funding organizations
            attach diversity requirements to disbursement.
          </li>
          <li>
            Create and support initiatives for public arts funding. Many
            under-represented groups do not have the personal wealth to grow
            their careers; creating funding opportunities [especially ones that
            highlight diversity] will often result in the support of artists who
            may otherwise be prohibited from reaching full potential because of
            financial barriers.Determine whether or not your local public
            funding organizations attach diversity requirements to disbursement.
          </li>
          <li>
            Understand that arts initiatives serve as a useful knowledge base
            for evaluating how structural discrimination affects individuals and
            are a crucial component of freedom of expression. See, for example,
            The Council of Europe&apos;s{" "}
            <Link
              href="https://www.coe.int/en/web/culture-and-heritage/manifesto-on-the-freedom-of-expression-of-arts-and-culture-in-the-digital-era"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.coe.int/en/web/culture-and-heritage/manifesto-on-the-freedom-of-expression-of-arts-and-culture-in-the-digital-era"
            >
              Manifesto on the Freedom of Expression of Arts and Culture in the
              Digital Era
            </Link>
            .
          </li>
        </ul>

        <h3 className={styles.factsSubheadingAction}>
          points of action for festival attendees
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--action"]}`}
        >
          <li>
            If you see that a festival is creating an unsafe space for artists
            and/or attendees, please contact the festival organizers. It is
            possible that they are unaware of the incident[s]. If they are
            unresponsive, or invalidate your concerns with their response,
            consider raising awareness on social media [if you feel that you
            will not be attacked for doing so]. Abusive organizations often
            depend on the silence of onlookers to continue their bad practices.
          </li>
          <li>
            If you feel safe to do so, contact and/or call out festivals on
            social media when you see a line-up comprised entirely or mostly of
            white cis-male artists. Festival organizers are very motivated by
            what they perceive will bring the largest audience to their
            carefully planned event. Change their perceptions of what audiences
            want by demanding more diverse line-ups.
          </li>
        </ul>
      </section>

      <section className={styles.factsChapter6}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter6.svg")}
            alt="chapter six"
            width={1200}
            height={1967}
          />
        </figure>
        <h2 id="credits">6. credits and provisions</h2>

        <h3 className={styles.factsSubheadingCredits}>disclaimer</h3>
        <p>
          We performed this study to the best of our knowledge, trying to
          validate and cross-check as much data as possible. We welcome any
          feedback in case of accidentally erroneous data. Please email{" "}
          <Link
            href="mailto:data@femalepressure.net"
            className={styles.clickLinkFacts}
          >
            data@femalepressure.net
          </Link>
          .
        </p>

        <h3 className={styles.factsSubheadingCredits}>data sharing</h3>
        <p>
          Data sharing is an important way to increase accountability and
          transparency of a research project. We consider data sharing valuable
          to validate our findings and to open the opportunity for data to be
          combined to allow for further analyses and comparisons. Thus, we are
          happy to share the final dataset from the FACTS Report 2024 upon
          reasonable request. Please email{" "}
          <Link
            href="mailto:data@femalepressure.net"
            className={styles.clickLinkFacts}
          >
            data@femalepressure.net
          </Link>{" "}
          for more information.
        </p>

        <h3 className={styles.factsSubheadingCredits}>core FACTS team</h3>
        <p>
          Corina MacDonald [Montreal]
          <br />
          Meg Wilhoite [Philadelphia]
          <br />
          Stephanie Roll [Berlin]
          <br />
          Susanne Kirchmayr [Vienna]
          <br />
          Tanja Ehmann [Berlin]
        </p>

        <h3 className={styles.factsSubheadingCredits}>graphic design</h3>
        <p>Elisa Metz [Cologne]</p>

        <h3 className={styles.factsSubheadingCredits}>photography</h3>
        <p>Frederike Wetzels [Cologne]</p>

        <h3 className={styles.factsSubheadingCredits}>press</h3>
        <p>Angelika Lepper [Utting am Ammersee]</p>

        <h3 className={styles.factsSubheadingCredits}>
          data collection helpers
        </h3>
        <p>
          Caro Arroba [Quito], Imad / Immy Nowshari [Berlin], Hypermobil
          [Bielefeld], Lea Jung and her seminar students [Siegen], Maxi Allesch
          [Vienna], Olivia Louvel [Worthing], Paulinhx Desbats [Berlin], Pooja
          Bangad [Berlin], Queenie Charles [Toulouse], Rosa Wernecke [Berlin],
          Sarah Martinus [Berlin], Špela Cvetko [Ljubljana], Yvonne Kiely
          [Galway], Zeynep Özcan [Ann Arbor], Zoé Devaux [Brussels] + others
        </p>

        <h3 className={styles.factsSubheadingCredits}>
          festivals whose organizers sent data using our online form
        </h3>
        <p>
          3hd, Akousma, Bass Coast, Doel, Field Maneuvers, Grounded Festival,
          Listen, Maintenant, Meakusma, MIRA, MUTEK, Norbergfestival,
          Oscillation, Paradies Garten, Paradise City, Reperkusound, She Makes
          Noise, Sustain-Release, Work on Sunday
        </p>
        <p>
          <b>Thank You!</b>
        </p>
      </section>

      <section className={styles.factsChapter7}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter7.svg")}
            alt="chapter seven"
            width={1200}
            height={1967}
          />
        </figure>
        <h2 id="appendices">7. appendices</h2>
        <p>
          For the appendices see the{" "}
          <a
            href={buildAssetUrl("pdfs/FACTS2024-femalepressure.pdf")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
          >
            FACTS 2024 pdf
          </a>
          , pages 48–113.
        </p>
        <p>
          appendix 1: Gender Proportions for All Festivals by Year [2012 to
          2023] <span className={styles.pageNumbers}>p.49</span>
          <br />
          appendix 2: Gender Proportions by Country and Year [2012 to 2023]{" "}
          <span className={styles.pageNumbers}>p.76</span>
          <br />
          appendix 3: Gender Proportions by Country, Festival, and Year [2012 to
          2023] <span className={styles.pageNumbers}>p.84</span>
          <br />
          appendix 4: Gender Proportions by Festival Line-Up Size [2012 to 2023,
          2022 to 2023] <span className={styles.pageNumbers}>p.105</span>
          <br />
          appendix 5: Ranking of Festivals by Female Proportion [2022 and 2023]{" "}
          <span className={styles.pageNumbers}>p.106</span>
          <br />
          appendix 6: Ranking of Festivals by Male Proportion [2022 and 2023]{" "}
          <span className={styles.pageNumbers}>p.110</span>
        </p>

        <Image
          className={styles.factsEndImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2024/back-cover.png")}
          alt="FACTS 2024 back cover"
          width={1200}
          height={1698}
        />
        <p className={styles.factsFigureDescription}>
          graphic design by Elisa Metz, photo by Frederike Wetzels
        </p>
      </section>
    </div>
  )
}
