import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { buildAssetUrl } from "@/lib/app"

import styles from "./facts-2017.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2017",
  description:
    "female:pressure FACTS 2017 continued to quantify gender distribution of artists performing at electronic music festivals and introduces a discussion section as well as a description of the methods.",
})

export default () => {
  return (
    <>
      <div className={styles.facts2017}>
        <ScrollToTopOnMount />
        <div className="titleWrapper">
          <h1>FACTS 2017</h1>
          <Image
            src="/project-logos/2017-FACTS.svg"
            alt="FACTS 2017 logo"
            width={100}
            height={100}
            className="logoImage"
          />
        </div>
        <section>
          <figure className="figurePictures">
            <Image
              className={styles.factsCover}
              src={buildAssetUrl("images/facts2017/facts2017-cover.png")}
              alt="FACTS 2017 cover"
              width={1400}
              height={1552}
              unoptimized={true}
              priority
            />
          </figure>
          <p>
            While continuing to quantify gender distribution of artists
            performing at electronic music festivals worldwide, the third FACTS
            report from 2017 marked a major step forward introducing a
            discussion section and a description of methods. For International
            Women&apos;s Day 2019 we released an updated version 1.2 of the
            FACTS 2017 Survey that includes three new appendices: Rankings of
            the top ten festivals with highest female and male proportions of
            the years 2015 to 2017 [mid-year] plus a very long table with all
            festival numbers sorted by country and by year.
          </p>

          <div className={styles.factsDownloadLinks}>
            <a
              href={buildAssetUrl("pdfs/FACTS2017-femalepressure.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2017 pdf [16.9 mb]"
            >
              download FACTS 2017 [Version 1.2| pdf
            </a>
          </div>

          <h3 className={styles.factsSubheading}>quick links</h3>
          <div className={styles.factsSectionNav}>
            <span>
              FACTS 2017 –{" "}
              <Link href="#introduction" className={styles.clickLinkFacts}>
                Introduction
              </Link>
            </span>
            <span>
              FACTS 2017 –{" "}
              <Link href="#methods" className={styles.clickLinkFacts}>
                Methods
              </Link>
            </span>
            <span>
              FACTS 2017 –{" "}
              <Link href="#results" className={styles.clickLinkFacts}>
                Results
              </Link>
            </span>
            <span>
              FACTS 2017 –{" "}
              <Link href="#discussion" className={styles.clickLinkFacts}>
                Discussion
              </Link>
            </span>
            <span>
              FACTS 2017 –{" "}
              <Link href="#acknowledgements" className={styles.clickLinkFacts}>
                Acknowledgements
              </Link>
            </span>
            <span>
              FACTS 2017 –{" "}
              <Link href="#appendices" className={styles.clickLinkFacts}>
                Appendices
              </Link>
            </span>
          </div>
        </section>
        <section>
          <div>
            <Image
              className={styles.factsInfographic}
              unoptimized={true}
              src={buildAssetUrl(
                "images/facts2017/FACTS2017-infographic-1.png"
              )}
              alt="FACTS 2017 infographic 1"
              width={1400}
              height={664}
            />
            <p className={styles.factsFigureDescription}>
              infographic by{" "}
              <Link
                href="https://moiraletby.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://moiraletby.com/"
              >
                Moira Letby
              </Link>{" "}
              and{" "}
              <Link
                href="https://consumer-refund.hotglue.me/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://consumer-refund.hotglue.me/"
              >
                CO/RE
              </Link>
            </p>
          </div>
          <div>
            <Image
              className={styles.factsInfographic}
              unoptimized={true}
              src={buildAssetUrl(
                "images/facts2017/FACTS2017-infographic-2.png"
              )}
              alt="FACTS 2017 infographic 2"
              width={1400}
              height={664}
            />
            <p className={styles.factsFigureDescription}>
              infographic by{" "}
              <Link
                href="https://consumer-refund.hotglue.me/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://consumer-refund.hotglue.me/"
              >
                CO/RE
              </Link>
            </p>
          </div>
        </section>

        <section>
          <h2 id="introduction" className={styles.factsChapter}>
            1. Introduction
          </h2>
          <p>
            Starting in{" "}
            <Link
              href="https://femalepressure.wordpress.com/facts-graphic/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://femalepressure.wordpress.com/facts-graphic/"
            >
              2013
            </Link>
            , the FACTS survey was initiated to address and quantify the deficit
            in equal opportunity and visibility for female artists in the
            electronic music scene. The result of the 2013 FACTS survey
            indicated that barely 10% of artists listed in festival line-ups
            worldwide are female–and opened up an international discussion about
            the state of women in electronic music. In{" "}
            <Link
              href="https://femalepressure.wordpress.com/facts-2015-statement/facts-survey2015/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://femalepressure.wordpress.com/facts-2015-statement/facts-survey2015/"
            >
              2015
            </Link>
            , we conducted the survey anew. Although the inequities within the
            industry had become a popular topic of debate since the 2013
            edition, the 2015 FACTS survey demonstrated the continued lack of
            women on music festival line-ups.
          </p>
          <p>
            While this phenomenon is receiving more media coverage today than
            ever before, we believe that measuring trends through the FACTS
            survey is necessary to understand the true state of inequity in the
            electronic music scene and to hold decision-makers accountable
            within the industry.
          </p>
          <p>
            We embarked on FACTS 2017 with the goal of assessing the
            female-male-mixed [i.e., acts comprised of both male and female
            artists] gender proportions among artists performing at music
            festivals in the years 2015, 2016 and the first half of 2017 with a
            focus on the year 2016. Even though we included many new festivals
            for this year&apos;s edition, our emphasis remains on the regions of
            Europe and North America. In gathering data from these years, we aim
            to assess both time trends from 2012 to 2017 and country specific
            female-male-mixed gender proportions. With 229 festival editions, it
            is the most comprehensive FACTS survey yet. For this year&apos;s
            FACTS survey, our team asked each one of the included festivals to
            participate by submitting their own numbers. Twelve of the 133
            festivals responded and filled out our data collection form.
          </p>
          <p>
            In surveying more festivals in more countries than ever before, we
            may see the extent to which inequity is a systemic issue.{" "}
            <Link
              href="https://femalepressure.wordpress.com/2017/08/22/womens-representation-in-music/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://femalepressure.wordpress.com/2017/08/22/womens-representation-in-music/"
            >
              Structural sexism perpetuates inequality by creating barriers and
              disincentives for women
            </Link>
            , which limits women&apos;s success in the arts to genres and media
            aligned with the status quo. Although progress is certainly being
            made with respect to the visibility of women in the industry since
            the 2013 FACTS survey, we are reminded that mere coverage or
            visibility can not substitute for systematic change. Cultural change
            is indeed happening, as{" "}
            <Link
              href="https://ra.co/news/39316"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://ra.co/news/39316"
            >
              we see overt sexism and prejudices &quot;called out&quot;
            </Link>
            , but structural change is necessary to truly addressing
            underrepresentation. As musicologist Elizabeth Keenan argues,
            solutions must simultaneously address gaps in education and access
            for female artists.
          </p>
          <p>
            Our FACTS survey, like the female:pressure network, is the result of
            grassroots activism–conducted independently from any for-profit
            organization and without external funding. The 2017 edition of the
            survey was undertaken by six core volunteers, nicknamed the
            &quot;Trouble Makers,&quot; with the aid of seventeen helpers.
          </p>
        </section>

        <section>
          <h2 id="methods" className={styles.factsChapter}>
            2. Methods
          </h2>

          <h3 className={styles.factsSubheading}>Aims and Objectives</h3>
          <p>
            The aim of the present survey was to assess the gender distribution
            among artists performing at electronic music festivals around the
            world.
          </p>
          <p>Specifically, we wanted to:</p>
          <ul
            className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
          >
            <li>
              assess the female-male-mixed gender proportions among artists
              performing at electronic music festivals taking place in the year
              2015 up to mid-year of 2017 with focus on the year 2016;
            </li>
            <li>
              assess time trends in female-male-mixed gender proportions from
              2012 to 2017;
            </li>
            <li>
              assess differences in these female-male-mixed gender proportions
              for regions and countries.
            </li>
          </ul>

          <h3 className={styles.factsSubheading}>Data Collection</h3>
          <p>
            Data was collected for all countries worldwide with no restrictions.
            However, the focus was on festivals taking place in Europe and North
            America. We used a standardised online form to collect single sets
            of data for each festival edition. The survey&apos;s focus is on
            electronic music. Festivals were included if they feature a mainly
            electronic music program. However, once a festival was included into
            the survey, all acts were counted [regardless of their musical
            genre].
          </p>
          <p>
            Potential festivals were searched for online. The search was
            performed on [but was not limited to] the following sites:
          </p>
          <ul
            className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
          >
            <li>
              https://www.festicket.com/magazine/top-techno-festivals-europe
            </li>
            <li>
              https://www.festicket.com/magazine/top-20-music-festivals-Europe
            </li>
            <li>
              https://www.festicket.com/magazine/top-10-electronic-music-festivals-uk
            </li>
            <li>http://icasnetwork.org </li>
            <li>http://ecasnetwork.org</li>
            <li>https://ra.co/festivals</li>
            <li>http://shapeplatform.eu/festival</li>
            <li>
              https://www.theguardian.com/travel/2017/apr/03/10-best-music-festivals-europe-spain-france-croatia
            </li>
            <li>https://ra.co/features/2939</li>
          </ul>
          <p>For each festival, the following data were collected:</p>
          <ul
            className={`${styles.factsBulletList} ${styles["factsBulletList--methods"]}`}
          >
            <li>Name of festival;</li>
            <li>Country;</li>
            <li>City;</li>
            <li>Date;</li>
            <li>Number of female acts in the line-up;</li>
            <li>Number of male acts in the line-up;</li>
            <li>Number of mixed [female/male] acts in the line-up;</li>
            <li>
              Number of unidentified [gender unknown] acts in the line-up;
            </li>
          </ul>

          <p>
            The number of acts were counted per slot of stage time. For example:
            Dasha Rush & Donato Dozzy back-to-back DJ-set would be categorized
            as one mixed act, Electric indigo & Thomas Wagensommerer a/v set as
            one mixed act, Lucrecia Dalt & Gudrun Gut live as one female act.
            &quot;Acts&quot; include musical and visual artists [if listed in
            the line-up], with the exception of CTM [Germany] which also
            includes panel and discourse acts.
          </p>
          <p>
            For the purpose of this survey, gender data is distinguished and
            collected only as male or female. Transgender artists are assigned
            according to their chosen gender. If the gender of a trans person is
            difficult to decide, the person should be listed according to the
            pronoun s/he uses for themselves. In addition, articles about the
            artist might be checked to judge, if this person is generally
            referred to as she or he. Cis male artists with female aliases /
            monikers were regarded as male artists. In cases which could not be
            resolved, artist was categorized as &quot;unidentified.&quot;
          </p>
          <p>
            Data was provided by Trouble Makers members, by female:pressure
            members, or by festival organisers. Festival organisers were emailed
            a standardized letter explaining the background and the purpose of
            the survey along with an invitation to enter their festival data
            into a short online form. To minimize data entry errors, we were
            able to verify about one third of all festival editions by double
            data entry.
          </p>

          <h3 className={styles.factsSubheading}>Data Analysis</h3>
          <p>
            Data was analysed descriptively. Female, male, mixed, and
            unidentified gender proportions are presented numerically and
            graphically: overall, by year, country, and by region. In addition,
            trends in time for specific festivals [with data for several time
            points] are presented. Mean [i.e. average] percentages are
            calculated by adding the number of acts for the specific gender
            divided by the total number of acts [times 100] for each festival.
            Due to rounding, numbers presented throughout this document may not
            add up precisely to 100%. Festivals were also categorized and
            analysed by size [defined by the total number of acts]. To see if
            gender proportions depend on the size of the festival we used the
            number of total acts to categorize festivals into 3 groups: small
            [up to 25 acts], medium [26-50 acts], or large [more than 50 acts],
            as well as into 5 more refined groups: very small [less than 20
            acts], small [20-29 acts], medium [30-45 acts], large [46-90 acts],
            or very large [more than 90 acts].
          </p>
        </section>

        <section>
          <h2 id="results" className={styles.factsChapter}>
            3. Results
          </h2>
          <p>
            In the new survey, we collected data for 229 festival editions [of
            133 different festivals] from 2015 to mid-year 2017. The focus was
            on festivals in 2016 with 116 festival editions and on 2017 with 48
            festival editions [s. Table 1]. In total, the present and all
            previous surveys comprised, we collected data for 322 festival
            editions [182 festivals] from 2012 to June 30, 2017.
          </p>

          <p className={styles.factsTableDescription}>
            Table 1. Number of festivals by year
          </p>
          <Image
            className={styles.factsTableImageThird}
            src={buildAssetUrl("images/facts2017/table1.svg")}
            alt="table 1: number of festivals by year"
            width={500}
            height={430}
          />

          <p>
            Festivals from 34 countries were included with 233 festival editions
            [72.4%] from Europe and 67 [20.8%] from North America. 98 festivals
            were included only once in the data collection, while for 46
            festivals data was collected for two time points. 23, 12 and 3
            festivals provided data for 3, 4, or 5 time points, respectively.
          </p>
          <p>
            The mean [i.e. average] festival size was 58.9 acts with a minimum
            of 4 and a maximum of 726 act per festival. In total, 18956 acts are
            included in the present survey.
          </p>

          <h3 className={styles.factsSubheading}>
            Gender Proportions of Festival Acts
          </h3>
          <p>
            Overall, for festivals in 2012 to mid-year 2017,{" "}
            <span className={styles.factsStat}>14%</span> of all acts were
            female acts, <span className={styles.factsStat}>79%</span> were
            male, <span className={styles.factsStat}>7%</span> were mixed acts,
            and 1% were unidentified [i.e. acts where the gender could not be
            assured], s. Figure 1. For the newly collected data comprising
            festivals from 2015 to mid-year of 2017, there were{" "}
            <span className={styles.factsStat}>15%</span> female acts and{" "}
            <span className={styles.factsStat}>78%</span> male‚{" "}
            <span className={styles.factsStat}>7%</span> mixed, and 1%
            unidentified acts.
          </p>

          <Image
            className={styles.factsFigureImageFull}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure1.png")}
            alt="figure 1: gender proportions of festival acts"
            width={1400}
            height={432}
          />
          <p className={styles.factsFigureDescription}>
            Figure 1. Gender proportions of festival acts [left: 2012 to
            mid-year 2017, right: 2015 to mid-year 2017]
          </p>

          <h3 className={styles.factsSubheading}>
            Gender Proportions Over Time
          </h3>
          <p>
            Over time [2012 to mid-year 2017], there was a slight increase in
            the number of female artists [Figure 2] and a slight decrease in the
            number of male artists [Figure 3 and Table 2].
          </p>

          <Image
            className={styles.factsFigureImage}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure2.png")}
            alt="figure 2: female acts in % over time"
            width={1200}
            height={736}
          />
          <p className={styles.factsFigureDescription}>
            Figure 2. Female acts in % over time
          </p>

          <Image
            className={styles.factsFigureImage}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure3.png")}
            alt="figure 3: female, male, non-binary, and mixed acts over time"
            width={1200}
            height={816}
          />
          <p className={styles.factsFigureDescription}>
            Figure 3. Female, male, non-binary, and mixed acts in % over time
          </p>

          <p className={styles.factsTableDescription}>
            Table 2. Female, male, mixed, and unidentified acts in % over time
          </p>
          <Image
            className={styles.factsTableImage}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/table2.svg")}
            alt="table 2: gender proportions over time"
            width={1200}
            height={438}
          />

          <p>
            For festivals with data for 4 or more years, we assessed changes
            over time per festival. Figure 4 shows the percentage of female acts
            separately for each festival. There seems to be an overall trend
            towards an increase in female acts for several festivals. Results
            for further festivals are shown in Appendix 3.
          </p>
          <Image
            className={styles.factsFigureImage}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure4.png")}
            alt="figure 4: female acts for festivals with 4 years of data"
            width={1200}
            height={936}
          />
          <p className={styles.factsFigureDescription}>
            Figure 4. Female festival acts [in %] for festivals with data for 4
            or more years
          </p>

          <h3 className={styles.factsSubheading}>
            Gender Proportions for Different Regions
          </h3>
          <p>
            Comparing European and North American festival data, the same rates
            of female acts were seen [
            <span className={styles.factsStat}>14%</span>, s. Figure 5]. Results
            for further regions are shown in Appendix 1.
          </p>
          <Image
            className={styles.factsFigureImageFull}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure5.png")}
            alt="figure 5: gender proportions for European and North American festivals"
            width={1200}
            height={432}
          />
          <p className={styles.factsFigureDescription}>
            Figure 5. Gender proportions for European and North American
            festivals [2012 to mid-year 2017]
          </p>

          <h3 className={styles.factsSubheading}>
            Gender Proportions by Country
          </h3>
          <p>
            Gender proportions seem quite different when looking at various
            counties. For example, festivals in Belgium and Japan have the
            lowest female percentages [less than 7%] while festivals in Canada
            and Austria are highest [over 17%, Table 5]. Results for further
            countries are shown in Appendix 3.
          </p>

          <p className={styles.factsTableDescription}>
            Table 3. Gender proportions of acts by country [for countries with
            10 or more festival editions, 2012 to mid-year 2017]
          </p>
          <Image
            className={styles.factsTableImageFull}
            src={buildAssetUrl("images/facts2017/table3.svg")}
            alt="table 3: gender proportion by country 2012 to mid-year 2017"
            width={1200}
            height={432}
          />

          <h3 className={styles.factsSubheading}>Gender Proportions by Size</h3>
          <p>
            We also wanted to see, if gender proportions depend on the size of
            the festival. Lacking visitor numbers, we used the number of total
            acts to categorize festivals into three groups as well as more
            refined into five groups. Figure 6 / Table 4 show that the number of
            female acts is similar across the three categories, while Figure 7 /
            Table 5 for five categories.
          </p>

          <Image
            className={styles.factsFigureImageFull}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure6.png")}
            alt="figure 6: gender proportions by festival size in 3 and 5 categories"
            width={1200}
            height={458}
          />
          <p className={styles.factsFigureDescription}>
            Figure 6. Female, male, mixed, and unidentified acts by festival
            size in three and five categories [2012 to mid-year 2017]
          </p>

          <p className={styles.factsTableDescription}>
            Table 4. Gender proportions by festival size in three categories
            [2012 to mid-year 2017]
          </p>
          <Image
            className={styles.factsTableImage}
            src={buildAssetUrl("images/facts2017/table4.svg")}
            alt="table 4: gender proportions by festival size in 3 categories"
            width={1200}
            height={280}
          />

          <p className={styles.factsTableDescription}>
            Table 5. Gender proportions by festival size in five categories
            [2012 to mid-year 2017]
          </p>
          <Image
            className={styles.factsTableImage}
            src={buildAssetUrl("images/facts2017/table5.svg")}
            alt="table 5: gender proportions by festival size in 5 categories "
            width={1200}
            height={352}
          />

          <p>
            Figure 7 shows the percentage of female acts for each festival by
            the size of the respective festival [festival size is defined by the
            total number of acts] with extremes of 0% women as well as 100%
            women.
          </p>

          <Image
            className={styles.factsFigureImage}
            unoptimized={true}
            src={buildAssetUrl("images/facts2017/figure7.png")}
            alt="figure 7: female acts by festival size by respective total number of acts"
            width={1200}
            height={752}
          />
          <p className={styles.factsFigureDescription}>
            Figure 7. Female acts [in %] by festival size by respective total
            number of acts, 2012 to mid-year 2017
          </p>
        </section>

        <section>
          <h2 id="discussion" className={styles.factsChapter}>
            4. Discussion
          </h2>

          <h3 className={styles.factsSubheading}>Summary of the Results</h3>
          <p>
            In our present survey, assessing festivals acts from 2015 to
            mid-year 2017, we found that{" "}
            <span className={styles.factsStat}>15%</span> of all acts were
            female while <span className={styles.factsStat}>78%</span> were
            male. We saw that, although the rate of female acts rose slightly
            over the years, there is still an enormous gap between female and
            male artists appearing on stage.
          </p>

          <h3 className={styles.factsSubheading}>
            Comparison with Other Studies
          </h3>
          <p>
            Thump [a subsidiary of Vice] conducted a similar survey, focusing
            specifically on electronic music festivals, in 2016. The scope of
            this survey was much smaller than the FACTS survey: Thump tallied
            only 24 festivals [all taking place in the first half of 2016] and
            they did not account for mixed acts, instead counting all mixed acts
            as female.
          </p>

          <p>
            The Huffington Post also conducted a music festival{" "}
            <Link
              href="https://data.huffingtonpost.com/music-festivals"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://data.huffingtonpost.com/music-festivals"
            >
              gender parity survey in 2016
            </Link>
            , though they considered a broader range of genres. Again, the scope
            of this survey was much smaller than the FACTS survey: 10
            festivals&apos; line-ups over 2012-2016 [50 editions total].
            However, like the FACTS survey, Huffington was very transparent
            about their{" "}
            <Link
              href="https://data.huffingtonpost.com/music-festivals/methodology"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://data.huffingtonpost.com/music-festivals/methodology"
            >
              methodology
            </Link>
            . Pitchfork also conducted a similar survey in 2017, though the
            scope was multi-genre and included only 23 festivals, for a total of
            996 acts counted.
          </p>
          <p>
            All three of these surveys came up with very similar percentages:
            festival line-ups on average include only 12% – 14% female acts, and
            on average only 10% – 12% mixed acts.
          </p>

          <p>
            In 2016, Deutscher Kulturrat [an umbrella organisation of German
            cultural assemblies] published a{" "}
            <Link
              href="https://www.kulturrat.de/wp-content/uploads/2016/12/Frauen-in-Kultur-und-Medien.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.kulturrat.de/wp-content/uploads/2016/12/Frauen-in-Kultur-und-Medien.pdf"
            >
              very comprehensive study about the job market development for
              women in culture and media in Germany
            </Link>
            . The report comprises data mostly retrieved through administrative
            bodies, covers a time span of 20 years and a variety of sectors. For
            the music sector, the study does not draw any distinction between
            musical genres but rather between kinds of occupation. The analysis
            is based on the amount of insured persons and their income. Thus, a
            direct comparison with our results for an international electronic
            music scene and the representation of women in festival line-ups
            does not make much sense. However, it is an interesting example of a
            gender survey even if its aims differ from our own. There is an{" "}
            <Link
              href="https://www.dw.com/en/how-germany-is-boosting-womens-careers-in-culture-and-the-media/a-39729533"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.dw.com/en/how-germany-is-boosting-womens-careers-in-culture-and-the-media/a-39729533"
            >
              article in English
            </Link>{" "}
            about this study, too.
          </p>

          <h3 className={styles.factsSubheading}>
            Strengths and Limitations of the Survey
          </h3>
          <p>
            In the course of conducting the survey, it became quite obvious that
            counting female, male and mixed acts is not as simple as it seems at
            first glance. Thus, it was important that we make clear guidelines
            for how to count as accurately and consistently as possible. Due to
            the grassroots character of the whole undertaking and the amount of
            helpers and contributors involved, these guidelines [which you can
            read in the &quot;Methods&quot; section] were often partly
            overlooked or maybe also misunderstood. Some not-so-easy-to-answer
            questions were raised. For example, how should we count an act who
            is announced under a single, easy to identify artist name but who
            actually performed with other musicians, singers, or visual artists
            with different genders who are not listed in the line-up? Even if
            you were present at the performance, you might not have seen
            everybody on stage. Such incidents often depend on insider
            information to be aware of them at all and lead to varying results
            for the very same festival edition.
          </p>
          <p>
            All data collected is based on the unit &quot;act&quot;, not the
            single artists on stage/number of persons an act consists of.
            Assuming there is no systematic gender difference in the number of
            persons in male or female acts would yield a similar gender
            proportion regardless if acts or persons are counted. If this
            assumption holds, however, is unclear.
          </p>
          <p>
            Another, very frequent phenomenon was the presence of different
            information about the same festival edition in different media.
            Resident Advisor would show different numbers of acts than the
            Facebook event, for example. Festival programs are updated
            frequently and various versions of them can be found online. Quite a
            few websites or single web pages disappear or substantially change
            over time which makes it difficult to find out who played if we were
            trying to evaluate numbers submitted a year or two ago. On the other
            hand, it is a huge advantage to have so many helpers who are
            directly involved in the scene we examine and thus know many artist
            names anyway and can be a lot quicker assigning them to one of the
            three gender categories we had so far.
          </p>
          <p>
            We would have liked to verify the data more than we did. We reviewed
            78 of 229 festival editions for the current survey but lacked time
            and womanpower to re-count more editions. This is mainly due to the
            whole project being based on voluntary work without any financial
            support. Nevertheless, even if some numbers might be less accurate
            than we aimed for, the overall result would only be affected to a
            minor degree. In addition, we do not assume that any potential
            errors in counting the festival acts are systematic but would rather
            be random. Thus, errors should not systematically bias the results
            in one direction but even each other out.
          </p>
          <p>
            Another possible factor that would result in distorted results is
            selection bias. For example, organisers of festivals with a higher
            number of female acts might be more willing to take part in the
            survey; this would lead to an overestimation of female acts. A
            solution to this bias is to try to count all existing electronic
            music festivals. In addition, since data was provided by festivals
            organizers for only 23 of the 229 [10%] festival editions for
            2015-2017, and 90% of data was assessed by the &quot;Trouble
            Makers&quot; group, we don&apos;t consider this type of bias to be
            relevant.
          </p>

          <h3 className={styles.factsSubheading}>
            Questions that Remain Unanswered
          </h3>
          <p>
            Up to now, we did not take a very important factor into account:
            Does the festival receive public funds? We think that with receiving
            grants from governmental authorities, i.e. tax money, the obligation
            to program a fair and diverse line-up is even more pressing. We
            would be interested to compare the factors &quot;public funds&quot;
            with &quot;gender proportion.&quot; There is reason to believe that
            line-ups of festivals who receive such funds feature more women as
            these cultural grants and subsidies are often subject to regulations
            concerning gender equality. A publicly accessible resource where
            information about the financing of festivals can be retrieved would
            be extremely helpful for assessment of this issue.
          </p>
          <p>
            It is obvious that electronic music festival line-ups in at least
            Europe and North America are dominated by white people. This is
            particularly striking as electronic dance music originates from
            black and latinx communities. Without these DJs, artists, and
            audiences of colour we would not even be able to examine what we are
            examining now. We are very interested in surveys that have a look
            into the overall quota of people of colour invited to play at such
            festivals. And we are specifically interested in the representation
            of women* of colour in this scene.
          </p>
          <p>
            We are also wondering if the gender and number of festival bookers,
            curators, and/or programmers affect the gender balance of line-ups.
            Is it a single curator who might act as an impresario or is it a
            team of curators? Do female bookers book more female artists? Or
            could it have a contrary effect that women responsible for a
            festival&apos;s program need to over-fulfill a &quot;relevance&quot;
            criteria and thus book the most hyped and therefore mostly male
            artists?
          </p>
          <p>
            A study like the aforementioned{" "}
            <Link
              href="https://www.kulturrat.de/wp-content/uploads/2016/12/Frauen-in-Kultur-und-Medien.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="https://www.kulturrat.de/wp-content/uploads/2016/12/Frauen-in-Kultur-und-Medien.pdf"
            >
              &quot;Frauen in Kultur und Medien&quot;
            </Link>{" "}
            by Deutscher Kulturrat which investigates the income development of
            professionals in culture and media would be extremely helpful to
            complement our surveys if it distinguished musical genres and,
            ideally, compared several countries.
          </p>
          <p>
            We would like to see and eventually also contribute to a code of
            conduct: a guideline for best practice for festivals to accommodate
            the societal and cultural implications that their programs,
            advertising, and publications produce. We think it is never and has
            never been &quot;just about the music&quot;. There is much more to a
            festival than that: the achievement of relevance, economic success,
            social factors–many times on a very personal level–the advancement
            of a genre [&quot;adventurous music&quot;], political factors and/or
            other agendas.
          </p>
          <p>
            We also would like to put more thought into how we categorize
            non-binary artists, which the current male/female categories do not
            account for.
          </p>

          <h3 className={styles.factsSubheading}>
            Suggestions for Festival Organisers, Artistic Directors, Artists
          </h3>

          <p>
            The results of our FACTS survey show that little has changed in
            terms of the representation of women in festival programs. But there
            are festivals which can be seen as best-practice examples to
            increase the diversity in line-ups: VIA Festival [Pittsburgh, USA],
            Intonal [Malmö, Sweden], Norbergfestival [Norberg, Sweden],
            Hyperreality [Vienna, Austria] and CTM [Berlin, Germany], for
            example.
          </p>
          <p>
            It can be supposed that every single festival has a special set of
            circumstances and that those circumstances have an effect on the
            representation of women in their line-ups. In its current form, our
            study is not capable of answering the question of which
            characteristics make the difference between gender parity and
            disparity. Still, we want to offer some thoughts about what we think
            might be helpful in making line-ups more diverse in the future:
          </p>

          <ul
            className={`${styles.factsBulletList} ${styles["factsBulletList--discussion"]}`}
          >
            <li>
              First of all, pursuant of an ethical and political agenda that
              acknowledges the importance of equal rights and meets concerns
              about the discrimination against all those who are not white and
              male artists: Believe in a multi-faceted and heterogeneous
              electronic music scene. Believe in a less capitalistic approach to
              your listeners and support a more performance-oriented music
              culture.
            </li>
            <li>
              Book more women, non-binary people and people of colour. If you
              believe they won&apos;t fit your crowd and/or won&apos;t bring in
              enough money, invest in good press work, install or support
              underground stages and generally promote a vibe of inclusiveness
              for your event. Network and collaborate with more booking agencies
              that have a diverse roster of artists and inform yourself about
              and/or connect with festivals around the world that make an effort
              to include equal numbers of women and strive for overall diversity
              in their line-ups.
            </li>
            <li>
              On the organisational level: Install a mixed-gender team to
              program your festival&apos;s line-up. If you are interested in
              making a change and representing more women, non-binary and people
              of color in your festival program–thereby reflecting the state of
              the art in electronic music–make, for example, a public call for
              participation and describe how you want electronic music to be
              represented within your festival. We could therefore imagine that
              festivals reserve a part of their line-up for those artists who
              get booked through a call which invites especially female artists,
              non-binary artists and artists of colour.
            </li>
            <li>
              Support your local underground scene, connect with record dealers
              and music journalists who are basically experts in the field.
            </li>
            <li>
              If you have the capacity, host a workshop and discourse program
              and invite especially women, people of colour and newcomers as
              panelists and participants. Topics might range from gear, music
              production, mastering to publishing, music promotion and other
              music business-related issues. By supporting workshops for music
              production and DJing, people get connected and informed about the
              scene so that they can support each other and maybe get booked for
              your festival the next time. We also suppose that the relationship
              between artists and festival promoters will change then. The
              workshops and discourse program can be funded in a variety of
              ways, from ticket sales to donations and funding [e.g.
              socio-cultural programs].
            </li>
            <li>
              When looking at the working conditions of your festival, be aware
              of the special needs for women and parents in general which could
              mean installing a system of cooperative and safe child-care for
              artists&apos; and staff&apos;s kids.
            </li>
            <li>
              There are initiatives like the{" "}
              <Link
                href="https://www.clubcommission.de/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.clickLinkFacts}
                title="https://www.clubcommission.de/"
              >
                Clubcommission Berlin
              </Link>{" "}
              who want to represent the gateway between clubs, promoters,
              industry and cultural policy players. Initiatives which engage in
              the needs and perspectives of the different protagonists in club
              and festival culture could function as an umbrella organisation
              for festivals, too, and collaboratively work out guidelines which
              could be developed into a certification. If a festival
              successfully follows these guidelines, they can promote the
              festival with the logo of this certification.
            </li>
            <li>
              With focus on the artists, we have a few more suggestions: Connect
              yourself with local and/or global networks and resources for women
              and non-binary artists, you can find a lot of them on the
              female:pressure website.
            </li>
            <li>
              Some male artists already show solidarity with their female
              colleagues and refuse to play if there are no or not enough women
              on the line-up. We think this is a great strategy that makes
              promoters and curators question their policies!
            </li>
          </ul>
        </section>

        <section>
          <h2 id="acknowledgements" className={styles.factsChapter}>
            5. Acknowledgements
          </h2>

          <h3 className={styles.factsSubheading}>Core Survey Team</h3>
          <p>
            Angelika Lepper [Utting am Ammersee]
            <br />
            Meg Wilhoite [San Francisco]
            <br />
            Michelle Endo [Oakland]
            <br />
            Stephanie Roll [Berlin]
            <br />
            Susanne Kirchmayr [Vienna]
            <br />
            Tanja Ehmann [Berlin]
          </p>

          <h3 className={styles.factsSubheading}>Graphic Design</h3>
          <p>
            CO/RE [Berlin]
            <br />
            Moira Letby [London]
          </p>

          <h3 className={styles.factsSubheading}>Data Collection Helpers</h3>
          <p>
            Aiko Okamoto [Berlin], Alex Alexopoulos [Paris], Anke Müller
            [Saarbrücken], Bianca Ludewig [Berlin], Caro Churchill [Manchester],
            Corina MacDonald [Montréal], Daniela Seitz [Berlin], Ece Özel
            [Istanbul], Evgenia Nedosekina [Moscow], Evren Da Conceiçåo
            [Vienna], Franziska Plückhan [Berlin], Iolanda Casino [Barcelona],
            Janina Schütz [Berlin], Maureen Schipper [London], Nina Kardec
            [Paris], Olivia Louvel [London], Sarah Martinus [Berlin], and the
            many individuals who sent data using our online form!
          </p>
        </section>

        <section>
          <h2 id="appendices" className={styles.factsChapter}>
            6. Appendices
          </h2>
          <p>
            For the appendices see the{" "}
            <a
              href={buildAssetUrl("pdfs/FACTS2017-femalepressure.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkFacts}
              title="FACTS 2017 pdf"
            >
              FACTS 2017 pdf
            </a>
            , pages 15–31 [updated on 8 March 2019].
          </p>
          <p>
            Appendix 1: Gender proportions for all regions [2012 to mid-year
            2017] <span className={styles.pageNumbers}>p.15</span>
            <br />
            Appendix 2: Gender proportions for all countries [2012 to mid-year
            2017] <span className={styles.pageNumbers}>p.15</span>
            <br />
            Appendix 3. Gender proportions for all festivals by year{" "}
            <span className={styles.pageNumbers}>p.16</span>
            <br />
            Appendix 4: Ranking: Top 10 festivals with highest male proportion
            on [2015 - mid-year 2017]{" "}
            <span className={styles.pageNumbers}>p.22</span>
            <br />
            Appendix 5: Ranking: Top 10 festivals with highest female proportion
            on [2015 - mid-year 2017]{" "}
            <span className={styles.pageNumbers}>p.23</span>
            <br />
            Appendix 6: Gender proportions of all festivals by country and year{" "}
            <span className={styles.pageNumbers}>p.24</span>
          </p>
        </section>
      </div>
    </>
  )
}
