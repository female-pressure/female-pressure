import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "./vs.scss"

import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "die vorspielservice",
  description:
    "female:pressure djs present and auction vinyl records from their vast archives.",
})

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>die vorspiel&shy;service</h1>
        <Image
          src="/project-logos/2009-vorspielservice.svg"
          alt="open:sounds"
          width={100}
          height={100}
          className="logoImage"
        />
      </div>
      <section>
        <h2>the corrupt record showcase</h2>
        <p>
          famous female:pressure djs play and comment selected records from
          their unfathomable archives live for you. and you can buy any record
          at a killer price!{" "}
          <span className="nameStyleVs">die vorspielservice</span> - the most
          exclusive music service on earth!
        </p>
        <p>
          you are welcome to organize your own{" "}
          <span className="nameStyleVs">die vorspielservice</span> all over the
          world. please do not forget to mention{" "}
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
          <span className="nameStyleVs">die vorspielservice</span> - die
          exklusivste serviceplattenb&ouml;rse der welt!
        </p>
        <p>
          selbstverst&auml;ndlich kann jede:r ihre eigene{" "}
          <span className="nameStyleVs">die vorspielservice</span> veranstalten
          - freundliche erw&auml;hnung von{" "}
          <Link className="clickLink" href="/">
            femalepressure.net
          </Link>{" "}
          und verlinkung vorausgesetzt!
        </p>
        <h2>info</h2>
        <p>
          <span className="nameStyleVs">die vorspielservice</span> has a{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/groups/147874909311"
            target="_blank"
          >
            facebook group
          </Link>
          .<br />
          <span className="nameStyleVs">die vorspielservice</span> was invented
          by{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina handke
          </Link>
          . for more information feel free to contact{" "}
          <Link className="clickLink" href="mailto:vs@femalepressure.net">
            vs@femalepressure.net
          </Link>
          .
        </p>

        <h2>media</h2>
        <div className="videoGrid">
          <div className="responsiveVideoWrapper">
            <iframe
              src="https://www.youtube.com/embed/ku6uG9mJKbo"
              title="YouTube video player"
              frameBorder={0}
            ></iframe>
          </div>
          <div className="responsiveVideoWrapper">
            <iframe
              src="https://www.youtube.com/embed/MSVCGs-ZSkg"
              title="YouTube video player"
              frameBorder={0}
            ></iframe>
          </div>
        </div>
        <br />

        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/fluc-vs-2017-11-21-1kl.jpg"
              width={"267"}
              height={"200"}
              alt="amina, chra, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/fluc-vs-2017-11-21-2kl.jpg"
              width={"267"}
              height={"200"}
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/fluc-vs-2017-11-21-3kl.jpg"
              width={"267"}
              height={"200"}
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/fluc-vs-2017-11-21-4kl.jpg"
              width={"267"}
              height={"200"}
              alt="indigo, amina, jade"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with amina handke, chra and electric indigo @
          fluc, vienna, november 2017. photos by{" "}
          <Link
            className="clickLink"
            href="https://www.annabreit.com/"
            target="_blank"
          >
            anna breit
          </Link>
        </figcaption>
        <br />
        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/Zentrale-vs-2016-12-16-1kl.jpg"
              width="267"
              height="200"
              alt="indigo, amina, jade"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/Zentrale-vs-2016-12-16-2kl.jpg"
              width="267"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/Zentrale-vs-2016-12-16-3kl.jpg"
              width="267"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/Zentrale-vs-2016-12-16-4kl.jpg"
              width="267"
              height="200"
              alt="indigo, amina, jade"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with amina handke, jade and electric indigo @
          zentrale, vienna, december 2016. photos by{" "}
          <Link
            className="clickLink"
            href="http://zentrale.jetzt/"
            target="_blank"
          >
            zentrale
          </Link>
        </figcaption>
        <br />
        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs24.jpg"
              width="226"
              height="150"
              alt="amina, chra, irr, roz, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs25.jpg"
              width="226"
              height="150"
              alt="amina, chra, irr, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs26.jpg"
              width="226"
              height="150"
              alt="amina, chra, irr, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs27.jpg"
              width="226"
              height="150"
              alt="amina, chra, roz, irr, indigo"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with amina handke, chra, rosa danner, irradiation
          and electric indigo @ donaufestival, may 2011. photos by{" "}
          <Link
            className="clickLink"
            href="http://www.facebook.com/donaufestival"
            target="_blank"
          >
            donaufestival
          </Link>
        </figcaption>
        <br />
        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs12.jpg"
              width="200"
              height="200"
              alt="amina, indigo, roz, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs15.jpg"
              width="200"
              height="200"
              alt="amina, roz, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs21.jpg"
              width="200"
              height="200"
              alt="amina, roz, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs22.jpg"
              width="200"
              height="200"
              alt="indigo, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs13.jpg"
              width="133"
              height="200"
              alt="amina, roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs14.jpg"
              width="133"
              height="200"
              alt="amina, roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs23.jpg"
              width="133"
              height="200"
              alt="screen"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs19.jpg"
              width="133"
              height="200"
              alt="amina, roz, indigo, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs17.jpg"
              width="200"
              height="200"
              alt="roz, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs18.jpg"
              width="200"
              height="200"
              alt="screen, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs20.jpg"
              width="200"
              height="200"
              alt="irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs16.jpg"
              width="300"
              height="200"
              alt="screen, indigo"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with amina handke, irradiation, rosa danner,
          electric indigo @ caf&eacute; publik, november 2010. photos by peter
          rauchecker
        </figcaption>
        <br />
        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs4.jpg"
              width="267"
              height="150"
              alt="amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs5.jpg"
              width="267"
              height="150"
              alt="irr, indigo, roz, missus, amina"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs6.jpg"
              width="267"
              height="150"
              alt="screen"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs7.jpg"
              width="267"
              height="150"
              alt="irr, indigo, roz, missus, buyer"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs8.jpg"
              width="267"
              height="150"
              alt="roz"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs9.jpg"
              width="267"
              height="150"
              alt="indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs10.jpg"
              width="267"
              height="150"
              alt="irr, indigo"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs11.jpg"
              width="267"
              height="150"
              alt="irr, roz"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with amina handke, irradiation, rosa danner,
          missus, electric indigo @ rhiz in december 2009. photos by christina
          goestl
        </figcaption>
        <br />
        <div className="picturesGridVs">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs1.jpg"
              width="200"
              height="150"
              alt="indigo, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs2.jpg"
              width="200"
              height="150"
              alt="indigo, irr"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/vs/vs3.jpg"
              width="200"
              height="150"
              alt="indigo, irr"
            />
          </figure>
        </div>
        <figcaption className="fullWidthCaption">
          die vorspielservice with electric indigo, irradiation and chra @ brut
          bar in june 2009. photos by amina handke
        </figcaption>
        <br />
        <h2>dates</h2>
        <p>
          2017-12-23
          <br />
          <Link className="clickLink" href="https://rhiz.wien/" target="_blank">
            rhiz
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2017-11-21
          <br />
          <Link
            className="clickLink"
            href="http://www.fluc.at/"
            target="_blank"
          >
            fluc
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
          >
            chra
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2017-02-28
          <br />
          <Link className="clickLink" href="http://werk-x.at/" target="_blank">
            werk x
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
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
          >
            zentrale.jetzt
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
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
          >
            donaufestival
          </Link>
          , krems / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.miezemedusa.com/"
            target="_blank"
          >
            mieze medusa
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/laminadyz"
            target="_blank"
          >
            rosa danner
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
          >
            chra
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2010-11-28
          <br />
          <Link
            className="clickLink"
            href="http://okto.tv/programm/"
            target="_blank"
          >
            diversity disco{" "}
          </Link>
          @{" "}
          <Link
            className="clickLink"
            href="http://okto.tv/webstream/"
            target="_blank"
          >
            okto.tv
          </Link>
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
          >
            chra
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          , dj willy m,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/adrafago"
            target="_blank"
          >
            adrafago
          </Link>
          ; karaoke by mehmet keser,{" "}
          <Link
            className="clickLink"
            href="http://www.ghettomanlive.com/"
            target="_blank"
          >
            ghettoman
          </Link>
          , vesna &amp; ljubisa dimitrijevic,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/aerowdynamic"
            target="_blank"
          >
            admc
          </Link>
          ; moderated by{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>
        </p>
        <p>
          2010-11-12
          <br />
          <Link
            className="clickLink"
            href="https://www.festspielhaus.at/"
            target="_blank"
          >
            caf&eacute; publik
          </Link>
          , st. p&ouml;lten / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/laminadyz"
            target="_blank"
          >
            rosa danner
          </Link>
        </p>
        <p>
          2009-12-18
          <br />
          <Link className="clickLink" href="https://rhiz.wien/" target="_blank">
            rhiz
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.miezemedusa.com/"
            target="_blank"
          >
            mieze medusa
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/laminadyz"
            target="_blank"
          >
            rosa danner
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.indigo-inc.at"
            target="_blank"
          >
            electric indigo
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.play.fm/missus"
            target="_blank"
          >
            missus
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/tatjanasuender"
            target="_blank"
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
          >
            elektro g&ouml;nner
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
          >
            chra
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            irradiation
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            electric indigo
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://www.miezemedusa.com/"
            target="_blank"
          >
            mieze medusa
          </Link>
        </p>
        <p>
          2009-06-18
          <br />
          <Link
            className="clickLink"
            href="http://www.brut-wien.at"
            target="_blank"
          >
            brut bar
          </Link>
          , vienna / austria
          <br />
          with{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/xchrax"
            target="_blank"
          >
            chra
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            irradiation
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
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
    </>
  )
}
