import React from "react"
import Image from "next/image"
import Link from "next/link"
import ArtistLink, { type Artist } from "@/components/opensounds/ArtistLink"
import { buildAssetUrl } from "@/lib/app"

type DvdTrack = {
  n: string
  youtubeHref: string
  video: Artist | Artist[]
  videoCredits?: string
  audio: Artist
  // jsx, for tracks with linked names mid-title
  audioTitle: React.ReactNode
  audioCredits?: string
}

const DvdTrackRow = ({ track }: { track: DvdTrack }) => {
  const videoArtists = Array.isArray(track.video) ? track.video : [track.video]

  return (
    <div className="tracklisting">
      {track.n}.{" "}
      <Link
        href={track.youtubeHref as never}
        title={track.youtubeHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          unoptimized
          src={buildAssetUrl("images/dvd/yt.svg")}
          width={22}
          height={16}
          alt="yt"
        />
      </Link>
      <br />
      video:{" "}
      {videoArtists.map((a, i) => (
        <span key={a.name}>
          {i > 0 && " & "}
          <ArtistLink {...a} />
        </span>
      ))}
      {track.videoCredits ? (
        <p className="trackCredits">{track.videoCredits}</p>
      ) : (
        <br />
      )}
      audio: <ArtistLink {...track.audio} /> {track.audioTitle}
      {track.audioCredits && (
        <p className="trackCredits">{track.audioCredits}</p>
      )}
    </div>
  )
}

export const DvdTrackList = ({ tracks }: { tracks: DvdTrack[] }) => (
  <>
    {tracks.map((t) => (
      <DvdTrackRow key={t.n} track={t} />
    ))}
  </>
)

export const dvd1Tracks: DvdTrack[] = [
  {
    n: "01",
    youtubeHref:
      "https://www.youtube.com/watch?v=aWVlUsN4fzY&list=PLB46C048B2CC675EE&index=2",
    video: { name: "luma", href: "https://www.astridsteiner.com/" },
    videoCredits: "[thanks to Gleason's Gym Brooklyn, Bian Suzuki]",
    audio: { name: "Mimikry", href: "https://www.evazulauf.ch/web/" },
    audioTitle: "- Wazzup Remix",
    audioCredits: "[w&p by Raphaela Kehl, Julia Wacker & Eva Zulauf]",
  },
  {
    n: "02",
    youtubeHref:
      "https://www.youtube.com/watch?v=nvKpSHwKp-s&list=PLB46C048B2CC675EE&index=3",
    video: {
      name: "Evatronica",
      href: "https://evaschimmer.wordpress.com/about/",
    },
    audio: { name: "Xyramat", href: "https://www.xyramat.de/" },
    audioTitle: "- Fragen",
    audioCredits: "[w&p by Xyramat]",
  },
  {
    n: "03",
    youtubeHref:
      "https://www.youtube.com/watch?v=TDh0_fmK85Q&list=PLB46C048B2CC675EE&index=4",
    video: { name: "Büro Arbiträr", href: "https://beatriceboesiger.com/" },
    audio: {
      name: "Catarina Pratter",
      href: "https://www.discogs.com/artist/217199-Catarina-Pratter",
    },
    audioTitle: "- I Wanna Be A Machine",
    audioCredits: "[w&p by Catarina Pratter]",
  },
  {
    n: "04",
    youtubeHref:
      "https://www.youtube.com/watch?v=kZQ1Qg_k3k0&list=PLB46C048B2CC675EE&index=5",
    video: { name: "jade", href: "http://www.jade-enterprises.at/" },
    audio: { name: "Cio D'Or", href: "https://www.ciodor.de/" },
    audioTitle: (
      <>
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
      </>
    ),
    audioCredits:
      "[w by Cio D'Or, remix & additional production by Mavi, mastered by Emanuel Geller]",
  },
  {
    n: "05",
    youtubeHref:
      "https://www.youtube.com/watch?v=HuTSiWCoVCI&list=PLB46C048B2CC675EE&index=6",
    video: {
      name: "e:v/a [sound:frame/ei(s)kon:fekt]",
      href: "https://evafischer.org/",
    },
    audio: { name: "Fauna", href: "https://soundcloud.com/fauna" },
    audioTitle: "- L'Amour De Loin",
    audioCredits: "[w&p by Fauna & Ken Hayakawa]",
  },
  {
    n: "06",
    youtubeHref:
      "https://www.youtube.com/watch?v=VC8O3IJ06fY&list=PLB46C048B2CC675EE&index=7",
    video: { name: "jade", href: "http://www.jade-enterprises.at/" },
    audio: {
      name: "irradiation",
      href: "https://www.facebook.com/irradiationTEMP",
    },
    audioTitle: "- ridin'",
    audioCredits: "[w&p by irradiation, previously released on mirmusic]",
  },
  {
    n: "07",
    youtubeHref:
      "https://www.youtube.com/watch?v=rlBIBxIEt3Y&list=PLB46C048B2CC675EE&index=8",
    video: {
      name: "super u",
      href: "https://www.linkedin.com/in/ursula-feuersinger-1b0a2086/",
    },
    audio: { name: "Estroe", href: "http://www.estroe.com/" },
    audioTitle: "- Pending Issues",
    audioCredits: "[w&p by Estroe]",
  },
  {
    n: "08",
    youtubeHref:
      "https://www.youtube.com/watch?v=M29G31xRD6k&list=PLB46C048B2CC675EE&index=9",
    video: { name: "vj azz", href: "https://www.youtube.com/user/vjazz" },
    audio: {
      name: "irradiation",
      href: "https://www.facebook.com/irradiationTEMP",
    },
    audioTitle: (
      <>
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
      </>
    ),
    audioCredits:
      "[w by irradiation, remix & additional production by Electric Indigo]",
  },
  {
    n: "09",
    youtubeHref:
      "https://www.youtube.com/watch?v=SLrd5k4OcBk&list=PLB46C048B2CC675EE&index=10",
    video: { name: "c++", href: "https://www.clitoressa.net/" },
    audio: { name: "Chra", href: "https://www.trost.at/artist-chra.html" },
    audioTitle: "- Dark Animals",
    audioCredits: "[w&p by Chra]",
  },
  {
    n: "10",
    youtubeHref:
      "https://www.youtube.com/watch?v=Eqmfga18MEk&list=PLB46C048B2CC675EE&index=11",
    video: {
      name: "annablume [superkitsch]",
      href: "http://www.annabertsch.net/",
    },
    audio: { name: "Angina P", href: "https://www.anginap.com/" },
    audioTitle: "- Geisteskind",
    audioCredits: "[w&p by Angina P]",
  },
  {
    n: "11",
    youtubeHref:
      "https://www.youtube.com/watch?v=slQBQHy3ywc&list=PLB46C048B2CC675EE&index=12",
    video: { name: "luma", href: "https://www.astridsteiner.com/" },
    audio: { name: "Margaret Noble", href: "https://www.margaretnoble.com/" },
    audioTitle: "- Nufon",
    audioCredits: "[w&p by Margaret Noble]",
  },
  {
    n: "12",
    youtubeHref:
      "https://www.youtube.com/watch?v=3Kz4jKa0ulM&list=PLB46C048B2CC675EE&index=13",
    video: { name: "Elsa Okazaki", href: "https://www.elsaokazaki.com/" },
    audio: { name: "BadFrench", href: "http://www.badfrench.de/" },
    audioTitle: <>[Kiki Moorse] - My Parisian Friend</>,
    audioCredits:
      "[w&p by Kiki Moorse (Chicks on Speed), Andreas Reihse (Kreidler)]",
  },
  {
    n: "13",
    youtubeHref:
      "https://www.youtube.com/watch?v=9iHW_PQxiVI&list=PLB46C048B2CC675EE&index=14",
    video: {
      name: "annablume [superkitsch]",
      href: "http://www.annabertsch.net/",
    },
    audio: {
      name: "Stereonucleose",
      href: "https://soundcloud.com/stereonucleose",
    },
    audioTitle: "- On The Floor",
    audioCredits:
      "[w by Electric Indigo, Miruna Boruzescu & Marine Drouan, remix & production by M. Boruzescu & M. Drouan]",
  },
  {
    n: "14",
    youtubeHref:
      "https://www.youtube.com/watch?v=fklKg5jVY2o&list=PLB46C048B2CC675EE&index=15",
    video: [
      {
        name: "Ni",
        href: "https://web.archive.org/web/20240228133548/http://www.senf.tv/",
      },
      { name: "boesebertha", href: "https://www.viablethings.net/" },
    ],
    videoCredits:
      "[Jennifer Schwartze [Ni] & Laura Skocek [realAG] feat. Schirin Charlot Schicki Micki]",
    audio: { name: "Chez Debs", href: "https://soundcloud.com/chez_debs" },
    audioTitle: "- Mind Out!",
    audioCredits: "[w&p by Chez Debs]",
  },
  {
    n: "15",
    youtubeHref:
      "https://www.youtube.com/watch?v=fklKg5jVY2o&list=PLB46C048B2CC675EE&index=15",
    video: {
      name: "4youreye",
      href: "https://www.4youreye-projection.design/",
    },
    audio: {
      name: "jenny goes dirty",
      href: "https://ra.co/dj/jencardini",
    },
    audioTitle: "- amoureux solitaires",
    audioCredits:
      "[w by Elli et Jacno, produced by henry goes dirty & jennifer cardini, ℗ kill the dj rcds 2005]",
  },
  {
    n: "16",
    youtubeHref:
      "https://www.youtube.com/watch?v=lC49Vjhee2Q&list=PLB46C048B2CC675EE&index=17",
    video: {
      name: "Evatronica",
      href: "https://evaschimmer.wordpress.com/about/",
    },
    audio: { name: "Water Lilly", href: "https://ra.co/dj/waterlilly" },
    audioTitle: "- Turbulent Tune",
    audioCredits: "[w&p by Monica Montesinos & Christophe Polese]",
  },
  {
    n: "17",
    youtubeHref:
      "https://www.youtube.com/watch?v=5iJwU7IJ2VQ&list=PLB46C048B2CC675EE&index=18",
    video: {
      name: "Nowemba",
      href: "https://db.musicaustria.at/en/node/163737",
    },
    audio: {
      name: "Carola Pisaturo",
      href: "https://soundcloud.com/carola-pisaturo",
    },
    audioTitle: "- Come Close",
    audioCredits:
      "[w&p by Carola Pisaturo, previously released on Claque Net 2006]",
  },
  {
    n: "18",
    youtubeHref:
      "https://www.youtube.com/watch?v=vzrXU00Vs6k&list=PLB46C048B2CC675EE&index=19",
    video: { name: "chero lightning", href: "https://twitter.com/chero55" },
    audio: {
      name: "Rebecca von Kalinowsky",
      href: "https://www.facebook.com/rebeccavonkalinowsky",
    },
    audioTitle: "- Hardly / Visual Mix",
    audioCredits: "[w&p by Rebecca von Kalinowsky]",
  },
  {
    n: "19",
    youtubeHref:
      "https://www.youtube.com/watch?v=AiQYPfV-6s4&list=PLB46C048B2CC675EE&index=20",
    video: {
      name: "Nowemba",
      href: "https://db.musicaustria.at/en/node/163737",
    },
    videoCredits: "[feat. Melissa Hiebeler]",
    audio: { name: "Clara Moto", href: "https://soundcloud.com/claramoto" },
    audioTitle: "- Darkling",
    audioCredits: "[w&p by Clara Moto]",
  },
  {
    n: "20",
    youtubeHref:
      "https://www.youtube.com/watch?v=O552H6vfc9w&list=PLB46C048B2CC675EE&index=21",
    video: {
      name: "elektra bregenz",
      href: "https://www.youtube.com/@elektrabregenz",
    },
    videoCredits: "[additional photography by Robert Roidl]",
    audio: {
      name: "ZoëXenia",
      href: "https://www.facebook.com/zoe.xenia.music",
    },
    audioTitle: "- Don't...",
    audioCredits: "[w&p by ZoëXenia]",
  },
  {
    n: "21",
    youtubeHref:
      "https://www.youtube.com/watch?v=bRaSAw0-AXE&list=PLB46C048B2CC675EE&index=22",
    video: { name: "Ella Esque", href: "https://www.facebook.com/ella.esque" },
    audio: { name: "DJ Da Cut", href: "https://donnamaya.de/" },
    audioTitle: "- Foreshadows",
    audioCredits: "[w&p by DJ Da Cut]",
  },
]
