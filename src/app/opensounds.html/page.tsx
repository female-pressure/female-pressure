import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../globals.scss"
import "./opensounds.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "open:sounds",
}

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <p>
          <Image
            width="200"
            height="200"
            src="/images/dvd/2005-opensounds.svg"
            alt="open:sounds"
            unoptimized={true}
          />
        </p>

        <h2> preface </h2>

        <p>
          This project was up and running from 2005 to 2009. At some point, we
          would have had to update to another, newer open source basis for
          administrating the sounds and this turned out to be a lot more
          intractable than anticipated. On the other hand, the interest of the
          community in open:sounds depended largely on record releases and the
          repository was only used after calls for contributions to physical
          release. So, consequently, we decided to stop this experiment and see
          if there would be a better, more feasible way to share sounds within
          the female:pressure community in the future.
        </p>

        <h2> the project </h2>

        <p>
          In May 2005 open:sounds was created as an online production platform
          for the female:pressure community to exchange sounds and remix each
          others' tracks. [{" "}
          <Link className="clickLink" href="/fempress.html">
            female:pressure
          </Link>{" "}
          is an international database for female* artists in the fields of
          electronic music initiated in 1998] Under the terms of a liberal
          creative commons license{" "}
          <Link
            className="clickLink"
            href="http://creativecommons.org/licenses/by-nc-sa/2.0/"
            target="_blank"
          >
            attribution-noncommercial-share alike
          </Link>{" "}
          , members of the community may freely use the musical material for new
          productions and remixes.
        </p>

        <p>
          For us, this is an alternative to the conventional and sluggish way of
          producing our music under the full restrictions of copyright.
          open:sounds thus is a resource of sounds, patterns, melodies, vocals
          and songs created by, and accessible to, artists who are listed in the
          female:pressure database.
        </p>

        <p>
          With this project we hope to stimulate and show-case the creative
          potential of the approximately 980 artists from 51 countries [january
          2008], that make up the female:pressure community. Our goal is to
          cultivate the exchange of ideas and sounds and raise the visibility of
          female creations in the seemingly male dominated fields of electronic
          music.
        </p>

        <p>
          To the public the finished tracks will be made available under the
          more restrictive creative commons' music sharing license{" "}
          <Link
            className="clickLink"
            href="http://creativecommons.org/licenses/by-nc-nd/3.0/"
            target="_blank"
          >
            attribution-noncommercial-no derivative works 3.0 unported
          </Link>{" "}
          . This license permits redistribution, but prohibits commercial and
          derivatives uses.
        </p>

        {/* <h2> streams </h2>

      <p>
        you could listen to <Link className="clickLink" href="/stream.html">streams</Link> of all
        open:sounds tracks. to the public, streaming is available under creative
        commons{" "}
        <Link className="clickLink"
          href="http://creativecommons.org/licenses/by-nc-nd/3.0/"
          target="_blank"
        >
          attribution-noncommercial-no derivative works 3.0 unported
        </Link>{" "}
        license.
      </p>

      <p>
        formats we used for streaming were mp3 and ogg. they were packed within
        the standard playlist format "m3u". In order to listen to the stream you
        needed a program which associates m3u files with an audio-stream and is
        able to play mp3- and ogg-files. all audio players can handle mp3, with
        ogg things can be a bit more complicated. here's a list of players that
        work with both formats:
      </p> */}

        <table>
          <tbody>
            <tr>
              <td>
                <span>windows</span>
              </td>
              <td>
                <span>unix/linux</span>
              </td>
              <td>
                <span>apple</span>
              </td>
            </tr>
            <tr>
              <td>
                winamp 3:{" "}
                <Link
                  className="clickLink"
                  href="http://www.winamp.com/"
                  target="_blank"
                >
                  winamp.com
                </Link>{" "}
              </td>
              <td>
                xmms:{" "}
                <Link
                  className="clickLink"
                  href="http://www.xmms.org/"
                  target="_blank"
                >
                  xmms.org
                </Link>{" "}
              </td>
              <td>
                audion:{" "}
                <Link
                  className="clickLink"
                  href="http://www.panic.com/audion/"
                  target="_blank"
                >
                  panic.com/audion
                </Link>{" "}
              </td>
            </tr>
            <tr>
              <td>
                foobar2000:{" "}
                <Link
                  className="clickLink"
                  href="http://www.foobar2000.org/"
                  target="_blank"
                >
                  foobar2000.org
                </Link>{" "}
              </td>
              <td>
                zinf (formerly freeamp):{" "}
                <Link
                  className="clickLink"
                  href="http://www.zinf.org/"
                  target="_blank"
                >
                  zinf.org
                </Link>{" "}
              </td>
              <td>
                whamb:{" "}
                <Link
                  className="clickLink"
                  href="http://www.whamb.com/"
                  target="_blank"
                >
                  whamb.com
                </Link>{" "}
              </td>
            </tr>
            <tr>
              <td>
                zinf (formerly freeamp):{" "}
                <Link
                  className="clickLink"
                  href="http://www.zinf.org/"
                  target="_blank"
                >
                  zinf.org
                </Link>{" "}
              </td>
              <td>
                vlc media player:{" "}
                <Link
                  className="clickLink"
                  href="http://www.videolan.org/vlc/"
                  target="_blank"
                >
                  videolan.org/vlc
                </Link>{" "}
              </td>
              <td>
                vlc media player:{" "}
                <Link
                  className="clickLink"
                  href="http://www.videolan.org/vlc/"
                  target="_blank"
                >
                  videolan.org/vlc/
                </Link>{" "}
              </td>
            </tr>
            <tr>
              <td>
                vlc media player:{" "}
                <Link
                  className="clickLink"
                  href="http://www.videolan.org/vlc/"
                  target="_blank"
                >
                  videolan.org/vlc
                </Link>{" "}
              </td>
              <td></td>
              <td>
                xiph.org: plug in for quicktime / itunes:{" "}
                <Link
                  className="clickLink"
                  href="http://www.xiph.org/quicktime/download.html"
                  target="_blank"
                >
                  xiph.org/quicktime
                </Link>{" "}
              </td>
            </tr>
          </tbody>
        </table>

        <br />

        <h2> the first dvd </h2>

        <p>
          Our next step is to release a free dvd that showcases Vienna based VJs
          and video artists but this time accentuates the international
          character of female:pressure by using open:sounds music of various
          origin:{" "}
          <Link className="clickLink" href="/dvd.html">
            <b>female:pressure dvd1</b>
          </Link>{" "}
          . Official release date is march 8, 2008. Physical distribution will
          be carried out by{" "}
          <Link
            className="clickLink"
            href="http://www.hardwax.com/"
            target="_blank"
          >
            Hardwax
          </Link>{" "}
          , Berlin.
        </p>

        <p>
          &quot;17 Viennese activists responded to the call for an audio-visual
          female:pressure DVD and created the videos for 21 international
          soundtracks developed from the female:pressure music production
          platform open:sounds. They worked with images, light, and fantasy and
          obviously took great pleasure in visualizing. Respect, ladies, for the
          wide spectrum of different ways to transform sound into moving images!
          From live visuals of a club night to abundant animations to witty
          video clips... all works carry a distinctive signature. The
          compilation proves the synergies within the community - arising from
          interaction between stages, screens and dance floors of contemporary
          electronic music. open:sounds proudly presents: female:pressure dvd1.
          Viel Vergn&uuml;gen, enjoy !i!i! (Christina Goestl, dvd1 design)
        </p>

        <h6>tracklisting DVD</h6>
        <div className="containerOpensounds">
          <div className="alignLeftOpensounds">
            01. video:{" "}
            <Link
              className="clickLink"
              href="http://www.astridsteiner.com/"
              target="_blank"
            >
              luma
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.evazulauf.ch/web/"
              target="_blank"
            >
              Mimikry
            </Link>{" "}
            - Wazzup Remix
            <br />
            02. video:{" "}
            <Link
              className="clickLink"
              href="https://evatronica.photoshelter.com/index"
              target="_blank"
            >
              Evatronica
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="http://www.xyramat.de/"
              target="_blank"
            >
              Xyramat
            </Link>{" "}
            - Fragen
            <br />
            03. video:{" "}
            <Link
              className="clickLink"
              href="https://beatriceboesiger.com/"
              target="_blank"
            >
              B&uuml;ro Arbitr&auml;r
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.discogs.com/artist/217199-Catarina-Pratter"
              target="_blank"
            >
              Catarina Pratter
            </Link>{" "}
            - I Wanna Be A Machine
            <br />
            04. video:{" "}
            <Link
              className="clickLink"
              href="http://www.jade-enterprises.at/"
              target="_blank"
            >
              jade
            </Link>{" "}
            ; audio:{" "}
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
            05. video:{" "}
            <Link
              className="clickLink"
              href="https://evafischer.org/"
              target="_blank"
            >
              e:v/a
            </Link>{" "}
            [sound:frame / ei(s)kon:fekt]; audio:{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/fauna"
              target="_blank"
            >
              Fauna
            </Link>{" "}
            - L'Amour De Loin
            <br />
            06. video:{" "}
            <Link
              className="clickLink"
              href="http://www.jade-enterprises.at/"
              target="_blank"
            >
              jade
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/irradiationTEMP"
              target="_blank"
            >
              irradiation
            </Link>{" "}
            - ridin'
            <br />
            07. video:{" "}
            <Link
              className="clickLink"
              href="https://www.linkedin.com/in/ursula-feuersinger-1b0a2086/"
              target="_blank"
            >
              super u
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="http://www.estroe.com/"
              target="_blank"
            >
              Estroe
            </Link>{" "}
            - Pending Issues
            <br />
            08. video:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/vj.azz.zza.jv/"
              target="_blank"
            >
              vj azz
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/irradiationTEMP"
              target="_blank"
            >
              irradiation
            </Link>{" "}
            - Ridin' /{" "}
            <Link
              className="clickLink"
              href="http://indigo-inc.at/"
              target="_blank"
            >
              Electric Indigo
            </Link>{" "}
            Remix
            <br />
            09. video:{" "}
            <Link
              className="clickLink"
              href="http://www.clitoressa.net/"
              target="_blank"
            >
              c++
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.trost.at/artist-chra.html"
              target="_blank"
            >
              Chra
            </Link>{" "}
            - Dark Animals
            <br />
            10. video:{" "}
            <Link
              className="clickLink"
              href="http://www.annabertsch.net/"
              target="_blank"
            >
              annablume
            </Link>{" "}
            [superkitsch]; audio:{" "}
            <Link
              className="clickLink"
              href="http://www.anginap.com/"
              target="_blank"
            >
              Angina P
            </Link>{" "}
            - Geisteskind
            <br />
            11. video:{" "}
            <Link
              className="clickLink"
              href="http://www.astridsteiner.com/"
              target="_blank"
            >
              luma
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.margaretnoble.com/"
              target="_blank"
            >
              Margaret Noble
            </Link>{" "}
            - Nufon
            <br />
            12. video:{" "}
            <Link
              className="clickLink"
              href="http://www.elsaokazaki.com/"
              target="_blank"
            >
              Elsa Okazaki
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="http://www.badfrench.de/"
              target="_blank"
            >
              BadFrench
            </Link>{" "}
            [Kiki Moorse] - My Parisian Friend
            <br />
            13. video:{" "}
            <Link
              className="clickLink"
              href="http://www.annabertsch.net/"
              target="_blank"
            >
              annablume
            </Link>{" "}
            [superkitsch]; audio:{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/stereonucleose"
              target="_blank"
            >
              Stereonucleose
            </Link>{" "}
            - On The Floor
            <br />
            14. video:{" "}
            <Link
              className="clickLink"
              href="http://www.senf.tv/"
              target="_blank"
            >
              Ni
            </Link>{" "}
            &amp;{" "}
            <Link
              className="clickLink"
              href="https://www.viablethings.net/"
              target="_blank"
            >
              boesebertha
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/ChezDebs/"
              target="_blank"
            >
              Chez Debs
            </Link>{" "}
            - Mind Out!
            <br />
            15. video:{" "}
            <Link
              className="clickLink"
              href="https://www.4youreye-projection.design/"
              target="_blank"
            >
              4youreye
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://ra.co/dj/jennifercardini"
              target="_blank"
            >
              jenny goes dirty
            </Link>{" "}
            - amoureux solitaires
            <br />
            16. video:{" "}
            <Link
              className="clickLink"
              href="https://evatronica.photoshelter.com/"
              target="_blank"
            >
              Evatronica
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://ra.co/dj/waterlilly"
              target="_blank"
            >
              Water Lilly
            </Link>{" "}
            - Turbulent Tune
            <br />
            17. video:{" "}
            <Link
              className="clickLink"
              href="http://www.myspace.com/nowemba"
              target="_blank"
            >
              Nowemba
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/carola-pisaturo"
              target="_blank"
            >
              Carola Pisaturo
            </Link>{" "}
            - Come Close
            <br />
            18. video:{" "}
            <Link
              className="clickLink"
              href="https://twitter.com/chero55"
              target="_blank"
            >
              chero lightning
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/rebeccavonkalinowsky"
              target="_blank"
            >
              Rebecca von Kalinowsky
            </Link>{" "}
            - Hardly / Visual Mix
            <br />
            19. video:{" "}
            <Link
              className="clickLink"
              href="http://www.myspace.com/nowemba"
              target="_blank"
            >
              Nowemba
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/claramoto"
              target="_blank"
            >
              Clara Moto
            </Link>{" "}
            - Darkling
            <br />
            20. video:{" "}
            <Link
              className="clickLink"
              href="https://elektra-bregenz.org/"
              target="_blank"
            >
              elektra bregenz
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/zoe.xenia.music"
              target="_blank"
            >
              Zo&euml;Xenia
            </Link>{" "}
            - Don't...
            <br />
            21. video:{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/ella.esque"
              target="_blank"
            >
              Ella Esque
            </Link>{" "}
            ; audio:{" "}
            <Link
              className="clickLink"
              href="http://donnamaya.de/"
              target="_blank"
            >
              DJ Da Cut
            </Link>{" "}
            - Foreshadows
            <br />
          </div>
          <div className="alignRightOpensounds">
            {" "}
            <Link className="clickLink" href="/dvd.html">
              <Image
                src="/images/dvd/dvd_cover.png"
                width="278"
                height="374"
                alt="cd cover"
                unoptimized={true}
              />
            </Link>{" "}
          </div>
        </div>
        <div className="clearOpensounds">
          <br />
          <p>
            please find{" "}
            <Link className="clickLink" href="/dvd.html">
              video preview
            </Link>
            , DVD press release in{" "}
            <Link className="clickLink" href="/dvd.html#PRESSRELEASE">
              english
            </Link>{" "}
            and{" "}
            <Link className="clickLink" href="/dvd.html#PRESSETEXT">
              german
            </Link>
            , detailed{" "}
            <Link className="clickLink" href="/dvd.html#VIDEOARTISTS">
              video artist info
            </Link>
            , detailed{" "}
            <Link className="clickLink" href="/dvd.html#AUDIOARTISTS">
              audio artist info
            </Link>{" "}
            and project credits on{" "}
            <Link className="clickLink" href="/dvd.html">
              http://www.femalepressure.net/dvd.html
            </Link>
            .
          </p>
          <br />
        </div>

        <h2> THE FIRST CD </h2>

        <p>
          The first results of open:sounds were available on a free CD. All
          tracks by Vienna based artists. Released in March 2006.
        </p>

        <h6>tracklisting CD</h6>
        <div className="containerOpensounds">
          <div className="alignLeftOpensounds">
            01.{" "}
            <Link
              className="clickLink"
              href="https://www.discogs.com/artist/217199-Catarina-Pratter"
              target="_blank"
            >
              Catarina Pratter
            </Link>{" "}
            - Let Me Go 3:09
            <br />
            02.{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/djravissa"
              target="_blank"
            >
              Ravissa
            </Link>{" "}
            - Track3 4:24
            <br />
            03.{" "}
            <Link
              className="clickLink"
              href="https://www.trost.at/artist-chra.html"
              target="_blank"
            >
              Chra
            </Link>{" "}
            - land(of)mine 2:48
            <br />
            04.{" "}
            <Link
              className="clickLink"
              href="https://www.play.fm/tibcurl"
              target="_blank"
            >
              Tibcurl
            </Link>{" "}
            - Uma 4:08
            <br />
            05.{" "}
            <Link
              className="clickLink"
              href="https://www.play.fm/dunja"
              target="_blank"
            >
              Dunja
            </Link>{" "}
            - Pirol 8:37
            <br />
            06.{" "}
            <Link
              className="clickLink"
              href="https://www.discogs.com/artist/217199-Catarina-Pratter"
              target="_blank"
            >
              Catarina Pratter
            </Link>{" "}
            - Give It Up 4:40
            <br />
            07.{" "}
            <Link
              className="clickLink"
              href="http://skylla.klingt.org/"
              target="_blank"
            >
              Silly
            </Link>{" "}
            - Xylish 5:09
            <br />
            08.{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/irradiationTEMP"
              target="_blank"
            >
              irradiation
            </Link>{" "}
            - wunschtraum nr1 6:06
            <br />
            09.{" "}
            <Link
              className="clickLink"
              href="https://shroombab.at/"
              target="_blank"
            >
              Shroombab
            </Link>{" "}
            &amp; Terra - Oh Johnny 5:14
            <br />
            10.{" "}
            <Link
              className="clickLink"
              href="http://indigo-inc.at/"
              target="_blank"
            >
              Electric Indigo
            </Link>{" "}
            feat. Barca Baxant - Dirty Floor / o:s edit 4:53
            <br />
            11.{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/djravissa"
              target="_blank"
            >
              Ravissa
            </Link>{" "}
            &amp;{" "}
            <Link
              className="clickLink"
              href="https://www.play.fm/dunja"
              target="_blank"
            >
              Dunja
            </Link>{" "}
            - JF 5:00
            <br />
            12.{" "}
            <Link
              className="clickLink"
              href="https://shroombab.at/"
              target="_blank"
            >
              Shroombab
            </Link>{" "}
            - Night Owl 4:26
            <br />
            13.{" "}
            <Link
              className="clickLink"
              href="https://www.play.fm/dunja"
              target="_blank"
            >
              Dunja
            </Link>{" "}
            - 1000 Miles 4:08
            <br />
            14.{" "}
            <Link
              className="clickLink"
              href="http://indigo-inc.at/"
              target="_blank"
            >
              Electric Indigo
            </Link>{" "}
            - Beautiful Angelica / o:s edit 5:02
            <br />
            15. June feat.{" "}
            <Link
              className="clickLink"
              href="https://fm4.orf.at/soundpark/s/suetoyou/main"
              target="_blank"
            >
              Suetoyou
            </Link>{" "}
            - No Angel 2:58
            <br />
            16.{" "}
            <Link
              className="clickLink"
              href="https://www.discogs.com/artist/217199-Catarina-Pratter"
              target="_blank"
            >
              Catarina Pratter
            </Link>{" "}
            - Groove, Bastard! 5:03
          </div>
          <div className="alignRightOpensounds">
            <Image
              src="/images/dvd/cd_cover.png"
              width="278"
              height="249"
              alt="cd cover"
              unoptimized={true}
            />
          </div>
        </div>
        <div className="clearOpensounds">
          <br />
          <p>
            {/* please find the CD press release in{" "}
          <Link className="clickLink" href="/os_press.html">english</Link> and{" "}
          <Link className="clickLink" href="/os_press.html#DEUTSCH">german</Link> version including
          information about the contributing artists.  */}
            You can see a photo of allmost all the artists contributing to the
            CD on our{" "}
            <Link className="clickLink" href="/pictures.html">
              pictures
            </Link>{" "}
            site. (unfortunately, june and suetoyou left a bit too early...)
          </p>
          <br />
        </div>

        <h2> OPEN:SOUNDS CREDITS </h2>

        <table>
          <tbody>
            <tr>
              <td> idea</td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="MAILTO:chmod@femalepressure.net"
                >
                  andrea mayr
                </Link>{" "}
              </td>
            </tr>

            <tr>
              <td> this project is sponsored by</td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.stadtimpuls.at/"
                  target="_blank"
                >
                  verein stadtimpuls wien
                </Link>{" "}
              </td>
            </tr>

            <tr>
              <td> concept &amp; design by</td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="MAILTO:chmod@femalepressure.net"
                >
                  andrea mayr
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="MAILTO:indigo@femalepressure.net"
                >
                  electric indigo
                </Link>{" "}
              </td>
            </tr>

            <tr>
              <td> database programming by</td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="MAILTO:chmod@femalepressure.net"
                >
                  andrea mayr
                </Link>{" "}
              </td>
            </tr>

            <tr>
              <td> database hosted by</td>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.sil.at/"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/dvd/SILVER_SERVER.gif"
                    alt="www.sil.at"
                    width="115"
                    height="20"
                  />
                </Link>{" "}
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
