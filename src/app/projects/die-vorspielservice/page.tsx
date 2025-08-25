import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../global.scss"
import "./vs.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "die vorspielservice",
}

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <p>
          <Image
            className="imageStyleVs"
            unoptimized={true}
            src="/images/vs/2009-vorspielservice.svg"
            alt="vorspielservice"
            width="200"
            height="200"
          />
        </p>
        <h1>die vorspielservice</h1>
        <h2>the corrupt record showcase</h2>
        <p>
          famous female:pressure djs play and comment selected records from
          their unfathomable archives live for you. and you can buy any record
          at a killer price! die vorspielservice - the most exclusive music
          service on earth!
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
          wechseln zu einem minimalen ausrufpreis die besitzer:innen. die
          vorspielservice - die exklusivste serviceplattenb&ouml;rse der welt!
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
          for more information feel free to contact{" "}
          <Link className="clickLink" href="mailto:vs@femalepressure.net">
            vs@femalepressure.net
          </Link>
          .
        </p>
        <p>
          <span className="nameStyleVs">die vorspielservice</span> has a{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/groups/147874909311"
            target="_blank"
          >
            facebook group
          </Link>
          .
        </p>
        <p>
          <span className="nameStyleVs">die vorspielservice</span> was invented
          by{" "}
          <Link
            className="clickLink"
            href="http://www.amina.at/"
            target="_blank"
          >
            amina handke
          </Link>
          .
        </p>
        <h2>dates</h2>
        <table>
          <tbody>
            <tr>
              <td>
                <span>dec 23, 2017</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="https://rhiz.wien/"
                  target="_blank"
                >
                  rhiz
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>
            <tr>
              <td>
                <span>nov 21, 2017</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.fluc.at/"
                  target="_blank"
                >
                  fluc
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>
            <tr>
              <td>
                <span>feb 28, 2017</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://werk-x.at/"
                  target="_blank"
                >
                  werk x
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>
            <tr>
              <td>
                <span>dec 16, 2016</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://zentrale.jetzt/"
                  target="_blank"
                >
                  zentrale.jetzt
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>
            <tr>
              <td>
                <span>may 06, 2011</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.donaufestival.at/"
                  target="_blank"
                >
                  donaufestival
                </Link>
              </td>
              <td>krems, austria</td>
              <td>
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
                  href="http://indigo-inc.at/"
                  target="_blank"
                >
                  electric indigo
                </Link>
                !
              </td>
            </tr>

            <tr>
              <td>
                <span>nov 28, 2010</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://okto.tv/programm/"
                  target="_blank"
                >
                  diversity disco
                </Link>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://okto.tv/webstream/"
                  target="_blank"
                >
                  okto.tv
                </Link>
              </td>
              <td>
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
              </td>
            </tr>

            <tr>
              <td>
                <span>nov 12, 2010</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="https://www.festspielhaus.at/"
                  target="_blank"
                >
                  caf&eacute; publik
                </Link>
              </td>
              <td>st. p&ouml;lten, austria</td>
              <td>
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
              </td>
            </tr>

            <tr>
              <td>
                <span>dec 18, 2009</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="https://rhiz.wien/"
                  target="_blank"
                >
                  rhiz
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>

            <tr>
              <td>
                <span>oct 01, 2009</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/elektrogoenner/"
                  target="_blank"
                >
                  elektro g&ouml;nner
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>

            <tr>
              <td>
                <span>jun 18, 2009</span>
              </td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.brut-wien.at"
                  target="_blank"
                >
                  brut bar
                </Link>
              </td>
              <td>vienna, austria</td>
              <td>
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
              </td>
            </tr>
          </tbody>
        </table>
        <h2>media</h2>
        <p>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/ku6uG9mJKbo"
            title="YouTube video player"
            frameBorder={0}
            className="imageStyleVs "
          ></iframe>
        </p>
        <p>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/MSVCGs-ZSkg"
            title="YouTube video player"
            frameBorder={0}
            className="imageStyleVs "
          ></iframe>
        </p>
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/fluc-vs-2017-11-21-1kl.jpg"
            width={"267"}
            height={"200"}
            alt="amina, chra, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/fluc-vs-2017-11-21-2kl.jpg"
            width={"267"}
            height={"200"}
            alt="indigo, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/fluc-vs-2017-11-21-3kl.jpg"
            width={"267"}
            height={"200"}
            alt="indigo, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/fluc-vs-2017-11-21-4kl.jpg"
            width={"267"}
            height={"200"}
            alt="indigo, amina, jade"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with amina handke, chra and electric indigo @
          fluc, vienna in november 2017. photos by{" "}
          <Link
            className="clickLink"
            href="https://www.annabreit.com/"
            target="_blank"
          >
            anna breit
          </Link>
        </span>
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/Zentrale-vs-2016-12-16-1kl.jpg"
            width="267"
            height="200"
            alt="indigo, amina, jade"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/Zentrale-vs-2016-12-16-2kl.jpg"
            width="267"
            height="200"
            alt="indigo, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/Zentrale-vs-2016-12-16-3kl.jpg"
            width="267"
            height="200"
            alt="indigo, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/Zentrale-vs-2016-12-16-4kl.jpg"
            width="267"
            height="200"
            alt="indigo, amina, jade"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with amina handke, jade and electric indigo @
          zentrale, vienna in december 2016. photos by{" "}
          <Link
            className="clickLink"
            href="http://zentrale.jetzt/"
            target="_blank"
          >
            zentrale
          </Link>
        </span>
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs24.jpg"
            width="226"
            height="150"
            alt="amina, chra, irr, roz, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs25.jpg"
            width="226"
            height="150"
            alt="amina, chra, irr, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs26.jpg"
            width="226"
            height="150"
            alt="amina, chra, irr, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs27.jpg"
            width="226"
            height="150"
            alt="amina, chra, roz, irr, indigo"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with amina handke, chra, rosa danner, irradiation
          and electric indigo @ donaufestival in may 2011. photos by{" "}
          <Link
            className="clickLink"
            href="http://www.facebook.com/donaufestival"
            target="_blank"
          >
            donaufestival
          </Link>
        </span>
        <br />
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs12.jpg"
            width="200"
            height="200"
            alt="amina, indigo, roz, irr"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs13.jpg"
            width="133"
            height="200"
            alt="amina, roz"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs14.jpg"
            width="133"
            height="200"
            alt="amina, roz"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs15.jpg"
            width="200"
            height="200"
            alt="amina, roz, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs16.jpg"
            width="300"
            height="200"
            alt="screen, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs17.jpg"
            width="200"
            height="200"
            alt="roz, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs18.jpg"
            width="200"
            height="200"
            alt="screen, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs19.jpg"
            width="133"
            height="200"
            alt="amina, roz, indigo, irr"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs21.jpg"
            width="200"
            height="200"
            alt="amina, roz, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs22.jpg"
            width="200"
            height="200"
            alt="indigo, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs23.jpg"
            width="133"
            height="200"
            alt="screen"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs20.jpg"
            width="200"
            height="200"
            alt="irr"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with amina handke, irradiation, rosa danner,
          electric indigo @ caf&eacute; publik in november 2010. photos by peter
          rauchecker
        </span>
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs4.jpg"
            width="267"
            height="150"
            alt="amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs5.jpg"
            width="267"
            height="150"
            alt="irr, indigo, roz, missus, amina"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs6.jpg"
            width="267"
            height="150"
            alt="screen"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs7.jpg"
            width="267"
            height="150"
            alt="irr, indigo, roz, missus, buyer"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs8.jpg"
            width="267"
            height="150"
            alt="roz"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs9.jpg"
            width="267"
            height="150"
            alt="indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs10.jpg"
            width="267"
            height="150"
            alt="irr, indigo"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs11.jpg"
            width="267"
            height="150"
            alt="irr, roz"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with amina handke, irradiation, rosa danner,
          missus, electric indigo @ rhiz in december 2009. photos by christina
          goestl
        </span>
        <p className="imageContainerVs">
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs1.jpg"
            width="200"
            height="150"
            alt="indigo, irr"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs2.jpg"
            width="200"
            height="150"
            alt="indigo, irr"
          />
          <Image
            className="imageStyleVs "
            unoptimized={true}
            src="/images/vs/vs3.jpg"
            width="200"
            height="150"
            alt="indigo, irr"
          />
        </p>
        <span className="captionVs">
          die vorspielservice with electric indigo, irradiation and chra @ brut
          bar in june 2009. photos by amina handke
        </span>
        <h2>reactions</h2>
        yeah, coole Idee ;)
        <br />
        - jazzmina
        <br />
        <br />
        cool!
        <br />
        - miss blitz
        <br />
        <br />
        gratulation an die vorspielservice, tolles format - chapeau !!!! an die
        grossartigen vorspielerinnen und bitte mehr davon :)
        <br />
        - c++
        <br />
        <br />
        sehr lustiger abend gestern :)
        <br />
        - chra
        <br />
        <br />
        hey super vielen dank f&uuml;r diesen abend!!! es gab schon lange keinen
        so angenehmen, spannenden abend wie beim VORSPIELSERVICE, w&uuml;nsche
        mir den n&auml;chsten schon herbei
        <br />
        - tatjana s&uuml;nder
        <br />
        <br />
        ich hatte auch einen richtig sch&ouml;nen abend!
        <br />
        - mieze medusa
        <br />
        <br />
        war super &amp; sehr lustig :-)
        <br />
        - irradiation
        <br />
        <br />
        super cooles projekt!
        <br />
        - rosa danner
        <br />
        <br />
        thumbs up
        <br />
        - ludwig wittelsbach II
        <br />
        <br />
        ich wollte doch auch mal d&uuml;rfen :(
        <br />
        - thomas reitmayer
        <br />
        <br />
      </section>
    </>
  )
}
