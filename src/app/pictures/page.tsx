import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { buildAssetUrl } from "@/lib/app"

export const metadata: Metadata = GenerateMetaData({
  title: "pictures",
  description:
    "a small selection of female:pressure pictures taken over the years",
})

export default () => {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>pictures</h1>
      <div className="picturesGrid">
        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/2024-keychange.jpg")}
            alt="keychange award 2024"
            width="1500"
            height="1000"
            priority
          />
          <figcaption>
            sarah martinus, paulinhx desbats, freya algiz @ the tallin music
            week when we received the{" "}
            <Link
              className="clickLink"
              href="https://www.keychange.eu/award-winners-2/female-pressure"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.keychange.eu/award-winners-2/female-pressure"
            >
              keychange inspiration award 2024
            </Link>
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl(
              "images/pictures/2018-04-18-by_AndreasGockel.jpg"
            )}
            alt="tresor 2018"
            width="1440"
            height="900"
          />
          <figcaption>
            <Link
              className="clickLink"
              href="https://tresorberlin.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://tresorberlin.com/"
            >
              tresor berlin
            </Link>{" "}
            driveway at night, 2018
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/2016-CTM-Rojava1.jpg")}
            alt="ctm rojave panel 2016"
            width="544"
            height="363"
          />
          <figcaption>
            empty taxi, angie balata, agf, annie goh, leyla boran, ipek
            Ipek&ccedil;ioglu, leyla ahmed @{" "}
            <Link
              className="clickLink"
              href="https://archive2013-2020.ctm-festival.de/festival2016/calendar/2016/02/06/event/tx_cal_phpicalendar/femalepressure-music-awareness-for-the-rojava-revolution/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://archive2013-2020.ctm-festival.de/festival2016/calendar/2016/02/06/event/tx_cal_phpicalendar/femalepressure-music-awareness-for-the-rojava-revolution/"
            >
              ctm #rojava panel
            </Link>{" "}
            in berlin, 2016
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl(
              "images/pictures/2015-femalepressure-tumblr.jpg"
            )}
            alt="f:p tumblr"
            width="1445"
            height="581"
          />
          <figcaption>
            screenshot of our @{" "}
            <Link
              className="clickLink"
              href="https://femalepressure.tumblr.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://femalepressure.tumblr.com/"
            >
              f:p tumblr
            </Link>
            , 2015
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/POSTER-folded-RVB-1.jpg")}
            alt="PERSPECTIVES poster back"
            width="544"
            height="770"
          />
          <figcaption>
            <Link
              className="clickLink"
              href="/projects/perspectives-festival"
              scroll={true}
            >
              perspectives festival lineup
            </Link>{" "}
            2013
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/POSTER-folded-RVB-2.jpg")}
            alt="PERSPECTIVES poster front"
            width="544"
            height="770"
          />
          <figcaption>
            female:pressure presents:{" "}
            <Link
              className="clickLink"
              href="/projects/perspectives-festival"
              scroll={true}
            >
              perspectives festival 2013
            </Link>
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/2008-dvd1-collage.png")}
            alt="dvd1 stills"
            height="750"
            width="1000"
          />
          <figcaption>
            collage of stills from our female:pressure{" "}
            <Link className="clickLink" href="/projects/dvd1">
              dvd1
            </Link>
            , 2008
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/vienna.jpg")}
            alt="open:sounds cd presentation"
            height="538"
            width="695"
          />
          <figcaption>
            irradiation, electric indigo, catarina pratter, andrea mayr,
            shroombab, beate schachinger, tibcurl, ako, billy roisz, chra,
            dunja, ravissa @{" "}
            <Link className="clickLink" href="/projects/opensounds">
              open:sounds
            </Link>{" "}
            cd presentation in vienna, 2006
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/hamburg.jpg")}
            alt="f:p hamburg fraction"
            height="566"
            width="404"
          />
          <figcaption>
            donna maya, black bunny, donna neda, laya lopass, xenia - hamburg,
            2003
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/2001-Titelfoto.jpg")}
            alt="groove magazine cover photo 2001"
            height="1348"
            width="1000"
          />
          <figcaption>
            eva cazal, electric indigo, cassy, acid maria - groove magazine
            cover shoot, 2001
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/famousfriends.jpg")}
            alt="famous friends"
            height="288"
            width="404"
          />
          <figcaption>
            dorle zenker, electric indigo, miss kittin, herbert, ata, dani
            siciliano, acid maria @ sonar 2002
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/ultraschall.jpg")}
            alt="ultraschall"
            height="288"
            width="404"
          />
          <figcaption>
            electric indigo, acid maria, miss kittin, cassy @ ultraschall,
            munich, june 2001
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/drawing.gif")}
            alt="kittin's drawing"
            width="500"
            height="346"
          />
          <figcaption>
            miss kittin's drawing of cassy, electric indigo, herself and acid
            maria
          </figcaption>
        </figure>

        <figure className="figurePictures"></figure>

        <figure className="figurePictures">
          <Image
            unoptimized={true}
            src={buildAssetUrl("images/pictures/parade1.jpg")}
            alt="free republic parade 1"
            width="303"
            height="209"
          />
          <figcaption>
            female:pressure float getting ready in front of the opera house...
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            unoptimized={true}
            src={buildAssetUrl("images/pictures/parade2.jpg")}
            alt="free republic parade 2"
            height="209"
            width="154"
          />
          <figcaption>
            ...@ the free republic parade in vienna, july 2001
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/u4.jpg")}
            alt="f:p at U4 vienna"
            height="288"
            width="404"
          />
          <figcaption>
            pandora, lighta, dork, shroombab, electric indigo @ U4 in vienna,
            2000
          </figcaption>
        </figure>
        <figure className="figurePictures"></figure>
      </div>
    </>
  )
}
