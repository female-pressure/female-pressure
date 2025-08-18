import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../globals.scss"
// import "./credits.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "dvd1 credits",
}

export default () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <p>
          <Link className="clickLink" href="/opensounds.html">
            <Image
              width="200"
              height="200"
              src="/images/dvd/2005-opensounds.svg"
              alt="open:sounds"
              unoptimized={true}
            />
          </Link>
        </p>

        <h2> detailed video &amp; audio credits </h2>

        <table>
          <tbody>
            <tr>
              <td>
                <span>
                  no
                  <br />
                  <br />
                </span>
              </td>
              <td>
                <span>
                  v/a
                  <br />
                  <br />
                </span>
              </td>
              <td>
                <span>
                  artist / title
                  <br />
                  <br />
                </span>
              </td>
              <td>
                <span>
                  city
                  <br />
                  <br />
                </span>
              </td>
              <td>
                <span>
                  additional info
                  <br />
                  <br />
                </span>
              </td>
            </tr>

            <tr>
              <td>01.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.astridsteiner.com/"
                  target="_blank"
                >
                  luma
                </Link>
              </td>
              <td>Vienna</td>
              <td>thanks to Gleason's Gym Brooklyn, Bian Suzuki</td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.mimikry.ch.vu/"
                  target="_blank"
                >
                  Mimikry
                </Link>{" "}
                - Wazzup Remix
                <br />
                <br />
              </td>
              <td>
                Zurich
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Raphaela Kehl, Julia Wacker &amp; Eva Zulauf
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>02.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.evatronica.com/"
                  target="_blank"
                >
                  Evatronica
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.xyramat.de/"
                  target="_blank"
                >
                  Xyramat
                </Link>{" "}
                - Fragen
                <br />
                <br />
              </td>
              <td>
                Hamburg
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Xyramat
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>03.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.buero-arbitraer.info/"
                  target="_blank"
                >
                  B&uuml;ro Arbitr&auml;r
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.550rondy.com/"
                  target="_blank"
                >
                  Catarina Pratter
                </Link>{" "}
                - I Wanna Be A Machine
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w &amp; p Catarina Pratter
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>04.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.jade-enterprises.at/"
                  target="_blank"
                >
                  jade
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.ciodor.de/"
                  target="_blank"
                >
                  Cio D'Or
                </Link>{" "}
                - Kimono /{" "}
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/mavilous"
                  target="_blank"
                >
                  Mavi's
                </Link>{" "}
                Traum Remix
                <br />
                <br />
              </td>
              <td>
                Cologne
                <br />
                <br />
              </td>
              <td>
                w by Cio D'Or, remix &amp; add. production by Mavi, mastered by
                Emanuel Geller, original track:{" "}
                <Link
                  className="clickLink"
                  href="http://www.motoguzzirecords.com/"
                  target="_blank"
                >
                  Motoguzzi Records
                </Link>{" "}
                006
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>05.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/evaeiskonfekt"
                  target="_blank"
                >
                  e:v/a
                </Link>{" "}
                [sound:frame / ei(s)kon:fekt]
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/faunaistok"
                  target="_blank"
                >
                  Fauna
                </Link>{" "}
                - L'Amour De Loin
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Fauna &amp; Ken Hayakawa
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>06.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.jade-enterprises.at/"
                  target="_blank"
                >
                  jade
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/irradiation"
                  target="_blank"
                >
                  irradiation
                </Link>{" "}
                - ridin'
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w &amp; p by irradiation, previously released on &quot;here we
                are ep&quot; /{" "}
                <Link
                  className="clickLink"
                  href="http://www.mirmusic.de/"
                  target="_blank"
                >
                  mirmusic
                </Link>
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>07.</td>
              <td>video</td>
              <td>super u</td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.estroe.com/"
                  target="_blank"
                >
                  Estroe
                </Link>{" "}
                - Pending Issues
                <br />
                <br />
              </td>
              <td>
                Amsterdam
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Estroe
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>08.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/vj_azz"
                  target="_blank"
                >
                  vj azz
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/irradiation"
                  target="_blank"
                >
                  irradiation
                </Link>{" "}
                - ridin' /{" "}
                <Link
                  className="clickLink"
                  href="http://www.indigo-inc.at/"
                  target="_blank"
                >
                  Electric Indigo
                </Link>{" "}
                Remix
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w by irradiation, remix &amp; additional production by Electric
                Indigo
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>09.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.clitoressa.net/"
                  target="_blank"
                >
                  c++
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/chraxtl"
                  target="_blank"
                >
                  Chra
                </Link>{" "}
                - Dark Animals
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Chra
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>10.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.superkitsch.at/"
                  target="_blank"
                >
                  annablume
                </Link>{" "}
                [superkitsch]
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.anginap.com/"
                  target="_blank"
                >
                  Angina P
                </Link>{" "}
                - Geisteskind
                <br />
                <br />
              </td>
              <td>
                Vienna
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Angina P<br />
                <br />
              </td>
            </tr>

            <tr>
              <td>11.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.astridsteiner.com/"
                  target="_blank"
                >
                  luma
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/margaretnoble"
                  target="_blank"
                >
                  Margaret Noble
                </Link>{" "}
                - Nufon
                <br />
                <br />
              </td>
              <td>
                Los Angeles
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Margaret Noble
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>12.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/elsaokazaki"
                  target="_blank"
                >
                  Elsa Okazaki
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/badofrench"
                  target="_blank"
                >
                  BadFrench
                </Link>{" "}
                - My Parisian Friend
                <br />
                <br />
              </td>
              <td>
                Berlin
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Kiki Moorse (Chicks on Speed), Andreas Reihse
                (Kreidler)
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>13.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.superkitsch.at/"
                  target="_blank"
                >
                  annablume
                </Link>{" "}
                [superkitsch]
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://stereonucleose.free.fr/"
                  target="_blank"
                >
                  Stereonucleose
                </Link>{" "}
                - On The Floor
                <br />
                <br />
              </td>
              <td>
                Bucharest
                <br />
                <br />
              </td>
              <td>
                w by Electric Indigo (original: Dirty Floor), Miruna Boruzescu
                &amp; Marine Drouan, remix &amp; production by M. Boruzescu
                &amp; M. Drouan
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>14.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.nisignz.com/"
                  target="_blank"
                >
                  Ni
                </Link>{" "}
                &{" "}
                <Link
                  className="clickLink"
                  href="http://realag.sonance.net/lauraskocek/"
                  target="_blank"
                >
                  boesebertha
                </Link>
              </td>
              <td>Vienna</td>
              <td>
                Jennifer Schwartze (Ni) &amp; Laura Skocek (realAG) feat.{" "}
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/schickifickimicki"
                  target="_blank"
                >
                  Schirin Charlot
                </Link>{" "}
                Schicki Micki
              </td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/chezdebs"
                  target="_blank"
                >
                  Chez Debs
                </Link>{" "}
                - Mind Out!
                <br />
                <br />
              </td>
              <td>
                Copenhagen
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Chez Debs
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>15.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.4youreye.at/"
                  target="_blank"
                >
                  4youreye
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.jennifercardini.com/"
                  target="_blank"
                >
                  jenny goes dirty
                </Link>{" "}
                - amoureux solitaires
                <br />
                <br />
              </td>
              <td>
                Paris
                <br />
                <br />
              </td>
              <td>
                w by elli &amp; jacno, produced by henry goes dirty &amp;
                jennifer cardini, prev. released on{" "}
                <Link
                  className="clickLink"
                  href="http://www.killthedj.com/"
                  target="_blank"
                >
                  kill the dj rcds
                </Link>
                , (p) kill the dj rcds 2005
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>16.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.evatronica.com/"
                  target="_blank"
                >
                  Evatronica
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.waterlilly.ch/"
                  target="_blank"
                >
                  Water Lilly
                </Link>{" "}
                - Turbulent Tune
                <br />
                <br />
              </td>
              <td>
                Geneva
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Monica Montesinos &amp; Christophe Polese
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>17.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/nowemba"
                  target="_blank"
                >
                  Nowemba
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.carolapisaturo.com/"
                  target="_blank"
                >
                  Carola Pisaturo
                </Link>{" "}
                - Come Close
                <br />
                <br />
              </td>
              <td>
                Naples
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Carola Pisaturo, previously released on{" "}
                <Link
                  className="clickLink"
                  href="http://www.claquemusique.com/"
                  target="_blank"
                >
                  Claque Net
                </Link>{" "}
                2006
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>18.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.youtube.com/cherolightning"
                  target="_blank"
                >
                  chero lightning
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/rebeccavonkalinowsky"
                  target="_blank"
                >
                  Rebecca von Kalinowsky
                </Link>{" "}
                - Hardly / Visual Mix
                <br />
                <br />
              </td>
              <td>
                Cologne
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Rebecca von Kalinowsky
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>19.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/nowemba"
                  target="_blank"
                >
                  Nowemba
                </Link>
              </td>
              <td>Vienna</td>
              <td>feat. Melissa Hiebeler</td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/claramoto"
                  target="_blank"
                >
                  Clara Moto
                </Link>{" "}
                - Darkling
                <br />
                <br />
              </td>
              <td>
                Graz
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Clara Moto
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>20.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/elektrabregenz"
                  target="_blank"
                >
                  elektra bregenz
                </Link>
              </td>
              <td>Vienna</td>
              <td>additional photography by Robert Roidl </td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.zoexenia.com/"
                  target="_blank"
                >
                  Zo&euml;Xenia
                </Link>{" "}
                - Don't...
                <br />
                <br />
              </td>
              <td>
                Amsterdam
                <br />
                <br />
              </td>
              <td>
                w &amp; p by Zo&euml;Xenia
                <br />
                <br />
              </td>
            </tr>

            <tr>
              <td>21.</td>
              <td>video</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://underror.org/"
                  target="_blank"
                >
                  Ella Esque
                </Link>
              </td>
              <td>Vienna</td>
              <td></td>
            </tr>
            <tr>
              <td></td>
              <td>
                audio
                <br />
                <br />
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.djdacut.de/"
                  target="_blank"
                >
                  DJ Da Cut
                </Link>{" "}
                - Foreshadows
                <br />
                <br />
              </td>
              <td>
                Hamburg
                <br />
                <br />
              </td>
              <td>
                w &amp; p by DJ Da Cut
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
