import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import "./facts-2024.scss"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2024",
  description:
    "female:pressure FACTS 2024: the sixth edition of the study quantifying gender distribution of artists performing at electronic music festivals worldwide.",
})

export default () => {
  return (
    <>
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
        <div className="factsSummaryWrapper">
          <h2>summary</h2>
          <p>
            the female:pressure FACTS study quantifies the gender distribution
            of artists performing at electronic music festivals worldwide and
            has published reports since 2013. over the past decade, FACTS has
            revealed a rise in the proportion of female acts from{" "}
            <span className="factsStat">9.2%</span> in 2012 to{" "}
            <span className="factsStat">30.0%</span> in 2023. the data on
            non-binary artists shows an increase from{" "}
            <span className="factsStat">0.4%</span> in 2017 to{" "}
            <span className="factsStat">3.3%</span> in 2023.
          </p>
          <div className="factsDownloadLinks">
            <Link
              href="https://femalepressure.net/FACTS2024-femalepressure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
              title="1.4 mb"
            >
              download low res pdf
            </Link>
            <Link
              href="https://femalepressure.net/FACTS2024-femalepressure-print.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
              title="30 mb"
            >
              download print resolution pdf
            </Link>
          </div>

          <div>
            <h3 className="factsSummaryHeadingBackground">background</h3>
            <p className="factsSummaryTextBackground">
              The female:pressure FACTS report has been a continuous project
              undertaken by volunteer members of the female:pressure network to
              quantify the gender distribution of artists performing at
              electronic music festivals worldwide. FACTS 2024 is the sixth
              edition of the report, which was first published in 2013, and
              updated in 2015, 2017, 2020, and 2022.
            </p>
          </div>

          <div>
            <h3 className="factsSummaryHeadingMethods">methods</h3>
            <p className="factsSummaryTextMethods">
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
            <h3 className="factsSummaryHeadingResults">results</h3>
            <p className="factsSummaryTextResults">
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
            <h3 className="factsSummaryHeadingConclusion">conclusion</h3>
            <p className="factsSummaryTextConclusion">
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

          <h3 className="factsSummaryHeadingConclusion">quick links</h3>
          <div className="factsSectionNav">
            <span>
              FACTS 2024 –{" "}
              <Link href="#introduction" className="clickLinkFacts">
                introduction
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#methods" className="clickLinkFacts">
                methods
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#results" className="clickLinkFacts">
                results
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#discussion" className="clickLinkFacts">
                discussion
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#action" className="clickLinkFacts">
                call to action
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#credits" className="clickLinkFacts">
                credits and provisions
              </Link>
            </span>
            <span>
              FACTS 2024 –{" "}
              <Link href="#appendices" className="clickLinkFacts">
                appendices
              </Link>
            </span>
          </div>
        </div>
      </section>
      <section>
        <div className="factsInfographicGrid">
          <div>
            <Image
              className="factsInfographic"
              unoptimized={true}
              src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/facts2024_instagram_1080x1080px_blue3.png"
              alt="FACTS 2024 infographic"
              width={1080}
              height={1080}
            />
            <p className="factsFigureDescription">
              infographic by{" "}
              <Link
                href="https://elisametz.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLinkFacts"
              >
                Elisa Metz
              </Link>
            </p>
          </div>
          <div>
            <Image
              className="factsInfographic"
              unoptimized={true}
              src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/facts2024_instagram_1080x1080px_blue2.png"
              alt="FACTS 2024 infographic"
              width={1080}
              height={1080}
            />
            <p className="factsFigureDescription">
              infographic by{" "}
              <Link
                href="https://elisametz.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="clickLinkFacts"
              >
                Elisa Metz
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.07.10.png"
            alt="chapter one"
            width={725}
            height={200}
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
            className="clickLinkFacts"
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

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.10.02.png"
            alt="chapter two"
            width={720}
            height={200}
          />
        </figure>
        <h2 id="methods">2. methods</h2>

        <h3 className="factsSubheadingMethods">aims and objectives</h3>
        <p>
          The aim of the present study was to assess the gender distribution
          among artists performing at electronic music festivals around the
          world. Specifically, we wanted to: assess the gender proportions among
          artists performing at electronic music festivals taking place in the
          years 2022 and 2023; assess trends in gender proportions from 2012 to
          2023; and assess differences in these gender proportions for regions,
          countries, and other festival characteristics. Gender proportions are
          assessed for female, male, non-binary, and mixed acts [non-binary only
          for data starting in 2017].
        </p>

        <h3 className="factsSubheadingMethods">data collection</h3>
        <p>
          Data was collected for countries worldwide with no restrictions. We
          used a standardised online form to collect sets of data for each
          festival edition. The survey&apos;s focus is on electronic music
          festivals. The Trouble Makers assembled the list of festivals from
          previous FACTS surveys, lists of electronic music festivals found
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
        <ul className="factsBulletListMethods">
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
          The number of acts were counted per slot of stage time.
          &quot;Acts&quot; include musical and visual artists or bands who
          appear on stage/on screen, as they are listed in the festival&apos;s
          program. We did not count installations, film screenings, or
          conference programs.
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
          of the mean total number of acts per festival edition.
        </p>

        <h3 className="factsSubheadingMethods">data analysis</h3>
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

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.10.21.png"
            alt="chapter three"
            width={726}
            height={200}
          />
        </figure>
        <h2 id="results">3. results</h2>

        <h3 className="factsSubheadingResults">
          number of festivals and festival type
        </h3>
        <p>
          In this edition of the study, we collected data for 175 festival
          editions [of 110 different festivals] from 2022 to 2023. This includes
          103 festival editions in 2022 and 72 in 2023. Adding this to the
          previous data, female:pressure has collected data for 1008 festival
          editions [281 festivals] from 2012 to 2023.
        </p>
        <p>
          The dimensions of the FACTS reports grew over time. In the first
          report [2013], 3,970 artists from 53 festivals were included, while in
          the 2015 report 2,096 artists from 44 festivals were included.
          Starting in 2017, new artists and festivals were added to the previous
          data. For the current report [2024], we added 11,353 artists from 175
          new festival editions to obtain a total of 56,457 artists from 1008
          festival editions.
        </p>
        <p className="factsTableDescription">
          table 1. number of festivals [n, %] by year
        </p>
        <Image
          className="factsTableImageHalf"
          unoptimized={true}
          src="/images/facts2024/table1.svg"
          alt="table 1: number of festivals by year"
          width={500}
          height={634}
        />

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="/images/facts2024/figure1-1.png"
          alt="figure 1.2: growth of the reports"
          width={1000}
          height={654}
        />
        <p className="factsFigureDescription">
          figure 1.1 growth of the reports by number of festivals
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="/images/facts2024/figure1-2.png"
          alt="figure 1.2: growth of the reports"
          width={1000}
          height={609}
        />
        <p className="factsFigureDescription">
          figure 1.2 growth of the reports by number of festival editions
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="/images/facts2024/figure1-3.png"
          alt="figure 1.3: growth of the reports"
          width={1000}
          height={654}
        />
        <p className="factsFigureDescription">
          figure 1.3 growth of the reports by number of artists
        </p>

        <p>
          For 2022 to 2023, festivals from 35 countries were included with 126
          [72.0%] festival editions from Europe and 25 [14.3%] from North
          America. The majority of festival editions [85.7%] took place onsite.
          Overall, the mean festival size was 56 acts with a minimum of 2 and a
          maximum of 726 acts per festival; in total, 56,457 acts are included
          [2012 to 2023].
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="/images/facts2024/figure2.png"
          alt="figure 2: mean festival size over time"
          width={1200}
          height={702}
        />
        <p className="factsFigureDescription">
          figure 2. mean festival size in number of acts over time [2012 to
          2023]
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions of festival acts
        </h3>
        <p>
          For the period from 2012 to 2023,{" "}
          <span className="factsStat">20.9%</span> of all acts are female, while{" "}
          <span className="factsStat">69.3%</span> are male,{" "}
          <span className="factsStat">7.1%</span> are mixed acts,{" "}
          <span className="factsStat">1.3%</span> are non-binary acts [starting
          from 2017], and <span className="factsStat">1.9%</span> are
          unidentified. For the newly collected data for festivals from 2022 to
          2023, there are <span className="factsStat">29.8%</span> female acts,{" "}
          <span className="factsStat">2.5%</span> non-binary acts,{" "}
          <span className="factsStat">58.4%</span> male acts,{" "}
          <span className="factsStat">6.9%</span> mixed, and{" "}
          <span className="factsStat">2.3%</span> unidentified acts.
        </p>

        <Image
          className="factsFigureImageHalf"
          unoptimized={true}
          src="/images/facts2024/figure3-1.svg"
          alt="figure 3.1: gender proportions of festival acts 2012-2023"
          width={1360}
          height={910}
        />
        <p className="factsFigureDescription">
          figure 3.1. gender proportions of festival acts 2012-2023
        </p>

        <Image
          className="factsFigureImageHalf"
          unoptimized={true}
          src="/images/facts2024/figure3-2.svg"
          alt="figure 3.1: gender proportions of festival acts 2022-2023"
          width={1360}
          height={910}
        />
        <p className="factsFigureDescription">
          figure 3.2. gender proportions of festival acts 2022-2023
        </p>

        <h3 className="factsSubheadingResults">gender proportions over time</h3>
        <p>
          From 2012 to 2023, there is an increase in the number of female
          artists and a decrease in the number of male artists.
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.27.00.png"
          alt="figure 4: female acts in % over time"
          width={1024}
          height={400}
        />
        <p className="factsFigureDescription">
          figure 4. female acts in % over time [2012 to 2023]
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.28.48.png"
          alt="figure 5: female, male, non-binary, and mixed acts over time"
          width={1024}
          height={400}
        />
        <p className="factsFigureDescription">
          figure 5. female, male, non-binary, and mixed acts in % over time
          [2012 to 2023]
        </p>

        <p className="factsTableDescription">
          table 4. female, male, non-binary, mixed, and unidentified acts in %
          over time
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.30.48.png"
          alt="table 4: gender proportions over time"
          width={1024}
          height={300}
        />

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.32.32.png"
          alt="figure 6: female acts for festivals with 10 or 11 years of data"
          width={1024}
          height={400}
        />
        <p className="factsFigureDescription">
          figure 6. female acts in % for festivals with data for 10 or 11 years
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions for different regions
        </h3>
        <p>
          Comparing festivals across regions from 2022 to 2023, there were 31.3%
          female acts at European festivals and 25.9% female acts at North
          American festivals.
        </p>

        <Image
          className="factsFigureImageHalf"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.34.33.png"
          alt="figure 7: gender proportions for European and North American festivals"
          width={633}
          height={500}
          style={{ height: "auto" }}
        />
        <p className="factsFigureDescription">
          figure 7. gender proportions for European [top] and North American
          [bottom] festivals [2022 to 2023]
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.37.11.png"
          alt="figure 8: female proportions for European and North American festivals over time"
          width={1024}
          height={400}
        />
        <p className="factsFigureDescription">
          figure 8. female proportions for European and North American festivals
          in % over time [2012 to 2023]
        </p>

        <p className="factsTableDescription">
          table 5. gender proportions for all regions [2022 to 2023]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.39.19.png"
          alt="table 5: gender proportions for all regions"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by country
        </h3>
        <p>
          Gender proportions are quite different when comparing across
          countries. From 2012 to 2023, festivals in Portugal, Mexico, and
          Russia have the lowest percentages of female acts [less than 13%]
          while festivals in Slovenia and Sweden have the highest percentage
          [over 36%].
        </p>

        <p className="factsTableDescription">
          table 6. gender proportion of acts by country [2012 to 2023], for
          countries with ten or more festivals
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.41.01.png"
          alt="table 6: gender proportions by country 2012-2023"
          width={973}
          height={400}
        />

        <p className="factsTableDescription">
          table 7. gender proportion of acts by country [2022 to 2023]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.43.27.png"
          alt="table 7: gender proportions by country 2022-2023"
          width={1024}
          height={400}
        />

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.45.17.png"
          alt="figure 9: female proportions for selected countries over time"
          width={1024}
          height={400}
        />
        <p className="factsFigureDescription">
          figure 9. female proportions for selected countries in % over time
          [2012 to 2023]
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions by size of line-up
        </h3>
        <p>
          In general, the smaller a festival line-up, the higher the percentage
          of female acts. Conversely, larger festivals tend to have higher
          percentages of male acts.
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.47.51.png"
          alt="figure 10: gender proportions by festival size"
          width={921}
          height={500}
        />
        <p className="factsFigureDescription">
          figure 10. female, male, non-binary and mixed acts by festival size in
          three [top] and five [bottom] categories [2022 to 2023]
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions by audience size
        </h3>
        <p>
          Festivals with larger audience sizes also have higher proportions of
          male acts.
        </p>

        <p className="factsTableDescription">
          table 8. gender proportions by audience size [attendance] [2022 to
          2023]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.51.32.png"
          alt="table 8: gender proportions by audience size"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by gender of curators
        </h3>
        <p>
          The proportion of female acts is highest for festivals with an all
          female team [62.7%], while festivals with an all male team only have
          27.0% female acts. The proportion of non-binary acts is also highest
          for festivals with an all female team [6.7%]. Notably, for 94 out of
          175 festival editions that we counted for 2022 and 2023 we could not
          find information on who curated the line-ups.
        </p>

        <p className="factsTableDescription">
          table 9. gender proportions by the gender of festival&apos;s artistic
          directors [2022 to 2023]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.53.31.png"
          alt="table 9: gender proportions by gender of artistic directors"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by funding
        </h3>
        <p>
          For festivals with public funding the percentage of female acts is
          34.6%, while for festivals with no public funding the percentage of
          female acts is 28.0%.
        </p>

        <p className="factsTableDescription">
          table 10. gender proportions by public funding [2022 to 2023]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.55.25.png"
          alt="table 10: gender proportions by public funding"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          top 10 festivals with the highest proportions of female acts
        </h3>

        <p className="factsTableDescription">
          table 12. top ten festivals by female proportion in 2022 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-10.58.57.png"
          alt="table 12: top ten festivals by female proportion in 2022"
          width={1024}
          height={300}
        />

        <p className="factsTableDescription">
          table 13. top ten festivals by female proportion in 2023 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-11.00.02.png"
          alt="table 13: top ten festivals by female proportion in 2023"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          top 10 festivals with the highest proportions of male acts
        </h3>

        <p className="factsTableDescription">
          table 14. top ten festivals by male proportion in 2022 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-11.01.40.png"
          alt="table 14: top ten festivals by male proportion in 2022"
          width={1024}
          height={300}
        />

        <p className="factsTableDescription">
          table 15. top ten festivals by male proportion in 2023 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-11.03.06.png"
          alt="table 15: top ten festivals by male proportion in 2023"
          width={1024}
          height={300}
        />
      </section>

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.10.53-1.png"
            alt="chapter four"
            width={724}
            height={200}
          />
        </figure>
        <h2 id="discussion">4. discussion</h2>

        <h3 className="factsSubheadingDiscussion">
          summary of the results and conclusion
        </h3>
        <p>
          In our present study assessing festival acts from 2022 to 2023, we
          found that 29.8% of all acts were female, 58.4% were male, 2.5% were
          non-binary, and 6.9% were mixed. The proportion of female acts overall
          rose from 9.2% in 2012 to 29.8% in the 2022 to 2023 counting period.
          We see a steady rise in female acts in electronic music festivals over
          the past ten years. However, currently only 29.8% of all acts are
          female in comparison to 58.4% male acts.
        </p>

        <h3 className="factsSubheadingDiscussion">
          comparison with other studies
        </h3>
        <p>
          <Link
            href="https://www.wikidata.org/wiki/User:PAC2/Gender_diversity"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            gender diversity in Wikipedia articles
          </Link>
          , ongoing — a project that measures the gender diversity of the
          authors cited in Wikipedia articles, with similar aims and methods to
          FACTS.
        </p>
        <p>
          <Link
            href="https://www.bookmorewomen.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            #bookmorewomen
          </Link>
          , ongoing — provides a visual representation of the gender imbalance
          of artists performing at music festivals by removing male artists from
          line-up posters. In 2023, results show that all-male acts made up 60
          percent of major US music festival line-ups.
        </p>
        <p>
          <Link
            href="https://www.tunecore.com/what-is-%20tunecore#be-the-change"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            BE THE CHANGE: Women in Music
          </Link>
          , 2023 — a study by Believe and TuneCore in collaboration with
          Luminate showing a &quot;perception gap&quot;: less than 60 percent of
          survey respondents believe gender discrimination is a major issue in
          the industry.
        </p>
        <p>
          <Link
            href="https://www.keychange.eu/s/Keychange-Pledge-2018-2022-Research-Report-Erasmus-University-of-Rotterdamdocx.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Keychange Pledge Research Report
          </Link>
          , 2022 — shows that gender balance achievement increased by
          approximately 25 percent [from 2.7% in 2018 to 28.5% in 2021] among
          signatories.
        </p>
        <p>
          <Link
            href="https://data.europa.eu/doi/10.2766/46315"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Open Method for Coordination
          </Link>
          , 2023 — EU member states experts publish findings on the status and
          working conditions of artists and cultural professionals, calling for
          fair opportunity, equality and diversity, and fair representation.
        </p>
        <p>
          <Link
            href="https://www.thejaguarfoundation.net/report"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Progressing Gender Representation In UK Dance Music
          </Link>
          , 2022 — commissioned by The Jaguar Foundation, indicating a gradual
          increase in non-male representation over time but pointing to the
          staying power of an industry &quot;boy&apos;s club.&quot;
        </p>

        <h3 className="factsSubheadingDiscussion">
          strengths and limitations of the survey
        </h3>
        <p>
          Categorising festival line-up slots by gender is not as simple as it
          may seem, so we developed guidelines for counting as accurately and
          consistently as possible. Another very frequent phenomenon is the
          presence of different information about the same festival edition in
          different media sources. On the other hand, it is a huge benefit to
          have many helpers who are directly involved in local music
          communities, and therefore can supplement online research with
          first-hand knowledge.
        </p>
        <p>
          Because of the reduction in volunteer hours, we were not able to
          conduct as much data verification as we would have liked. Our
          volunteers provided two independent counts of 11% of the festival
          editions but we were only able to verify 2% of those for the current
          study. Selection bias is probably one of the most significant causes
          for possible distortion of the results. Remedying this bias by
          counting all electronic music festivals in existence is unfortunately
          not achievable.
        </p>
      </section>

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-12.25.16.png"
            alt="chapter six"
            width={724}
            height={200}
          />
        </figure>
        <h2 id="action">5. call to action</h2>
        <p>
          Despite the rise in gender diversity at electronic music festivals
          over the past decade, the proportion of female and non-binary acts is
          still significantly lower than that of male acts. We would like to
          share some suggestions from our own experience and that of many
          friends and colleagues to help improve the gender diversity among
          music festivals.
        </p>

        <h3 className="factsSubheadingAction">
          points of action for festival organizers
        </h3>
        <ul className="factsBulletListAction">
          <li>
            Members of majority groups should actively show solidarity with
            minorities in the field; see, for example, the{" "}
            <Link
              href="https://recordingacademy.com/inclusion/inclusion-rider"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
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
            Network and collaborate with booking agencies that have diverse
            rosters.
          </li>
          <li>
            Delegate your curating power. Inform yourself about maker spaces and
            workshops that serve underrepresented groups in music production and
            skills.
          </li>
          <li>
            On the organizational level, install a mixed-gender team to program
            your festival&apos;s line-up.
          </li>
          <li>
            Make public calls for participation and specifically make diverse
            representation a criterion for selection.
          </li>
          <li>
            Ensure safe working conditions and accountability at your festival
            by training personnel in cultural sensitivity and inclusion.
          </li>
          <li>
            We would like to see widespread adoption of a &quot;Code of
            Conduct&quot; by electronic music festivals. A good example was
            posted in 2018 by{" "}
            <Link
              href="https://toomanyorg.wordpress.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              We Have a Voice
            </Link>
            .
          </li>
        </ul>

        <h3 className="factsSubheadingAction">points of action for artists</h3>
        <ul className="factsBulletListAction">
          <li>
            Connect yourself with local and/or global networks and seek out
            resources for female and non-binary artists, many of which are
            listed on the{" "}
            <Link
              href="http://www.femalepressure.net/fempress.html"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              female:pressure website
            </Link>
            .
          </li>
          <li>
            To artists in positions of relative cultural power, we applaud those
            who have shown solidarity with female and non-binary colleagues by
            boycotting festivals when their line-ups fail to be diverse or
            inclusive.
          </li>
          <li>
            Inclusion riders can be powerful tools. See, for example,
            DJ/Producer{" "}
            <Link
              href="https://pirate.com/en/blog/news/seven-percent-of-artists-have-an-inclusion-rider/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              Om Unit&apos;s inclusion rider
            </Link>
            .
          </li>
        </ul>

        <h3 className="factsSubheadingAction">
          points of action for journalists
        </h3>
        <ul className="factsBulletListAction">
          <li>
            Make sure that the pieces you pitch reflect the diversity of the
            scene.
          </li>
          <li>Cover equality initiatives within the scene.</li>
          <li>
            Include commentary from artists of marginalized genders on a range
            of topics, not just equality and race.
          </li>
          <li>
            Ask the crucial questions about booking agencies and funding
            opportunities within the scene.
          </li>
        </ul>

        <h3 className="factsSubheadingAction">
          points of action for policy advocacy groups and politicians
        </h3>
        <ul className="factsBulletListAction">
          <li>
            Determine whether or not your local public funding organizations
            attach diversity requirements to disbursement.
          </li>
          <li>
            Create and support initiatives for public arts funding that
            highlight diversity.
          </li>
          <li>
            Understand that arts initiatives serve as a useful knowledge base
            for evaluating how structural discrimination affects individuals.
          </li>
        </ul>

        <h3 className="factsSubheadingAction">
          points of action for festival attendees
        </h3>
        <ul className="factsBulletListAction">
          <li>
            If you see that a festival is creating an unsafe space for artists
            and/or attendees, please contact the festival organizers.
          </li>
          <li>
            If you feel safe to do so, contact and/or call out festivals on
            social media when you see a line-up comprised entirely or mostly of
            white cis-male artists.
          </li>
        </ul>
      </section>

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-12.27.16.png"
            alt="chapter seven"
            width={724}
            height={200}
          />
        </figure>
        <h2 id="credits">6. credits and provisions</h2>

        <h3 className="factsSubheadingCredits">disclaimer</h3>
        <p>
          We performed this study to the best of our knowledge, trying to
          validate and cross-check as much data as possible. We welcome any
          feedback in case of accidentally erroneous data. Please email{" "}
          <Link
            href="mailto:data@femalepressure.net"
            className="clickLinkFacts"
          >
            data@femalepressure.net
          </Link>
          .
        </p>

        <h3 className="factsSubheadingCredits">core FACTS team</h3>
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

        <h3 className="factsSubheadingCredits">graphic design</h3>
        <p>
          <Link
            href="https://elisametz.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Elisa Metz
          </Link>{" "}
          [Cologne]
        </p>

        <h3 className="factsSubheadingCredits">photography</h3>
        <p>
          <Link
            href="https://www.instagram.com/frederikewetzels"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Frederike Wetzels
          </Link>{" "}
          [Cologne]
        </p>

        <h3 className="factsSubheadingCredits">press</h3>
        <p>Angelika Lepper [Utting am Ammersee]</p>

        <h3 className="factsSubheadingCredits">data collection helpers</h3>
        <p>
          Caro Arroba [Quito], Imad / Immy Nowshari [Berlin], Hypermobil
          [Bielefeld], Lea Jung and her seminar students [Siegen], Maxi Allesch
          [Vienna], Olivia Louvel [Worthing], Paulinhx Desbats [Berlin], Pooja
          Bangad [Berlin], Queenie Charles [Toulouse], Rosa Wernecke [Berlin],
          Sarah Martinus [Berlin], Špela Cvetko [Ljubljana], Yvonne Kiely
          [Galway], Zeynep Özcan [Ann Arbor], Zoé Devaux [Brussels] + others
        </p>

        <h3 className="factsSubheadingCredits">
          festivals whose organizers sent data using our online form
        </h3>
        <p>
          3hd, Akousma, Bass Coast, Doel, Field Maneuvers, Grounded Festival,
          Listen, Maintenant, Meakusma, MIRA, MUTEK, Norbergfestival,
          Oscillation, Paradies Garten, Paradise City, Reperkusound, She Makes
          Noise, Sustain-Release, Work on Sunday
        </p>
      </section>

      <section>
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-12.27.27.png"
            alt="chapter eight"
            width={724}
            height={200}
          />
        </figure>
        <h2 id="appendices">7. appendices</h2>
        <p>
          for the appendices see the{" "}
          <Link
            href="https://femalepressure.net/FACTS2024-femalepressure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            pdf
          </Link>
          , pages 48–113.
        </p>
        <p>
          appendix 1: Gender Proportions for All Festivals by Year [2012 to
          2023] <span className="page">p.49</span>
          <br />
          appendix 2: Gender Proportions by Country and Year [2012 to 2023]{" "}
          <span className="page">p.76</span>
          <br />
          appendix 3: Gender Proportions by Country, Festival, and Year [2012 to
          2023] <span className="page">p.84</span>
          <br />
          appendix 4: Gender Proportions by Festival Line-Up Size [2012 to 2023,
          2022 to 2023] <span className="page">p.105</span>
          <br />
          appendix 5: Ranking of Festivals by Female Proportion [2022 and 2023]{" "}
          <span className="page">p.106</span>
          <br />
          appendix 6: Ranking of Festivals by Male Proportion [2022 and 2023]{" "}
          <span className="page">p.110</span>
        </p>

        <Image
          className="factsEndImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2024/03/screenshot-2024-03-04-at-12.27.47.png"
          alt="FACTS 2024 closing graphic"
          width={724}
          height={200}
        />
        <p className="factsFigureDescription">
          graphic design by{" "}
          <Link
            href="https://elisametz.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Elisa Metz
          </Link>
          , photo by{" "}
          <Link
            href="https://www.instagram.com/frederikewetzels"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Frederike Wetzels
          </Link>
        </p>
      </section>
    </>
  )
}
