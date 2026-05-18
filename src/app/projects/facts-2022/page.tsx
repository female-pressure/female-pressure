import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { buildAssetUrl } from "@/lib/app"

import styles from "./facts-2022.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2022",
  description:
    "female:pressure FACTS 2022: the fifth edition of the report quantifying gender distribution of artists performing at electronic music festivals worldwide.",
})

export default () => {
  return (
    <div className={styles.facts2022}>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>FACTS 2022</h1>
        <Image
          src="/project-logos/2022-FACTS.svg"
          alt="FACTS 2022 logo"
          width={100}
          height={100}
          className="logoImage"
        />
      </div>
      <section>
        <figure className="figurePictures">
          <Image
            className={styles.factsCover}
            src={buildAssetUrl("images/facts2022/facts2022-cover.png")}
            alt="FACTS 2022 cover"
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
            of artists performing at electronic music festivals worldwide, and
            has published reports since 2013. FACTS 2022 reveals a rise in the
            proportion of female acts from{" "}
            <span className={styles.factsStat}>9.2%</span> in 2012 to{" "}
            <span className={styles.factsStat}>26.9%</span> in 2020–2021. the
            data on non-binary artists shows an increase from{" "}
            <span className={styles.factsStat}>0.4%</span> to{" "}
            <span className={styles.factsStat}>1.3%</span> from 2017 to 2021.
          </p>
          <p>
            FACTS 2022 also includes a section on further issues of diversity
            such as racism and ageism, and a call to action with specific
            suggestions for festival organizers, artists, journalists, policy
            advocacy groups, and festival attendees.
          </p>
          <div className={styles.factsDownloadLinks}>
            <a
              href={buildAssetUrl("pdfs/FACTS2022-femalepressure.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2022 pdf [1.4 mb]"
            >
              download low res pdf
            </a>
            <a
              href={buildAssetUrl("pdfs/FACTS2022-femalepressure-print.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2022 pdf [30 mb]"
            >
              download print resolution pdf
            </a>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingBackground}>background</h3>
            <p className={styles.factsSummaryTextBackground}>
              The female:pressure FACTS study is a continuous project undertaken
              by volunteer members of the female:pressure network to quantify
              the gender distribution of artists performing at electronic music
              festivals worldwide. FACTS 2022 is the fifth edition of the
              report, which was first published in 2013, and updated in 2015,
              2017, and 2020.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingMethods}>methods</h3>
            <p className={styles.factsSummaryTextMethods}>
              Data was provided by the female:pressure Trouble Makers,
              female:pressure members, and festival organizers. Gender
              proportions for each festival are assessed for female, male,
              non-binary [starting 2017], and mixed acts [more than one gender].
              The number of acts are counted per slot of stage time.
              &quot;Acts&quot; include musical and visual artists or bands who
              appear on stage/on screen, as they are listed in the
              festival&apos;s program.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingResults}>results</h3>
            <p className={styles.factsSummaryTextResults}>
              We collected data for 159 festival editions [of 109 unique
              festivals] that took place in 2020 and 2021. Adding this to the
              previous data, female:pressure has collected data for 833 festival
              editions [264 unique festivals in total] from 2012 to 2021 from 48
              countries. The proportion of female acts rose from 9.2% in 2012 to
              26.9% in the current reporting period of 2020 to 2021. As of 2021,
              1.3% of all acts surveyed are non-binary and 9.1% are mixed in
              comparison to 59.1% male acts. Larger festivals tend to have lower
              proportions of female and non-binary acts. Publicly funded
              festivals and festivals with female artistic directors have higher
              proportions of female acts.
            </p>
          </div>

          <div>
            <h3 className={styles.factsSummaryHeadingConclusion}>conclusion</h3>
            <p className={styles.factsSummaryTextConclusion}>
              We see a slow but steady rise in female and non-binary acts in
              electronic music festivals over the past decade. However, with
              female and non-binary acts comprising only a little over a quarter
              of all artists booked, there is still a significant imbalance in
              gender representation on electronic music festival stages today.
            </p>
          </div>

          <h3 className={styles.factsSummaryHeadingConclusion}>quick links</h3>
          <div className={styles.factsSectionNav}>
            <span>
              FACTS 2022 –{" "}
              <Link href="#introduction" className={styles.clickLinkFacts}>
                introduction
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#methods" className={styles.clickLinkFacts}>
                methods
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#results" className={styles.clickLinkFacts}>
                results
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#discussion" className={styles.clickLinkFacts}>
                discussion
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#diversity" className={styles.clickLinkFacts}>
                additional issues of diversity
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#action" className={styles.clickLinkFacts}>
                call to action
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#credits" className={styles.clickLinkFacts}>
                credits and provisions
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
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
                "images/facts2022/FACTS2022-infographic-1.png"
              )}
              alt="FACTS 2022 infographic 1"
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
                "images/facts2022/FACTS2022-infographic-2.png"
              )}
              alt="FACTS 2022 infographic 2"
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
          The female:pressure FACTS study is a continuous project that
          quantifies the gender distribution of artists performing at electronic
          music festivals worldwide. FACTS is undertaken by volunteer members of
          the female:pressure network. FACTS 2022 is the fifth edition of the
          report, which was first published in 2013 and updated in 2015, 2017,
          and 2020.
        </p>
        <p>
          The FACTS study was initiated in 2012 to address and quantify the lack
          of equal opportunity and visibility for female artists in the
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
          underrepresentation of women artists at electronic music festivals.
          FACTS 2017 marked a new, more thorough approach to conducting and
          presenting the report as the methods of data collection and analysis
          were more explicitly defined. The report was more comprehensive than
          previous reports [including more festivals than previously], and the
          results showed an improving situation regarding the gender balance.
          Newly introduced in FACTS 2020 were the non-binary gender category, as
          well as data on: the attendance numbers of a festival, whether or not
          it received public funding, and the gender[s] of its artistic
          director[s]. In order to quantify the response of festival organizers
          to the COVID-19 pandemic, the FACTS 2022 study collected data on how
          the festival was presented [onsite, online, or hybrid].
        </p>
        <p>
          Over the course of 2020 and 2021 our team reached out to all of the
          festivals included in the study, inviting festival organizers to
          participate by submitting their data. We always appreciate having
          organizers respond to our call, as it reduces the amount of data that
          we need to collect ourselves. For FACTS 2020, thirty festival
          organizers responded, more than double the amount of responses we
          received for FACTS 2017, which we speculated was the result of
          increasing publicity and research about gender equality in the music
          industry. Surprisingly, 28 festival organizers submitted gender data
          for FACTS 2022, a decrease of only two from the previous edition, even
          though over 130 festival editions in our list were canceled over the
          2020–2021 time period.
        </p>
        <p>
          By observing how little the percentage of female and non-binary
          artists has increased over the past decade of FACTS reports, we see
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
          category to the previous edition of the report [FACTS 2020], we
          confronted an important question in our data collection process: How
          should we address systemic bias in a direct manner without
          inadvertently reinforcing the reductive language commonly used? We had
          many discussions regarding the use of the terms &quot;female,&quot;
          &quot;non-binary,&quot; and &quot;male,&quot; delving into the
          meanings that societies place upon these terms, and whether it was
          useful at all to categorize artists this way. Ultimately, we adopted
          these three terms, despite being an organization that recognizes many
          more genders beyond these categories, because the industry as a whole
          generally does not. To address the industry&apos;s inequality,
          therefore, necessitates the use of the language of the industry.
        </p>
        <p>
          Our FACTS study, like the female:pressure network, is the result of
          grassroots activism, conducted independently from any organization and
          without external funding. The 2022 edition of the study was undertaken
          by nine core volunteers, nicknamed the &quot;Trouble Makers,&quot;
          with the aid of twelve helpers.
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
        <p>Specifically, we wanted to:</p>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
        >
          <li>
            assess the gender proportions among artists performing at electronic
            music festivals taking place in the years 2020 and 2021;
          </li>
          <li>assess time trends in gender proportions from 2012 to 2021;</li>
          <li>
            and assess differences in these gender proportions for regions,
            countries, and other festival characteristics.
          </li>
        </ul>

        <h3 className={styles.factsSubheadingMethods}>data collection</h3>
        <p>
          Data was collected for all countries worldwide with no restrictions.
          We used a standardized online form to collect single sets of data for
          each festival edition. The study&apos;s focus is on electronic music
          festivals. The Trouble Makers assembled the list of festivals from
          previous FACTS reports, lists of electronic music festivals found
          online, and suggestions from the female:pressure network and the
          general public. Festivals were included if they featured a mainly
          electronic music program. Once a festival was included, all acts were
          counted regardless of their musical genre.
        </p>
        <p>For each festival, the following data were collected:</p>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
        >
          <li>name of festival</li>
          <li>world region</li>
          <li>country</li>
          <li>city</li>
          <li>year</li>
          <li>
            number of female, male, non-binary [starting in 2017], mixed, and
            unidentified acts in the line-up
          </li>
          <li>whether public funding was received [starting in 2017]</li>
          <li>number of attendees [starting in 2017]</li>
          <li>gender of artistic directors [starting in 2017]</li>
          <li>
            and how the festival was presented: onsite, online, or hybrid
            [starting in 2020]
          </li>
        </ul>

        <p>
          The number of acts were counted per slot of stage time. For example:
          Dasha Rush & Donato Dozzy back-to-back DJ-set would be categorized as
          one mixed act, Electric indigo & Thomas Wagensommerer a/v set as one
          mixed act, Lucrecia Dalt & Gudrun Gut live as one female act.
          &quot;Acts&quot; include musical and visual artists or bands who
          appear on stage, as they are listed in the festival&apos;s program
          line-up. We did not count installations, film screenings, or discourse
          programs.
        </p>
        <p>
          For the purpose of this study, gender data is distinguished and
          collected as female [persons using the pronouns she/her], non-binary
          [persons using the pronouns they/them, or other combinations], and
          male [persons using the pronouns he/him]. Transgender artists are
          categorized according to the gender pronouns used in artist bios,
          social media, etc. We used publicly available biographical data about
          the artists to determine what pronouns they used. In cases where an
          artist&apos;s pronouns or identity could not be found, the artist was
          categorized as &quot;unidentified.&quot;
        </p>
        <p>
          Data was provided by the Trouble Makers, female:pressure members, and
          festival organizers. Festival organizers were emailed standardized
          letters over the course of two years explaining the background and the
          purpose of the study along with an invitation to enter their festival
          data into a short online form. To minimize data entry errors, we were
          able to verify about 34% of the newly collected data [2020 to 2021]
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
          [i.e., average] percentages are calculated by adding the number of
          acts for the specific gender divided by the total number of acts
          [times 100] for each festival. Due to rounding, numbers presented
          throughout this document may not precisely add up to 100%.
        </p>
        <p>
          Festivals were also categorized and analyzed by the total number of
          acts. To see if gender proportions vary with the size of the festival,
          we categorized festivals into three groups: small [up to 25 acts],
          medium [26 to 50 acts], and large [more than 50 acts], as well as into
          five more refined groups: very small [less than 20 acts], small [20 to
          29 acts], medium [30 to 45 acts], large [46 to 90 acts], and very
          large [more than 90 acts]. For data from 2017 onward, festivals were
          also categorized according to whether public funding was received, the
          audience size, and the gender of the festival&apos;s artistic
          directors. For data from 2020 onward, festivals were categorized
          according to how they were presented [onsite, online, or hybrid].
        </p>
      </section>

      <section className={styles.factsChapter3}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter3.svg")}
            alt="chapter three"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="results">3. results</h2>

        <h3 className={styles.factsSubheadingResults}>
          number of festivals and festival type
        </h3>
        <p>
          In this edition of the study, we collected data for 159 festival
          editions [of 109 different festivals] from 2020 to 2021. This includes
          72 festival editions in 2020 and 87 in 2021. Adding this to the
          previous data, female:pressure has collected data for 833 festival
          editions [264 festivals] from 2012 to 2021.
        </p>

        <p className={styles.factsTableDescription}>
          table 1. number of festivals by year
        </p>
        <Image
          className={styles.factsTableImageThird}
          src={buildAssetUrl("images/facts2022/table1.svg")}
          alt="table 1: number of festivals by year"
          width={500}
          height={554}
        />

        <p>
          For 2020 to 2021, festivals from 35 countries were included with 118
          [74.2%] festival editions from Europe and 19 [11.9%] from North
          America. For 2012 to 2021, festivals from 48 countries were included.
          Data for 108 festivals were collected only once, while data for 28
          festivals were collected at two time points. For 128 festivals, data
          are available for 3 or more years between 2012 and 2021.
        </p>

        <p className={styles.factsTableDescription}>
          table 2. number of festivals with amount of editions counted [n,%]
        </p>
        <Image
          className={styles.factsTableImageThird}
          src={buildAssetUrl("images/facts2022/table2.svg")}
          alt="table 2: number of festivals with amount of editions counted"
          width={500}
          height={520}
        />

        <p>
          For the years 2020 and 2021, we categorized festival editions as
          either online [no in-person events], onsite [all events take place
          in-person], or hybrid [a mixture of online and in-person events]. The
          majority of festival editions [59.1%] took place onsite despite the
          pandemic.
        </p>

        <p className={styles.factsTableDescription}>
          table 3. type of festival [n,%] [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImageThird}
          src={buildAssetUrl("images/facts2022/table3.svg")}
          alt="table 3: type of festival"
          width={500}
          height={252}
        />

        <p>
          The mean festival size was 54.1 acts with a minimum of 2 and a maximum
          of 726 acts per festival; in total, 45,104 acts are included [2012 to
          2021]. For the current period of 2020 to 2021, festivals have a mean
          of 37.8 acts [minimum of 2, maximum of 316] and a total of 6,015 acts.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure1.png")}
          alt="figure 1: mean festival size in number of acts over time"
          width={1200}
          height={820}
        />
        <p className={styles.factsFigureDescription}>
          figure 1. mean festival size in number of acts over time [2012 to
          2021]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions of festival acts
        </h3>
        <p>
          For the period from 2012 to 2021 overall,{" "}
          <span className={styles.factsStat}>18.6%</span> of acts are female,{" "}
          <span className={styles.factsStat}>72.0%</span> are male,{" "}
          <span className={styles.factsStat}>7.2%</span> are mixed acts,{" "}
          <span className={styles.factsStat}>0.8%</span> are non-binary acts
          [starting from 2017], and{" "}
          <span className={styles.factsStat}>1.7%</span> are unidentified. For
          the newly collected data for festivals from 2020 to 2021, there are{" "}
          <span className={styles.factsStat}>26.9%</span> female acts,{" "}
          <span className={styles.factsStat}>1.3%</span> non-binary acts,{" "}
          <span className={styles.factsStat}>59.1%</span> male acts,{" "}
          <span className={styles.factsStat}>9.1%</span> mixed, and{" "}
          <span className={styles.factsStat}>3.6%</span> unidentified acts.
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure2.png")}
          alt="figure 2: gender proportions of festival acts"
          width={1200}
          height={1740}
        />
        <p className={styles.factsFigureDescription}>
          figure 2. gender proportions of festival acts [above: 2012 to 2021.
          below: 2020 to 2021]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions over time
        </h3>
        <p>
          From 2012 to 2021, there is an increase in the number of female
          artists and a decrease in the number of male artists.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure3.png")}
          alt="figure 3: female acts in % over time"
          width={1200}
          height={546}
        />
        <p className={styles.factsFigureDescription}>
          figure 3. female acts in % over time [2012 to 2021]
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure4.png")}
          alt="figure 4: female, male, non-binary, and mixed acts over time"
          width={1200}
          height={730}
        />
        <p className={styles.factsFigureDescription}>
          figure 4. female, male, non-binary, and mixed acts in % over time
          [2012 to 2021]
        </p>

        <p className={styles.factsTableDescription}>
          table 4. female, male, non-binary, mixed, and unidentified acts in %
          over time
        </p>
        <Image
          className={styles.factsTableImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/table4.svg")}
          alt="table 4: gender proportions over time"
          width={1200}
          height={618}
        />

        <p>
          For festivals with data for 9 years, we assessed changes over time per
          festival. Figure 5 shows the percentage of female acts for each
          festival. There appears to be an overall trend of increased female
          acts for several festivals. Results for all festivals by year are
          shown in Appendix 1.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure5.png")}
          alt="figure 5: female acts for festivals with 9 years of data"
          width={1200}
          height={500}
        />
        <p className={styles.factsFigureDescription}>
          figure 5. female acts in % for festivals with data for 9 years
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions for different regions
        </h3>
        <p>
          Comparing festivals across regions from 2020 to 2021, there were{" "}
          <span className={styles.factsStat}>30.6%</span> female acts at all
          European festivals and <span className={styles.factsStat}>22.2%</span>{" "}
          female acts at North American festivals.
        </p>

        <Image
          className={styles.factsFigureImageHalf}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure6.png")}
          alt="figure 6: gender proportions for European and North American festivals"
          width={1200}
          height={1840}
        />
        <p className={styles.factsFigureDescription}>
          figure 6. gender proportions for European [above] and North American
          [below] festivals [2020 to 2021]
        </p>

        <p>
          In addition, we analyzed the proportions of female acts for European
          and North American festivals over time. Results for further regions
          are shown in Table 5.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure7.png")}
          alt="figure 7: female proportions for European and North American festivals over time"
          width={1200}
          height={544}
        />
        <p className={styles.factsFigureDescription}>
          figure 7. female proportions for European and North American festivals
          in % over time [2012 to 2021]
        </p>

        <p className={styles.factsTableDescription}>
          table 5. gender proportions for all regions [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table5.svg")}
          alt="table 5: gender proportions for all regions"
          width={1200}
          height={494}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by country
        </h3>
        <p>
          Gender proportions are quite different when comparing across
          countries. For example, from 2012 to 2021, festivals in Portugal,
          Mexico, and Russia have the lowest percentages of female acts [less
          than 12%] while festivals in Slovenia and Sweden have the highest
          percentage [over 36%]. Table 6 shows the proportions of female,
          non-binary, male, mixed, and unidentified acts by country for 2012 to
          2021 [only for countries with ten or more festivals].
        </p>

        <p className={styles.factsTableDescription}>
          table 6. gender proportion of acts by country [2012 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table6.svg")}
          alt="table 6: gender proportion by country 2012-2021"
          width={1200}
          height={1260}
        />

        <p>
          In the current counting period from 2020 to 2021 we did not have as
          many countries with ten or more festival editions as in previous
          counting periods. Table 7 shows the proportions of female, non-binary,
          male, mixed, and unidentified acts by country [again only for
          countries with ten or more festival editions].
        </p>

        <p className={styles.factsTableDescription}>
          table 7. gender proportion of acts by country [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table7.svg")}
          alt="table 7: gender proportion by country 2020-2021"
          width={1200}
          height={340}
        />

        <p>
          We also analyzed the proportions of female acts over time for the six
          countries with data for the most festival editions: Austria, France,
          Germany, Spain, UK, USA [Figure 8]. Results for all countries are
          shown in Appendix 2 and results for all countries and respective
          festivals are shown in Appendix 3.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure8.png")}
          alt="figure 8: female proportions for selected countries over time"
          width={1200}
          height={544}
        />
        <p className={styles.factsFigureDescription}>
          figure 8. female proportions for selected countries in % over time
          [2012 to 2021]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by size of line-up
        </h3>
        <p>
          To assess if gender proportions vary with the size of the festival
          program, the number of total acts was used to categorize festivals
          into three groups [Figure 9, above], as well as into five more refined
          groups [Figure 9, below]. In general, the smaller a festival line-up,
          the higher the percentage of female acts. Conversely, larger festivals
          tend to have higher percentages of male acts. Results for all
          festivals from 2012 to 2021 by size of line-ups are shown in Appendix
          4.
        </p>

        <Image
          className={styles.factsFigureImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/figure9.png")}
          alt="figure 9: gender proportions by festival size"
          width={1200}
          height={1380}
        />
        <p className={styles.factsFigureDescription}>
          figure 9. female, male, non-binary and mixed acts by festival size in
          three [above] and five [below] categories [2020 to 2021]
        </p>

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by audience size
        </h3>
        <p>
          In addition to categorizing festivals by the number of acts, we used
          the approximate number of visitors [attendance] to classify festivals
          according to size. Table 8 shows gender proportions by the number of
          visitors for festivals taking place in 2020 and 2021. As we saw in the
          comparison of festival size by line-up, similarly, festivals with
          larger audience sizes are also associated with higher proportions of
          male acts.
        </p>

        <p className={styles.factsTableDescription}>
          table 8. gender proportions by audience size [attendance] [2020 to
          2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table8.svg")}
          alt="table 8: gender proportions by audience size"
          width={1200}
          height={360}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by gender of curators
        </h3>
        <p>
          To assess an association between the gender of a festival&apos;s
          artistic directors and the gender of the performing acts, Table 9
          shows data for 2020 to 2021. The proportion of female and non-binary
          acts is highest for festivals with an all female team:{" "}
          <span className={styles.factsStat}>57.4%</span> and{" "}
          <span className={styles.factsStat}>10.7%</span>, respectively. The
          proportion of female acts is similar for festivals with an all male
          team, or a mixed team [a team whose members are of different genders]:
          31.3% and 30.5%, respectively. Notably, for 57.9% of all festival
          editions that we counted for 2020 and 2021 we could find no
          information on who curated the line-ups. More transparency from
          electronic music festival organizers about who is curating their
          line-ups would be beneficial for these analyses.
        </p>

        <p className={styles.factsTableDescription}>
          table 9. gender proportions by the gender of festival&apos;s artistic
          directors [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table9.svg")}
          alt="table 9: gender proportions by gender of curators"
          width={1200}
          height={280}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by funding
        </h3>
        <p>
          To assess whether gender proportions differ by funding source, we
          assessed whether festivals were publicly funded. Table 10 shows data
          for 2020 to 2021. For festivals with public funding the percentage of
          female acts is <span className={styles.factsStat}>33.4%</span>, and
          for festivals with no public funding the percentage of female acts is{" "}
          <span className={styles.factsStat}>20.3%</span>. Here again, for 27.7%
          of festival editions taking place in 2020 and 2021 we could not
          determine whether public funding was used; more transparency on how
          festivals are funded would also benefit the analysis.
        </p>

        <p className={styles.factsTableDescription}>
          table 10. gender proportions by public funding [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table10.svg")}
          alt="table 10: gender proportions by public funding"
          width={1200}
          height={240}
        />

        <h3 className={styles.factsSubheadingResults}>
          gender proportions by presentation type
        </h3>
        <p>
          The percentage of female acts from 2020 to 2021 was fairly similar for
          online and onsite events, but higher for hybrid festivals [34.7%]. The
          proportion of mixed acts almost doubled, comparing online events with
          festivals in hybrid forms.
        </p>

        <p className={styles.factsTableDescription}>
          table 11. gender proportions by type of festival [2020 to 2021]
        </p>
        <Image
          className={styles.factsTableImage}
          src={buildAssetUrl("images/facts2022/table11.svg")}
          alt="table 11: gender proportions by presentation type"
          width={1200}
          height={240}
        />

        <h3 className={styles.factsSubheadingResults}>
          top 10 festivals with the highest proportions of female acts
        </h3>
        <p>
          For the years 2020 and 2021, we assessed the festivals with the
          highest proportion of female acts and ranked them [only for festivals
          with 20 or more acts]. Results for all festivals are shown in Appendix
          6.
        </p>

        <p className={styles.factsTableDescription}>
          table 12. top ten festivals by female proportion in 2020 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2022/table12.svg")}
          alt="table 12: top ten festivals by female proportion 2020"
          width={1200}
          height={370}
        />

        <p className={styles.factsTableDescription}>
          table 13. top ten festivals by female proportion in 2021 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2022/table13.svg")}
          alt="table 13: top ten festivals by female proportion 2021"
          width={1200}
          height={406}
        />

        <h3 className={styles.factsSubheadingResults}>
          top 10 festivals with the highest proportions of male acts
        </h3>

        <p>
          Similarly, we assessed the festivals with the highest proportion of
          male acts [for festivals with 20 or more acts only]. Results for all
          festivals are shown in Appendix 6.
        </p>

        <p className={styles.factsTableDescription}>
          table 14. top ten festivals by male proportion in 2020 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2022/table14.svg")}
          alt="table 14: top ten festivals by male proportion 2020"
          width={1200}
          height={388}
        />

        <p className={styles.factsTableDescription}>
          table 15. top ten festivals by male proportion in 2021 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className={styles.factsTableImageFull}
          src={buildAssetUrl("images/facts2022/table15.svg")}
          alt="table 15: top ten festivals by male proportion 2021"
          width={1200}
          height={374}
        />
      </section>

      <section className={styles.factsChapter4}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2024/chapter4.svg")}
            alt="chapter four"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="discussion">4. discussion</h2>

        <h3 className={styles.factsSubheadingDiscussion}>
          summary of the results and conclusion
        </h3>
        <p>
          In our present study assessing festival acts from 2020 to 2021, we
          found that <span className={styles.factsStat}>26.9%</span> of all acts
          were female, <span className={styles.factsStat}>59.1%</span> were
          male, <span className={styles.factsStat}>1.3%</span> were non-binary,
          and <span className={styles.factsStat}>9.1%</span> were mixed. The
          proportion of female acts overall rose from{" "}
          <span className={styles.factsStat}>9.2%</span> in 2012 to{" "}
          <span className={styles.factsStat}>26.9%</span> in the 2020 to 2021
          counting period.
        </p>
        <p>
          We see a steady rise in female acts in electronic music festivals over
          the past ten years. However, only 26.9% of all acts are female in
          comparison to 59.1% male acts.
        </p>

        <h3 className={styles.factsSubheadingDiscussion}>
          comparison with other studies
        </h3>
        <p>
          <Link
            href="https://technomaterialism.com/black-dance-music-without-black-people-a-data-analysis"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://technomaterialism.com/black-dance-music-without-black-people-a-data-analysis"
          >
            Black dance music without Black people: a data analysis
          </Link>{" "}
          [February 2022]
          <br />
          This analysis by Non-Governmental Organisation Technomaterialism
          tracks the representation of Black artists in event lineups across 27
          countries in the EU in 2020 and 2021. They collect lineup data from
          event pages on Resident Advisor, a similar approach to FACTS although
          the FACTS report is focused specifically on festivals, and includes
          international data from a wider array of sources. The
          Technomaterialism report uses the Black Artist Database as a means of
          identifying Black artists. They also include Black population data for
          selected countries.
        </p>

        <p>
          <Link
            href="https://www.musicbusinessworldwide.com/heres-what-the-three-major-music-companies-pay-women-compared-to-men-in-the-uk/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.musicbusinessworldwide.com/heres-what-the-three-major-music-companies-pay-women-compared-to-men-in-the-uk/"
          >
            Here&apos;s what women are earning (compared to men) in the UK music
            industry
          </Link>{" "}
          [October 2021]
          <br />
          Using publicly available gender data about UK businesses with 250 or
          more employees MBW examined the UK gender pay gap numbers for
          Universal Music, Sony Music, Warner Music, Apple, Spotify, and Live
          Nation. The mean average pay gap ranged between 15.3% and 34.3% across
          the 6 companies; for example, the mean average hourly rate of pay
          across the whole of Warner Music UK in April 2020 was 30% lower for
          women vs. men. MBW&apos;s study is similar to FACTS in that they
          analyze gender; the study also represents an aspirational [though
          likely impossible] goal for FACTS, which would be to analyze the pay
          gap among the larger festival lineups.
        </p>

        <p>
          <Link
            href="https://www.classicfm.com/discover-music/women-in-music/compose-five-percent-pieces-classical-concerts/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.classicfm.com/discover-music/women-in-music/compose-five-percent-pieces-classical-concerts/"
          >
            Equality and Diversity in Concert Halls
          </Link>{" "}
          [July 2021]
          <br />
          This study presents an analysis of works by women composers scheduled
          in the 2020/2021 season by 100 orchestras from 27 countries. While
          previous reports in 2018/2019 and 2019/2020 focused solely on gender
          the current report includes data for Black and Asian composers by
          gender. The findings: 11.45% of scheduled concerts included
          compositions by women. Compositions by Black and Asian women made up
          1.11%, Black and Asian men made up 2.43%. The criteria for evaluating
          the gender and race of composers are not described in the{" "}
          <Link
            href="https://donne-uk.org/wp-content/uploads/2021/03/Equality-Diversity-in-Concert-Halls_2020_2021.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://donne-uk.org/wp-content/uploads/2021/03/Equality-Diversity-in-Concert-Halls_2020_2021.pdf"
          >
            report
          </Link>
          .
        </p>

        <p>
          <Link
            href="https://op.europa.eu/en/publication-detail/-/publication/36e9028b-c73b-11eb-a925-01aa75ed71a1"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://op.europa.eu/en/publication-detail/-/publication/36e9028b-c73b-11eb-a925-01aa75ed71a1"
          >
            Towards gender equality in the cultural and creative sectors.
          </Link>{" "}
          [June 2021]
          <br />
          This report analyzes gender gaps and imbalances in the cultural and
          creative sectors in the EU and connects them with wider structural
          issues of gender equality such as pay gap, career advancement, and
          access to the labor market and art market. One of their key findings
          is a lack of consistent data on gender in these sectors across Europe,
          making it difficult for policy makers to address them.
        </p>

        <p>
          <Link
            href="https://assets.uscannenberg.org/docs/aii-inclusion-recording-studio2021.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://assets.uscannenberg.org/docs/aii-inclusion-recording-studio2021.pdf"
          >
            Inclusion in the Recording Studio? Gender and Race/Ethnicity of
            Artists, Songwriters & Producers across 900 Popular Songs.
          </Link>{" "}
          [March 2021]
          <br />
          This report assesses gender and race/ethnicity of artists,
          songwriters, and producers across the 900 most popular songs from 2012
          to 2020, based on the Billboard Year-End Hot 100 Chart. In addition,
          the analysis breaks down artist data by type – solo, duo, or band. The
          findings: 21.6% of artists in the dataset are women, 12.6% of
          songwriters are women, and 2.6% of producers are women. 9 out of 1291
          producing credits went to women of color while of 173 artists in 2020,
          59% were underrepresented and 41% were white.
        </p>

        <p>
          <Link
            href="https://pec.ac.uk/wp-content/uploads/2024/01/PEC-report-class-in-the-creative-industries-FINAL.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://pec.ac.uk/wp-content/uploads/2024/01/PEC-report-class-in-the-creative-industries-FINAL.pdf"
          >
            Getting in and getting on: Class, participation and job quality in
            the UK&apos;s Creative Industries
          </Link>{" "}
          [August 2020]
          <br />A report on social mobility in the UK creative industries. It
          finds that those from privileged backgrounds are more than twice as
          likely to land a job in a creative occupation, and this disparity is
          compounded by factors of gender, ethnicity, disability, and skill
          level. Unlike the FACTS study, data was collected through a national
          household survey.
        </p>

        <p>
          <Link
            href="https://www.frohfroh.de/32193/feat-fem-x-frohfroh-die-statistik"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.frohfroh.de/32193/feat-fem-x-frohfroh-die-statistik"
          >
            feat. Fem x frohfroh – Die Statistik
          </Link>{" "}
          [March 2020]
          <br />
          This article [in German] discusses the results of data analysis of
          gender representation in bookings for three Leipzig nightclubs in 2017
          and 2019, compiled by Featuring Feminism [feat. Fem], a Leipzig-based
          platform and network for discussion and exchange around feminism in
          clubs, culture, and art. Their methodology for gender analysis is
          similar to the FACTS methodology; their categories are male, female,
          and unknown. In 2019, totalling up the counts for all three
          nightclubs, 22.6% of artists booked are female.
        </p>

        <p>
          <Link
            href="https://vbain.co.uk/research/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://vbain.co.uk/research/"
          >
            Counting The Music Industry: The Gender Gap
          </Link>{" "}
          [October 2019]
          <br />
          Consultant Vick Bain conducted a study based on the analysis of more
          than 100 music publishers and 200 labels, with data on the gender of
          writers represented by UK publishers and artists signed to labels. The
          findings: 14.18% of the 12,040 writers represented by UK publishers
          are women, while female artists make up 19.69% of the rosters of acts
          signed to labels. The collection and presentation of this gender data
          is similar to FACTS. The report also includes information on the
          education and talent pipeline, the industry workforce, and the
          barriers facing female musicians. Similar to FACTS, the report
          includes a Recommendations section, which we frame as a Call to
          Action.
        </p>

        <p>
          <Link
            href="https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.01760/full"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.01760/full"
          >
            Orchestrated Sex: The Representation of Male and Female Musicians in
            World-Class Symphony Orchestras
          </Link>{" "}
          [August 2019]
          <br />
          This article in Frontiers in Psychology analyzes the gender
          distribution in forty orchestras from the UK, Europe, and the USA,
          which is very similar to the aims and methods of FACTS. The findings:
          women consistently make up less than half of players in an orchestra,
          and make up less than 15% of brass and percussion players. This study
          differs from FACTS in that it also analyzes practices adopted by
          orchestras for gender diversity, career patterns of orchestral
          musicians, and other broader topics that are currently outside the
          scope of FACTS.
        </p>

        <p>
          <Link
            href="https://wodjmag.com/enquete-2018-femmes-et-minorites-de-clubs-france.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://wodjmag.com/enquete-2018-femmes-et-minorites-de-clubs-france.pdf"
          >
            Inégalités de genre et musique électronique en 2018
          </Link>{" "}
          [July 2019]
          <br />
          This is a study [in French] of bookings by gender at 11 clubs in
          Paris, Lyon, and Marseille for the year 2018. Like the FACTS report,
          their findings include statistics for women, non-binary, and mixed
          acts. In addition, the report includes data about the geographical
          origins of acts booked in these clubs – whether they were local,
          international, or based in other cities in France. The findings: of
          the DJs booked at the eleven clubs studied, 8.56% are women, 0.22% are
          non-binary and 0.36% are mixed groups. They found that gender minority
          bookings were most frequently international acts.
        </p>

        <p>
          <Link
            href="https://mixmag.net/read/nina-kraviz-amelie-lens-most-festivals-of-2018-news"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://mixmag.net/read/nina-kraviz-amelie-lens-most-festivals-of-2018-news"
          >
            The list of &quot;most festivals played in 2018&quot;
          </Link>{" "}
          [April 2019]
          <br />
          This article references a study undertaken by Festicket that
          identified Nina Kraviz and Amelie Lens as the artists who appeared at
          the most festivals in 2018.
        </p>

        <p>
          <Link
            href="https://www.wikidata.org/wiki/User:PAC2/Gender_diversity"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.wikidata.org/wiki/User:PAC2/Gender_diversity"
          >
            Gender diversity in Wikipedia articles
          </Link>{" "}
          [ongoing]
          <br />
          This is a project that measures the gender diversity of the authors
          cited in Wikipedia articles. Its aims and methods are similar to those
          of FACTS in that it examines the list of citations in a Wikipedia
          article [its &quot;lineup&quot;], associates a gender with the
          author[s] [&quot;artist&quot;] of each citation, and then visualizes
          the gender statistics graphically.
        </p>

        <h3 className={styles.factsSubheadingDiscussion}>
          strengths and limitations of the study
        </h3>
        <p>
          Categorizing festival line-up slots by gender is not as simple as it
          may seem, so we developed guidelines for counting as accurately and
          consistently as possible. Nonetheless, some not-so-easy-to-answer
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
          Another very frequent phenomenon was the presence of different
          information about the same festival edition in different media
          sources. For instance, a festival&apos;s Resident Advisor page often
          lists a different number of acts than the Facebook event. In addition,
          programs are frequently updated as plans change, thus various versions
          can be found online. Quite a few websites or single web pages
          disappear, or substantially change over time, making it difficult to
          find the line-up in instances where initial gender counts were
          submitted a year or two ago. On the other hand, it is a huge benefit
          to have many helpers who are directly involved in local music
          communities, and therefore can supplement online research with
          first-hand knowledge.
        </p>

        <p>
          With ten years of data collection, we have a better look at trends
          over time, and have a significant advantage over surveys initiated
          more recently.
        </p>

        <p>
          We would have liked to conduct more data verification than we did. We
          reviewed 54 of 159 [34%] festival editions for the current study, but
          lacked the time and resources to recount more editions. Nevertheless,
          even if some numbers lack the verification we aimed for, the overall
          results should be only minorly affected. In addition, we assume that
          any potential errors in counting festival acts are random rather than
          systematic. Thus, errors should not systematically bias the results in
          any one direction, but instead even each other out.
        </p>

        <p>
          Assessing the categories of attendance, curators, and public funding
          is extremely difficult without the help of the festival organizers.
          The publicly available information about these categories is very
          limited. Most festivals do not disclose the names of their artistic
          direction team. This again illustrates the importance of communication
          with festival organizers. We believe that by involving curators and
          organizers, we can raise awareness and foster reflection about
          festival curation. In general, we often face a lack of transparency
          that limits gathering and analyzing data, as well as our ability to
          catalyze positive action to make the electronic music industry more
          representative.
        </p>

        <p>
          Selection bias is probably one of the most significant causes for
          possible distortion of the results. For example, organizers of
          festivals with a higher number of female acts might be more willing to
          take part in the survey, leading to an overestimation of female acts
          overall. Remedying this bias by counting all electronic music
          festivals in existence is unfortunately not achievable. In addition,
          publicly available data for some countries or regions are sparse and
          thus not representative.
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
            src={buildAssetUrl("images/facts2022/chapter5.svg")}
            alt="chapter five"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="diversity">5. additional issues of diversity</h2>

        <h3 className={styles.factsSubheadingDiversity}>
          counting race in FACTS
        </h3>
        <p>
          Electronic music festival line-ups, at least in Europe and North
          America, are overwhelmingly dominated by white artists. This is
          particularly troubling, as electronic dance music has its origins in
          queer, Black, and Latinx culture. Without these innovative DJs,
          artists, and audiences of colour we would not even have the subject of
          our study today. The Trouble Makers have discussed quantifying race in
          electronic music festival lineups for several years, and it was in
          2020 that we began to take action to understand how to approach the
          issue in a way that would provide meaningful data. We questioned if it
          is possible to categorize and quantify race within the framework of
          this study. While it is relatively straightforward to categorize an
          artist&apos;s gender from biographical material [and, indeed, more and
          more artists are listing their pronouns on social media and their
          websites], the specific categories we could use for race are far more
          complex to determine.{" "}
          <Link
            href="https://www.ons.gov.uk/file?uri=/census/2011census/howourcensusworks/howweplannedthe2011census/questionnairedevelopment/finalisingthe2011questionnaire/final-recommended-questions-2011-ethnic-group_tcm77-183998.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.ons.gov.uk/file?uri=/census/2011census/howourcensusworks/howweplannedthe2011census/questionnairedevelopment/finalisingthe2011questionnaire/final-recommended-questions-2011-ethnic-group_tcm77-183998.pdf"
          >
            Census data
          </Link>
          , for example in the United Kingdom, presents an apt example of the
          challenge, as the list of ethnic groups is different depending on if
          the location is England/Wales, or Scotland/Northern Ireland. In
          addition, racial discrimination may vary from country to country. An
          artist considered white in one country might be considered a person of
          color in another country, making it difficult to summarize findings
          across countries.
        </p>
        <p>
          The social construction of race, the ongoing structural discrimination
          based on racism and racialization, and the ways in which white
          supremacy has wielded the idea of race to commit severe harm in the
          world are important considerations. We conducted several interviews
          and found that race is a difficult issue for anyone who is thoughtful
          about the topic. People are in the course of deconstructing and
          challenging traditional racial categories. We need to appreciate that
          we are in a period of flux, and that this is a subject worth wrestling
          with. The best way to respond to the challenge is to allow people to
          use the categories of their society, to let people define themselves
          [e.g., via an artist survey]. Given the nature of this grassroots,
          voluntary FACTS project, executed by a very small number of artists in
          their spare time, it quickly became clear that our options to acquire
          reliable data about racial self-identification are extremely limited
          without the aid of, for example, an academic institutional
          partnership. Our attempts to find potential partners for this purpose
          were not yet successful. Consequently, we decided the best way to
          begin was with a qualitative [rather than a quantitative] study, which
          has taken shape as a series of conversations.
        </p>
        <p>
          We started to consult with artists of color from the female:pressure
          network about their thoughts on how the FACTS study could approach
          race, asking them these three questions:
        </p>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--diversity"]}`}
        >
          <li>
            What are your thoughts about the electronic music scene and the
            visibility of artists of color and marginalised ethnic groups?
          </li>
          <li>
            Would you like to give us insight into your personal experience in
            the scene?
          </li>
          <li>
            Do you have any ideas about how to analyse the representation of
            race and ethnicity at festivals of electronic music in the FACTS
            survey?
          </li>
        </ul>
        <p>
          From these conversations arose several important points to take into
          account, one of them being that every world region has its own
          definition of race and of racial categories. More specific issues are
          described in more detail below.
        </p>

        <h3 className={styles.factsSubheadingDiversity}>
          recurring themes included:
        </h3>
        <ul
          className={`${styles.factsBulletList} ${styles["factsBulletList--diversity"]}`}
        >
          <li>
            Dependence on the goodwill of a relatively small number of
            gatekeepers in order to get booked and recognized in a scene where
            artists of color and marginalized genders are mostly
            underrepresented.
          </li>
          <li>
            Curators, booking agents, and other decision makers who act
            effectively as the gatekeepers of festival lineups seem to be
            predominantly white and male. Moreover, key festivals are
            monopolised by prominent booking agencies.
          </li>
          <li>
            The status of record labels and releases of music are factors that
            affect the perception of and the demand for artists in the booking
            ecosystem. Women, and gender minorities are underrepresented as
            producers and as signed artists, which limits their visibility.
          </li>
          <li>
            Not only is the lack of representation of artists of color
            problematic, but also a kind of tokenization that overlooks the
            local artist who belongs to a marginalized group in favor of an
            international artist.
          </li>
          <li>
            The fundamental role of class [and caste in India] and hence
            economic and cultural capital.
          </li>
          <li>
            The undervaluing and lack of acknowledgement of the work and
            contributions of women, artists of color and gender minorities to
            the music industry and the preservation of white and/or male
            dominance as a source of culture and innovation.
          </li>
          <li>
            Discrimination against women and gender minorities intersecting with
            racism and lack of economic and institutional power.
          </li>
          <li>
            A perceived huge gap between genders and races in regard to artistic
            opportunities and potential to earn income. Where women, artists of
            color and gender minorities are included, opportunities are
            typically limited to artists who meet Western standards of beauty
            and desirability, cultural norms and in some cases, particular
            ethnic groups [in Europe].
          </li>
          <li>
            Limited access to means of production, knowledge resources, mutual
            exchange with peers, and lack of kindred role models.
          </li>
          <li>The necessity of education and awareness to achieve equity.</li>
          <li>
            Another issue of diversity and inclusion/exclusion that is
            increasingly brought into focus is that of artists and also
            attendees of festivals with disabilities.
          </li>
          <li>
            Interviewees also challenged the white and Western framing of
            discussions about diversity and inclusion. Who is doing the
            including? They called for more space where marginalized groups can
            voice what is important to them.
          </li>
          <li>
            The significance of confidence-building measures in case we
            implement the artist survey [i.e. asking artists to self-identify].
            Who researches might be quite as important as what is being
            researched. We must not come across as a &quot;bunch of white
            saviors&quot;.
          </li>
          <li>
            While most interviewees think that numbers are useful tools to raise
            awareness about structural lacks of diversity, there are different
            opinions about how such data could be obtained. A minority of our
            interviewees suggested we should just go ahead and count according
            to the outward appearance of an artist and establish just a few very
            rough categories. The majority is more careful when it comes to the
            technical approach to such data collection and would prefer to be
            asked about how they identify before being put in a box by a
            stranger.
          </li>
          <li>
            General tokenization of a few artists of color who then might even
            be confused with one another if they happen to have a similar
            complexion.
          </li>
          <li>
            The need to establish independent structures and networks for mutual
            support.
          </li>
          <li>
            Artists of color, women and gender minorities face a wide range of
            physical, mental and emotional challenges when they have to teach
            people, advocate on their own behalf and rehash their bad
            experiences continually.
          </li>
          <li>
            Hope for future generations and perceived positive change of
            discourse, growing empowerment.
          </li>
        </ul>
        <p>
          We plan to continue our work on this project, for now independently of
          FACTS, as we work to discover the best way to collect and analyze data
          about artists of color in electronic music festival lineups.
        </p>

        <h3 className={styles.factsSubheadingDiversity}>
          female and non-binary artists and slot hierarchy
        </h3>
        <p>
          As for other future lines of inquiry, it would be interesting to know
          if female and non-binary artists are generally booked in less
          prominent time slots. It would be difficult to quantify this data, but
          perhaps a count of the gender of headliners would shed some light on
          this topic.
        </p>

        <h3 className={styles.factsSubheadingDiversity}>
          female and non-binary artists in leadership roles
        </h3>
        <p>
          As{" "}
          <Link
            href="https://lazerguidedreporter.com/2018/02/07/researching-gender-in-music-gendered-space-female-visibility-redesigning-environments/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://lazerguidedreporter.com/2018/02/07/researching-gender-in-music-gendered-space-female-visibility-redesigning-environments/"
          >
            Lazer Guided Reporter
          </Link>{" "}
          mentions in her MA dissertation, &quot;There is a limiting of space in
          the industry where women can be visible in positions of musical
          control.&quot; It would be helpful to have collected more data about
          festival organizers than we did, but this information was impossible
          to find for many of the festivals that we included.
        </p>

        <h3 className={styles.factsSubheadingDiversity}>ageism</h3>
        <p>
          As made clear by the 2021 Resident Advisor article,{" "}
          <Link
            href="https://ra.co/features/3930"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://ra.co/features/3930"
          >
            &quot;A Barrier to Being Seen: Ageism and Sexism Intersect on the
            Dance Floor&quot;
          </Link>
          , there are additional barriers for women DJs who are older. It would
          be enlightening to collect data on the age of the performers in
          lineups, though certainly time consuming and not possible in many
          cases as many artists do not list their age in their online presence.
          Again, perhaps a count of the age ranges of headliners would be
          useful.
        </p>

        <h3 className={styles.factsSubheadingDiversity}>ableism</h3>
        <p>
          The discrimination in favour of able-bodied artists and audiences has
          gained increasing attention. Institutions like the{" "}
          <Link
            href="https://www.musicboard-berlin.de/en/awareness/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.musicboard-berlin.de/en/awareness/"
          >
            Musicboard Berlin
          </Link>
          , for example, started to focus their funding programs on projects
          that foster the participation of people with disabilities. The
          nonprofit organization{" "}
          <Link
            href="https://medium.com/she-her/introducing-half-access-making-live-music-accessible-6159046537e"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://medium.com/she-her/introducing-half-access-making-live-music-accessible-6159046537e"
          >
            Half Access
          </Link>{" "}
          maintains a database that provides accessibility information about
          venues to help disabled people to prepare for their visit. It would be
          illuminating to collect data on which festivals have clear,
          easy-to-find information on the accessibility of their event, both for
          performing artists and audience members.
        </p>
      </section>

      <section className={styles.factsChapter6}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2022/chapter6.svg")}
            alt="chapter six"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="action">6. call to action</h2>
        <p>
          Despite the rise in gender diversity at electronic music festivals
          over the past decade, the proportion of female and non-binary acts is
          still significantly lower than that of male acts. We would thus like
          to share some suggestions from our own experience and that of many
          friends and colleagues to help improve the gender diversity among
          music festivals.
        </p>
        <p>
          In preparation for this report, we analyzed several festivals which
          have been included in every edition of the FACTS report and which
          showed a trend toward greater gender diversity. We emailed the
          organizers of these festivals to ask them how they achieved this
          trend, whether any conscious action was taken, and what they learned
          in the process. Several organizers wrote back to us, and some of their
          feedback has been incorporated into the list below.
        </p>
        <p>
          <b>
            Here are some elucidating comments from the organizers we contacted:
          </b>
        </p>
        <blockquote>
          &quot;On a personal level it was impossible to not react towards
          gender diversity improvement movements and campaigns everywhere [in
          the past few years]…the action taken was quite simple actually…it was
          all about researching more female artists and booking them…I think
          that the most important lesson I&apos;ve learned is the power that a
          more diverse line-up has on a local grassroots ecosystem…the snowball
          effect it causes makes me the happiest person…you slowly start to
          perceive that music has the power of social and political
          change.&quot;
          <br />
          Chico Dub of{" "}
          <Link
            href="https://novasfrequencias.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://novasfrequencias.com/"
          >
            Novas Frequências
          </Link>
        </blockquote>
        <br />
        <blockquote>
          &quot;The catalyst for the increase was/is the ongoing realization
          that unbalanced line-ups don&apos;t occur because there are no FLINTA
          artists to book but because they don&apos;t get booked as often and
          paid less, which results in a lack of representation and general
          visibility in the art and music scene…As a festival, we have to
          realize that we are part of and acting in a system and we have to
          break out of that actively…I listen to FLINTA artists, buy their
          music, go to their parties and shows. As soon as this becomes a normal
          part of your music consumption practices, there is really nothing you
          have to change except booking artists who fit the best for your
          festival and shows. If the consumption of music changes, the booking
          changes as well…the underrepresentation, not only of FLINTA artists
          but also of BIPOC and LGBTQ+ artists is still going on and something
          you actively have to break through in your music consumption and
          booking practices. Here, the music industry as a whole, and that
          includes media coverage, needs to commit to active changes. In
          conclusion we&apos;ve learned as a festival that the effort for a
          balanced line-up not only broadens your knowledge and taste in music
          as bookers but also really makes a festival line-up much more
          interesting, diverse and elevated.&quot;
          <br />
          Nora Wenzler of{" "}
          <Link
            href="https://www.donaufestival.at/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.donaufestival.at/"
          >
            donaufestival
          </Link>
        </blockquote>
        <br />
        <blockquote>
          &quot;Gender equality is important, but also other forms of diverse
          representation – in terms of race, sexuality but also geographic
          representation. There is a noticeable general rise of consciousness
          when it comes to the need of diversity the music industry [and
          everywhere else, in fact] which has undoubtedly been also an effect of
          years of work of collectives like female:pressure, among others, which
          has given courage to a lot of women and female-identifying people to
          make music and become more visible. That&apos;s great and makes also
          our work easier having so many amazing female creators to choose from
          when programming. It is also important to include female-identifying
          programmers and curators in the process. We actively look for and try
          to encourage female-identifying artists to perform or foster
          collaborations which I think is important and encouraging, especially
          to people at the beginning of their careers. Also organizing workshops
          within our Unsound Lab program [workshops for young music industry
          professionals] about intersectional diversity in the music
          industry.&quot;
          <br />
          Gosia Płysa of{" "}
          <Link
            href="https://www.unsound.pl/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.unsound.pl/"
          >
            Unsound
          </Link>{" "}
          Krakow
        </blockquote>
        <br />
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
            Believe in a multi-faceted and heterogeneous electronic music scene.
            Strive for a less capitalistic approach to your listeners by
            supporting a more performance-oriented music culture.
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
            share.
          </li>
          <li>
            On the organizational level, install a mixed-gender team to program
            your festival&apos;s line-up.
          </li>
          <li>
            If you are interested in having a diverse line-up that reflects the
            state of the art in electronic music, you might take actions such as
            making public calls for participation and specifically make diverse
            representation a criterion for selection. Be intentional and
            transparent about your inclusivity goals.
          </li>
          <li>
            Support your local underground scene by connecting with record
            dealers and music journalists who are experts in the field.
          </li>
          <li>
            If you have the capacity, include discussion and skill-sharing
            programs to promote diversity and inclusion in the electronic music
            industry. Host workshops on topics such as music production, gear
            selection, music promotion, and other music business skills.
            Workshops and discussions can be funded in a variety of ways, from
            ticket sales to donations to institutional funding from
            socio-cultural programs, for example.
          </li>
          <li>
            Ensure safe working conditions and accountability at your festival
            by training personnel in cultural sensitivity and inclusion, so that
            all artists are treated with respect, regardless of race or gender.
            Consider often-overlooked details such as cooperative and safe
            childcare for the families of artists and staff and gender-neutral
            toilet facilities.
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
            a certificate for clubs and festivals.
          </li>
          <li>
            We would like to see widespread adoption of a &quot;Code of
            Conduct&quot; by electronic music festivals. A good example of such
            a code was posted in 2018 by{" "}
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
            their line-ups fail to be diverse or inclusive. We think such
            strategies are effective at making promoters and curators question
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
            . More on inclusion riders can be found here:{" "}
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
          <li>
            Cover equality initiatives within the scene, such as when an artist
            adopts an inclusion rider.
          </li>
          <li>
            Cover collectives, communities, and events that continue to do
            excellent work in regards to gender and racial diversity; to show
            that it&apos;s possible, more so when these initiatives are
            successful.
          </li>
          <li>
            Include commentary from artists of marginalized genders, especially
            those of color, on a range of topics, not just equality and race.
          </li>
          <li>
            Provide a broader perspective on women DJs, such as their technical
            acuity, whether they work in other areas such as production or
            promoting events.
          </li>
          <li>
            Incorporate women into other commemorative initiatives outside of
            Women&apos;s History Month.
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
            talking more freely and frequently about these issues.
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
            financial barriers.
          </li>
          <li>
            Understand that arts initiatives serve as a useful knowledge base
            for evaluating how structural discrimination affects individuals and
            are a crucial component of freedom of expression [see, for example,{" "}
            <Link
              href="https://www.coe.int/en/web/culture-and-heritage/manifesto-on-the-freedom-of-expression-of-arts-and-culture-in-the-digital-era"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.coe.int/en/web/culture-and-heritage/manifesto-on-the-freedom-of-expression-of-arts-and-culture-in-the-digital-era"
            >
              The Council of Europe&apos;s Manifesto
            </Link>{" "}
            on the Freedom of Expression of Arts and Culture in the Digital
            Era].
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
            will not be attacked for doing so].
          </li>
          <li>
            If you feel safe to do so, contact and/or call out festivals on
            social media when you see a lineup comprised entirely or mostly of
            white cis-male artists. Festival organizers are very motivated by
            what they perceive will bring the largest audience to their
            carefully planned event. Change their perceptions of what audiences
            want by demanding more diverse lineups.
          </li>
        </ul>
      </section>

      <section className={styles.factsChapter7}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2022/chapter7.svg")}
            alt="chapter seven"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="credits">7. credits and provisions</h2>

        <h3 className={styles.factsSubheadingCredits}>acknowledgements</h3>
        <p>
          We wish to thank Dr. C. Patrick Burrowes, historian and humanities
          scholar, for his counsel and guidance in the initial stage of our
          research regarding the representation of Black artists and artists of
          color in electronic music culture.
        </p>
        <p>
          We wish to thank the artists we interviewed for sharing their
          experiences and thoughts about race and ethnicity in the electronic
          music scene.
        </p>

        <h3 className={styles.factsSubheadingCredits}>disclaimer</h3>
        <p>
          We conducted this study to the best of our knowledge, trying to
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
          We are happy to share the final dataset from the FACTS 2022 study upon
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
          Angelika Lepper [Utting am Ammersee]
          <br />
          Corina MacDonald [Montreal]
          <br />
          Jaquelyne Kwenda [Johannesburg]
          <br />
          Meg Wilhoite [East Bay]
          <br />
          Michelle Endo [San Francisco]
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
        <p>Noémie Burel [Berlin]</p>

        <h3 className={styles.factsSubheadingCredits}>
          data collection helpers
        </h3>
        <p>
          Alejandra Cardenas [Berlin], Anja Weber [Berlin], Caro Churchill
          [Manchester], Christina Nemec [Vienna], Jules Marks [Brighton], Kim
          Pohas [Los Angeles], Maxi Allesch [Vienna], Maria Hamilton [Madrid],
          Olivia Louvel [London], Paulina Lasa [Mexico City], Paulinhx Desbats
          [Berlin], Yvonne Kiely [Galway] + others
        </p>
      </section>

      <section className={styles.factsChapter8}>
        <figure className="figurePictures">
          <Image
            className={styles.factsChapterImage}
            src={buildAssetUrl("images/facts2022/chapter8.svg")}
            alt="chapter eight"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="appendices">8. appendices</h2>
        <p>
          for the appendices see the{" "}
          <a
            href={buildAssetUrl("pdfs/FACTS2022-femalepressure.pdf")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="FACTS 2022 pdf [1.4 mb]"
          >
            FACTS 2022 pdf
          </a>
          , pages 52–104.
        </p>
        <p>
          appendix 1: Gender Proportions for All Festivals by Year [2012 to
          2021] <span className={styles.pageNumbers}>p.52</span>
          <br />
          appendix 2: Gender Proportions by Country and Year [2012 to 2021]{" "}
          <span className={styles.pageNumbers}>p.75</span>
          <br />
          appendix 3: Gender Proportions by Country, Festival, and Year [2012 to
          2021] <span className={styles.pageNumbers}>p.81</span>
          <br />
          appendix 4: Gender Proportions by Festival Line-Up Size [2012 to 2021,
          2020 to 2021] <span className={styles.pageNumbers}>p.98</span>
          <br />
          appendix 5: Ranking of Festivals by Female Proportion [2020 and 2021]{" "}
          <span className={styles.pageNumbers}>p.99</span>
          <br />
          appendix 6: Ranking of Festivals by Male Proportion [2020 and 2021]{" "}
          <span className={styles.pageNumbers}>p.102</span>
        </p>

        <Image
          className={styles.factsEndImage}
          unoptimized={true}
          src={buildAssetUrl("images/facts2022/back-cover.png")}
          alt="FACTS 2022 back cover"
          width={1200}
          height={1697}
        />
        <p className={styles.factsFigureDescription}>
          graphic design by{" "}
          <Link
            href="https://elisametz.de/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://elisametz.de/"
          >
            Elisa Metz
          </Link>
          , photo by{" "}
          <Link
            href="https://www.instagram.com/frederikewetzels"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkFacts}
            title="https://www.instagram.com/frederikewetzels"
          >
            Frederike Wetzels
          </Link>
        </p>
      </section>
    </div>
  )
}
