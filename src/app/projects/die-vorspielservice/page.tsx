import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import { buildAssetUrl } from "@/lib/app"
import classnames from "classnames"

import styles from "./vs.module.scss"
import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"

export const metadata: Metadata = GenerateMetaData({
  title: "die vorspielservice",
  description:
    "female:pressure djs present and auction vinyl records from their vast archives.",
})

export default async () => {
  return (
    <div
      className={classnames(styles.dieVorspielServicePage, "contentTextWidth")}
    >
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>die vorspiel&shy;service</h1>
        <Image
          src={buildAssetUrl("images/project-logos/2009-vorspielservice.svg")}
          unoptimized={true}
          alt="die vorspielservice logo"
          width={100}
          height={100}
          className="logoImage"
          priority
        />
      </div>
      <section>
        <h2>the corrupt record showcase</h2>
        <p>
          famous female:pressure djs play and comment selected records from
          their unfathomable archives live for you. and you can buy any record
          at a killer price!{" "}
          <span className={styles.nameStyleVs}>die vorspielservice</span> - the
          most exclusive music service on earth!
        </p>
        <p>
          you are welcome to organize your own{" "}
          <span className={styles.nameStyleVs}>die vorspielservice</span> all
          over the world. please do not forget to mention{" "}
          <Link className="clickLink" href="/">
            femalepressure.net
          </Link>{" "}
          and to feature the weblink!
        </p>
        <h2>die korrupte show-plattenb&ouml;rse</h2>
        <p>
          ausgesuchte schallplatten aus den unermesslichen archiven der
          renommiertesten female:pressure djs werden von ihren
          eigent&uuml;merinnen pers&ouml;nlich vorgespielt, kommentiert und
          wechseln zu einem minimalen ausrufpreis die besitzer:innen.{" "}
          <span className={styles.nameStyleVs}>die vorspielservice</span> - die
          exklusivste serviceplattenb&ouml;rse der welt!
        </p>
        <p>
          selbstverst&auml;ndlich kann jede:r ihre eigene{" "}
          <span className={styles.nameStyleVs}>die vorspielservice</span>{" "}
          veranstalten - freundliche erw&auml;hnung von{" "}
          <Link className="clickLink" href="/">
            femalepressure.net
          </Link>{" "}
          und verlinkung vorausgesetzt!
        </p>
        <h2>info</h2>
        <p>
          <span className={styles.nameStyleVs}>die vorspielservice</span> has a{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/groups/147874909311"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/groups/147874909311"
          >
            facebook group
          </Link>
          .<br />
          <span className={styles.nameStyleVs}>die vorspielservice</span> was
          invented by{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina handke
          </Link>
          . for more information feel free to contact{" "}
          <PublicEmail className="clickLink" {...EMAILS.vs} />.
        </p>

        <h2>media</h2>
        <div className="videoGrid">
          <EmbedConsentPlayer
            provider="youtube"
            src="https://www.youtube-nocookie.com/embed/ku6uG9mJKbo"
            variant="overlay"
            externalHref="https://www.youtube.com/watch?v=ku6uG9mJKbo"
            title="youtube video: female:pressure presents: die vorspielservice"
            className="responsiveVideoWrapper"
            allowFullScreen
          />
          <EmbedConsentPlayer
            provider="youtube"
            src="https://www.youtube-nocookie.com/embed/MSVCGs-ZSkg"
            variant="overlay"
            externalHref="https://www.youtube.com/watch?v=MSVCGs-ZSkg"
            title="youtube video: die vorspielservice at café publik, st. pölten"
            className="responsiveVideoWrapper"
            allowFullScreen
          />
        </div>
        <br />

        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/fluc-vs-2017-11-21-1kl.jpg")}
              width={"267"}
              height={"200"}
              alt="amina, indigo, chra"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/fluc-vs-2017-11-21-2kl.jpg")}
              width={"267"}
              height={"200"}
              alt="amina, indigo, chra"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/fluc-vs-2017-11-21-3kl.jpg")}
              width={"267"}
              height={"200"}
              alt="amina, chra, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/fluc-vs-2017-11-21-4kl.jpg")}
              width={"267"}
              height={"200"}
              alt="amina, indigo, chra"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with amina handke, chra and electric indigo @
          fluc, vienna, november 2017. photos by{" "}
          <Link
            className="clickLink"
            href="https://www.annabreit.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.annabreit.com/"
          >
            anna breit
          </Link>
        </figcaption>
        <br />
        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/Zentrale-vs-2016-12-16-1kl.jpg")}
              width="267"
              height="200"
              alt="indigo, amina, jade"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/Zentrale-vs-2016-12-16-2kl.jpg")}
              width="267"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/Zentrale-vs-2016-12-16-3kl.jpg")}
              width="267"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/Zentrale-vs-2016-12-16-4kl.jpg")}
              width="267"
              height="200"
              alt="indigo, amina, jade"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with amina handke, jade and electric indigo @
          zentrale, vienna, december 2016. photos by{" "}
          <Link
            className="clickLink"
            href="http://zentrale.jetzt/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://zentrale.jetzt/"
          >
            zentrale
          </Link>
        </figcaption>
        <br />
        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs24.jpg")}
              width="226"
              height="150"
              alt="amina handke, irradiation, electric indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs25.jpg")}
              width="226"
              height="150"
              alt="amina handke, chra, irradiation, electric indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs26.jpg")}
              width="226"
              height="150"
              alt="amina handke, chra, irradiation, electric indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs27.jpg")}
              width="226"
              height="150"
              alt="amina handke, chra, rosa danner, irradiation, electric indigo"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with amina handke, chra, rosa danner, irradiation
          and electric indigo @ donaufestival, may 2011. photos by{" "}
          <Link
            className="clickLink"
            href="https://www.donaufestival.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.donaufestival.at/"
          >
            donaufestival
          </Link>
        </figcaption>
        <br />
        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs12.jpg")}
              width="200"
              height="200"
              alt="amina, indigo, roz, irradiation"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs15.jpg")}
              width="200"
              height="200"
              alt="amina, roz, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs21.jpg")}
              width="200"
              height="200"
              alt="amina, roz, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs22.jpg")}
              width="200"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs13.jpg")}
              width="133"
              height="200"
              alt="amina, roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs14.jpg")}
              width="133"
              height="200"
              alt="amina, roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs23.jpg")}
              width="133"
              height="200"
              alt="album cover projection"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs19.jpg")}
              width="133"
              height="200"
              alt="amina, roz, indigo, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs17.jpg")}
              width="200"
              height="200"
              alt="roz, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs18.jpg")}
              width="200"
              height="200"
              alt="buyer, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs20.jpg")}
              width="200"
              height="200"
              alt="irradiation"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs16.jpg")}
              width="300"
              height="200"
              alt="indigo signing a record"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with amina handke, irradiation, rosa danner,
          electric indigo @ caf&eacute; publik, november 2010. photos by peter
          rauchecker
        </figcaption>
        <br />
        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs4.jpg")}
              width="267"
              height="150"
              alt="amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs5.jpg")}
              width="267"
              height="150"
              alt="irradiation, indigo, roz, missus, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs6.jpg")}
              width="267"
              height="150"
              alt="screen projection"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs7.jpg")}
              width="267"
              height="150"
              alt="irradiation, indigo, roz, missus, buyer"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs8.jpg")}
              width="267"
              height="150"
              alt="roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs9.jpg")}
              width="267"
              height="150"
              alt="indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs10.jpg")}
              width="267"
              height="150"
              alt="irradiation, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs11.jpg")}
              width="267"
              height="150"
              alt="irradiation, roz"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with amina handke, irradiation, rosa danner,
          missus, electric indigo @ rhiz in december 2009. photos by christina
          goestl
        </figcaption>
        <br />
        <div className={styles.picturesGridVs}>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs1.jpg")}
              width="200"
              height="150"
              alt="indigo, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs2.jpg")}
              width="200"
              height="150"
              alt="electric indigo, irradiation"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/vs/vs3.jpg")}
              width="200"
              height="150"
              alt="electric indigo, irradiation"
            />
          </figure>
        </div>
        <figcaption className={styles.fullWidthCaption}>
          die vorspielservice with electric indigo, irradiation and chra @ brut
          bar in june 2009. photos by amina handke
        </figcaption>
        <br />
        <h2>dates</h2>
        <p>
          2017-12-23
          <br />
          <Link
            className="clickLink"
            href="https://rhiz.wien/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://rhiz.wien/"
          >
            rhiz
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2017-11-21
          <br />
          <Link
            className="clickLink"
            href="https://www.fluc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://fluc.at/"
          >
            fluc
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            chra
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2017-02-28
          <br />
          <Link
            className="clickLink"
            href="https://werk-x.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://werk-x.at/"
          >
            werk x
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            chra
          </Link>
        </p>
        <p>
          2016-12-16
          <br />
          <Link
            className="clickLink"
            href="http://zentrale.jetzt/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://zentrale.jetzt/"
          >
            zentrale.jetzt
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.jade-enterprises.at/"
          >
            jade
          </Link>
        </p>
        <p>
          2011-05-06
          <br />
          <Link
            className="clickLink"
            href="https://www.donaufestival.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.donaufestival.at/"
          >
            donaufestival
          </Link>
          , krems / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.miezemedusa.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.miezemedusa.com/"
          >
            mieze medusa
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://popfest.at/05/23/laminadyz/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://popfest.at/05/23/laminadyz/"
          >
            rosa danner
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.temp-records.net/"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            chra
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2010-11-28
          <br />
          diversity disco @{" "}
          <Link
            className="clickLink"
            href="https://www.okto.tv/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.okto.tv/"
          >
            okto.tv
          </Link>
          <br />
          with chra, amina, dj willy m, adrafago; karaoke by mehmet keser,
          ghettoman, admc, vesna &amp; ljubisa dimitrijevic; moderated by
          electric indigo
        </p>
        <p>
          2010-11-12
          <br />
          <Link
            className="clickLink"
            href="https://www.festspielhaus.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://festspielhaus.at/"
          >
            caf&eacute; publik
          </Link>
          , st. p&ouml;lten / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.temp-records.net/"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://popfest.at/05/23/laminadyz/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://popfest.at/05/23/laminadyz/"
          >
            rosa danner
          </Link>
        </p>
        <p>
          2009-12-18
          <br />
          <Link
            className="clickLink"
            href="https://rhiz.wien/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://rhiz.wien/"
          >
            rhiz
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.miezemedusa.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.miezemedusa.com/"
          >
            mieze medusa
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.temp-records.net/"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://popfest.at/05/23/laminadyz/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://popfest.at/05/23/laminadyz/"
          >
            rosa danner
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/missus-sc"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/missus-sc"
          >
            missus
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/tatjanasuender"
            target="_blank"
            rel="noopener noreferrer"
            title="https://ra.co/dj/tatjanasuender"
          >
            tatjana s&uuml;nder
          </Link>
        </p>
        <p>
          2009-10-01
          <br />
          <Link
            className="clickLink"
            href="https://www.facebook.com/elektrogoenner/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/elektrogoenner/"
          >
            elektro g&ouml;nner
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            chra
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.temp-records.net/"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://www.miezemedusa.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://miezemedusa.com/"
          >
            mieze medusa
          </Link>
        </p>
        <p>
          2009-06-18
          <br />
          <Link
            className="clickLink"
            href="https://brut-wien.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://brut-wien.at/"
          >
            brut bar
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://amina.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://amina.at/"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            chra
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.temp-records.net/"
          >
            irradiation
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
        </p>
      </section>
      <section>
        <h2>reactions</h2>
        <p>
          <em>yeah, coole Idee ;)</em>
          <br />- jazzmina
        </p>
        <p>
          <em>cool!</em>
          <br />- miss blitz
        </p>
        <p>
          <em>
            gratulation an die vorspielservice, tolles format - chapeau !!!! an
            die grossartigen vorspielerinnen und bitte mehr davon :)
          </em>
          <br />- c++
        </p>
        <p>
          <em>sehr lustiger abend gestern :)</em>
          <br />- chra
        </p>
        <p>
          <em>
            hey super vielen dank f&uuml;r diesen abend!!! es gab schon lange
            keinen so angenehmen, spannenden abend wie beim vorspielservice,
            w&uuml;nsche mir den n&auml;chsten schon herbei
          </em>
          <br />- tatjana s&uuml;nder
        </p>
        <p>
          <em>ich hatte auch einen richtig sch&ouml;nen abend!</em>
          <br />- mieze medusa
        </p>
        <p>
          <em>war super &amp; sehr lustig :-)</em>
          <br />- irradiation
        </p>
        <p>
          <em>super cooles projekt!</em>
          <br />- rosa danner
        </p>
        <p>
          <em>thumbs up</em>
          <br />- ludwig wittelsbach II
        </p>
        <p>
          <em>ich wollte doch auch mal d&uuml;rfen :(</em>
          <br />- thomas reitmayer
        </p>
      </section>
    </div>
  )
}
