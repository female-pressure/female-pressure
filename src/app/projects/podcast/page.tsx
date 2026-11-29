import { connection } from "next/server"
import Image from "next/image"
import Link from "next/link"
import { buildAssetUrl, buildUrl } from "@/lib/app"
import { EMAILS } from "@/lib/publicEmail"
import PublicEmail from "@/components/shared/PublicEmail"
import { podcastItems } from "@/db/models/podcastModel"
import PodcastClient from "./PodcastClient"
import styles from "./podcast.module.scss"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "podcast",
  description:
    "female:pressure podcast series: listen to mixes by artists from our network.",
})

const radioStations = [
  {
    name: "fluido rosa resonancias",
    info: "[rtve, spain]",
    url: "https://www.rtve.es/play/audios/resonancias/",
  },
  {
    name: "minerva radio",
    info: "[argentina]",
    url: "https://lnk.bio/minerva.radio",
  },
  {
    name: "paranoise radio",
    info: "[greece]",
    url: "https://www.paranoiseradio.com/",
  },
  {
    name: "radio campus paris",
    info: "[france]",
    url: "https://www.radiocampusparis.org/emission/lv7-femalepressure",
  },
  {
    name: "radio cósmica libre",
    info: "[mexico, first monday of every month]",
    url: "https://radiocosmicalibre.org/",
  },
  {
    name: "resonance extra",
    info: "[united kingdom]",
    url: "https://extra.resonance.fm/series/female-pressure",
  },
  {
    name: "wave farm / wgxc",
    info: "[united states]",
    url: "https://wavefarm.org/radio/wgxc/schedule/vzb914",
  },
]

const rssUrl =
  "https://feeds.soundcloud.com/users/soundcloud:users:150116122/sounds.rss"

// ?term= seeds the search box, so the admin podcast list can open the page on
// one episode ("#12" finds episode 12)
type Props = {
  searchParams: Promise<{ term?: string }>
}

const PodcastPage = async ({ searchParams }: Props) => {
  await connection()
  const { term } = await searchParams
  const items = await podcastItems()

  return (
    <>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>podcast</h1>
        <a
          href="https://soundcloud.com/femalepressure/sets/podcast"
          title="https://soundcloud.com/femalepressure/sets/podcast"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={buildAssetUrl("images/project-logos/2018-podcast.svg")}
            unoptimized={true}
            alt="female:pressure podcast logo"
            width={100}
            height={100}
            className="logoImage"
            priority
          />
        </a>
      </div>
      <div className="contentWidth">
        <h2>intro</h2>
        <p>
          welcome to the female:pressure podcast where you'll discover music
          selected and presented by members of our community! since 2019, the
          series has been curated by{" "}
          <Link
            className="clickLink"
            href="/p/luisa-houseworks"
            title={buildUrl("p/luisa-houseworks")}
          >
            luisa houseworks
          </Link>
          . it was started in 2018 by{" "}
          <Link className="clickLink" href="/p/niet" title={buildUrl("p/niet")}>
            syl niet
          </Link>
          , who also made its jingle. in each episode, we present about an hour
          of electronic music with the finest sounds from around the world and,
          of course, plenty of tracks produced by f:p people. subscribe via our{" "}
          <a
            className="clickLink"
            href={rssUrl}
            title={rssUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            rss feed
          </a>{" "}
          [copy the link into your podcast app], or tune in on these radio
          stations:
        </p>
        <p>
          {radioStations.map((station) => (
            <span key={station.url}>
              <a
                className="clickLink"
                href={station.url}
                title={station.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {station.name}
              </a>{" "}
              {station.info}
              <br />
            </span>
          ))}
        </p>
        <h2>contribute</h2>
        <p>
          the podcast raises the visibility of artists in our network, and we're
          open for contributions from members! not a member yet?{" "}
          <Link className="clickLink" href="/join" title={buildUrl("join")}>
            join us
          </Link>{" "}
          first. what we need from you:
        </p>
        <ul className={styles.contributeList}>
          <li>get to know the series by listening to a few episodes</li>
          <li>
            any format is welcome: deep dives, radio shows, live sets, or dj
            mixes
          </li>
          <li>
            a 58 min recording [wav, 44.1 khz, 16 bit], exact length for
            one-hour radio slots
          </li>
          <li>
            music by women, non-binary, transgender, or gender non-conforming
            artists, ideally from the f:p network
          </li>
          <li>
            a short spoken intro about yourself and introductions of the tracks
            or artists
          </li>
          <li>
            a photo on a plain dark background, a short bio with links, and a
            tracklist
          </li>
        </ul>
        <p>
          your episode is scheduled once we've received everything. when it's
          out, please share it and tag the podcast and female:pressure. for the
          full guidelines, write to{" "}
          <PublicEmail className="clickLink" {...EMAILS.podcast} />.
        </p>
        <h2>episodes</h2>
        {items.length === 0 ? (
          <div>no podcast episodes found.</div>
        ) : (
          <PodcastClient items={items} initialSearchTerm={term ?? ""} />
        )}
      </div>
    </>
  )
}

export default PodcastPage
