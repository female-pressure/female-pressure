import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "./dvd1.scss"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "dvd1",
  description:
    "the first female:pressure dvd, released in 2008, highlighted the work of our visual artists.",
})

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>dvd1</h1>
        <Link
          href="https://www.youtube.com/playlist?list=PLB46C048B2CC675EE"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/project-logos/2008-dvd1.svg"
            alt="dvd1 logo"
            width={100}
            height={100}
            className="logoImage"
          />
        </Link>
      </div>

      <section>
        <h2>preface</h2>
        <p>
          the female:pressure dvd1 was the second release in the wake of our{" "}
          <Link className="clickLink" href="/projects/opensounds">
            open:sounds
          </Link>{" "}
          project which we ran from 2005 to 2009. while all video links are
          up-to-date, artist links are from 2008 and might not work anymore.
          anymore.
        </p>
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/dvd/dvd-cover.png"
              alt="dvd1 cover front"
              width="500"
              height="654"
            />
            <figcaption>dvd1 cover front</figcaption>
          </figure>
          <figure className="figurePictures">
            <Link
              href="https://www.youtube.com/playlist?list=PLB46C048B2CC675EE"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="imageStylePictures"
                unoptimized={true}
                alt="dvd1 cover back"
                src="/images/dvd/dvd-cover-back.png"
                width="500"
                height="654"
              />
            </Link>
            <figcaption>dvd1 cover back</figcaption>
          </figure>
        </div>
        <br />
        <h2>dvd1 tracklist & credits</h2>
        <p>
          we have a
          <Link
            className="clickLink"
            href="https://www.youtube.com/playlist?list=PLB46C048B2CC675EE"
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            youtube playlist
          </Link>{" "}
          of all dvd1 videos. here is a list of the single tracks with full
          credits and a link to each video:
        </p>

        <div className="tracklisting">
          01:{" "}
          <Link
            href="https://www.youtube.com/watch?v=aWVlUsN4fzY&list=PLB46C048B2CC675EE&index=2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br />
          video:{" "}
          <Link
            className="clickLink"
            href="https://www.astridsteiner.com/"
            target="_blank"
          >
            luma
          </Link>
          <p className="trackCredits">
            [thanks to Gleason's Gym Brooklyn, Bian Suzuki]
          </p>
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.evazulauf.ch/web/"
            target="_blank"
          >
            Mimikry
          </Link>{" "}
          - Wazzup Remix{" "}
          <p className="trackCredits">
            [w&p by Raphaela Kehl, Julia Wacker & Eva Zulauf]
          </p>
        </div>
        <div className="tracklisting">
          02.{" "}
          <Link
            href="https://www.youtube.com/watch?v=nvKpSHwKp-s&list=PLB46C048B2CC675EE&index=3"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br />
          video:{" "}
          <Link
            className="clickLink"
            href="https://evatronica.photoshelter.com/index"
            target="_blank"
          >
            Evatronica
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.xyramat.de/"
            target="_blank"
          >
            Xyramat
          </Link>{" "}
          - Fragen
          <p className="trackCredits">[w&p by Xyramat]</p>
        </div>
        <div className="tracklisting">
          03.{" "}
          <Link
            href="https://www.youtube.com/watch?v=TDh0_fmK85Q&list=PLB46C048B2CC675EE&index=4"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://beatriceboesiger.com/"
            target="_blank"
          >
            B&uuml;ro Arbitr&auml;r
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.discogs.com/artist/217199-Catarina-Pratter"
            target="_blank"
          >
            Catarina Pratter
          </Link>{" "}
          - I Wanna Be A Machine
          <p className="trackCredits">[w&p by Catarina Pratter]</p>
        </div>
        <div className="tracklisting">
          04.{" "}
          <Link
            href="https://www.youtube.com/watch?v=kZQ1Qg_k3k0&list=PLB46C048B2CC675EE&index=5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
          >
            jade
          </Link>{" "}
          <br />
          audio:{" "}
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
          <p className="trackCredits">
            [w by Cio D'Or, remix & additional production by Mavi, mastered by
            Emanuel Geller]
          </p>
        </div>
        <div className="tracklisting">
          05.{" "}
          <Link
            href="https://www.youtube.com/watch?v=HuTSiWCoVCI&list=PLB46C048B2CC675EE&index=6"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://evafischer.org/"
            target="_blank"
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
          >
            Fauna
          </Link>{" "}
          - L'Amour De Loin
          <p className="trackCredits">[w&p by Fauna & Ken Hayakawa]</p>
        </div>
        <div className="tracklisting">
          06.{" "}
          <Link
            href="hhttps://www.youtube.com/watch?v=VC8O3IJ06fY&list=PLB46C048B2CC675EE&index=7"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
          >
            jade
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/irradiationTEMP"
            target="_blank"
          >
            irradiation
          </Link>{" "}
          - ridin'
          <p className="trackCredits">
            [w&p by irradiation, previously released on mirmusic]
          </p>
        </div>
        <div className="tracklisting">
          07.{" "}
          <Link
            href="https://www.youtube.com/watch?v=rlBIBxIEt3Y&list=PLB46C048B2CC675EE&index=8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://www.linkedin.com/in/ursula-feuersinger-1b0a2086/"
            target="_blank"
          >
            super u
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.estroe.com/"
            target="_blank"
          >
            Estroe
          </Link>{" "}
          - Pending Issues
          <p className="trackCredits">[w&p by Estroe]</p>
        </div>
        <div className="tracklisting">
          08.{" "}
          <Link
            href="https://www.youtube.com/watch?v=M29G31xRD6k&list=PLB46C048B2CC675EE&index=9"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/vj.azz.zza.jv/"
            target="_blank"
          >
            vj azz
          </Link>
          <br />
          audio:{" "}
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
            href="https://indigo-inc.at/"
            target="_blank"
          >
            Electric Indigo
          </Link>{" "}
          Remix
          <p className="trackCredits">
            [w by irradiation, remix & additional production by Electric Indigo]
          </p>
        </div>
        <div className="tracklisting">
          09.{" "}
          <Link
            href="https://www.youtube.com/watch?v=SLrd5k4OcBk&list=PLB46C048B2CC675EE&index=10"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.clitoressa.net/"
            target="_blank"
          >
            c++
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.trost.at/artist-chra.html"
            target="_blank"
          >
            Chra
          </Link>{" "}
          - Dark Animals
          <p className="trackCredits">[w&p by Chra]</p>
        </div>
        <div className="tracklisting">
          10.{" "}
          <Link
            href="https://www.youtube.com/watch?v=Eqmfga18MEk&list=PLB46C048B2CC675EE&index=11"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.annabertsch.net/"
            target="_blank"
          >
            annablume
          </Link>{" "}
          [superkitsch]
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.anginap.com/"
            target="_blank"
          >
            Angina P
          </Link>{" "}
          - Geisteskind
          <p className="trackCredits">[w&p by Angina P]</p>
        </div>
        <div className="tracklisting">
          11.{" "}
          <Link
            href="https://www.youtube.com/watch?v=slQBQHy3ywc&list=PLB46C048B2CC675EE&index=12"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://www.astridsteiner.com/"
            target="_blank"
          >
            luma
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.margaretnoble.com/"
            target="_blank"
          >
            Margaret Noble
          </Link>{" "}
          - Nufon
          <p className="trackCredits">[w&p by Margaret Noble]</p>
        </div>
        <div className="tracklisting">
          12.{" "}
          <Link
            href="https://www.youtube.com/watch?v=3Kz4jKa0ulM&list=PLB46C048B2CC675EE&index=13"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.elsaokazaki.com/"
            target="_blank"
          >
            Elsa Okazaki
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://www.badfrench.de/"
            target="_blank"
          >
            BadFrench
          </Link>{" "}
          [Kiki Moorse] - My Parisian Friend
          <p className="trackCredits">
            [w&p by Kiki Moorse (Chicks on Speed), Andreas Reihse (Kreidler)]
          </p>
        </div>
        <div className="tracklisting">
          13.{" "}
          <Link
            href="https://www.youtube.com/watch?v=9iHW_PQxiVI&list=PLB46C048B2CC675EE&index=14"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.annabertsch.net/"
            target="_blank"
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
          >
            Stereonucleose
          </Link>{" "}
          - On The Floor
          <p className="trackCredits">
            [w by Electric Indigo, Miruna Boruzescu & Marine Drouan, remix &
            production by M. Boruzescu & M. Drouan]
          </p>
        </div>
        <div className="tracklisting">
          14.{" "}
          <Link
            href="https://www.youtube.com/watch?v=fklKg5jVY2o&list=PLB46C048B2CC675EE&index=15"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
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
          </Link>
          <p className="trackCredits">
            [Jennifer Schwartze [Ni] & Laura Skocek [realAG] feat. Schirin
            Charlot Schicki Micki]
          </p>
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/ChezDebs/"
            target="_blank"
          >
            Chez Debs
          </Link>{" "}
          - Mind Out!
          <p className="trackCredits">[w&p by Chez Debs]</p>
        </div>
        <div className="tracklisting">
          15.{" "}
          <Link
            href="https://www.youtube.com/watch?v=fklKg5jVY2o&list=PLB46C048B2CC675EE&index=15"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://www.4youreye-projection.design/"
            target="_blank"
          >
            4youreye
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/jennifercardini"
            target="_blank"
          >
            jenny goes dirty
          </Link>{" "}
          - amoureux solitaires
          <p className="trackCredits">
            [w by Elli et Jacno, produced by henry goes dirty & jennifer
            cardini, &#9413; kill the dj rcds 2005]
          </p>
        </div>
        <div className="tracklisting">
          16.{" "}
          <Link
            href="https://www.youtube.com/watch?v=lC49Vjhee2Q&list=PLB46C048B2CC675EE&index=17"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://evatronica.photoshelter.com/"
            target="_blank"
          >
            Evatronica
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://ra.co/dj/waterlilly"
            target="_blank"
          >
            Water Lilly
          </Link>{" "}
          - Turbulent Tune
          <p className="trackCredits">
            [w&p by Monica Montesinos & Christophe Polese]
          </p>
        </div>
        <div className="tracklisting">
          17.{" "}
          <Link
            href="https://www.youtube.com/watch?v=5iJwU7IJ2VQ&list=PLB46C048B2CC675EE&index=18"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/nowemba"
            target="_blank"
          >
            Nowemba
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/carola-pisaturo"
            target="_blank"
          >
            Carola Pisaturo
          </Link>{" "}
          - Come Close
          <p className="trackCredits">
            [w&p by Carola Pisaturo, previously released on Claque Net 2006]
          </p>
        </div>
        <div className="tracklisting">
          18.{" "}
          <Link
            href="https://www.youtube.com/watch?v=vzrXU00Vs6k&list=PLB46C048B2CC675EE&index=19"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://twitter.com/chero55"
            target="_blank"
          >
            chero lightning
          </Link>{" "}
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/rebeccavonkalinowsky"
            target="_blank"
          >
            Rebecca von Kalinowsky
          </Link>{" "}
          - Hardly / Visual Mix
          <p className="trackCredits">[w&p by Rebecca von Kalinowsky]</p>
        </div>
        <div className="tracklisting">
          19.{" "}
          <Link
            href="https://www.youtube.com/watch?v=AiQYPfV-6s4&list=PLB46C048B2CC675EE&index=20"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/nowemba"
            target="_blank"
          >
            Nowemba
          </Link>
          <p className="trackCredits">[feat. Melissa Hiebeler]</p>
          audio:{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/claramoto"
            target="_blank"
          >
            Clara Moto
          </Link>{" "}
          - Darkling
          <p className="trackCredits">[w&p by Clara Moto]</p>
        </div>
        <div className="tracklisting">
          20.{" "}
          <Link
            href="https://www.youtube.com/watch?v=O552H6vfc9w&list=PLB46C048B2CC675EE&index=21"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://elektra-bregenz.org/"
            target="_blank"
          >
            elektra bregenz
          </Link>
          <p className="trackCredits">
            [additional photography by Robert Roidl]
          </p>
          audio:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/zoe.xenia.music"
            target="_blank"
          >
            Zo&euml;Xenia
          </Link>{" "}
          - Don't...
          <p className="trackCredits">[w&p by Zo&euml;Xenia]</p>
        </div>
        <div className="tracklisting">
          21.{" "}
          <Link
            href="https://www.youtube.com/watch?v=bRaSAw0-AXE&list=PLB46C048B2CC675EE&index=22"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized={true}
              src="/images/dvd/yt.svg"
              width="22"
              height="16"
              alt="yt"
            />
          </Link>
          <br /> video:{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/ella.esque"
            target="_blank"
          >
            Ella Esque
          </Link>
          <br />
          audio:{" "}
          <Link
            className="clickLink"
            href="http://donnamaya.de/"
            target="_blank"
          >
            DJ Da Cut
          </Link>{" "}
          - Foreshadows
          <p className="trackCredits">[w&p by DJ Da Cut]</p>
        </div>
        <br />
        <h2> stills </h2>

        <figure className="figurePictures">
          <Image
            className="imageStylePictures"
            unoptimized={true}
            src="/images/pictures/2008-dvd1-collage.png"
            alt="dvd1 stills collage"
            width="1000"
            height="750"
          />
          <figcaption>collage of selected dvd1 stills</figcaption>
        </figure>
        <br />
        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/06_ridinmix_jade.jpg"
              alt="screenshot video 06: jade"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 06 by jade</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/08_ridin_vj_azz.jpg"
              alt="screenshot video 08: vj azz"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 08 by vj azz</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/09_darkanimals_ccc.jpg"
              alt="screenshot video 09: c++"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 09 by c++</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/15_mindout_ni_laura.jpg"
              alt="screenshot video 15: ni & boeseberta"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 15 by ni & boeseberta</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/19_darkling_novemba.jpg"
              alt="screenshot video 19: nowemba"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 19 by nowemba</figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              className="imageStylePictures"
              unoptimized={true}
              src="/images/stills/20_elektrabregenz.jpg"
              alt="screenshot video 20: elektra bregenz"
              width="3000"
              height="2400"
            />
            <figcaption>still of video 20 by elektra bregenz</figcaption>
          </figure>
        </div>
      </section>
      <section>
        <h2>press release </h2>
        <h5>open:sounds presents female:pressure dvd1</h5>
        <p>
          celebrating the 10 year anniversary of female:pressure, a pioneering
          project to raise the visibility of female artists in electronic music,
          and following up on our open:sounds cd1 [released in 2006] we are
          proud to present our first dvd, the female:pressure dvd1.
        </p>
        <p>
          from the beginning, vjs [video jockeys] and other visual artists have
          been part of the female:pressure community because they fundamentally
          shape the characteristics of almost every aspect of electronic music
          and club culture. yet, the work of video artists is not being
          recognized appropriately in this context - this applies both to their
          payment and to their public recognition. to counteract the one-sided
          focus on djs and musicians, we want to offer &quot;our&quot; visual
          artists the overdue possibility to present their work in an adequate
          way.
        </p>
        <p>
          our production platform{" "}
          <Link className="clickLink" href="/projects/opensounds">
            open:sounds
          </Link>{" "}
          - implemented in 2005 - provided the basis for the dvd:
          female:pressure musicians made new tracks and remixes of the
          previously existent material available through open:sounds.
        </p>
        <p>
          thanks to the funding of{" "}
          <Link
            className="clickLink"
            href="https://www.stadtimpuls.at/"
            target="_blank"
          >
            verein stadtimpuls wien
          </Link>{" "}
          [vienna city impulse association], we were able to invite
          female:pressure video artists who are based in vienna to create videos
          for the 21 international tracks compiled from our open:sounds pool.
          their works cover the broad spectrum of different methods of
          visualizing electronic music: from live video mixing to video clips to
          experimental filmlets and animations.{" "}
          <Link
            className="clickLink"
            href="https://www.clitoressa.net/"
            target="_blank"
          >
            christina goestl
          </Link>{" "}
          's design of the dvd connects the heterogeneous works and creates
          continuity. thus, one can view single clips as well as watch the dvd
          in full length.
        </p>
        <p>
          through free distribution of the whole pressing [3000 copies] and the
          application of{" "}
          <Link
            className="clickLink"
            href="http://creativecommons.org/licenses/by-nc-nd/3.0/"
            target="_blank"
          >
            creative commons licenses
          </Link>{" "}
          [attribution-noncommercial-no derivative works] for video and audio
          material, we want to ensure a most widespread non-commercial use,
          increase the presence of female:pressure artists - especially visual
          artists, and demonstrate networking by contemporary, alternative
          means. the dvd will be available in selected record stores and online.{" "}
          <Link
            className="clickLink"
            href="https://hardwax.com/"
            target="_blank"
          >
            hard wax
          </Link>{" "}
          berlin carries out the physical distribution.
        </p>
        <h5>release events</h5>
        <p>
          <span className="dvdName">march 8, 2008:</span>
          <br />
          international women's day &amp; dvd release date, celebration at
          elektro g&ouml;nner, vienna, 8 pm
          <br />
          visuals by evatronica &amp; super u, music by missus
        </p>
        <p>
          <span className="dvdName">march 11, 2008:</span>
          <br />
          dvd1 presentation at{" "}
          <Link
            className="clickLink"
            href="https://www.mak.at/"
            target="_blank"
          >
            mak
          </Link>{" "}
          , vienna, 8 pm <br />
          video installation and live visuals by c++ and jade, concerts by
          margaret noble and chra
        </p>
        <p>
          <span className="dvdName">march 18, 2008:</span>
          <br />
          dvd1 release party at{" "}
          <Link className="clickLink" href="https://flex.at/" target="_blank">
            flex
          </Link>{" "}
          , vienna, 10:30 pm
          <br />
          14 vjs: jade, chero lightning, ella esque, e:v/a, annablume,
          evatronica, nowemba, 4youreye, b&uuml;ro arbitr&auml;r, vj azz,
          elektra bregenz, ni &amp; boesebertha, super u<br />
          3 djs: jennifer cardini [paris], fauna [vienna], electric indigo
          [vienna]
          <br />2 live acts: irradiation & electric indigo [vienna], chez debs
          [copenhagen]
        </p>
      </section>
      <section>
        <h2>video artists in alphabetical order</h2>
        <p>
          <span className="dvdName">4youreye</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.4youreye.at/"
            target="_blank"
          >
            http://www.4youreye.at
          </Link>
          <br />
          [track 14: jenny goes dirty - amoureux solitaires]
          <br />
          Visualistin / VJ unter dem Namen &quot;4youreye&quot; seit 2002
          t&auml;tig. Arbeitet auf den Gebieten Live Visuals, Projektionsdesign
          und VJ-Art. Zahlreiche internationale Auftritte in Europa und Asien.
          Sie ist Mitbegr&uuml;nderin des VJ-Networks{" "}
          <Link
            className="clickLink"
            href="http://www.eye-con.tv/"
            target="_blank"
          >
            eye|con.tv
          </Link>{" "}
          und der eye|con VJ-Academy. Co-Veranstalterin des VJ-Festivals
          &quot;ContactEurope&quot; und dem Wiener VisualistInnen Event
          &quot;equaleyes&quot;. Zust&auml;ndig f&uuml;r das Booking des
          UrbanArtformFestivals. Member der Houztekk Crew seit 2005. Neue
          VJ-Projekte 2008: VJ-Camp Crete, VJ-Fest Istanbul. 4youreye wurde 2007
          vom Londoner Magazin &quot;DJ Mag&quot; auf Platz f&uuml;nf der
          Listung &quot;Top 20 VJs&quot; gew&auml;hlt.
        </p>
        <p>
          <span className="dvdName">annablume [superkitsch]</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.superkitsch.at/"
            target="_blank"
          >
            http://www.superkitsch.at
          </Link>
          <br />
          [track 10: Angina P - Geisteskind, track 13: Stereonucleose - On The
          Floor]
          <br />
          annablume, die sich gleicherma&szlig;en als Filmemacherin und
          Visualistin sieht, versucht in ihrer Arbeit immer wieder, neue
          Ans&auml;tze zu finden. Teils entwickelte sich ihr Stil aus der
          Technik, teils aus musikalischen Eindr&uuml;cken. Von konkreten
          Objekten bis hin zur Animation abstrakter Elemente kreiert annablume
          ein homogenes, sich langsam entwickelndes Bild. Ihre spezielle
          &Auml;sthetik basiert auf einem ganzheitlichen Eindruck, der sich
          durch Farbgebung und Materialwahl ergibt. Als VJane ordnet sie sich
          der Musik unter, ohne ihre Eigenst&auml;ndigkeit abzugeben. Sie
          verzichtet auf einen konstanten Wechsel sondern versucht, den
          Betrachter durch subtile, Sinn gebende Ver&auml;nderungen und Formen
          in ihren Bann zu ziehen. Dadurch ergeben sich langsam wabernde
          Farbm&auml;ander und Strukturtransformationen neben thematisch
          aneinander gesetzten und multipel verwendeten Layern. Das
          Grundmaterial Fotografie stellt einerseits einen
          &quot;stop-motion&quot; &auml;hnlichen Rhythmus her, wird andererseits
          in fl&uuml;ssige Animationen weiterverarbeitet und gibt so den alles
          andere als generiert erscheinenden Grundton.
        </p>
        <p>
          <span className="dvdName">boesebertha</span>
          <br />
          <Link
            className="clickLink"
            href="http://realag.sonance.net/lauraskocek/"
            target="_blank"
          >
            http://realag.sonance.net/lauraskocek
          </Link>
          <br />
          [track 15: Chez Debs - Mind Out!, together with Ni]
          <br />
          Laura Skocek [aka boesebertha] lives and works in Vienna // first
          taste of producing live-visuals at the &quot;
          <Link
            className="clickLink"
            href="http://realplayer.konsum.net/"
            target="_blank"
          >
            real player seminar '06
          </Link>
          &quot; [
          <Link
            className="clickLink"
            href="http://www.fluc.at/"
            target="_blank"
          >
            fluc
          </Link>
          , Vienna] - foundation of{" "}
          <Link
            className="clickLink"
            href="http://realag.sonance.net/"
            target="_blank"
          >
            realAG
          </Link>{" "}
          [airport games + visuals via live transmission of players' points of
          view at the airport] // works in the field of digital art, video and
          animation, installations and algorithmic compositions // recent
          exhibitions: UN SPACE - paraflows '07 [
          <Link
            className="clickLink"
            href="http://www.mak.at/e/aussenstellen/c_arenberg.htm"
            target="_blank"
          >
            MAK Depot of Contemporary Art
          </Link>
          , Vienna] // [mis]used media [Sterngasse 13, Vienna] // The Essence
          '06 [
          <Link className="clickLink" href="http://www.mak.at/" target="_blank">
            MAK
          </Link>
          , Vienna]
          <br />
          Laura Skocek [aka boesebertha] lebt und arbeitet in Wien // erste
          live-Visuals produziert f&uuml;r das &quot;
          <Link
            className="clickLink"
            href="http://realplayer.konsum.net/"
            target="_blank"
          >
            real player seminar '06
          </Link>
          &quot; [
          <Link
            className="clickLink"
            href="http://www.fluc.at/"
            target="_blank"
          >
            fluc
          </Link>
          , Wien] - Gr&uuml;ndung der{" "}
          <Link
            className="clickLink"
            href="http://realag.sonance.net/"
            target="_blank"
          >
            realAG
          </Link>{" "}
          [airport games + Visuals in Form der von den Spielern live gesendeten
          Aufzeichnungen vom Flughafen] // Arbeiten im Bereich digitale Kunst,
          Video &amp; Animation, Installationen &amp; algorithmische
          Kompositionen // letzte Ausstellungen: UN SPACE - paraflows '07 [
          <Link
            className="clickLink"
            href="http://www.mak.at/aussenstellen/c_arenberg.htm"
            target="_blank"
          >
            MAK Gegenwartskunstdepot
          </Link>
          , Wien] // [mis]used media [Sterngasse 13, Wien] // The Essence '06 [
          <Link className="clickLink" href="http://www.mak.at/" target="_blank">
            MAK
          </Link>
          , Wien]
        </p>
        <p>
          <span className="dvdName">B&uuml;ro Arbitr&auml;r</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.buero-arbitraer.info/"
            target="_blank"
          >
            http://www.buero-arbitraer.info
          </Link>
          <br />
          [track 03: Catarina Pratter - I Wanna Be A Machine]
        </p>
        <p>
          <span className="dvdName">c++</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.clitoressa.net/"
            target="_blank"
          >
            http://www.clitoressa.net
          </Link>
          <br />
          [track 09: Chra - Dark Animals]
          <br />
          Christina Goestl, electronic media artist, creates interactive
          applications and open systems and plays with images [s.EXE
          interactives, visual sequencer, ars electronica 2001], words [
          <Link
            className="clickLink"
            href="http://www.club-ware.net/"
            target="_blank"
          >
            www.club-ware.net
          </Link>{" "}
          - together with{" "}
          <Link
            className="clickLink"
            href="http://boris.kopeinig.net/"
            target="_blank"
          >
            Boris Kopeinig
          </Link>
          ] and electronic dance music. She is a netizen, living in the{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/European_Union"
            target="_blank"
          >
            EU
          </Link>
          , and holding a master of art degree.
          <br />
          Christina Goestl ist elektronische Medienk&uuml;nstlerin, kreiert
          interaktive Applikationen und offene Systeme, spielt mit Bildern
          [s.EXE interactives, visual sequencer, ars electronica 2001], Worten [
          <Link
            className="clickLink"
            href="http://www.club-ware.net/"
            target="_blank"
          >
            www.club-ware.net
          </Link>{" "}
          - gemeinsam mit{" "}
          <Link
            className="clickLink"
            href="http://boris.kopeinig.net/"
            target="_blank"
          >
            Boris Kopeinig
          </Link>
          ] und elektronischer Tanzmusik. Sie ist Netznomadin, lebt in der{" "}
          <Link
            className="clickLink"
            href="http://de.wikipedia.org/wiki/Europ&auml;ische_Union"
            target="_blank"
          >
            EU
          </Link>{" "}
          und besitzt einen akademischen Titel.
        </p>
        <p>
          <span className="dvdName">chero lightning</span>
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.youtube.com/cherolightning"
            target="_blank"
          >
            http://www.youtube.com/cherolightning
          </Link>{" "}
          <br />
          [track 18: Rebecca von Kalinowsky - Hardly / Visual Mix]
          <br />
          VJ Chero Lightning [France] ist nach Wien gezogen wegen des
          ber&uuml;hmten Rufes der Wiener Elektro-Szene. Ihre bewegten Bilder
          sind f&uuml;r Live-Soundsystem und Dancefloor Stimmung konzipiert -
          House, Techno, Lounge und Bands. Die Visuals sind ein Live-Mix aus
          eigenen Animationen mit geschnittenen Video-Samples, Bild-Montagen,
          bewegten grafischen Darstellungen und Texten; der Live-Mix f&uuml;r
          einen Abend besteht aus 250 eigenen Animationen und Video-Schnitt.
          Auftritte mit verschiedenen DJs und Bands.
        </p>
        <p>
          <span className="dvdName">e:v/a [sound:frame / ei[s]kon:fekt]</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/evaeiskonfekt"
            target="_blank"
          >
            http://www.myspace.com/evaeiskonfekt
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.soundframe.at/"
            target="_blank"
          >
            http://www.soundframe.at
          </Link>
          <br />
          [track 05: Fauna - L'Amour De Loin]
          <br />
          e:v/a got interested in visualisation during her studies of art
          history - focussing on contemporary art. After a few years of
          following the visual evolution in theory she started her active
          vj-career playing live as a member of the vj-collective source in
          january 2006. During that time e:v/a learned a lot concerning
          production and live-visualisation and soon she worked out her very own
          style. She is permanently seeking for new material, new footage and
          loves figuring out new possibilities of working with camera and
          software. One of the most important things in visualising is good
          music. e:v/a loves visualizing music that she enjoys and her first aim
          is to combine her visuals with the sound as matching as possible.
          e:v/a is curating and organising
          <Link
            className="clickLink"
            href="http://www.soundframe.at/"
            target="_blank"
          >
            sound:frame - festival for visualizing electronic music
          </Link>
          . Therefore she founded &quot;ei[s]kon:fekt. verein zur f&ouml;rderung
          der audio-visuellen kultur&quot; together with{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/tongemisch"
            target="_blank"
          >
            romana kleewein
          </Link>{" "}
          in october 2006. With the realisation of sound:frame she aims at
          equating sound and picture. She is trying to connect visual artists
          and musical acts and desires to sensitise a broader audience to the
          amazing quality of audio-visual &quot;space-invasion&quot;.
        </p>
        <p>
          <span className="dvdName">elektra bregenz</span>
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/elektrabregenz"
            target="_blank"
          >
            http://www.myspace.com/elektrabregenz
          </Link>
          <br />
          [track 20: Zo&euml;Xenia - Don't...]
          <br />
          Die in Wien geborene und lebende K&uuml;nstlerin Jacqueline Kraus aka
          Elektra Bregenz spezialisierte sich w&auml;hrend ihres Kunststudiums
          auf Fotografie, Video, Objektkunst und Visuals. Plattensammeln war
          schon immer ihre Leidenschaft, die zwangsl&auml;ufig dazu f&uuml;hrte,
          diese auch &ouml;ffentlich zu pr&auml;sentieren. Sie spielt, wie der
          Name schon sagt, vorwiegend elektronische Musik. Ansonsten ist ihr
          Stil schwer zu beschreiben, weil er so vielf&auml;ltig gestaltet ist,
          dass er in kein Genre passt.
          <br />
          Born and raised in Vienna, Jacqueline Kraus aka Elektra Bregenz
          specialised in photography, video and object art in the course of her
          art studies. Collecting records has always been her passion which
          inevitable led to public performances. She plays electronic music as
          her name already indicates. But her style is hard to describe because
          it is so versatile that it doesn't fit into any genre.
        </p>
        <p>
          <span className="dvdName">Ella Esque</span>
          <br />
          <Link
            className="clickLink"
            href="http://underror.org/"
            target="_blank"
          >
            http://underror.org
          </Link>
          <br />
          [track 21: DJ Da Cut - Foreshadows]
        </p>
        <p>
          <span className="dvdName">Elsa Okazaki</span>
          <br />
          <Link
            className="clickLink"
            href="https://www.elsaokazaki.com/"
            target="_blank"
          >
            https://www.elsaokazaki.com
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/kegawaclub"
            target="_blank"
          >
            http://www.myspace.com/kegawaclub
          </Link>
          <br />
          [track 12: BadFrench - My Parisian Friend]
          <br />
          N&eacute;e en 1976 &agrave; Schiltigheim, France, d'origine
          franco-japonaise, v&eacute;cue &agrave; Amsterdam et Lille et vit
          depuis 1991 &agrave; Vienne, Autriche. Apr&eacute;s plusieurs
          ann&eacute;es de travail dans le monde du film et de la
          publicit&eacute;, se consacre essentiellement &agrave; la
          cr&eacute;ation visuelle. 2005: admission &agrave; l'Akademie der
          Bildende K&uuml;nste &agrave; Vienne [multimedia / fotografie sous les
          professorats de Peter Kogler, Constanze Ruhm et Matthias Hermann].
          Coop&eacute;ration entre autres avec le groupe de Mel Merio &quot;
          <Link
            className="clickLink"
            href="http://www.myspace.com/themenstruationmonsters"
            target="_blank"
          >
            Menstruation Monsters
          </Link>
          &quot; [Visuals / Video]. Depuis 2007: Se sp&eacute;cialise dans la
          photographie [derni&egrave;rement pour la couverture de{" "}
          <Link
            className="clickLink"
            href="http://www.louie-austen.com/"
            target="_blank"
          >
            Louie Austen
          </Link>
          ]. Travaille &eacute;galement en tant que DJ et organisatrice [
          <Link
            className="clickLink"
            href="http://www.myspace.com/kegawaclub"
            target="_blank"
          >
            Kegawa Club
          </Link>
          ].
          <br />
          1976 in Schiltigheim, Frankreich geboren, von franko-japanischer
          Herkunft, lebte in Amsterdam und Lille und wohnt seit 1991 in Wien.
          Nach mehreren Jahren Arbeit in der Film- und Werbebranche verschrieb
          sie sich vollst&auml;ndig der visuellen Kunst. 2005: Aufnahme auf der
          Akademie der Bildenden K&uuml;nste [Multimedia / Fotografie unter der
          Professur von Peter Kogler, Constanze Ruhm und Matthias Hermann].
          Gestaltete unter anderem Visuals und Video f&uuml;r die Girl Band
          &quot;
          <Link
            className="clickLink"
            href="http://www.myspace.com/themenstruationmonsters"
            target="_blank"
          >
            Menstruation Monsters
          </Link>
          &quot;. Seit 2007 haupts&auml;chlich im Bereich Fotografie [zuletzt
          Coverfoto f&uuml;r{" "}
          <Link
            className="clickLink"
            href="http://www.louie-austen.com/"
            target="_blank"
          >
            Louie Austen
          </Link>
          ], sowie als DJ und als Veranstalterin [
          <Link
            className="clickLink"
            href="http://www.myspace.com/kegawaclub"
            target="_blank"
          >
            Kegawa Club
          </Link>
          ] t&auml;tig.
        </p>
        <p>
          <span className="dvdName">Evatronica</span>
          <br />
          <Link
            className="clickLink"
            href="https://www.youtube.com/@evatronica"
            target="_blank"
          >
            https://www.youtube.com/@evatronica
          </Link>
          <br />
          [track 02: Xyramat - Fragen, track 16: Water Lilly - Turbulent Tune]
          <br />
          Evatronica alias Eva Schimmer, arbeitet als Fotok&uuml;nstlerin. Nach
          4 Jahren als Fotoredakteurin f&uuml;r Wochenmagazine und
          Tageszeitungen im In- und Ausland beschloss sie, die Kamera selbst in
          die Hand zu nehmen. Im Zuge von Reisen, ... entstand ein Pool an
          selbst produziertem Bildmaterial, der als Ausgangsbasis f&uuml;r ihre
          Performances dient. Im Rahmen von &quot;Photography for the
          masses&quot; organisierte sie &quot;Slideshows im Club-Kontext&quot;
          unter dem Namen Evatronica in Wien und Graz - eine
          interdisziplin&auml;re Zusammenf&uuml;hrung von VJ-ing mit
          Photo-Slideshows. Sie erweckt Bilder, starre Momentaufnahmen oder
          losgel&ouml;ste Eindr&uuml;cke zum Leben. Fotografie als Ausgangsbasis
          f&uuml;r Bildverschmelzungen. Derzeit arbeitet sie an mehreren
          Fotob&uuml;chern und Visualisierungskonzepten.
          <br />
          Evatronica alias Eva Schimmer, works as a photo-artist. After working
          as a photo-editor for newspapers and weekly magazines for 4 years, she
          decided to take pictures herself. During travels, ... she created a
          collection of self-produced photo material that provides the basis for
          her performances. Intense, colourful images mixed together to a unique
          content pool. Adjusted to the sound and the theme of the event, mixed
          in realtime, those captured moments and impressions come to live again
          for the audience. In May 2005 she organised slideshows in club context
          under the title &quot;photography for the masses&quot;: an
          interdisciplinary coalescence of VJ-ing with slideshows under the
          pseudonym &quot;Evatronica&quot;. Evatronica is working on several
          photobooks right now.
        </p>
        <p>
          <span className="dvdName">jade</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.jade-enterprises.at/"
            target="_blank"
          >
            http://www.jade-enterprises.at
          </Link>
          <br />
          [track 04: Cio D'Or - Kimono / Mavi's Traum Remix, track 06:
          irradiation - ridin']
          <br />
          michaela schwentner, born 1970, currently living and working in vienna
          and linz, austria. video artist. teaching at kunstuniversit&auml;t
          linz. promoter and curator at{" "}
          <Link
            className="clickLink"
            href="http://www.rhiz.org"
            target="_blank"
          >
            rhiz
          </Link>{" "}
          vienna. co-director of{" "}
          <Link
            className="clickLink"
            href="http://www.mosz.org"
            target="_blank"
          >
            MOSZ
          </Link>
          . audiovisual projects / performances with: szely [mosz003], pita
          [mosz007], UNFAIR [= mongobloc = didi bruckmayr, michael strohmann,
          michaela schwentner]
          <br />
          festival performances [selection]: netmage bologna 2004 - unfair &amp;
          jade, earational 's-hertogenbosch, nl 2004 - radian &amp; jade, luff -
          lausanne underground filmfestival 2005 - pita &amp; jade, instants
          chavir&egrave;s, paris 2005 - pita &amp; jade, unsound festival krakow
          2005 - metalyc&eacute;e &amp; jade, courtisane festival gent 2005 -
          pita &amp; jade, sonorities belfast 2005 - unfair &amp; jade, moving
          patterns nyc 2006 - unfair &amp; jade, sonar barcelona 2006 - dj set
          jade [mosz label showcase], zemos98 festival sevilla 2006 - pita &amp;
          jade, wiener festwochen vienna 2006 - unfair &amp; jade, earational
          's-hertogenbosch, nl 2006 - unfair &amp; jade
          <br />
          earlier activities: co-organisation/production of
          phonoTaktik.02.vienna [2002], offspace jadengasse vienna [1995/96] -
          music and art events
        </p>
        <p>
          <span className="dvdName">luma</span>
          <br />
          <Link
            className="clickLink"
            href="https://www.astridsteiner.com/"
            target="_blank"
          >
            https://www.astridsteiner.com
          </Link>
          <br />
          [track 01: Mimikry - Wazzup Remix, track 11: Margaret Noble - Nufon]
          <br />
          VJ LUMA [a.k.a. Astrid Steiner] is one of the pioneers of VJ culture
          in Austria. As one part of the VJ Duo luma.launisch Astrid Steiner has
          played in some of the major VJ events as well as some of the best
          known clubs in Austria and Germany. Astrid Steiner also enlightens the
          screens of classical music halls and opera houses where her videos are
          much more than background stage design. Her aim is to tell stories
          rather than showing affirmative decoration on the screen. This brought
          her the attention of the art scene and invitations to create video
          installations for the Vienna Biennale 2006 and for the Soundframe 2008
          exhibtion in the K&uuml;nstlerhaus Wien.
          <br />
          Astrid Steiner developed her skills and her unique style by working as
          an editor on Austrian TV shows like &quot;Sendung ohne Namen&quot;.
          She has also worked on internationally acclaimed and documentaries and
          commercials. &quot;Astrid Steiner aka VJ LUMA creates surreal
          landscapes and graphical journeys that harmonize or disharmonize the
          music.&quot; [VMS VJ Label, 2007]
        </p>
        <p>
          <span className="dvdName">Ni</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.nisignz.com/"
            target="_blank"
          >
            http://www.nisignz.com
          </Link>
          <br />
          [track 15: Chez Debs - Mind Out!, together with boesebertha]
          <br />
          Ni aka Jennifer Schwartze lebt und arbeitet als Multimedia Artist,
          Grafikerin, DJ &amp; Partyorganisatorin in Wien. 2002 gr&uuml;ndet sie
          gemeinsam mit Louis Dijon das K&uuml;nstlerkollektiv Senf. Die
          trash*Kurzfilme und humoristischen Artclips des Duos waren
          urspr&uuml;nglich f&uuml;r den Clubkontext gedacht, fanden sich jedoch
          nach kurzer Zeit in internationalen Austellungsprojekten und auf
          Filmfestivals wieder. Drei Jahre sp&auml;ter folgte in neuer Besetzung
          das Projekt{" "}
          <Link
            className="clickLink"
            href="http://www.senf.tv/"
            target="_blank"
          >
            Senf TV
          </Link>
          , ein Veranstaltungsmagazin f&uuml;r Underground Clubkultur, Kunst und
          Musik auf Wiens offenem Fernsehkanal{" "}
          <Link
            className="clickLink"
            href="http://www.okto.tv/"
            target="_blank"
          >
            OKTO
          </Link>{" "}
          . Das Video zu Mind Out! war Anlass f&uuml;r die erstmalige
          Zusammenarbeit mit Medienk&uuml;nstlerin boesebertha [
          <Link
            className="clickLink"
            href="http://realag.sonance.net/lauraskocek/"
            target="_blank"
          >
            Laura Skocek
          </Link>
          ], zuk&uuml;nftige gemeinsame Projekte sind in Planung.
        </p>
        <p>
          <span className="dvdName">Nowemba</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/nowemba"
            target="_blank"
          >
            http://www.myspace.com/nowemba
          </Link>
          <br />
          [track 17: Carola Pisaturo - Come Close, track 19: Clara Moto -
          Darkling]
          <br />
          Vor 15 Jahren entdeckte Nowemba ihre Leidenschaft f&uuml;r das
          Fotografieren. Nach eigenen Angaben stellt dies f&uuml;r sie neben der
          Herstellung von bewegten Bildern und deren Symbiose mit elektronischer
          Musik die beste M&ouml;glichkeit dar, ihr kreatives Potential voll
          auszusch&ouml;pfen. Als Teil der K&uuml;nstler-Labels{" "}
          <Link
            className="clickLink"
            href="http://www.club7.cc/"
            target="_blank"
          >
            Club7
          </Link>{" "}
          und{" "}
          <Link
            className="clickLink"
            href="http://www.eye-con.tv/"
            target="_blank"
          >
            eye|con
          </Link>{" "}
          ist sie f&uuml;r ihren eigenen Stil bekannt: So kombiniert sie Bilder
          mit eigenen Texten oder f&uuml;hrt verschiedene Medien zu
          tempor&auml;ren Installationen zusammen.
        </p>
        <p>
          <span className="dvdName">super u</span>
          <br />
          [track 07: Estroe - Pending Issues]
          <br />
          super u started her visual shaping eight years ago in France and is
          named after a hypermarket that leaves nothing to be desired, ever
          since. Her choice is hyperreal just as well as digital. In the context
          of live cinema, theater and electronic music she combines current
          computer based filmmaking techniques with self-tinkered materials to
          create fragmented visions and micro stories that invite the viewer
          into a world with its own internal logic. super u studied Media- and
          Interaction Design in Graz and Berlin and has been working in Vienna
          since 2007.
          <br />
          super u begann vor acht Jahren in Frankreich ihr Gestalten und
          hei&szlig;t seitdem wie ein Hypermarkt, der alle W&uuml;nsche
          erf&uuml;llen kann. Ihr Angebot ist ebenso hyperreal, wie digital. Im
          Kontext von Live Cinema, Theater und elektronischer Musik kombiniert
          sie aktuelle computerbasierte Filmtechniken mit Selbstgebasteltem, um
          fragmentierte Visionen und Microstories zu kreieren, die den
          Betrachter in eine Welt mit ihrer eigenen inneren Logik einladen.
          super u studierte in Graz und Berlin Media- und Interaction Design und
          arbeitet seit 2007 in Wien.
        </p>
        <p>
          <span className="dvdName">vj azz</span>
          <br />
          <Link
            className="clickLink"
            href="http://vjazz.pooool.net/"
            target="_blank"
          >
            http://vjazz.pooool.net/
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/vj_azz"
            target="_blank"
          >
            http://www.myspace.com/vj_azz
          </Link>
          <br />
          [track 08: irradiation - ridin' / Electric Indigo Remix]
          <br />
          cartoonist. made in taiwan, located in vienna. domestically famous for
          her dark yet colorful animation + &quot;polite&quot; but pushy images.
          from minimal techno to breakcore, from gypsy big band to punk rock,
          from funk soul bro to jungle sis... she's open to all good music that
          moves her feet and her heart! some of the artists she's been
          visualizing for: amon tobin , mike ladd [usa], lonecatalysts [NYC
          brooklyn], daelelus [usa], venetian snares [can], jimi tenor
          [finland], luke vibert [uk], egoexpress [de], justice [fr], uffie and
          feadz [fr], pantytec [D], baby ford [UK], les cerveaux lents [F], Cheb
          I Sabbah [usa/algeria], dj smoove [uk], electric indigo [aut], markus
          kienzl [sofa surfers - aut], total science [uk], stefan goldmann [de],
          fatima spar and the freedomfries [aut-turk-mon-rus].
          <br />{" "}
          <em>
            &quot;die taiwanesische comiczeichnerin vj azz verwandelt
            leinw&auml;nde in 3d b&uuml;hnen f&uuml;r ihre abgefahrenen comix,
            und l&auml;sst genug platz f&uuml;r politische wie sozialkritische
            inhalte. sensationelle performance!!!&quot; [vj masta
            &quot;mux&quot;]
          </em>
        </p>
      </section>
      <section>
        <h2> audio artists in alphabetical order </h2>
        <p>
          <span className="dvdName">Angina P</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.anginap.com/"
            target="_blank"
          >
            http://www.anginap.com
          </Link>
          <br />
          [track 10: Geisteskind]
          <br />
          Vienna-based producer Angina P takes her name from the throat
          inflammation that plagued her throughout most of her childhood and
          teenage years. Shaping her into the person she is today, she takes
          powerful layers and sharp contrasts to create compositions that are
          abrasive, complex, and emotionally charged. While persistently raw and
          moody, the music maintains a sense of pureness and digs deep into her
          psyche. Angina P has previously appeared on a number on compilation
          CDs and on-line releases. Her songs on{" "}
          <Link
            className="clickLink"
            href="http://www.mp3.com/"
            target="_blank"
          >
            mp3.com
          </Link>{" "}
          have reached number 1 in their respective genres and have over 370,000
          downloads. She has been aired on many radio stations and syndicated
          shows throughout the world. Additionally, her cinematic style has
          earned her appearances in both the film and video game industries. Her
          credits include the track &quot;Hidden Assault&quot; which has been
          featured in the DVD version of the Warner Bros' film, &quot;
          <Link
            className="clickLink"
            href="http://www.imdb.com/title/tt0364045/"
            target="_blank"
          >
            Taking Lives
          </Link>
          &quot;, and the History Channel's show, &quot;Air Stealth, Sea
          Stealth, Land Stealth&quot;. She has also composed the soundtrack and
          sound effects for the video game, &quot;SunAge&quot;, released by{" "}
          <Link
            className="clickLink"
            href="http://www.lighthouse-interactive.com/"
            target="_blank"
          >
            Lighthouse Interactive
          </Link>
          . Apart from writing and producing her own tracks, Angina P also
          performs live and remixes tracks for fellow musicians. A busy
          up-and-comer, make sure to keep a close eye on her for the future.
          <br />
          <em>
            &quot;Ausgekl&uuml;gelte Breakbeats und chillige Ambientsounds - den
            Stil der Wiener One-Woman-Band mag man als Mischung aus
            gedankenversunkenen Ambient-Elementen, Drum 'n' Bass und New Age
            verstehen. Originell, tanzbar, und doch stimmungsvoll - sie ist
            bekannt daf&uuml;r, kontr&auml;re Gem&uuml;tslagen in ein und
            demselben Track unterzubringen.&quot;
          </em>
        </p>
        <p>
          <span className="dvdName">BadFrench [Kiki Moorse]</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/badofrench"
            target="_blank"
          >
            http://www.myspace.com/badofrench
          </Link>
          <br />
          [track 12: My Parisian Friend]
          <br />
          Kiki Moorse, familiar as founding member of{" "}
          <Link
            className="clickLink"
            href="http://www.chicksonspeed.com/"
            target="_blank"
          >
            Chicks on Speed
          </Link>{" "}
          which formed 1997 in Munich, has left Chicks on Speed after nine
          years, an own label, innumerable collaborations, more than twenty
          releases, a book, Karl Lagerfeld, Jean-Charles de Castelbajac and
          worlwide tours. She has written the lyrics for C.O.S.'s first hit
          Glamour Girl and Coventry among others and designed and photographed
          numerous C.O.S. artworks [Kaltes Klares Wasser-sleeve, the Boob
          Monster, ...] and has designed C.O.S.'s stage clothes and collections.
          <br />
          Kiki is daughter of filmproducer Barbara Moorse [Brennende Langeweile]
          and late film director George Moorse [Lenz, Der Findling,
          Kuckucksjahre, Lindenstrasse]. She grew up in Munich's film scene in
          the family home in Schwabing. At 13 she hangs on Leopoldstrasse at
          Cafe Capri with Klaus Lemke and designs her first clothing line for
          Guenther Schmalor's Schwabing boutique. At 15 she designs the costumes
          for cult movie Der Fan. Some years later, Kiki lives in Paris where
          she assists Vogue fashion editors. After two years she returns to
          Munich to become a fashion editor herself with Miss Vogue. During this
          time she travels between Paris, Munich, N.Y., London, Tokyo and L.A.
          Miss Vogue folds, she now works as free lance editor for German Elle,
          Harpers Bazaar, Cosmopolitan, does styling. 1997 she meets Melissa and
          Alex and they decide to work together on a mutual project. 2000 Berlin
          becomes her new home. Since 2003 she has DJed as part of COS DJ team +
          solo. 2007 she starts the music project BadFrench with{" "}
          <Link
            className="clickLink"
            href="http://www.discogs.com/artist/Andreas+Reihse"
            target="_blank"
          >
            Andreas Reihse
          </Link>{" "}
          and participates in numerous LP projects: DR Teslas Earthquake
          machine, Sonic weekend #2 and #3 [white label music UK], The Tin
          Islands, toffeetronic UK.
        </p>
        <p>
          <span className="dvdName">Carola Pisaturo</span>
          <br />
          <Link
            className="clickLink"
            href="https://soundcloud.com/carola-pisaturo"
            target="_blank"
          >
            http://www.carolapisaturo.com
          </Link>
          <br />
          [track 17: Come Close]
          <br />
          <br />
          Since Techno first beckoned in '97, this young lady has cultivated
          fluid, plastic grooves with the expertise of electronic botanist. To
          cop an eyeful, you have to witness her playing to a crowd, no matter
          where she lays her hat - which quickly appreciates how she translates
          all the energy a sight for sore eyes has to maintain in order to stay
          afloat the machismo-machines into thriving kindness. Carola Pisaturo
          is co-founder of{" "}
          <Link
            className="clickLink"
            href="http://www.titbitmusic.com/"
            target="_blank"
          >
            titbit music
          </Link>{" "}
          and runs{" "}
          <Link
            className="clickLink"
            href="http://www.claquemusique.com/"
            target="_blank"
          >
            claque musique
          </Link>
          .
        </p>
        <p>
          <span className="dvdName">Catarina Pratter</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.550rondy.com/"
            target="_blank"
          >
            http://www.550rondy.com
          </Link>
          <br />
          [track 03: I Wanna Be A Machine]
        </p>
        <p>
          <span className="dvdName">Chez Debs</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/chezdebs"
            target="_blank"
          >
            http://www.myspace.com/chezdebs
          </Link>
          <br />
          [track 15: Mind Out!]
          <br />
          Chez Debs, a one-woman Belgian electronic band residing in Copenhagen
          brings you electro beats with deep bass and melodic synths. The music
          is accompanied by Chez Debs' low-key vocals and high-key staged
          attitude. She often collaborates with different artists to present
          live shows and to create music videos. Chez Debs has been making
          electronic music with her laptop and keyboard since some years now.
          She has performed at different places and venues e.i. at the Norberg
          festival in Sweden, at the FancyHim club in Tokyo, at Lido in Berlin,
          and at different locations and clubs in Denmark [for instance in
          connection with the Copehagen Jazz festival, as a support act for the
          Canadian band Lesbians on Ecstasy , Aarhus Festuge, and Culture Box
          Copenhagen]. Her song &quot;Visitors&quot; has been released on the
          compilation &quot;The Wired Ones&quot; by Berlin-based record label{" "}
          <Link
            className="clickLink"
            href="http://www.wiredrecords.biz/"
            target="_blank"
          >
            Wired Records
          </Link>
          . In addition, Wired Records plans a Chez Debs EP scheduled this
          spring. Another song [&quot;Chanson pour les pirates&quot;] has been
          released on the Danish compilation &quot;Ornli' syg gadefest&quot;.
        </p>
        <p>
          <span className="dvdName">Chra</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/chraxtl"
            target="_blank"
          >
            http://www.myspace.com/chraxtl
          </Link>
          <br />
          [track 09: Dark Animals]
          <br />
          CHRA ist das Soloprojekt der K&uuml;nstlerin Christina Nemec. Sie
          orientiert sich an Klangforschung im Bereich niederfrequenter
          Sinuswellen - granuliert mit dem Programm soundeffects -
          weiterbearbeitet dann mit diversen Programmen und analogen Tools:
          logic, ableton live, 4-spurkassettenrekorder, sampler,... Ein
          Roadmovie f&uuml;r die Ohren. Thematisch arbeitet CHRA zu
          Landschaften, Territorien, Stille, au&szlig;erordentliche Ereignisse
          und Extremsituationen. Christina Nemec ist Studentin, Autorin, DJane,
          Musikvermittlerin [
          <Link className="clickLink" href="http://o94.at/" target="_blank">
            Radio Orange
          </Link>{" "}
          - Wien,{" "}
          <Link
            className="clickLink"
            href="http://www.okto.tv/"
            target="_blank"
          >
            OKTO-tv
          </Link>
          , diverse Zeitschriften], Musikerin bei der Band:
          ADIEUmopedSALUTrock!! und bei:{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/svdamenkraft"
            target="_blank"
          >
            SV DAMENKRAFT
          </Link>
          . Sie arbeitet zur Zeit am Musical:{" "}
          <Link
            className="clickLink"
            href="https://brut-wien.at/de/Kuenstler-innen/Daschner-Katrina"
            target="_blank"
          >
            ORLANDING THE DOMINANT
          </Link>{" "}
          - eine queere burlesque.
        </p>
        <p>
          <span className="dvdName">Cio D'Or</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.ciodor.de/"
            target="_blank"
          >
            http://www.ciodor.de
          </Link>
          <br />
          [original of track 04: Kimono / Mavi's Traum Remix]
          <br />
          Since 2001 Cio D'Or has been playing 100 % Vinyl as a national and
          international DJ. Her dj sets arise from an idea, which she develops
          and threads through her set. Emotional, extravagant and charismatic.
          <br />
          12&quot; Inch Discography: 2007 Cio D'Or - Kimono [
          <Link
            className="clickLink"
            href="http://www.motoguzzirecords.com/"
            target="_blank"
          >
            Motoguzzi
          </Link>
          ], 2006 Cio D'Or &amp; Gabriel Ananda - Lauschgoldengel [
          <Link
            className="clickLink"
            href="http://www.treibstoff.org/"
            target="_blank"
          >
            Treibstoff
          </Link>
          ], 2006 Cio D'Or - Lichtblick [
          <Link
            className="clickLink"
            href="http://www.karmarouge.com/"
            target="_blank"
          >
            Karmarouge
          </Link>
          ], 2004 Cio D'Or - Hokuspokus [Treibstoff]; Remixes Vinyl: 2008 Juno6
          [Cio D'Or Rmx] - Salamis [
          <Link
            className="clickLink"
            href="http://www.broque.de/"
            target="_blank"
          >
            Broque
          </Link>
          ]; Compilations &amp; CDs: 2007 Cio D'Or - La petite Geisha /
          &quot;10Years Treibstoff The Compilation&quot; [
          <Link
            className="clickLink"
            href="http://www.treibstoff.org/"
            target="_blank"
          >
            Treibstoff
          </Link>
          ], 2006 Cio D'Or Remix for Trisomie 21 &quot;Lips in Paradies&quot;
          [Le Maquis], 2005 Cio D'Or - Tol&auml;i &amp; the Coconut /
          &quot;Bavarious Artists Munich Motorcity&quot; [
          <Link
            className="clickLink"
            href="http://www.kurbel.com/"
            target="_blank"
          >
            Kurbel
          </Link>
          ], 2005 Cio D'Or - 4 Men Terror / &quot;Isar Gold&quot; [
          <Link
            className="clickLink"
            href="http://www.compost-rec.com/"
            target="_blank"
          >
            Compost
          </Link>
          ].
        </p>
        <p>
          <span className="dvdName">Clara Moto</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/claramoto"
            target="_blank"
          >
            http://www.myspace.com/claramoto
          </Link>
          <br />
          [track 19: Darkling]
          <br />
          Clara Moto started spinning records in 2004, and has been a producer
          and live-act since 2005. After a childhood lit up by classic piano
          studies, she now stands up as one of the new faces of the Austrian
          electronic scene, having set with a couple of friends her own label{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/houseverbot"
            target="_blank"
          >
            Houseverbot
          </Link>{" "}
          and in organizing the reputable Birds parties at the{" "}
          <Link
            className="clickLink"
            href="http://postgarage.at/"
            target="_blank"
          >
            Postgarage
          </Link>{" "}
          in Graz. Discovered at the latest editions of{" "}
          <Link
            className="clickLink"
            href="http://www.sonar.es/"
            target="_blank"
          >
            Sonar
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://www.montreuxjazz.com/"
            target="_blank"
          >
            Montreux
          </Link>{" "}
          festivals, Clara cultivates an uncommon elegance on the fringes of
          minimal, microhouse and electronica through her Live-, Dj-sets and her
          productions. She has been invited to many parties in Graz, Vienna,
          Ljublijana, Bratislava, Brighton, Budapest, Melbourne, Barcelona, San
          Sebastian, Toledo, Paris,.... Living now in Barcelona she still keeps
          a residency in her hometown Graz. In November 2007 her first EP
          &quot;Glove Affair&quot; has been released on the French Label{" "}
          <Link
            className="clickLink"
            href="http://www.infine-music.com/"
            target="_blank"
          >
            Infin&eacute;
          </Link>
          .
        </p>
        <p>
          <span className="dvdName">DJ Da Cut</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.djdacut.de/"
            target="_blank"
          >
            http://www.djdacut.de
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.rudelrecords.de/"
            target="_blank"
          >
            http://www.rudelrecords.de
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/djdacut"
            target="_blank"
          >
            http://www.myspace.com/djdacut
          </Link>
          <br />
          [track 21: Foreshadows]
          <br />
          Sound diamonds - DJ Da Cuts music combines HipHop and Jungle flavored
          beats, deep rooted bass lines and sneaky sound fills blended with
          subtle harmonic shifts to an unique assemblage that builds its own
          vision of urban music. Her audio cuts create an exceptional atmosphere
          that guides everybody directly into a universe of sparkling sound
          jewels. At her live performances the DJ from Hamburg is packed with
          two turntables and an exclusive collection of self produced songs,
          loops and cuts, where she constructs a music architecture out of
          impulsive rhythms, glooming bass patterns and varying sound marks that
          captures the entire environment. DJ Da Cut's music also works beyond
          nightclubs and dancefloors. She released various albums and composed
          turntable concerts. DJ Da Cut creates sound pearls that grace everyday
          life and blaze even more at night - pure tone diamonds that truly
          provide something extraordinary for its listener.
          <br />
          Sound diamonds - DJ Da Cuts Produktionen bewegen sich zwischen HipHop
          und junglelastigen Beats, kombiniert mit subtilen Basslinien sowie
          filigran eingewobenen Sounds, die eine eigene Vision urbaner Musik
          verfolgen. Charmant provozierend geleiten DJ Da Cuts Tracks in eine
          Sph&auml;re, in der es leicht f&auml;llt, sich inmitten der wie
          Klangdiamanten aufblitzenden Soundelemente zu verlieren. Bei ihren
          Liveauftritten inszeniert die Hamburgerin mit zwei
          Schallplattenspielern und ausschlie&szlig;lich eigenen Songs, Loops
          und Cuts, ein intensives H&ouml;rst&uuml;ck aus treibenden Beats,
          schweren B&auml;ssen und variationsreichen Soundfills. DJ Da Cut's
          Musik funktioniert auch au&szlig;erhalb des Clubkontexts. Sie
          ver&auml;ffentlicht Schallplatten, komponiert Turntable-Konzerte und
          betreibt das Label Rudel Records. DJ Da Cut schafft Klangperlen, die
          den Alltag dekorieren und in der Nacht richtig zu funkeln anfangen,
          kleine Sounddiamanten eben, die ihrem H&ouml;rer etwas Besonderes
          bieten.
        </p>
        <p>
          <span className="dvdName">Electric Indigo</span>
          <br />
          <Link
            className="clickLink"
            href="https://indigo-inc.at/"
            target="_blank"
          >
            https://indigo-inc.at
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/electricindigo"
            target="_blank"
          >
            http://www.myspace.com/electricindigo
          </Link>
          <br />
          [track 08: irradiation - ridin' / Electric Indigo Remix]
          <br />
          Electric Indigo, DJ and musician, has rocked clubs, festivals, and
          raves in 35 countries in Europe, Asia, North- and South America. Her
          name stands for an intelligent interpretation of the terms
          &quot;techno&quot; and &quot;party&quot;. She started her DJ career in
          Vienna in 1989 with jazz and funk sets, but soon found her style in
          the Detroit and Chicago techno sound. In her Berlin years [1993-1996],
          she was responsible for purchasing and communication at the legendary
          record dealer{" "}
          <Link
            className="clickLink"
            href="http://hardwax.com/"
            target="_blank"
          >
            Hard Wax
          </Link>
          . In 1998, she initiated{" "}
          <Link
            className="clickLink"
            href="http://www.femalepressure.net/"
            target="_blank"
          >
            female:pressure
          </Link>
          . 2003 Electric Indigo started her own record label{" "}
          <Link
            className="clickLink"
            href="http://www.indigo-inc.at/indigoinc.html"
            target="_blank"
          >
            indigo:inc
          </Link>{" "}
          recordings. Since 2004 she has been working on experimental electronic
          live projects with musicians like{" "}
          <Link
            className="clickLink"
            href="http://kunstradio.at/BIOS/zabelkabio.html"
            target="_blank"
          >
            Mia Zabelka
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.doritchrysler.com/"
            target="_blank"
          >
            Dorit Chrysler
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.imeka.net/"
            target="_blank"
          >
            Akemi Takeya
          </Link>
          , and{" "}
          <Link
            className="clickLink"
            href="http://www.piapalme.at/"
            target="_blank"
          >
            Pia Palme
          </Link>
          . Since 2006 she also performs solo live acts for dance floors.
          <br />
          Electric Indigo, DJ und Musikerin, hat in 35 L&auml;ndern Europas,
          Asiens, Nord- und S&uuml;damerikas Clubs, Festivals und Raves gerockt,
          ihr Name steht f&uuml;r die intelligente Interpretation der Begriffe
          &quot;Techno&quot; und &quot;Party&quot;. Sie startete ihre
          DJ-Karriere 1989 in Wien, lebte von 1993 bis 1996 in Berlin, arbeitete
          dort im legend&auml;ren{" "}
          <Link
            className="clickLink"
            href="http://hardwax.com/"
            target="_blank"
          >
            Hard Wax
          </Link>{" "}
          Plattenladen, und ist seit 1996 wieder in Wien ans&auml;ssig, wo sie
          ihre Aktivit&auml;ten auch auf mediale Bereiche - Fernsehen, Radio und
          Internet - ausgeweitet hat. 1998 begann sie mit dem Aufbau von{" "}
          <Link
            className="clickLink"
            href="http://www.femalepressure.net/"
            target="_blank"
          >
            female:pressure
          </Link>
          . 2003 startete Electric Indigo ihr Plattenlabel{" "}
          <Link
            className="clickLink"
            href="http://www.indigo-inc.at/indigoinc.html"
            target="_blank"
          >
            indigo:inc
          </Link>{" "}
          recordings. Seit 2004 arbeitet sie mit Musikerinnen wie{" "}
          <Link
            className="clickLink"
            href="http://kunstradio.at/BIOS/zabelkabio.html"
            target="_blank"
          >
            Mia Zabelka
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.doritchrysler.com/"
            target="_blank"
          >
            Dorit Chrysler
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.imeka.net/"
            target="_blank"
          >
            Akemi Takeya
          </Link>{" "}
          und{" "}
          <Link
            className="clickLink"
            href="http://www.piapalme.at/"
            target="_blank"
          >
            Pia Palme
          </Link>{" "}
          an experimenteller elektronischer Live-Musik. Seit 2006 tritt sie auch
          als Solo-Liveact dancefloor-kompatibel in Clubs auf.
        </p>
        <p>
          <span className="dvdName">Estroe</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.estroe.com/"
            target="_blank"
          >
            http://www.estroe.com
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/djestroe"
            target="_blank"
          >
            http://www.myspace.com/djestroe
          </Link>
          <br />
          [track 07: Pending Issues]
          <br />
          Music as medication: Not everybody who dances to her records realizes
          that they are listening to a qualified nurse. And why should they? In
          the first place, Estroe is an extremely good DJ who has recently
          started performing live with her own productions. Just don't call her
          a techno DJ, &quot;I've always played and made everything I
          like&quot;. The Amsterdam-born Estroe nowadays belongs to a small
          handful of female DJs that has made it to the top. She has played the
          decks at all of the major dance festivals, including the Dutch
          festivals Dance Valley and Lowlands as well as the Movement Festival
          in Detroit, where she stood alongside DJs such as Sven V&auml;th,
          Derrick May and Carl Cox, who later added her single Bellisimore to
          his top ten favourite records. As well as establishing herself as a
          DJ, Estroe is also a serious musician. She started producing somewhere
          in 2003, when techno was in a &quot;contest&quot; to become
          &quot;harder and more grim&quot;. As an unconscious response to that
          Estroe based her first singles on the early days of Detroit techno,
          the days when Carl Craig, Kenny Larkin and the British group The Black
          Dog cradled their synthesizers instead of beating them up. In autumn
          2006 she launched the web label{" "}
          <Link
            className="clickLink"
            href="http://www.eevolute.com/"
            target="_blank"
          >
            EevoNext
          </Link>{" "}
          which she manages along with Stefan 'Terrace' Robbers and Klaas-Jan
          'The Moderator' Jongsma. With the release of &quot;Driven&quot; on{" "}
          <Link
            className="clickLink"
            href="http://www.connaisseur-recordings.com/"
            target="_blank"
          >
            Connaisseur Superieur
          </Link>{" "}
          [2007] and &quot;Bellisimore&quot; on the Scottish{" "}
          <Link
            className="clickLink"
            href="http://www.seventhsignrecordings.com/"
            target="_blank"
          >
            7th Sign
          </Link>{" "}
          label [2006], in which she is supported by Laurent Garnier, Funk d
          Void and Ben Sims, Estroe is on the verge of international break
          through.
        </p>
        <p>
          <span className="dvdName">Fauna</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/faunaistok"
            target="_blank"
          >
            http://www.myspace.com/faunaistok
          </Link>
          <br />
          [track 05: L'Amour De Loin]
          <br />
          Geboren in Teheran, aufgewachsen in Wien, lernte Rana Farahani schon
          fr&uuml;h, Klavier zu spielen. 2004, nach ein paar Jahren als
          Stammgast im{" "}
          <Link
            className="clickLink"
            href="http://www.flex.at/"
            target="_blank"
          >
            FLEX
          </Link>
          , begann sie, ihre Freude an Musik auch als DJ umzusetzen. Die ersten
          &ouml;ffentlichen Auftritte absolvierte sie im [alten] FLEXcafe, um
          aber schon bald zu ihrem Lieblingsclub, dem{" "}
          <Link
            className="clickLink"
            href="http://www.flex.at/index.php?id=588"
            target="_blank"
          >
            CRAZY
          </Link>
          , in die FLEXhalle zu wechseln. In k&uuml;rzester Zeit eignete sie
          sich die n&ouml;tigen Mixingskills an und begeistert ihr Publikum mit
          ihren klugen und gef&uuml;hlvollen Sets. Sie l&auml;sst sich nicht auf
          ein bestimmtes Genre festlegen, ihr Sound ist soulful, deep und
          effektiv auf den Dancefloors. Es folgten Gigs auf diversen Events und
          Festivals in &Ouml;sterreich, Ungarn und Spanien. Seit 2006
          geh&ouml;rt Fauna der{" "}
          <Link className="clickLink" href="/about">
            female:pressure
          </Link>{" "}
          Plattform an, seit 2007 produziert sie selbst Musik in ihrem
          Homestudio - &quot;L'Amour De Loin&quot; ist ihre erste
          Ver&ouml;ffentlichung - und sie ist auch Teil des{" "}
          <Link
            className="clickLink"
            href="http://www.flex.at/index.php?id=505"
            target="_blank"
          >
            FLEXSchallplatten
          </Link>{" "}
          Kollektivs, auf dessen Label f&uuml;r 2008 eine EP von ihr geplant
          ist. Gemeinsam mit{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/crazysonja"
            target="_blank"
          >
            Crazy Sonic
          </Link>{" "}
          gestaltet sie gelegentlich die monatliche Radioshow &quot;{" "}
          <Link
            className="clickLink"
            href="http://play.fm/playfm_series.php?se_id=296"
            target="_blank"
          >
            Crazy Hour
          </Link>{" "}
          &quot; auf{" "}
          <Link className="clickLink" href="http://play.fm/" target="_blank">
            Play FM
          </Link>
          .
        </p>
        <p>
          <span className="dvdName">irradiation</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/irradiation"
            target="_blank"
          >
            http://www.myspace.com/irradiation
          </Link>
          <br />
          [track 06: ridin']
          <br />
          since 1990 irradiation has been well renowned for her sensual dark
          electronic music projects. she released on{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            temp&tilde;records
          </Link>
          , a label founded by herself, female pressure{" "}
          <Link className="clickLink" href="/projects/opensounds">
            open:sounds
          </Link>
          , or on netlabels like{" "}
          <Link
            className="clickLink"
            href="http://www.mirmusic.de/"
            target="_blank"
          >
            mir music
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://www.kreatur-musik.net/"
            target="_blank"
          >
            kreatur
          </Link>{" "}
          so far. AV-Cooperations started in 2002 with{" "}
          <Link className="clickLink" href="http://mingo.tv/" target="_blank">
            mingo.tv
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/vjled"
            target="_blank"
          >
            led
          </Link>{" "}
          from 2003 on to live performances with visualist{" "}
          <Link
            className="clickLink"
            href="http://www.backlab.at/kushima/"
            target="_blank"
          >
            stefan kushima
          </Link>{" "}
          in clubs from london to istambul. further live musical cooperations
          featured{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/digilogurl"
            target="_blank"
          >
            digilog
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.550rondy.com/"
            target="_blank"
          >
            martin stepanek
          </Link>
          , werner puntigam and das fleisch. 2007 saw the birth of irradiation
          feat.{" "}
          <Link
            className="clickLink"
            href="http://www.miezemedusa.com/"
            target="_blank"
          >
            mieze medusa
          </Link>
          , a project crossing borders between techno, hiphop and poetry.{" "}
          <Link className="clickLink" href="http://fm4.orf.at" target="_blank">
            fm4
          </Link>{" "}
          soundselection 17 proudly presents their first hit and{" "}
          <Link
            className="clickLink"
            href="http://www.soundframe.at/"
            target="_blank"
          >
            soundframe festival
          </Link>{" "}
          2008 celebrated their live talents. irradiation is well respected in
          austria's electronic music scene for her integrative qualities. [co-]
          organizing{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/festival2007/"
            target="_blank"
          >
            temp&tilde; electronic music festival
          </Link>
          , the clubseries temp&tilde;est,{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            temp&tilde;eriert
          </Link>{" "}
          and klick! irradiation links the audio and visual domain beyond
          austrian borders.
          <br />
          irradiation steht seit 1990 f&uuml;r elektronische musik voll dunkler
          sinnlichkeit mit kickendem fundament. als produzentin von releases auf
          dem von ihr gef&uuml;hrten label{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            temp&tilde;records
          </Link>
          , female pressure{" "}
          <Link className="clickLink" href="/projects/opensounds">
            open:sounds
          </Link>{" "}
          oder netlabels wie{" "}
          <Link
            className="clickLink"
            href="http://www.mirmusic.de/"
            target="_blank"
          >
            mir music
          </Link>{" "}
          oder{" "}
          <Link
            className="clickLink"
            href="http://www.kreatur-musik.net/"
            target="_blank"
          >
            kreatur
          </Link>{" "}
          beeindruckte sie in den letzten jahren. was 2002 als av-kooperation
          mit{" "}
          <Link className="clickLink" href="http://mingo.tv/" target="_blank">
            mingo.tv
          </Link>{" "}
          begann, setzte sie ab 2003 live in &auml;sthethischer verschmelzung
          mit visualist{" "}
          <Link
            className="clickLink"
            href="http://www.backlab.at/kushima/"
            target="_blank"
          >
            stefan kushima
          </Link>{" "}
          in klubs von barcelona bis istambul um. weitere kooperationen zwischen
          analog und digital erfolgten mit{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/digilogurl"
            target="_blank"
          >
            digilog
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.550rondy.com/"
            target="_blank"
          >
            martin stepanek
          </Link>
          , werner puntigam und das fleisch. 2007 brachte genregrenzen sprengend
          irradiation feat.{" "}
          <Link
            className="clickLink"
            href="http://www.miezemedusa.com/"
            target="_blank"
          >
            mieze medusa
          </Link>{" "}
          hervor. die verschmelzung von elektronischer clubmusik mit hiphop und
          poetry wurde mit einem release auf der{" "}
          <Link className="clickLink" href="http://fm4.orf.at/" target="_blank">
            fm4
          </Link>{" "}
          soundselection 17 gew&uuml;rdigt und live am{" "}
          <Link
            className="clickLink"
            href="http://www.soundframe.at/"
            target="_blank"
          >
            soundframe festival
          </Link>{" "}
          2008 gefeiert. nebenbei machte sie sich auch als veranstalterin des{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/festival2007/"
            target="_blank"
          >
            temp&tilde; electronic music festivals
          </Link>{" "}
          und der klubreihen{" "}
          <Link
            className="clickLink"
            href="http://www.temp-records.net/"
            target="_blank"
          >
            temp&tilde;eriert
          </Link>{" "}
          im{" "}
          <Link className="clickLink" href="http://rhiz.org/" target="_blank">
            rhiz
          </Link>{" "}
          und temp&tilde;est im brut oder als co-veranstalterin der klick!-reihe
          einen namen, der damit auch f&uuml;r ihre integrativen
          qualit&auml;ten, zwischen audio- und videokunst auch &uuml;ber die
          grenzen &ouml;sterreichs hinaus steht.
        </p>
        <p>
          <span className="dvdName">jenny goes dirty [jennifer cardini]</span>
          <br />
          <Link
            className="clickLink"
            href="https://www.instagram.com/jennifercardini/"
            target="_blank"
          >
            https://www.instagram.com/jennifercardini
          </Link>
          <br />
          [track 14: amoureux solitaires]
        </p>
        <p>
          <span className="dvdName">Margaret Noble</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/margaretnoble"
            target="_blank"
          >
            http://www.myspace.com/margaretnoble
          </Link>
          <br />
          [track 11: Nufon]
          <br />
          Margaret Noble started her career in the sound-arts as an electronic
          music DJ in the underground club community of Chicago. From 2003 to
          2004, she traveled as performance DJ throughout the United States and
          Mexico. In 2004, she branched out from dance floor DJing into more
          experimental interests and created a monthly sound arts showcase in
          Chicago called &quot;Spectacle&quot;. Throughout this period she
          received multiple write-ups in UR, Newcity, The Sun Times, The Reader,
          The Chicago Tribune and Vogue. From 2005 to 2007, she completed an MFA
          in sound art at the School of the Art Institute of Chicago. She now
          performs locally and nationally as an experimental composer in solo
          and in collaboration with video artists. Her collaborative works
          include short experimental films and audio recordings which have been
          exhibited in a variety of film festivals and art openings nationally
          and internationally.
        </p>
        <p>
          <span className="dvdName">Mavi</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/mavilous"
            target="_blank"
          >
            http://www.myspace.com/mavilous
          </Link>
          <br />
          [track 04: Cio D'Or - Kimono / Mavi's Traum Remix]
          <br />
          Mavi se cri&oacute; en la costa atl&aacute;ntica de Galicia, en el fin
          del mundo. Tras pasarse la infancia escuchando el sonido de las olas,
          se licenci&oacute; en Historia del Arte, Musicolog&iacute;a y
          termin&oacute; sus estudios de piano en Salamanca. Huyendo de los
          calores de la Pen&iacute;sula se traslad&oacute; a Colonia, ciudad
          donde encontr&oacute; el lugar perfecto para cultivar su pasi&oacute;n
          por el minimaltechno. Tras cinco anhos en Alemania su esp&iacute;ritu
          aventurero necesitaba un cambio de aires. Desde hace dos meses vive la
          gallega en Zurich, desde donde nos manda cada primer miercoles del mes
          una postal sonora en directo tras los platos con su programa{" "}
          <Link
            className="clickLink"
            href="http://audioasyl.net/artist_show.php?broadcast_id=122"
            target="_blank"
          >
            Lusco e Fusco
          </Link>{" "}
          en{" "}
          <Link
            className="clickLink"
            href="http://audioasyl.net/"
            target="_blank"
          >
            audioasyl.net
          </Link>
          . Con el remix del &quot;Kimono&quot; de Cio D'Or, su primer release,
          nos muestra su hacer como productora.
          <br />
          Mavi wuchs an der K&uuml;ste Galiziens, am Ende der Welt auf. Nachdem
          sie ihre Kindheit lang dem Rauschen der Wellen lauschte, studierte sie
          Kunst, Musikwissenschaft und klassisches Klavier. Um der Hitze
          Spaniens zu entfliehen, zog sie nach K&ouml;ln und widmete sich nachts
          dem Minimaltechno. Nach 5 Jahren war's dann Zeit f&uuml;r eine
          Luftver&auml;nderung. Seit kurzem lebt und produziert Mavi am
          Z&uuml;richsee und schickt uns jeden ersten Mittwoch des Monats mit
          ihrer Livesendung{" "}
          <Link
            className="clickLink"
            href="http://audioasyl.net/artist_show.php?broadcast_id=122"
            target="_blank"
          >
            Lusco e Fusco
          </Link>{" "}
          auf{" "}
          <Link
            className="clickLink"
            href="http://audioasyl.net/"
            target="_blank"
          >
            audioasyl.net
          </Link>{" "}
          eine elektronische Postkarte vom Plattenteller zu. Nun zeigt sie uns
          ihre Seite als Produzentin mit ihrer ersten Ver&ouml;ffentlichung: ihr
          Remix von Cio D'Ors &quot;Kimono&quot;.
        </p>
        <p>
          <span className="dvdName">Mimikry</span>
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.mimikry.ch.vu/"
            target="_blank"
          >
            http://www.mimikry.ch.vu
          </Link>{" "}
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/grrrrrls"
            target="_blank"
          >
            http://www.myspace.com/grrrrrls
          </Link>
          <br />
          [track 01: Wazzup Remix]
          <br />
          Mimikry sind Raphaela Kehl aka Jones [*1979], Eva Zulauf aka Lilith
          [*1981], Julia Wacker aka Polly [*1982], &uuml;berleben und
          tr&auml;umen in Z&uuml;rich. Zuerst war das Nichts, dann die
          Silberkugel und jetzt Mimikry. Drei Wesen der Nacht rocken die Stadt,
          sind in Bewegung und erz&auml;hlen Geschichten in Bildern. Unsere
          Arbeit ist eine Safari durch den Dschungel des Lebens. Als
          desillusionierte Teenager der 90er Jahre, umgeben von Techno und
          Konsum, suchen wir seit jeher nach Heldinnen des Alltags [Mama, Ronja
          R&auml;ubertochter, Momo, Pippi Langstrumpf, Sophie Scholl, Hannah
          H&ouml;ch, Rosa Parks, Frida Kahlo, Bikini Kill, Valie Export, Janis
          Joplin, Jeanne d'Arc, Patti Smith und viele, viele mehr] und der
          verbindenden Sehnsucht einer gemeinsamen Revolution. Unseren Weg als
          Frau in der Gesellschaft beschreiten wir stolz und mit Humor. Mimikry
          loves you.
        </p>
        <p>
          <span className="dvdName">Rebecca von Kalinowsky</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.myspace.com/rebeccavonkalinowsky"
            target="_blank"
          >
            http://www.myspace.com/rebeccavonkalinowsky
          </Link>{" "}
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.rebeccavonkalinowsky.de/"
            target="_blank"
          >
            http://www.rebeccavonkalinowsky.de/
          </Link>
          <br />
          [track 18: Hardly / Visual Mix]
          <br />
          Rebecca von Kalinowsky, weiblicher DJ und Produzentin, ist seit beginn
          ihrer au&szlig;ergew&ouml;hnlichen Karriere bekannt daf&uuml;r,
          Akzente zu setzen und ihr Publikum mit immer wieder neuen, frischen
          und anders klingenden Sounds zu begeistern. Zurzeit macht sie als
          Artist bei International Deejay Gigolo und Mitveranstalterin der
          K&ouml;lner Partyreihe ROTE LIEBE - einer Plattform f&uuml;r junge
          Talente und gestandene K&uuml;nstler - von sich reden und weckt auf
          diese Art und Weise die Aufmerksamkeit nationaler und internationaler
          Veranstalter. 2007 absolvierte sie ihre erste Asien Tour [Boshe Club /
          Jogjakarta, X2 Club / Jakarta], f&uuml;r 2008 ist bereits eine weitere
          geplant. Besondere Aufmerksamkeit verdienen folgende Aspekte ihres
          Schaffens:{" "}
          <Link
            className="clickLink"
            href="http://www.gigolorecords.com/"
            target="_blank"
          >
            International Deejay Gigolo
          </Link>
          : diverse Gigolo Nights in Berlin, M&uuml;nchen und Barcelona [Sonar
          Festival], Photoshooting / Interview Vanity Fair [Nr. 34], Track
          &quot;Dance&quot; auf der Gigolo Compilation 10, weitere Produktionen
          folgen.{" "}
          <Link
            className="clickLink"
            href="http://www.roteliebeklub.com/"
            target="_blank"
          >
            ROTE LIEBE
          </Link>
          : Veranstaltungskonzept im{" "}
          <Link
            className="clickLink"
            href="http://www.subway-der-club.de/"
            target="_blank"
          >
            Subway
          </Link>{" "}
          / K&ouml;ln und in der{" "}
          <Link
            className="clickLink"
            href="http://www.arena-berlin.de/"
            target="_blank"
          >
            Arena
          </Link>{" "}
          / Berlin, anstehende Labelgr&uuml;ndung 2008. Grafikdesign: Rebecca
          von Kalinowsky realisiert dar&uuml;ber hinaus mit der K&ouml;lner
          Agentur BEC-GmbH die komplette visuelle Umsetzung folgender
          Veranstaltungskonzepte: ROTE LIEBE, Santa Maria, off, female:pressure.
        </p>
        <p>
          <span className="dvdName">Stereonucleose</span>
          <br />
          <Link
            className="clickLink"
            href="http://stereonucleose.free.fr/"
            target="_blank"
          >
            http://stereonucleose.free.fr
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/lastereonucleose"
            target="_blank"
          >
            http://www.myspace.com/lastereonucleose
          </Link>
          <br />
          [track 13: On The Floor]
          <br />
          Previously,{" "}
          <Link
            className="clickLink"
            href="http://www.last.fm/music/Marine"
            target="_blank"
          >
            Marine
          </Link>{" "}
          was working on her{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/mixher"
            target="_blank"
          >
            Mixher
          </Link>{" "}
          project and{" "}
          <Link
            className="clickLink"
            href="http://www.last.fm/music/Miruna"
            target="_blank"
          >
            Miruna
          </Link>{" "}
          at the{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/robothector"
            target="_blank"
          >
            Hector
          </Link>{" "}
          project. Not long time ago, they decided to collaborate and they gave
          birth to Stereonucleose. The name is a painfull memory of Miruna since
          she was a teenager and caught the Mononucleosis. To avoid medical
          names and low quality mono sound, the two members decided to change
          the illness into a band called Stereonucleosis. The franco-romanian
          project is born in Bucharest, Romania. The two members are now moving
          to Berlin, the exact middle between their two countries.
          <br />
          Pr&eacute;c&eacute;dement{" "}
          <Link
            className="clickLink"
            href="http://www.last.fm/music/Marine"
            target="_blank"
          >
            Marine
          </Link>{" "}
          travaillait seule sur le projet{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/mixher"
            target="_blank"
          >
            Mixher
          </Link>{" "}
          et{" "}
          <Link
            className="clickLink"
            href="http://www.last.fm/music/Miruna"
            target="_blank"
          >
            Miruna
          </Link>{" "}
          sur le projet de groupe{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/robothector"
            target="_blank"
          >
            Hector
          </Link>
          . Il y a peu de temps, elles d&eacute;cident de collaborer et donnent
          naissance &agrave; Stereonucleose. Le nom est un douloureux souvenir
          pour Miruna depuis qu'elle &agrave; eu la mononucl&eacute;ose quand
          elle &eacute;tait ado. Pour &eacute;viter les noms m&eacute;dicaux et
          la mauvaise qualit&eacute; du son mono, les deux membres
          d&eacute;cident de transformer la maladie en groupe appell&eacute;
          Stereonucleose. Le groupe mi-fran&ccedil;ais, mi-roumain cr&eacute;e
          en 2007 &agrave; Bucarest s'installe maitenant &agrave; Berlin,
          &agrave; mi-chemin entre les deux pays d'origine.
        </p>
        <p>
          <span className="dvdName">Water Lilly</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.waterlilly.ch/"
            target="_blank"
          >
            http://www.waterlilly.ch
          </Link>
          <br />
          [track 16: Turbulent Tune]
          <br />
          Water Lilly is one of the main figures representing the Swiss electro
          scene today. Behind the decks since 96 and producing from 99 she
          materializes a subtle mixture of analogue atmospheric sounds with a
          pumpy dancefloor feeling. After six EP's released on{" "}
          <Link
            className="clickLink"
            href="http://www.mentalgroove.ch/"
            target="_blank"
          >
            Mental Groove
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://www.lasergun-records.com/"
            target="_blank"
          >
            Lasergun
          </Link>{" "}
          records, she delivered her debut album called &quot;Sputnika&quot;.
          Working on many different projects Water Lilly likes to collaborate
          with other artists and medias being for instance part of the
          soundratck of two movies from the French Director Xavier Giannoli,
          like 2006 year's Cannes official selection movie: &quot;Quand
          j'&egrave;tais chanteur&quot; with Gerard Depardieu. Water Lilly also
          mixed the Street Parade Underground compilation CD 2006 released on
          EMI. As well as the famous Swiss brand of watches TISSOT collaborated
          with Water Lilly for the launch of their new line for woman, the
          T-Touch.
        </p>
        <p>
          <span className="dvdName">Xyramat</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.xyramat.de/"
            target="_blank"
          >
            http://www.xyramat.de
          </Link>{" "}
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/xyramat"
            target="_blank"
          >
            http://www.myspace.com/xyramat
          </Link>
          <br />
          [track 02: Fragen]
          <br />
          Xyramat, eine one-woman-show, liebt und lebt die Musik seit .....
          Spielte sie fr&uuml;her in eher dem New Wave und dem Experiment
          verpflichteten Bands wie z.B. Devantgarde - einer unbekannt
          gebliebenen, aber hoffnungsvollen Industrial Band - wechselte sie
          Anfang der 90er des letzten Jahrhunderts in die experimentelle
          elektronische Musik und begann mit der Konstruktion von Kl&auml;ngen,
          die ihre eigene elektronische Handschrift zu erkennen gaben. Schwer zu
          beschreiben: eckig, kantig, schr&auml;g, sch&ouml;n, gef&uuml;hlsecht
          - zu h&ouml;ren u.a. auf &quot;Konstruktionen&quot;
          [Dom&amp;Elchklang], &quot;Electronically&quot; [
          <Link
            className="clickLink"
            href="http://www.block4.com/"
            target="_blank"
          >
            block 4
          </Link>
          ] und &quot;[E]Motion&quot; [
          <Link
            className="clickLink"
            href="http://www.tecnonucleo.org/"
            target="_blank"
          >
            TECNONUCLEO
          </Link>
          ]. Xyramat schafft es immer wieder, neue weitere Sph&auml;ren zu
          beschreiten mit der ihr typisch zugeschriebenen Energie und
          Rastlosigkeit, stets darum bem&uuml;ht, den Zauber der Musik und des
          Klangs einzufangen. Sie konstruierte Kl&auml;nge f&uuml;r die Internet
          Ausstellung &quot;millennium&quot; von Shahin Charmi, bastelte an
          Sounds f&uuml;r das Filmprojekt von Karsten Weber &quot;{" "}
          <Link
            className="clickLink"
            href="http://www.filmgruppe-chaos.de/jeux/jeux.html"
            target="_blank"
          >
            Faites vos Jeux
          </Link>{" "}
          &quot;, remixte &quot;Vorstoss&quot; von Notstandskomitee, gab einen
          Track f&uuml;r &quot;
          <Link
            className="clickLink"
            href="http://www.ubuibi.org/wtbtn/"
            target="_blank"
          >
            Women take back the Noise
          </Link>
          &quot; oder &quot;
          <Link
            className="clickLink"
            href="http://feedbackanddisaster.net/?category=32"
            target="_blank"
          >
            Too much to fast to true to slow
          </Link>
          &quot; usw.
          <br />
          seit 1998 Xyramat als DJ Black Bunny mit ihrem eigenen wilden Mix
          verschiedener Genres, seit 2001 Member von female pressure, 2002
          Teilnehmerin der Art Genda 2002 in Hamburg [Noise Factory], 2002 -
          2006 Clubbetreiberin der Astra Stube in Hamburg, seit 2007 monatliche
          Radio Show &quot;
          <Link
            className="clickLink"
            href="http://www.fsk-hh.org/transmitter/female_pressure_radio_show/"
            target="_blank"
          >
            Female Pressure
          </Link>
          &quot; auf{" "}
          <Link
            className="clickLink"
            href="http://www.fsk-hh.org/"
            target="_blank"
          >
            FSK
          </Link>{" "}
          [Hamburg].
        </p>
        <p>
          <span className="dvdName">Zo&euml;Xenia</span>
          <br />
          <Link
            className="clickLink"
            href="http://www.zoexenia.com/"
            target="_blank"
          >
            http://www.zoexenia.com
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/zoexenia"
            target="_blank"
          >
            http://www.myspace.com/zoexenia
          </Link>
          <br />
          [track 20: Don't...]
          <br />
          As a producer Zo&euml;Xenia creates a hybrid of rolling bass,
          mysterious soundscapes and funked-up beats. As a singer she uses her
          voice not only as vocal, but instrument itself, keeping her firmly on
          the avante-garde tip.{" "}
          <em>
            &quot;I like to improvise and try things with my voice, it's an
            instrument I carry everywhere; like recording myself having the
            hiccups, and making some fine rhythms with it.&quot;
          </em>
          <br />
          She made it to the{" "}
          <Link
            className="clickLink"
            href="http://www.diesel.com/cult/dum/"
            target="_blank"
          >
            Diesel-U-Music
          </Link>{" "}
          Benelux finals in 2003, was a selected finalist at{" "}
          <Link
            className="clickLink"
            href="http://groteprijsvan.nl/"
            target="_blank"
          >
            Grote Prijs van Nederland
          </Link>{" "}
          in 2004 and now performs both as a vocalist and electronic live-act on
          parties and festivals throughout Europe. Her first EP was released on{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/artminimalberlin"
            target="_blank"
          >
            ArtMiniMal
          </Link>{" "}
          in Spring 2007, October 2007 she appeared on{" "}
          <Link
            className="clickLink"
            href="http://www.connaisseur-recordings.com/"
            target="_blank"
          >
            Connaisseur
          </Link>{" "}
          with the 'Sweet Dreams ep', a producers battle beween her and collegue{" "}
          <Link
            className="clickLink"
            href="http://www.estroe.com/"
            target="_blank"
          >
            Estroe
          </Link>
          .This year she will appear on Connaisseur with a track on the new
          Grand Cru 2008 compilation and with a solo ep. Apart from producing,
          Zo&euml; loves her work as a vocalist.{" "}
          <Link
            className="clickLink"
            href="http://www.pacha.com/"
            target="_blank"
          >
            Pacha recordings
          </Link>{" "}
          invited her to come to Ibiza and record vocals for{" "}
          <Link
            className="clickLink"
            href="http://www.richardgrey.net/"
            target="_blank"
          >
            Richard Grey
          </Link>{" "}
          and she recently did vocals &amp; lyrics for the new albums from{" "}
          <Link
            className="clickLink"
            href="http://www.myspace.com/dubtaylortigerskinkorsakow"
            target="_blank"
          >
            Dub Taylor
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://www.marcobailey.com/"
            target="_blank"
          >
            Marco Bailey
          </Link>
          . Advancing and refining what electronic music can be and
          collaborating with different artists, are the inspiration for what
          Zo&euml;Xenia does. Equally important is how she brings that to the
          dancefloor. On stage she has remarkable presence. With her powerful,
          soulful voice, and her ability to produce sounds as if from another
          planet, she weaves together a hypnotic, ecstatic experience for the
          listener; an exchange of energy that dissolves boundaries, where music
          becomes a universal language. Zo&euml;Xenia supports{" "}
          <Link
            className="clickLink"
            href="http://www.dance4life.com/"
            target="_blank"
          >
            Dance4life
          </Link>
          , the organisation that devotes itself to inform youth about Aids and
          HIV prevention by hosting dance parties in more than 10 different
          countries throughout the world, raising money for the Aids foundation.
        </p>
      </section>
      <section>
        <h2> dvd credits </h2>
        <p>
          <Link
            href="https://turtlestitch.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            andrea mayr
          </Link>
          : open:sounds concept & design
          <br />
          <Link
            href="https://www.visualaffairs.at/"
            target="_blank"
            rel="noopener noreferrer"
          >
            beate schachinger / visual affairs
          </Link>
          : cover graphic design
          <br />
          <Link
            href="https://www.clitoressa.net/"
            target="_blank"
            rel="noopener noreferrer"
          >
            christina goestl
          </Link>
          : dvd design
          <br />
          <Link
            href="https://indigo-inc.at/"
            target="_blank"
            rel="noopener noreferrer"
          >
            electric indigo
          </Link>
          : project management, music compilation, open:sounds concept & design
          <br />
          <Link href="http://mmx.at/" target="_blank" rel="noopener noreferrer">
            regina leibetseder-löw
          </Link>
          : dvd authoring
          <br />
          <Link href="mailto:waldo@cheops-audio.com">
            waldo@cheops-audio.com
          </Link>
          : compilation audio mastering
        </p>
        <p>
          this project was funded by{" "}
          <Link
            className="clickLink"
            href="https://www.stadtimpuls.at/"
            target="_blank"
            rel="noopener noreferrer"
          >
            verein stadtimpuls wien
          </Link>
        </p>
      </section>
    </>
  )
}
