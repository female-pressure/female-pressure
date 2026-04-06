import { connection } from "next/server"
import Image from "next/image"
import { podcastItems } from "@/db/models/podcastModel"
import PodcastClient from "./PodcastClient"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "podcast",
  description:
    "female:pressure podcast series — listen to mixes by artists from our network.",
})

const radioStations = [
  {
    name: "FLUIDO ROSA Resonancias",
    info: "[rtve, spain]",
    url: "https://www.rtve.es/play/audios/resonancias/",
  },
  {
    name: "MINERVA RADIO",
    info: "[argentina]",
    url: "https://lnk.bio/minerva.radio",
  },
  {
    name: "PARANOISE RADIO",
    info: "[greece]",
    url: "https://www.paranoiseradio.com/",
  },
  {
    name: "RADIO CAMPUS PARIS",
    info: "[france]",
    url: "https://www.radiocampusparis.org/emission/lv7-femalepressure",
  },
  {
    name: "RADIO CÓSMICA LIBRE",
    info: "[mexico, first monday of every month]",
    url: "https://radiocosmicalibre.org/",
  },
  {
    name: "RESONANCE EXTRA",
    info: "[great britain]",
    url: "http://extra.resonance.fm/series/female-pressure",
  },
  {
    name: "WAVE FARM / WGXC",
    info: "[united states]",
    url: "https://wavefarm.org/radio/wgxc/schedule/vzb914",
  },
]

const rssUrl =
  "http://feeds.soundcloud.com/users/soundcloud:users:150116122/sounds.rss"

const PodcastPage = async () => {
  await connection()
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
            src="/project-logos/2018-podcast.svg"
            alt="female:pressure podcast logo"
            width={100}
            height={100}
            className="logoImage"
          />
        </a>
      </div>
      <h2>intro</h2>
      <p>
        welcome to the female:pressure podcast, where you&apos;ll periodically
        hear music presented by members of our community since 2018. around an
        hour of electronic music showcasing the most stunning sounds from around
        the world and, of course, plenty of tracks produced by f:p people!
        subscribe via our{" "}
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
      <div>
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
      </div>
      <h2>episodes</h2>
      {items.length === 0 ? (
        <div>no podcast episodes found.</div>
      ) : (
        <PodcastClient items={items} />
      )}
    </>
  )
}

export default PodcastPage
