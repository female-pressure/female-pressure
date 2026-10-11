import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { buildAssetUrl } from "@/lib/app"

import styles from "./japan.module.scss"
import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"

export const metadata: Metadata = GenerateMetaData({
  title: "japan tour 2009",
  description:
    "female:pressure organized a tour through japan in 2009 focusing on audiovisual performance.",
})

export default () => {
  return (
    <div className="contentTextWidth">
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>japan tour 2009</h1>
        <Image
          src={buildAssetUrl("images/project-logos/2009-japan.svg")}
          unoptimized={true}
          alt="tour mascot"
          width={100}
          height={139}
          className={styles.logoImageJapan}
          priority
        />
      </div>
      <section>
        <h2>background</h2>
        <p>
          celebrating the 10th anniversary of our network, we wanted to reflect
          the global character of female:pressure with a club tour in japan. in
          close collaboration with japanese promoter, dj, and network member{" "}
          <Link
            href="https://ra.co/dj/mayuri"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ra.co/dj/mayuri"
          >
            mayuri akama
          </Link>{" "}
          we were able to pull off three events in three cities with twelve
          artists from japan and four from vienna. at this tour we emphasized
          the visual aspects of club culture putting a focus on vjs and
          audiovisual live sets.
        </p>
        <p>
          we were invited to present female:pressure in the context of
          "japan-austria 2009" on the occasion of 140 years of bilateral
          diplomatic relations. originating from vienna, austria,
          female:pressure always intended to cross national and continental
          borders with its network. this undertaking demonstrated the joy and
          viability of transnational cooperation and artistic exchange.
        </p>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/japan/japan_tour_ad-by_irradiation.png")}
            alt="japan tour ad"
            width="3000"
            height="1021"
          />
          <figcaption>
            female:pressure in japan tour advertisement, graphic design by
            irradiation, background image by c++ &amp; jade
          </figcaption>
        </figure>
      </section>
      <section>
        <h2>tour dates and lineups</h2>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/flyer-osaka-front.jpg")}
              alt="osaka flyer front"
              width="1500"
              height="1059"
            />
            <figcaption>osaka flyer front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              alt="osaka flyer back"
              src={buildAssetUrl("images/japan/flyer-osaka-back.jpg")}
              width="1500"
              height="1059"
            />
            <figcaption>osaka flyer back</figcaption>
          </figure>
        </div>
        <p>
          <span className={styles.japanDate}>
            2009-10-23:{" "}
            <Link
              href="https://www.discogs.com/label/2483962-Akaso-Osaka"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.clickLinkJapan}
              title="https://www.discogs.com/label/2483962-Akaso-Osaka"
            >
              akaso, osaka
            </Link>
          </span>
          <br />
          <span className={styles.japanStyle}>a/v live:</span>{" "}
          <Link
            href="https://vimeo.com/femalepressure/videos"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://vimeo.com/femalepressure/videos"
          >
            electric indigo &amp; irradiation &amp; c++ &amp; jade
          </Link>{" "}
          [vienna]
          <br />
          <span className={styles.japanStyle}>djs:</span>{" "}
          <Link
            href="https://ra.co/dj/mayuri"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ra.co/dj/mayuri"
          >
            mayuri
          </Link>{" "}
          [tokyo],{" "}
          <Link
            href="https://ra.co/dj/yuriogusi"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ra.co/dj/yuriogusi"
          >
            yuri ogusi
          </Link>{" "}
          [osaka],{" "}
          <Link
            href="https://www.discogs.com/artist/82401-Rie-Kurihara"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://www.discogs.com/artist/82401-Rie-Kurihara"
          >
            ree.k
          </Link>{" "}
          [tokyo], yaΔma [osaka],{" "}
          <Link
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
          <br />
          <span className={styles.japanStyle}>visual art:</span>{" "}
          <Link
            href="https://www.instagram.com/rielambdoll/"
            title="https://www.instagram.com/rielambdoll/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
          >
            rie lambdoll
          </Link>{" "}
          ,{" "}
          <Link
            href="http://www.jade-enterprises.at/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="http://www.jade-enterprises.at/"
          >
            jade
          </Link>{" "}
          ,{" "}
          <Link
            href="https://www.cccggg.net/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://www.cccggg.net/"
          >
            c++
          </Link>
        </p>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/flyer-tokyo-front.png")}
              alt="tokyo flyer front"
              width="1500"
              height="1057"
            />
            <figcaption>osaka flyer front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              alt="tokyo flyer back"
              src={buildAssetUrl("images/japan/flyer-tokyo-back.png")}
              width="1500"
              height="1057"
            />
            <figcaption>osaka flyer back</figcaption>
          </figure>
        </div>
        <p>
          <span className={styles.japanDate}>2009-10-23:</span>{" "}
          <Link
            href="https://ra.co/clubs/9808"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ra.co/clubs/9808"
          >
            amate-raxi, tokyo
          </Link>
          <br />
          <span className={styles.japanStyle}>a/v live:</span> electric indigo
          &amp; irradiation &amp; c++ &amp; jade
          <br />
          <span className={styles.japanStyle}>djs:</span>{" "}
          <Link
            href="https://ra.co/dj/miekosuzuki"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ra.co/dj/miekosuzuki"
          >
            mieko
          </Link>{" "}
          [berlin/tokyo], mayuri,{" "}
          <Link
            href="https://www.ele-king.net/chart/dj/kaori/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://www.ele-king.net/chart/dj/kaori/"
          >
            kaori aka lady something different
          </Link>{" "}
          [tokyo], electric indigo,{" "}
          <Link
            href="https://www.facebook.com/irradiationTEMP/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://www.facebook.com/irradiationTEMP/"
          >
            irradiation
          </Link>{" "}
          , killy [datura, tokyo], kyoko [datura, tokyo], nanae [datura, tokyo]
          <br />
          <span className={styles.japanStyle}>vjs:</span>{" "}
          <Link
            href="https://sakotaharuka.myportfolio.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://sakotaharuka.myportfolio.com/"
          >
            sakota haruka
          </Link>{" "}
          [tokyo],{" "}
          <Link
            href="https://ar.pinterest.com/etsulab/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://ar.pinterest.com/etsulab/"
          >
            etsu
          </Link>{" "}
          [tokyo]
        </p>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/flyer-naha-front.jpg")}
              alt="naha flyer front"
              width="1200"
              height="1200"
            />
            <figcaption>naha flyer front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              alt="naha flyer back"
              src={buildAssetUrl("images/japan/flyer-naha-back.jpg")}
              width="1200"
              height="1200"
            />
            <figcaption>naha flyer back</figcaption>
          </figure>
        </div>
        <p>
          <span className={styles.japanDate}>2009-10-31:</span>{" "}
          <Link
            href="https://www.facebook.com/pages/Nekke2/186932274695079"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.clickLinkJapan}
            title="https://www.facebook.com/pages/Nekke2/186932274695079"
          >
            nekke2, naha
          </Link>
          <br />
          <span className={styles.japanStyle}>a/v live:</span> electric indigo
          &amp; irradiation &amp; c++ &amp; jade
          <br />
          <span className={styles.japanStyle}>djs:</span> electric indigo,
          mieko, mayuri, alaki [naha]
          <br />
          <span className={styles.japanStyle}>visual art:</span> jade, c++
        </p>
        <h2>tour gallery</h2>
        <div className={styles.picturesGridJapan}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/r_c++indigoirradiationjade.jpg")}
              width={"565"}
              height={"375"}
              alt="c++, indigo, irradiation, jade"
            />
            <figcaption>
              c++, electric indigo, irradiation, jade backstage in oska. photo
              by regina leibetseder-löw
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_reek.jpg")}
              width={"500"}
              height={"375"}
              alt="ree.k"
            />
            <figcaption>
              ree.k djing at akaso, visual art by jade. photo by christina
              goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_indigo.jpg")}
              width={"500"}
              height={"375"}
              alt="electric indigo"
            />
            <figcaption>
              electric indigo djing at akaso, visual art by c++. photo by
              christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_vjboothtokyo.jpg")}
              width={"500"}
              height={"375"}
              alt="vj booth amate-raxi"
            />
            <figcaption>
              vj booth at amate-raxi with haruka's equipment. photo by daisuke
              takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/j_c++_jade.jpg")}
              width={"500"}
              height={"375"}
              alt="jade, c++"
            />
            <figcaption>
              jade & c++ right before their performance. photo by michaela
              schwentner
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_mieko_irradiation_indigo.jpg")}
              width={"565"}
              height={"375"}
              alt="mieko, irradiation, electric indigo"
            />
            <figcaption>
              mieko at the end of her set, irradiation & indigo applauding.
              visuals by etsu.photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_mieko.jpg")}
              width={"565"}
              height={"375"}
              alt="dj mieko"
            />
            <figcaption>
              mieko djing at amate-raxi, visuals by sakota haruka. photo by
              daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_live1.jpg")}
              width={"500"}
              height={"375"}
              alt="irradiation, electric indigo live"
            />
            <figcaption>
              irradiation, electric indigo playing live. video by jade & c++.
              photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_mayuri.jpg")}
              width={"565"}
              height={"375"}
              alt="mayuri"
            />
            <figcaption>
              mayuri djing at amate-raxi. photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_live2.jpg")}
              width={"565"}
              height={"375"}
              alt="irradiation, electric indigo live"
            />
            <figcaption>
              irradiation, electric indigo playing live. video by jade & c++.
              photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_haruka_etsu.jpg")}
              width={"500"}
              height={"375"}
              alt="sakota haruka, etsu"
            />
            <figcaption>
              sakota haruka & etsu vjing. photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_etsuwork.jpg")}
              width={"500"}
              height={"375"}
              alt="etsu"
            />
            <figcaption>
              etsu choosing her sheets. photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_etsu.jpg")}
              width={"249"}
              height={"375"}
              alt="etsu drawing live"
            />
            <figcaption>
              etsu drawing live. photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/d_haruka.jpg")}
              width={"500"}
              height={"375"}
              alt="sakota haruka"
            />
            <figcaption>
              sakota haruka at work. photo by daisuke takahashi
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/j_tokyometro.jpg")}
              width={"500"}
              height={"375"}
              alt="tokyo metro"
            />
            <figcaption>tokyo metro. photo by michaela schwentner</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/j_beach.jpg")}
              width={"500"}
              height={"375"}
              alt="mayuri, irradiation"
            />
            <figcaption>
              mayuri and irradiation upon arrival on okinawa. photo by michaela
              schwentner
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/p_calvin_indigo.jpg")}
              width={"500"}
              height={"375"}
              alt="calvin, electric indigo"
            />
            <figcaption>
              calvin, promoter of nekke2, and indigo enjoying the beach. photo
              by irradiation
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/m_beach.jpg")}
              width={"500"}
              height={"375"}
              alt="jade, c++"
            />
            <figcaption>
              jade and c++, a taifun just passed... photo by mayuri akama
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/s_musubiya.jpg")}
              width={"500"}
              height={"375"}
              alt="musubiya"
            />
            <figcaption>
              view from our guest house :) musubiya in the north of okinawa.
              photo by susanne kirchmayr
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/p_mieko_ferry.jpg")}
              width={"500"}
              height={"375"}
              alt="mieko"
            />
            <figcaption>mieko on the ferry. photo by irradiation</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_mayurihiroregimieko.jpg")}
              width={"500"}
              height={"375"}
              alt="mayuri, hiro, regi, mieko"
            />
            <figcaption>
              mayuri, hiro, regina, mieko in naha. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_aufbaunaha1.jpg")}
              width={"500"}
              height={"375"}
              alt="setup at nekke2"
            />
            <figcaption>
              setting up @ nekke2, naha. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_aufbaunaha2.jpg")}
              width={"500"}
              height={"375"}
              alt="setup at nekke2"
            />
            <figcaption>
              setting up @ nekke2, naha. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_visualnaha1.jpg")}
              width={"500"}
              height={"375"}
              alt="visual art by c++ & jade"
            />
            <figcaption>
              visual art by c++ & jade. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_visualnaha2.jpg")}
              width={"500"}
              height={"375"}
              alt="visual art by c++ & jade"
            />
            <figcaption>
              visual art by c++ & jade. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/c_visualnaha3.jpg")}
              width={"500"}
              height={"375"}
              alt="visual art by c++ & jade"
            />
            <figcaption>
              visual art by c++ & jade. photo by christina goestl
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/s_gapingfish.jpg")}
              width={"500"}
              height={"375"}
              alt="fish market"
            />
            <figcaption>market in naha. photo by susanne kirchmayr</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/s_suavefish.jpg")}
              width={"500"}
              height={"375"}
              alt="fish market"
            />
            <figcaption>marine creature. photo by susanne kirchmayr</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/s_pickles.jpg")}
              width={"500"}
              height={"375"}
              alt="okinawa pickles"
            />
            <figcaption>
              okinawa style pickles. photo by susanne kirchmayr
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/p_dinner.jpg")}
              width={"540"}
              height={"375"}
              alt="indigo, mieko, calvin, hevi, hiro, mayuri"
            />
            <figcaption>
              indigo, mieko, calvin, hevi, hiro, mayuri after another great
              dinner. photo by irradiation
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/s_publicclock.jpg")}
              width={"500"}
              height={"375"}
              alt="view from narita express"
            />
            <figcaption>
              narita express view. photo by susanne kirchmayr
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/japan/p_fujijama.jpg")}
              width={"500"}
              height={"375"}
              alt="fujiyama"
            />
            <figcaption>leaving japan. photo by irradiation</figcaption>
          </figure>
        </div>
        <br />
        <h2>tour documentary</h2>
        <EmbedConsentPlayer
          provider="youtube"
          src="https://www.youtube-nocookie.com/embed/a-DjsLntdWA"
          variant="overlay"
          externalHref="https://www.youtube.com/watch?v=a-DjsLntdWA"
          title="youtube video: female:pressure japan tour documentary"
          className="responsiveVideoWrapper"
          allowFullScreen
        />
      </section>
      <section>
        <h2>japan tour credits</h2>
        <p>
          <Link
            className={styles.clickLinkJapan}
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
          : project management
          <br />
          <Link
            className={styles.clickLinkJapan}
            href="https://www.metamo.info/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.metamo.info/"
          >
            mayuri akama
          </Link>
          : organisation in japan
          <br />
          <Link
            className={styles.clickLinkJapan}
            href="https://www.linkedin.com/in/regina-leibetseder-l%C3%B6w/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.linkedin.com/in/regina-leibetseder-l%C3%B6w/"
          >
            regina leibetseder l&ouml;w
          </Link>
          : tour documentary
          <br />
          <Link
            className={styles.clickLinkJapan}
            href="https://de.wikipedia.org/wiki/Anton_Waldt"
            target="_blank"
            rel="noopener noreferrer"
            title="https://de.wikipedia.org/wiki/Anton_Waldt"
          >
            anton waldt
          </Link>
          : mascot design
        </p>
        <p>
          this project was funded by{" "}
          <Link
            className={styles.clickLinkJapan}
            href="https://www.stadtimpuls.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.stadtimpuls.at/"
          >
            verein stadtimpuls wien
          </Link>{" "}
          with support from{" "}
          <Link
            className={styles.clickLinkJapan}
            href="https://www.wien.gv.at/kontakte/ma57/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.wien.gv.at/kontakte/ma57/"
          >
            ma 57
          </Link>{" "}
          and{" "}
          <Link
            className={styles.clickLinkJapan}
            href="https://wirtschaftsagentur.at/kreativwirtschaft-und-medien/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://wirtschaftsagentur.at/kreativwirtschaft-und-medien/"
          >
            departure
          </Link>{" "}
          for the tour documentary.
        </p>
        <figure className="figurePictures">
          <Image
            className={styles.japanPoster}
            unoptimized={true}
            src={buildAssetUrl("images/japan/japan_tour-anzeige.png")}
            alt="japan tour advertisement"
            width="1000"
            height="2824"
          />
        </figure>
      </section>
    </div>
  )
}
