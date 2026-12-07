import Image from "next/image"
import Link from "next/link"
import { buildAssetUrl, buildUrl } from "@/lib/app"
import { EMAILS } from "@/lib/publicEmail"
import PublicEmail from "@/components/shared/PublicEmail"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "podcast guidelines",
  description:
    "guidelines for contributing an episode to the female:pressure podcast series.",
})

const stores = [
  { name: "bleep", url: "https://bleep.com" },
  { name: "boomkat", url: "https://boomkat.com" },
  { name: "hard wax", url: "https://hardwax.com" },
  { name: "decks", url: "https://www.decks.de/" },
]

const ExternalLink = ({ name, url }: { name: string; url: string }) => (
  <a
    className="clickLink"
    href={url}
    title={url}
    target="_blank"
    rel="noopener noreferrer"
  >
    {name}
  </a>
)

const PodcastGuidelinesPage = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>podcast guidelines</h1>
        <Link href="/projects/podcast" title={buildUrl("projects/podcast")}>
          <Image
            src={buildAssetUrl("images/project-logos/2018-podcast.svg")}
            unoptimized={true}
            alt="female:pressure podcast logo"
            width={100}
            height={100}
            className="logoImage"
            priority
          />
        </Link>
      </div>
      <div className="contentWidth">
        <section>
          <h2>about the series</h2>
          <p>
            the podcast raises the visibility of female:pressure members, so
            contributors are part of the network, too. not a member yet? please{" "}
            <Link className="clickLink" href="/join" title={buildUrl("join")}>
              join
            </Link>{" "}
            first.
          </p>
        </section>
        <section>
          <h2>before you start</h2>
          <p>
            listen to a few{" "}
            <Link
              className="clickLink"
              href="/projects/podcast"
              title={buildUrl("projects/podcast")}
            >
              episodes
            </Link>{" "}
            to get to know the series.
          </p>
        </section>
        <section>
          <h2>format</h2>
          <p>
            your episode can take different forms: a deep dive into a genre,
            scene, label, or era, a radio show with tracks and moderation in
            between, a recorded live set, or a dj mix. we especially welcome
            episodes that explore a niche or a personal perspective.
          </p>
        </section>
        <section>
          <h2>audio</h2>
          <p>
            58 min [exact length for one-hour radio slots], wav, 44.1 khz, 16
            bit
          </p>
        </section>
        <section>
          <h2>music</h2>
          <ul>
            <li>
              your episode must include some music by women, non-binary,
              transgender, or gender non-conforming artists, ideally from the
              female:pressure network.
            </li>
            <li>
              to find music, search the{" "}
              <Link
                className="clickLink"
                href="/search"
                title={buildUrl("search")}
              >
                female:pressure database
              </Link>{" "}
              by name or genre. most profiles link to the artists' websites and
              social media.
            </li>
            <li>
              many artists sell their music directly on{" "}
              <ExternalLink name="bandcamp" url="https://bandcamp.com" /> and{" "}
              <ExternalLink name="subvert" url="https://www.subvert.fm" /> or in
              stores like{" "}
              {stores.map((store) => (
                <span key={store.url}>
                  <ExternalLink {...store} />,{" "}
                </span>
              ))}
              and{" "}
              <ExternalLink name="beatport" url="https://www.beatport.com" />.
            </li>
            <li>
              you can also ask the female:pressure mailing list for music.
            </li>
            <li>music by artists who aren't in the database is welcome too.</li>
            <li>
              if you can't include any music by women, non-binary, transgender,
              or gender non-conforming artists, this series isn't the right
              platform for your recording. please let us know in advance at{" "}
              <PublicEmail className="clickLink" {...EMAILS.podcast} />.
            </li>
          </ul>
        </section>
        <section>
          <h2>voice recording</h2>
          <ul>
            <li>
              a short introduction of yourself, around 15 seconds: "hi, i'm …"
            </li>
            <li>
              an introduction of the tracks, one by one or in groups. if that's
              difficult, at least name the artists: "in this episode, you'll
              hear music by A, B, and C."
            </li>
          </ul>
        </section>
        <section>
          <h2>photo</h2>
          <p>
            a photo of you for the cover, on a plain background, ideally black
            or dark.
          </p>
        </section>
        <section>
          <h2>bio</h2>
          <p>
            a short text about yourself, up to 150 words, and links to your
            website, soundcloud, or social media.
          </p>
        </section>
        <section>
          <h2>tracklist</h2>
          <p>artist name - track title, and if possible label.</p>
        </section>
        <section>
          <h2>sending</h2>
          <p>
            send your files with a file transfer service, for example{" "}
            <ExternalLink
              name="swisstransfer"
              url="https://www.swisstransfer.com"
            />
            , to <PublicEmail className="clickLink" {...EMAILS.podcast} />.
          </p>
        </section>
        <section>
          <h2>scheduling</h2>
          <p>your episode is scheduled once we've received everything.</p>
        </section>
        <section>
          <h2>sharing</h2>
          <p>
            when your episode is out, please share it and tag the podcast and
            female:pressure.
          </p>
        </section>
      </div>
    </>
  )
}

export default PodcastGuidelinesPage
