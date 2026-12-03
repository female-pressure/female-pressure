import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { CdTracklist } from "@/components/opensounds/CdTracklist"
import { cd1Tracks } from "./tracklist"
import { buildAssetUrl } from "@/lib/app"

export const metadata: Metadata = GenerateMetaData({
  title: "open:sounds",
  description:
    "from 2005 to 2009, female:pressure ran a music and sound sharing platform for its members using creative commons licences.",
})

export default async () => {
  return (
    <div className="contentTextWidth">
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>open:sounds</h1>
        <Image
          src={buildAssetUrl("images/project-logos/2005-opensounds.svg")}
          unoptimized={true}
          alt="open:sounds logo"
          width={100}
          height={100}
          className="logoImage"
          priority
        />
      </div>

      <h2>preface</h2>
      <p>
        this project was active from 2005 to 2009. over time, it became clear
        that continuing would require migrating to a newer open-source platform
        to manage the sound repository. however, the complexity of this
        transition proved far greater than anticipated. community engagement
        with open:sounds was also closely tied to record releases. the
        repository was primarily accessed in response to specific calls for
        contributions to physical releases, rather than as an ongoing resource.
        for these reasons, we decided to end this experiment and see how sound
        sharing within the female:pressure community might develop in the
        future.
      </p>

      <h2>the project</h2>
      <p>
        in may 2005 open:sounds was created as an online production platform for
        the female:pressure community to exchange sounds and remix each others'
        tracks. under the terms of a liberal creative commons license{" "}
        <Link
          className="clickLink"
          href="https://creativecommons.org/licenses/by-nc-sa/2.0/"
          target="_blank"
          rel="noopener noreferrer"
          title="https://creativecommons.org/licenses/by-nc-sa/2.0/"
        >
          attribution-noncommercial-share alike
        </Link>{" "}
        , members of the community could freely use the musical material for new
        productions and remixes.
      </p>

      <p>
        for us, this was an alternative to the conventional and sluggish way of
        producing our music under the full restrictions of copyright.
        open:sounds thus was a resource of sounds, patterns, melodies, vocals
        and songs created by and accessible to artists who are listed in the
        female:pressure database.
      </p>

      <p>
        with this project we hoped to stimulate and show-case the creative
        potential of the approximately 980 artists from 51 countries [january
        2008], that made up the female:pressure community at the time. our goal
        was to cultivate the exchange of ideas and sounds and raise the
        visibility of creations by women, non-binary, and transgender people in
        the seemingly cis-male dominated fields of electronic music.
      </p>

      <p>
        to the public, the finished tracks were available under the more
        restrictive creative commons' music sharing license{" "}
        <Link
          className="clickLink"
          href="https://creativecommons.org/licenses/by-nc-nd/3.0/"
          target="_blank"
          rel="noopener noreferrer"
          title="https://creativecommons.org/licenses/by-nc-nd/3.0/"
        >
          attribution-noncommercial-no derivative works 3.0 unported
        </Link>{" "}
        . this license permits redistribution, but prohibits commercial and
        derivatives uses.
      </p>

      <section>
        <h2>the first cd</h2>
        <p>
          the first results of open:sounds were available on a free cd. all
          tracks were written and produced by vienna-base artists. the cd was
          released in march 2006.
        </p>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/opensounds/cover.png")}
              alt="cd1 cover front"
              width="500"
              height="435"
            />
            <figcaption>cd1 cover front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              alt="cd1 cover back"
              src={buildAssetUrl("images/opensounds/cover-back.png")}
              width="500"
              height="435"
            />
            <figcaption>cd1 cover back</figcaption>
          </figure>
        </div>
        <br />
        <h3>
          track listing cd1
          <a
            href="https://creativecommons.org/licenses/by-nc-nd/3.0/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Creative Commons BY-NC-ND 3.0 license"
            title="https://creativecommons.org/licenses/by-nc-nd/3.0/"
            style={{
              display: "inline-flex",
              gap: "0.3rem",
              marginLeft: "1rem",
            }}
          >
            <Image
              src="/icons/creativecommons/CC.svg"
              alt="CC"
              width={20}
              height={20}
            />
            <Image
              src="/icons/creativecommons/BY.svg"
              alt="BY"
              width={20}
              height={20}
            />
            <Image
              src="/icons/creativecommons/NC.svg"
              alt="NC"
              width={20}
              height={20}
            />
            <Image
              src="/icons/creativecommons/ND.svg"
              alt="ND"
              width={20}
              height={20}
            />
          </a>
        </h3>
        <CdTracklist tracks={cd1Tracks} />
        <br />
        <br />
        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src={buildAssetUrl("images/pictures/vienna.jpg")}
            alt="cd presentation group photo at elektro gönner, vienna, 2006"
            width="695"
            height="538"
          />
          <figcaption>
            open:sounds cd presentation, vienna, 2006. photo by mario rott
          </figcaption>
        </figure>
        <p>
          <br />
          in the photo above left to right: irradiation, electric indigo,
          catarina pratter, andrea mayr, shroombab, beate schachinger, tibcurl,
          ako, billy roisz, chra, dunja, ravissa. unfortunately, june and
          suetoyou left a bit too early so they are not in the picture.
        </p>
      </section>

      <section>
        <h2>the first dvd</h2>
        <p>
          our next step was the release of a free dvd that showcases
          vienna-based vjs and video artists. this time, we were able to
          underline the transnational character of female:pressure by using
          open:sounds music of various origins:{" "}
          <Link className="clickLink" href="/projects/dvd1">
            <b>female:pressure dvd1</b>
          </Link>{" "}
          . official release date was march 8, 2008. physical distribution
          through{" "}
          <Link
            className="clickLink"
            href="https://hardwax.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://hardwax.com/"
          >
            hard wax
          </Link>
          , berlin.
        </p>
        <p>
          <em>
            "17 viennese artists responded to the call for an audio-visual
            female:pressure dvd and created the videos for 21 international
            soundtracks developed from the female:pressure music production
            platform open:sounds. they worked with images, light, and fantasy
            and obviously took great pleasure in visualizing. respect, ladies,
            for the wide spectrum of different ways to transform sound into
            moving images! from live visuals of a club night to abundant
            animations to witty video clips... all works carry a distinctive
            signature. the compilation proves the synergies within the community
            - arising from interaction between stages, screens and dance floors
            of contemporary electronic music. open:sounds proudly presents:
            female:pressure dvd1. viel vergn&uuml;gen, enjoy !i!i!"
          </em>
          <br />
          [christina goestl, dvd1 design]
        </p>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src={buildAssetUrl("images/dvd/dvd-cover.png")}
              alt="dvd1 cover front"
              width="500"
              height="654"
            />
            <figcaption>dvd1 cover front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              alt="dvd1 cover back"
              src={buildAssetUrl("images/dvd/dvd-cover-back.png")}
              width="500"
              height="654"
            />
            <figcaption>dvd1 cover back</figcaption>
          </figure>
        </div>
        <br />
        <h3>tracklisting dvd</h3>
        <p className="tracklisting">
          01: video:{" "}
          <Link
            className="clickLink"
            href="https://www.astridsteiner.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.astridsteiner.com/"
          >
            luma
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.evazulauf.ch/web/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.evazulauf.ch/web/"
          >
            Mimikry
          </Link>{" "}
          - Wazzup Remix
        </p>
        <p className="tracklisting">
          02. video:{" "}
          <Link
            className="clickLink"
            href="https://evaschimmer.wordpress.com/about/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://evaschimmer.wordpress.com/about/"
          >
            Evatronica
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.xyramat.de/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.xyramat.de/"
          >
            Xyramat
          </Link>{" "}
          - Fragen
        </p>
        <p className="tracklisting">
          03. video:{" "}
          <Link
            className="clickLink"
            href="https://beatriceboesiger.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://beatriceboesiger.com/"
          >
            B&uuml;ro Arbitr&auml;r
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.discogs.com/artist/217199-Catarina-Pratter"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.discogs.com/artist/217199-Catarina-Pratter"
          >
            Catarina Pratter
          </Link>{" "}
          - I Wanna Be A Machine
        </p>
        <p className="tracklisting">
          04. video:{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.jade-enterprises.at/"
          >
            jade
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.ciodor.de/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.ciodor.de/"
          >
            Cio D'Or
          </Link>{" "}
          - Kimono /{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/mavichan"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/mavichan"
          >
            Mavi's
          </Link>{" "}
          Traum Remix
        </p>
        <p className="tracklisting">
          05. video:{" "}
          <Link
            className="clickLink"
            href="https://evafischer.org/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://evafischer.org/"
          >
            e:v/a
          </Link>{" "}
          [sound:frame/ei(s)kon:fekt]
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/fauna"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/fauna"
          >
            Fauna
          </Link>{" "}
          - L'Amour De Loin
        </p>
        <p className="tracklisting">
          06. video:{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.jade-enterprises.at/"
          >
            jade
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/irradiationTEMP"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/irradiationTEMP"
          >
            irradiation
          </Link>{" "}
          - ridin'
        </p>
        <p className="tracklisting">
          07. video:{" "}
          <Link
            className="clickLink"
            href="https://www.linkedin.com/in/ursula-feuersinger-1b0a2086/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.linkedin.com/in/ursula-feuersinger-1b0a2086/"
          >
            super u
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.estroe.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.estroe.com/"
          >
            Estroe
          </Link>{" "}
          - Pending Issues
        </p>
        <p className="tracklisting">
          08. video:{" "}
          <Link
            className="clickLink"
            href="https://www.youtube.com/user/vjazz"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.youtube.com/user/vjazz"
          >
            vj azz
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/irradiationTEMP"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/irradiationTEMP"
          >
            irradiation
          </Link>{" "}
          - Ridin' /{" "}
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            Electric Indigo
          </Link>{" "}
          Remix
        </p>
        <p className="tracklisting">
          09. video:{" "}
          <Link
            className="clickLink"
            href="https://www.clitoressa.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.clitoressa.net/"
          >
            c++
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.trost.at/artist-chra.html"
          >
            Chra
          </Link>{" "}
          - Dark Animals
        </p>
        <p className="tracklisting">
          10. video:{" "}
          <Link
            className="clickLink"
            href="http://www.annabertsch.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.annabertsch.net/"
          >
            annablume
          </Link>{" "}
          [superkitsch]
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.anginap.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.anginap.com/"
          >
            Angina P
          </Link>{" "}
          - Geisteskind
        </p>
        <p className="tracklisting">
          11. video:{" "}
          <Link
            className="clickLink"
            href="https://www.astridsteiner.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.astridsteiner.com/"
          >
            luma
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.margaretnoble.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.margaretnoble.com/"
          >
            Margaret Noble
          </Link>{" "}
          - Nufon
        </p>
        <p className="tracklisting">
          12. video:{" "}
          <Link
            className="clickLink"
            href="https://www.elsaokazaki.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.elsaokazaki.com/"
          >
            Elsa Okazaki
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.badfrench.de/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.badfrench.de/"
          >
            BadFrench
          </Link>{" "}
          [Kiki Moorse] - My Parisian Friend
        </p>
        <p className="tracklisting">
          13. video:{" "}
          <Link
            className="clickLink"
            href="http://www.annabertsch.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.annabertsch.net/"
          >
            annablume
          </Link>{" "}
          [superkitsch]
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/stereonucleose"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/stereonucleose"
          >
            Stereonucleose
          </Link>{" "}
          - On The Floor
        </p>
        <p className="tracklisting">
          14. video:{" "}
          <Link
            className="clickLink"
            href="https://www.instagram.com/senftv/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.instagram.com/senftv/"
          >
            Ni
          </Link>{" "}
          &amp;{" "}
          <Link
            className="clickLink"
            href="https://www.viablethings.net/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.viablethings.net/"
          >
            boesebertha
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/chez_debs"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/chez_debs"
          >
            Chez Debs
          </Link>{" "}
          - Mind Out!
        </p>
        <p className="tracklisting">
          15. video:{" "}
          <Link
            className="clickLink"
            href="https://www.4youreye-projection.design/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.4youreye-projection.design/"
          >
            4youreye
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/jencardini"
            target="_blank"
            rel="noopener noreferrer"
            title="https://ra.co/dj/jencardini"
          >
            jenny goes dirty
          </Link>{" "}
          - amoureux solitaires
        </p>
        <p className="tracklisting">
          16. video:{" "}
          <Link
            className="clickLink"
            href="https://evaschimmer.wordpress.com/about/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://evaschimmer.wordpress.com/about/"
          >
            Evatronica
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/waterlilly"
            target="_blank"
            rel="noopener noreferrer"
            title="https://ra.co/dj/waterlilly"
          >
            Water Lilly
          </Link>{" "}
          - Turbulent Tune
        </p>
        <p className="tracklisting">
          17. video:{" "}
          <Link
            className="clickLink"
            href="https://db.musicaustria.at/en/node/163737"
            target="_blank"
            rel="noopener noreferrer"
            title="https://db.musicaustria.at/en/node/163737"
          >
            Nowemba
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/carola-pisaturo"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/carola-pisaturo"
          >
            Carola Pisaturo
          </Link>{" "}
          - Come Close
        </p>
        <p className="tracklisting">
          18. video:{" "}
          <Link
            className="clickLink"
            href="https://twitter.com/chero55"
            target="_blank"
            rel="noopener noreferrer"
            title="https://twitter.com/chero55"
          >
            chero lightning
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/rebeccavonkalinowsky"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/rebeccavonkalinowsky"
          >
            Rebecca von Kalinowsky
          </Link>{" "}
          - Hardly / Visual Mix
        </p>
        <p className="tracklisting">
          19. video:{" "}
          <Link
            className="clickLink"
            href="https://db.musicaustria.at/en/node/163737"
            target="_blank"
            rel="noopener noreferrer"
            title="https://db.musicaustria.at/en/node/163737"
          >
            Nowemba
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/claramoto"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/claramoto"
          >
            Clara Moto
          </Link>{" "}
          - Darkling
        </p>
        <p className="tracklisting">
          20. video:{" "}
          <Link
            className="clickLink"
            href="https://www.youtube.com/@elektrabregenz"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.youtube.com/@elektrabregenz"
          >
            elektra bregenz
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/zoe.xenia.music"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/zoe.xenia.music"
          >
            Zo&euml;Xenia
          </Link>{" "}
          - Don't...
        </p>
        <p className="tracklisting">
          21. video:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/ella.esque"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/ella.esque"
          >
            Ella Esque
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://donnamaya.de/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://donnamaya.de/"
          >
            DJ Da Cut
          </Link>{" "}
          - Foreshadows
        </p>

        <br />
        <p>
          please find video links, detailed credits, video and audio artist
          info, stills, and project credits on our{" "}
          <Link className="clickLink" href="/projects/dvd1">
            dvd1 project page
          </Link>
          .
        </p>

        <h2>open:sounds credits</h2>
        <p>
          <Link
            className="clickLink"
            href="https://www.turtlestitch.org/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.turtlestitch.org/"
          >
            andrea mayr
          </Link>
          : idea, concept, design, database programming
          <br />
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://indigo-inc.at/"
          >
            electric indigo
          </Link>
          : concept, design
        </p>
        <p>
          this project was funded by{" "}
          <Link
            className="clickLink"
            href="https://www.stadtimpuls.at/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.stadtimpuls.at/"
          >
            verein stadtimpuls wien
          </Link>
        </p>
      </section>
    </div>
  )
}
