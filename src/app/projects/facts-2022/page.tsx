import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import "./facts-2022.scss"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2022",
  description:
    "female:pressure FACTS 2022: the fifth edition of the survey quantifying gender distribution of artists performing at electronic music festivals worldwide.",
})

export default () => {
  return (
    <>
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
            className="factsCover"
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_twitter_1500x500px_1.png"
            alt="FACTS 2022 cover"
            width={1500}
            height={500}
            unoptimized={true}
          />
        </figure>
        <div className="factsSummaryWrapper">
          <h2>summary</h2>
          <p>
            The female:pressure FACTS survey quantifies the gender distribution
            of artists performing at electronic music festivals worldwide, and
            has published reports since 2013. FACTS 2022 reveals a rise in the
            proportion of female acts from{" "}
            <span className="factsStat">9.2%</span> in 2012 to{" "}
            <span className="factsStat">26.9%</span> in 2020–2021. The data on
            non-binary artists shows an increase from{" "}
            <span className="factsStat">0.4%</span> to{" "}
            <span className="factsStat">1.3%</span> from 2017 to 2021.
          </p>
          <div className="factsDownloadLinks">
            <Link
              href="https://femalepressure.net/FACTS2022-femalepressure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
              title="FACTS 2022 pdf [1.4 mb]"
            >
              download low res pdf
            </Link>
            <Link
              href="https://femalepressure.net/FACTS2022-femalepressure-print.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
              title="FACTS 2022 pdf [30 mb]"
            >
              download print resolution pdf
            </Link>
          </div>

          <div>
            <h3 className="factsSummaryHeadingBackground">background</h3>
            <p className="factsSummaryTextBackground">
              The female:pressure FACTS survey is a continuous project
              undertaken by volunteer members of the female:pressure network to
              quantify the gender distribution of artists performing at
              electronic music festivals worldwide. FACTS 2022 is the fifth
              edition of the survey, which was first published in 2013, and
              updated in 2015, 2017, and 2020.
            </p>
          </div>

          <div>
            <h3 className="factsSummaryHeadingMethods">methods</h3>
            <p className="factsSummaryTextMethods">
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
            <h3 className="factsSummaryHeadingResults">results</h3>
            <p className="factsSummaryTextResults">
              We collected data for 159 festival editions [of 109 unique
              festivals] that took place in 2020 and 2021. Adding this to the
              previous survey data, female:pressure has collected data for 833
              festival editions [264 unique festivals in total] from 2012 to
              2021 from 48 countries. The proportion of female acts rose from
              9.2% in 2012 to 26.9% in the current reporting period of 2020 to
              2021. As of 2021, 1.3% of all acts surveyed are non-binary and
              9.1% are mixed in comparison to 59.1% male acts. Larger festivals
              tend to have lower proportions of female and non-binary acts.
              Publicly funded festivals and festivals with female artistic
              directors have higher proportions of female acts.
            </p>
          </div>

          <div>
            <h3 className="factsSummaryHeadingConclusion">conclusion</h3>
            <p className="factsSummaryTextConclusion">
              We see a slow but steady rise in female and non-binary acts in
              electronic music festivals over the past decade. However, with
              female and non-binary acts comprising only a little over a quarter
              of all artists booked, there is still a significant imbalance in
              gender representation on electronic music festival stages today.
            </p>
          </div>

          <h3 className="factsSummaryHeadingConclusion">quick links</h3>
          <div className="factsSectionNav">
            <span>
              FACTS 2022 –{" "}
              <Link href="#introduction" className="clickLinkFacts">
                introduction
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#methods" className="clickLinkFacts">
                methods
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#results" className="clickLinkFacts">
                results
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#discussion" className="clickLinkFacts">
                discussion
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#diversity" className="clickLinkFacts">
                additional issues of diversity
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#action" className="clickLinkFacts">
                call to action
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
              <Link href="#credits" className="clickLinkFacts">
                credits and provisions
              </Link>
            </span>
            <span>
              FACTS 2022 –{" "}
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
              src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_instagram_1080x1080px_20220228_05.png"
              alt="FACTS 2022 infographic 1"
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
              src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_instagram_1080x1080px_20220228_02.png"
              alt="FACTS 2022 infographic 2"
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

      <section className="factsChapter1">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            src="/images/facts2024/chapter1.svg"
            alt="chapter one"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="introduction">1. introduction</h2>
        <p>
          The female:pressure FACTS survey is a continuous project that
          quantifies the gender distribution of artists performing at electronic
          music festivals worldwide. The survey is undertaken by volunteer
          members of the female:pressure network. FACTS 2022 is the fifth
          edition of the survey, which was first published in 2013 and updated
          in 2015, 2017, and 2020.
        </p>
        <p>
          The FACTS survey was initiated in 2012 to address and quantify the
          lack of equal opportunity and visibility for female artists in the
          electronic music scene, with the first edition published in March
          2013. The results of FACTS 2013 indicated that barely 10% of acts at
          electronic music festivals worldwide were women, opening up an
          international discussion about the state of women&apos;s opportunities
          in electronic music.
        </p>
        <p>
          In 2015 and 2017, we updated and extended the survey. Although the
          inequities within the industry had become a popular topic of debate
          since the 2013 edition, FACTS 2015 demonstrated the continued
          underrepresentation of women artists at electronic music festivals.
          FACTS 2017 marked a new, more thorough approach to conducting and
          presenting the survey as the methods of data collection and analysis
          were more explicitly defined. The survey was more comprehensive than
          previous surveys [including more festivals than previously], and the
          results showed an improving situation regarding the gender balance.
          Newly introduced in FACTS 2020 were the non-binary gender category, as
          well as data on: the attendance numbers of a festival, whether or not
          it received public funding, and the gender[s] of its artistic
          director[s]. In order to quantify the response of festival organizers
          to the COVID-19 pandemic, the FACTS 2022 survey collected data on how
          the festival was presented [onsite, online, or hybrid].
        </p>
        <p>
          Over the course of 2020 and 2021 our team reached out to all of the
          festivals included in the survey, inviting festival organizers to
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
          artists has increased over the past decade of FACTS surveys, we see
          the extent to which inequality is a systemic issue. Structural sexism
          perpetuates inequality by creating barriers and disincentives for
          artists of marginalized genders, limiting success in the arts to the
          status quo. While this phenomenon is receiving more media coverage
          today, we believe that measuring trends through the FACTS survey is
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
          category to the previous edition of the survey [FACTS 2020], we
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
          Our FACTS survey, like the female:pressure network, is the result of
          grassroots activism, conducted independently from any organization and
          without external funding. The 2022 edition of the survey was
          undertaken by nine core volunteers, nicknamed the &quot;Trouble
          Makers,&quot; with the aid of twelve helpers.
        </p>
      </section>

      <section className="factsChapter2">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            src="/images/facts2024/chapter2.svg"
            alt="chapter two"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="methods">2. methods</h2>

        <h3 className="factsSubheadingMethods">aims and objectives</h3>
        <p>
          The aim of the present survey was to assess the gender distribution
          among artists performing at electronic music festivals around the
          world. Specifically, we wanted to: assess the gender proportions among
          artists performing at electronic music festivals taking place in the
          years 2020 and 2021; assess time trends in gender proportions from
          2012 to 2021; and assess differences in these gender proportions for
          regions, countries, and other festival characteristics. Gender
          proportions are assessed for female, male, non-binary, and mixed acts
          [non-binary only for data starting in 2017].
        </p>

        <h3 className="factsSubheadingMethods">data collection</h3>
        <p>
          Data was collected for all countries worldwide with no restrictions.
          We used a standardized online form to collect single sets of data for
          each festival edition. The survey&apos;s focus is on electronic music
          festivals. The Trouble Makers assembled the list of festivals from
          previous FACTS surveys, lists of electronic music festivals found
          online, and suggestions from the female:pressure network and the
          general public. Festivals were included if they featured a mainly
          electronic music program. Once a festival was included, all acts were
          counted regardless of their musical genre.
        </p>
        <p>
          For each festival, the following data were collected: name of
          festival; world region; country; city; year; number of female, male,
          non-binary [starting in 2017], mixed, and unidentified acts in the
          line-up; whether public funding was received [starting in 2017];
          number of attendees [starting in 2017]; gender of artistic directors
          [starting in 2017]; and how the festival was presented: onsite,
          online, or hybrid [starting in 2020].
        </p>
        <p>
          The number of acts were counted per slot of stage time.
          &quot;Acts&quot; include musical and visual artists or bands who
          appear on stage, as they are listed in the festival&apos;s program
          line-up. We did not count installations, film screenings, or discourse
          programs.
        </p>
        <p>
          For the purpose of this survey, gender data is distinguished and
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
          festival organizers. To minimize data entry errors, we were able to
          verify about 34% of the newly collected data [2020 to 2021] with a
          second or third data count. A margin of tolerance was set at 5% of the
          mean total number of acts per festival edition.
        </p>

        <h3 className="factsSubheadingMethods">data analysis</h3>
        <p>
          Data was analyzed descriptively. Female, male, non-binary, mixed, and
          unidentified gender proportions are presented numerically and
          graphically: overall, by year, by country, by region, and by other
          festival characteristics. Mean [i.e., average] percentages are
          calculated by adding the number of acts for the specific gender
          divided by the total number of acts [times 100] for each festival. Due
          to rounding, numbers presented throughout this document may not
          precisely add up to 100%.
        </p>
        <p>
          Festivals were also categorized and analyzed by the total number of
          acts into three groups: small [up to 25 acts], medium [26 to 50 acts],
          and large [more than 50 acts], as well as into five more refined
          groups. For data from 2017 onward, festivals were also categorized
          according to whether public funding was received, the audience size,
          and the gender of the festival&apos;s artistic directors. For data
          from 2020 onward, festivals were categorized according to how they
          were presented [onsite, online, or hybrid].
        </p>
      </section>

      <section className="factsChapter3">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            src="/images/facts2024/chapter3.svg"
            alt="chapter three"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="results">3. results</h2>

        <h3 className="factsSubheadingResults">
          number of festivals and festival type
        </h3>
        <p>
          In this edition of the survey, we collected data for 159 festival
          editions [of 109 different festivals] from 2020 to 2021. This includes
          72 festival editions in 2020 and 87 in 2021. Adding this to the
          previous data, female:pressure has collected data for 833 festival
          editions [264 festivals] from 2012 to 2021.
        </p>

        <p className="factsTableDescription">
          table 1. number of festivals by year
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-01-at-18.26.16.png"
          alt="table 1: number of festivals by year"
          width={842}
          height={400}
        />

        <p>
          For 2020 to 2021, festivals from 35 countries were included with 118
          [74.2%] festival editions from Europe and 19 [11.9%] from North
          America. For 2012 to 2021, festivals from 48 countries were included.
          Data for 108 festivals were collected only once, while data for 28
          festivals were collected at two time points. For 128 festivals, data
          are available for 3 or more years between 2012 and 2021.
        </p>

        <p className="factsTableDescription">
          table 2. number of festivals with amount of editions counted [n,%]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-01-at-18.29.27.png"
          alt="table 2: number of festivals with amount of editions counted"
          width={842}
          height={400}
        />

        <p>
          For the years 2020 and 2021, we categorized festival editions as
          either online [no in-person events], onsite [all events take place
          in-person], or hybrid [a mixture of online and in-person events]. The
          majority of festival editions [59.1%] took place onsite despite the
          pandemic.
        </p>

        <p className="factsTableDescription">
          table 3. type of festival [n,%] [2020 to 2021]
        </p>
        <Image
          className="factsTableImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-01-at-18.33.41.png"
          alt="table 3: type of festival"
          width={886}
          height={300}
        />

        <p>
          The mean festival size was 54.1 acts with a minimum of 2 and a maximum
          of 726 acts per festival; in total, 45,104 acts are included [2012 to
          2021]. For the current period of 2020 to 2021, festivals have a mean
          of 37.8 acts [minimum of 2, maximum of 316] and a total of 6,015 acts.
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_diagrams_20220228_final-01-edited-2.png"
          alt="figure 1: mean festival size in number of acts over time"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 1. mean festival size in number of acts over time [2012 to
          2021]
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions of festival acts
        </h3>
        <p>
          For the period from 2012 to 2021 overall,{" "}
          <span className="factsStat">18.6%</span> of acts are female,{" "}
          <span className="factsStat">72.0%</span> are male,{" "}
          <span className="factsStat">7.2%</span> are mixed acts,{" "}
          <span className="factsStat">0.8%</span> are non-binary acts [starting
          from 2017], and <span className="factsStat">1.7%</span> are
          unidentified. For the newly collected data for festivals from 2020 to
          2021, there are <span className="factsStat">26.9%</span> female acts,{" "}
          <span className="factsStat">1.3%</span> non-binary acts,{" "}
          <span className="factsStat">59.1%</span> male acts,{" "}
          <span className="factsStat">9.1%</span> mixed, and{" "}
          <span className="factsStat">3.6%</span> unidentified acts.
        </p>

        <Image
          className="factsFigureImageHalf"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/untitled.png"
          alt="figure 2: gender proportions of festival acts"
          width={685}
          height={800}
        />
        <p className="factsFigureDescription">
          figure 2. gender proportions of festival acts [above: 2012 to 2021.
          below: 2020 to 2021]
        </p>

        <h3 className="factsSubheadingResults">gender proportions over time</h3>
        <p>
          From 2012 to 2021, there is an increase in the number of female
          artists and a decrease in the number of male artists.
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_diagrams_20220228_final-03-copy.png"
          alt="figure 3: female acts in % over time"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 3. female acts in % over time [2012 to 2021]
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_diagrams_20220228_final-04-copy-1.png"
          alt="figure 4: female, male, non-binary, and mixed acts over time"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 4. female, male, non-binary, and mixed acts in % over time
          [2012 to 2021]
        </p>

        <p className="factsTableDescription">
          table 4. female, male, non-binary, mixed, and unidentified acts in %
          over time
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.01.02.png"
          alt="table 4: gender proportions over time"
          width={1024}
          height={500}
        />

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_diagrams_20220228_final-05-copy-1.png"
          alt="figure 5: female acts for festivals with 9 years of data"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 5. female acts in % for festivals with data for 9 years
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions for different regions
        </h3>
        <p>
          Comparing festivals across regions from 2020 to 2021, there were{" "}
          <span className="factsStat">30.6%</span> female acts at all European
          festivals and <span className="factsStat">22.2%</span> female acts at
          North American festivals.
        </p>

        <Image
          className="factsFigureImageHalf"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/untitled-1.png"
          alt="figure 6: gender proportions for European and North American festivals"
          width={699}
          height={800}
        />
        <p className="factsFigureDescription">
          figure 6. gender proportions for European [above] and North American
          [below] festivals [2020 to 2021]
        </p>

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_diagrams_20220228_final-07.png"
          alt="figure 7: female proportions for European and North American festivals over time"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 7. female proportions for European and North American festivals
          in % over time [2012 to 2021]
        </p>

        <p className="factsTableDescription">
          table 5. gender proportions for all regions [2020 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.22.24.png"
          alt="table 5: gender proportions for all regions"
          width={1024}
          height={400}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by country
        </h3>
        <p>
          Gender proportions are quite different when comparing across
          countries. From 2012 to 2021, festivals in Portugal, Mexico, and
          Russia have the lowest percentages of female acts [less than 12%]
          while festivals in Slovenia and Sweden have the highest percentage
          [over 36%].
        </p>

        <p className="factsTableDescription">
          table 6. gender proportion of acts by country [2012 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.25.44.png"
          alt="table 6: gender proportion by country 2012-2021"
          width={973}
          height={500}
        />

        <p className="factsTableDescription">
          table 7. gender proportion of acts by country [2020 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.27.56.png"
          alt="table 7: gender proportion by country 2020-2021"
          width={1024}
          height={400}
        />

        <Image
          className="factsFigureImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.41.07.png"
          alt="figure 8: female proportions for selected countries over time"
          width={1024}
          height={700}
        />
        <p className="factsFigureDescription">
          figure 8. female proportions for selected countries in % over time
          [2012 to 2021]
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
          className="factsFigureImageHalf"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/untitled-3.png"
          alt="figure 9: gender proportions by festival size"
          width={879}
          height={900}
        />
        <p className="factsFigureDescription">
          figure 9. female, male, non-binary and mixed acts by festival size in
          three [above] and five [below] categories [2020 to 2021]
        </p>

        <h3 className="factsSubheadingResults">
          gender proportions by audience size
        </h3>
        <p>
          Festivals with larger audience sizes are also associated with higher
          proportions of male acts.
        </p>

        <p className="factsTableDescription">
          table 8. gender proportions by audience size [attendance] [2020 to
          2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.52.56.png"
          alt="table 8: gender proportions by audience size"
          width={1024}
          height={400}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by gender of curators
        </h3>
        <p>
          The proportion of female and non-binary acts is highest for festivals
          with an all female team: <span className="factsStat">57.4%</span> and{" "}
          <span className="factsStat">10.7%</span>, respectively. Notably, for
          57.9% of all festival editions that we counted for 2020 and 2021 we
          could find no information on who curated the line-ups.
        </p>

        <p className="factsTableDescription">
          table 9. gender proportions by the gender of festival&apos;s artistic
          directors [2020 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.55.46.png"
          alt="table 9: gender proportions by gender of curators"
          width={1024}
          height={350}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by funding
        </h3>
        <p>
          For festivals with public funding the percentage of female acts is{" "}
          <span className="factsStat">33.4%</span>, and for festivals with no
          public funding the percentage of female acts is{" "}
          <span className="factsStat">20.3%</span>.
        </p>

        <p className="factsTableDescription">
          table 10. gender proportions by public funding [2020 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-20.58.01.png"
          alt="table 10: gender proportions by public funding"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          gender proportions by presentation type
        </h3>
        <p>
          The percentage of female acts from 2020 to 2021 was fairly similar for
          online and onsite events, but higher for hybrid festivals [34.7%]. The
          proportion of mixed acts almost doubled, comparing online events with
          festivals in hybrid forms.
        </p>

        <p className="factsTableDescription">
          table 11. gender proportions by type of festival [2020 to 2021]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-21.00.26.png"
          alt="table 11: gender proportions by presentation type"
          width={1024}
          height={300}
        />

        <h3 className="factsSubheadingResults">
          top 10 festivals with the highest proportions of female acts
        </h3>
        <p>
          For the years 2020 and 2021, we assessed the festivals with the
          highest proportion of female acts and ranked them [only for festivals
          with 20 or more acts].
        </p>

        <p className="factsTableDescription">
          table 12. top ten festivals by female proportion in 2020 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-21.03.31.png"
          alt="table 12: top ten festivals by female proportion 2020"
          width={1024}
          height={400}
        />

        <p className="factsTableDescription">
          table 13. top ten festivals by female proportion in 2021 [for
          festivals with at least 20 acts]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-25-at-20.04.38.png"
          alt="table 13: top ten festivals by female proportion 2021"
          width={1024}
          height={400}
        />

        <h3 className="factsSubheadingResults">
          top 10 festivals with the highest proportions of male acts
        </h3>

        <p className="factsTableDescription">
          table 14. top ten festivals by male proportion in 2020 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-21.06.51.png"
          alt="table 14: top ten festivals by male proportion 2020"
          width={1024}
          height={400}
        />

        <p className="factsTableDescription">
          table 15. top ten festivals by male proportion in 2021 [for festivals
          with at least 20 acts]
        </p>
        <Image
          className="factsTableImageFull"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-21.08.07.png"
          alt="table 15: top ten festivals by male proportion 2021"
          width={1024}
          height={400}
        />
      </section>

      <section className="factsChapter4">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            src="/images/facts2024/chapter4.svg"
            alt="chapter four"
            width={1200}
            height={1697}
          />
        </figure>
        <h2 id="discussion">4. discussion</h2>

        <h3 className="factsSubheadingDiscussion">
          summary of the results and conclusion
        </h3>
        <p>
          In our present survey assessing festival acts from 2020 to 2021, we
          found that <span className="factsStat">26.9%</span> of all acts were
          female, <span className="factsStat">59.1%</span> were male,{" "}
          <span className="factsStat">1.3%</span> were non-binary, and{" "}
          <span className="factsStat">9.1%</span> were mixed. The proportion of
          female acts overall rose from 9.2% in 2012 to 26.9% in the 2020 to
          2021 counting period.
        </p>
        <p>
          We see a steady rise in female acts in electronic music festivals over
          the past ten years. However, only 26.9% of all acts are female in
          comparison to 59.1% male acts.
        </p>

        <h3 className="factsSubheadingDiscussion">
          comparison with other studies
        </h3>
        <p>
          The FACTS 2022 discussion includes comparisons with a range of other
          studies examining gender and race in the music industry, including
          analyses of gender pay gaps in UK major music companies, gender
          representation in classical concert programming, race and gender at
          EDM festivals, EU cultural sector gender gaps, recording industry
          inclusion data, gender representation in music publishing and labels,
          gender distribution in symphony orchestras, and gender bookings at
          clubs in France and Germany. Results for all festivals are shown in
          the{" "}
          <Link
            href="https://femalepressure.net/FACTS2022-femalepressure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            FACTS 2022 pdf
          </Link>
          .
        </p>

        <h3 className="factsSubheadingDiscussion">
          strengths and limitations of the survey
        </h3>
        <p>
          Categorizing festival line-up slots by gender is not as simple as it
          may seem, so we developed guidelines for counting as accurately and
          consistently as possible. Selection bias is probably one of the most
          significant causes for possible distortion of the results — organizers
          of festivals with a higher number of female acts might be more willing
          to take part in the survey. With ten years of data collection, we have
          a better look at trends over time, and have a significant advantage
          over surveys initiated more recently. We would have liked to conduct
          more data verification than we did. We reviewed 54 of 159 [34%]
          festival editions for the current survey.
        </p>
      </section>

      <section className="factsChapter5">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.11.12.png"
            alt="chapter five"
            width={722}
            height={1200}
          />
        </figure>
        <h2 id="diversity">5. additional issues of diversity</h2>

        <h3 className="factsSubheadingDiversity">counting race in FACTS</h3>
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
          this survey. While it is relatively straightforward to categorize an
          artist&apos;s gender from biographical material, the specific
          categories we could use for race are far more complex to determine.
        </p>
        <p>
          The social construction of race, the ongoing structural discrimination
          based on racism and racialization, and the ways in which white
          supremacy has wielded the idea of race to commit severe harm in the
          world are important considerations. We conducted several interviews
          and found that race is a difficult issue for anyone who is thoughtful
          about the topic. People are in the course of deconstructing and
          challenging traditional racial categories. Given the nature of this
          grassroots, voluntary FACTS project, executed by a very small number
          of artists in their spare time, it quickly became clear that our
          options to acquire reliable data about racial self-identification are
          extremely limited without the aid of an academic institutional
          partnership. Consequently, we decided the best way to begin was with a
          qualitative study, which has taken shape as a series of conversations.
        </p>
        <p>
          We started to consult with artists of color from the female:pressure
          network about their thoughts on how the FACTS survey could approach
          race, asking them: what are your thoughts about the electronic music
          scene and the visibility of artists of color and marginalised ethnic
          groups; would you like to give us insight into your personal
          experience in the scene; and do you have any ideas about how to
          analyse the representation of race and ethnicity at festivals of
          electronic music in the FACTS survey? From these conversations arose
          several important points to take into account, one of them being that
          every world region has its own definition of race and of racial
          categories.
        </p>
        <p>More specific issues include:</p>
        <ul className="factsBulletList factsBulletList--diversity">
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

        <h3 className="factsSubheadingDiversity">
          female and non-binary artists and slot hierarchy
        </h3>
        <p>
          As for other future lines of inquiry, it would be interesting to know
          if female and non-binary artists are generally booked in less
          prominent time slots. It would be difficult to quantify this data, but
          perhaps a count of the gender of headliners would shed some light on
          this topic.
        </p>

        <h3 className="factsSubheadingDiversity">
          female and non-binary artists in leadership roles
        </h3>
        <p>
          As{" "}
          <Link
            href="https://lazerguidedreporter.com/2018/02/07/researching-gender-in-music-gendered-space-female-visibility-redesigning-environments/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Lazer Guided Reporter
          </Link>{" "}
          mentions in her MA dissertation, &quot;There is a limiting of space in
          the industry where women can be visible in positions of musical
          control.&quot; It would be helpful to have collected more data about
          festival organizers than we did, but this information was impossible
          to find for many of the festivals that we included.
        </p>

        <h3 className="factsSubheadingDiversity">ageism</h3>
        <p>
          As made clear by the 2021 Resident Advisor article,{" "}
          <Link
            href="https://ra.co/features/3930"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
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

        <h3 className="factsSubheadingDiversity">ableism</h3>
        <p>
          The discrimination in favour of able-bodied artists and audiences has
          gained increasing attention. Institutions like the{" "}
          <Link
            href="https://www.musicboard-berlin.de/en/awareness/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            Musicboard Berlin
          </Link>
          , for example, started to focus their funding programs on projects
          that foster the participation of people with disabilities. The
          nonprofit organization{" "}
          <Link
            href="https://halfaccess.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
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

      <section className="factsChapter6">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.11.26.png"
            alt="chapter six"
            width={723}
            height={1200}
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
          have been included in every edition of the FACTS survey and which
          showed a trend toward greater gender diversity. We emailed the
          organizers of these festivals to ask them how they achieved this
          trend, whether any conscious action was taken, and what they learned
          in the process. Several organizers wrote back to us, and some of their
          feedback has been incorporated into the list below.
        </p>
        <p>
          Here are some elucidating comments from the organizers we contacted:
        </p>
        <blockquote>
          <p>
            &quot;On a personal level it was impossible to not react towards
            gender diversity improvement movements and campaigns everywhere [in
            the past few years]…the action taken was quite simple actually…it
            was all about researching more female artists and booking them…I
            think that the most important lesson I&apos;ve learned is the power
            that a more diverse line-up has on a local grassroots ecosystem…the
            snowball effect it causes makes me the happiest person…you slowly
            start to perceive that music has the power of social and political
            change.&quot;
          </p>
          <p>
            Chico Dub of{" "}
            <Link
              href="https://novasfrequencias.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              Novas Frequências
            </Link>
          </p>
        </blockquote>
        <blockquote>
          <p>
            &quot;The catalyst for the increase was/is the ongoing realization
            that unbalanced line-ups don&apos;t occur because there are no
            FLINTA artists to book but because they don&apos;t get booked as
            often and paid less, which results in a lack of representation and
            general visibility in the art and music scene…As a festival, we have
            to realize that we are part of and acting in a system and we have to
            break out of that actively…I listen to FLINTA artists, buy their
            music, go to their parties and shows. As soon as this becomes a
            normal part of your music consumption practices, there is really
            nothing you have to change except booking artists who fit the best
            for your festival and shows. If the consumption of music changes,
            the booking changes as well…the underrepresentation, not only of
            FLINTA artists but also of BIPOC and LGBTQ+ artists is still going
            on and something you actively have to break through in your music
            consumption and booking practices. Here, the music industry as a
            whole, and that includes media coverage, needs to commit to active
            changes. In conclusion we&apos;ve learned as a festival that the
            effort for a balanced line-up not only broadens your knowledge and
            taste in music as bookers but also really makes a festival line-up
            much more interesting, diverse and elevated.&quot;
          </p>
          <p>
            Nora Wenzler of{" "}
            <Link
              href="https://www.donaufestival.at/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              donaufestival
            </Link>
          </p>
        </blockquote>
        <blockquote>
          <p>
            &quot;Gender equality is important, but also other forms of diverse
            representation – in terms of race, sexuality but also geographic
            representation. There is a noticeable general rise of consciousness
            when it comes to the need of diversity the music industry [and
            everywhere else, in fact] which has undoubtedly been also an effect
            of years of work of collectives like female:pressure, among others,
            which has given courage to a lot of women and female-identifying
            people to make music and become more visible. That&apos;s great and
            makes also our work easier having so many amazing female creators to
            choose from when programming. It is also important to include
            female-identifying programmers and curators in the process. We
            actively look for and try to encourage female-identifying artists to
            perform or foster collaborations which I think is important and
            encouraging, especially to people at the beginning of their careers.
            Also organizing workshops within our Unsound Lab program [workshops
            for young music industry professionals] about intersectional
            diversity in the music industry.&quot;
          </p>
          <p>
            Gosia Płysa of{" "}
            <Link
              href="https://www.unsound.pl/"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              Unsound
            </Link>{" "}
            Krakow
          </p>
        </blockquote>
        <p>
          In addition to presenting gender data, we also wish to promote
          improvements for the future and suggest actions for festival
          organizers, artists, journalists, policy advocacy groups and
          politicians, and festival attendees. These lists comprise actions
          suggested by the Trouble Makers as well as members of the larger
          female:pressure community.
        </p>

        <h3 className="factsSubheadingAction">
          points of action for festival organizers
        </h3>
        <ul className="factsBulletList factsBulletList--action">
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
              className="clickLinkFacts"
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
              className="clickLinkFacts"
            >
              We Have a Voice
            </Link>
            . Another good example is the Code adopted by the{" "}
            <Link
              href="https://loop.ableton.com/code"
              target="_blank"
              rel="noopener noreferrer"
              className="clickLinkFacts"
            >
              Ableton Loop Summits
            </Link>
            .
          </li>
        </ul>

        <h3 className="factsSubheadingAction">points of action for artists</h3>
        <ul className="factsBulletList factsBulletList--action">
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
              className="clickLinkFacts"
            >
              Om Unit&apos;s inclusion rider
            </Link>
            .
          </li>
          <li>
            If you are offered a gig but cannot accept it, consider recommending
            to the hiring person an artist from an underrepresented community
            that you know [or know of]. Please, though, be sure only to do so
            for gigs where you feel this person will be relatively safe, both
            physically and psychologically.
          </li>
        </ul>

        <h3 className="factsSubheadingAction">
          points of action for journalists
        </h3>
        <ul className="factsBulletList factsBulletList--action">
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

        <h3 className="factsSubheadingAction">
          points of action for policy advocacy groups and politicians
        </h3>
        <ul className="factsBulletList factsBulletList--action">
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
              className="clickLinkFacts"
            >
              The Council of Europe&apos;s Manifesto
            </Link>{" "}
            on the Freedom of Expression of Arts and Culture in the Digital
            Era].
          </li>
        </ul>

        <h3 className="factsSubheadingAction">
          points of action for festival attendees
        </h3>
        <ul className="factsBulletList factsBulletList--action">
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

      <section className="factsChapter7">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.11.43.png"
            alt="chapter seven"
            width={722}
            height={1200}
          />
        </figure>
        <h2 id="credits">7. credits and provisions</h2>

        <h3 className="factsSubheadingCredits">acknowledgements</h3>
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

        <h3 className="factsSubheadingCredits">disclaimer</h3>
        <p>
          We performed this survey to the best of our knowledge, trying to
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

        <h3 className="factsSubheadingCredits">data sharing</h3>
        <p>
          We are happy to share the final dataset from the FACTS Survey 2022
          upon reasonable request. Please email{" "}
          <Link
            href="mailto:data@femalepressure.net"
            className="clickLinkFacts"
          >
            data@femalepressure.net
          </Link>{" "}
          for more information.
        </p>

        <h3 className="factsSubheadingCredits">core survey team</h3>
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
        <p>Noémie Burel [Berlin]</p>

        <h3 className="factsSubheadingCredits">data collection helpers</h3>
        <p>
          Alejandra Cardenas [Berlin], Anja Weber [Berlin], Caro Churchill
          [Manchester], Christina Nemec [Vienna], Jules Marks [Brighton], Kim
          Pohas [Los Angeles], Maxi Allesch [Vienna], Maria Hamilton [Madrid],
          Olivia Louvel [London], Paulina Lasa [Mexico City], Paulinhx Desbats
          [Berlin], Yvonne Kiely [Galway] + others
        </p>
      </section>

      <section className="factsChapter8">
        <figure className="figurePictures">
          <Image
            className="factsChapterImage"
            unoptimized={true}
            src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/screenshot-2022-03-07-at-23.12.05.png"
            alt="chapter eight"
            width={723}
            height={1200}
          />
        </figure>
        <h2 id="appendices">8. appendices</h2>
        <p>
          for the appendices see the{" "}
          <Link
            href="https://femalepressure.net/FACTS2022-femalepressure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="clickLinkFacts"
          >
            FACTS 2022 pdf
          </Link>
          , pages 52–104.
        </p>
        <p>
          appendix 1: Gender Proportions for All Festivals by Year [2012 to
          2021] <span className="pageNumbers">p.52</span>
          <br />
          appendix 2: Gender Proportions by Country and Year [2012 to 2021]{" "}
          <span className="pageNumbers">p.75</span>
          <br />
          appendix 3: Gender Proportions by Country, Festival, and Year [2012 to
          2021] <span className="pageNumbers">p.81</span>
          <br />
          appendix 4: Gender Proportions by Festival Line-Up Size [2012 to 2021,
          2020 to 2021] <span className="pageNumbers">p.98</span>
          <br />
          appendix 5: Ranking of Festivals by Female Proportion [2020 and 2021]{" "}
          <span className="pageNumbers">p.99</span>
          <br />
          appendix 6: Ranking of Festivals by Male Proportion [2020 and 2021]{" "}
          <span className="pageNumbers">p.102</span>
        </p>

        <Image
          className="factsEndImage"
          unoptimized={true}
          src="https://femalepressure.wordpress.com/wp-content/uploads/2022/03/facts2022_cover_final_96dpi_rgb.png"
          alt="FACTS 2022 back cover"
          width={724}
          height={1024}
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
