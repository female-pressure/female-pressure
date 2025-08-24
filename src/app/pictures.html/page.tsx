import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../global.scss"
import "./pictures.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "pictures",
}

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
            src="/images/pictures/2016-CTM-Rojava1.jpg"
            alt="rojave panel 2016"
            width="544"
            height="363"
          />
          <figcaption>
            empty taxi, angie balata, agf, annie goh, leyla boran, ipek
            Ipek&ccedil;ioglu, leyla ahmed @{" "}
            <Link
              className="clickLink"
              href="http://www.ctm-festival.de/festival2016/2016/02/06/programme/event/femalepressure_rojava/"
              target="_blank"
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
            src="/images/pictures/2016-CTM-Rojava2.jpg"
            alt="open:sounds vienna"
            width="544"
            height="363"
          />
          <figcaption>
            akkamiau, kritzkom, agf, annie goh, leyla boran, leyla ahmed @{" "}
            <Link
              className="clickLink"
              href="http://www.ctm-festival.de/festival2016/2016/02/06/programme/event/femalepressure_rojava/"
              target="_blank"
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
            src="/images/pictures/POSTER-folded-RVB-1.jpg"
            alt="PERSPECTIVES back"
            width="544"
            height="770"
          />
          <figcaption>
            female:pressure presents:{" "}
            <Link
              className="clickLink"
              href="https://femalepressure.wordpress.com/festival2013/"
              target="_blank"
            >
              perspectives festival 2013
            </Link>
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/POSTER-folded-RVB-2.jpg"
            alt="PERSPECTIVES front"
            width="544"
            height="770"
          />
          <figcaption>
            <Link
              className="clickLink"
              href="https://femalepressure.wordpress.com/artists/"
              target="_blank"
            >
              perpsectives festival lineup
            </Link>{" "}
            2013
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/vienna.jpg"
            alt="open:sounds vienna"
            height="538"
            width="695"
          />
          <figcaption>
            irradiation, electric indigo, catarina pratter, andrea mayr,
            shroombab, beate schachinger/visual affairs, tibcurl, ako, billy
            roisz, chra, dunja, ravissa @ open:sounds presentation in vienna,
            2006
          </figcaption>
        </figure>

        <figure className="figurePictures"></figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/hamburg.jpg"
            alt="the hamburg fraction"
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
            src="/images/pictures/2001-titelfoto.jpg"
            alt="ultraschall"
            height="209"
            width="303"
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
            src="/images/pictures/famousfriends.jpg"
            alt="famous friends"
            height="288"
            width="404"
          />
          <figcaption>
            dorle, indigo, kittin, herbert, ata, danny siciliano, acid maria @
            sonar 2002
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/ultraschall.jpg"
            alt="ultraschall"
            height="209"
            width="303"
          />
          <figcaption>
            indigo, acid maria, miss kittin, cassy @ ultraschall, munich, june
            2001
          </figcaption>
        </figure>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/drawing.gif"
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
            src="/images/pictures/parade1.jpg"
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
            src="/images/pictures/parade2.jpg"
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
            src="/images/pictures/u4.jpg"
            alt="U4"
            height="288"
            width="404"
          />
          <figcaption>
            pandora, lighta, dork, shroombab, indigo @ U4 in vienna, 2000
          </figcaption>
        </figure>
        <figure className="figurePictures"></figure>
      </div>
    </>
  )
}
