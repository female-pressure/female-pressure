import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"
import { ownAssetSrc } from "@/lib/app"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudPlayer.module.scss"

type Props = {
  embed: string
  title?: string
  /* assets path, or null when the episode has no stored cover yet */
  cover?: string | null
}

const PODCAST_PLACEHOLDER = "images/project-logos/2018-podcast.svg"

/*
 * The admin preview is gated like every public embed, so an admin's own ip does
 * not reach soundcloud just by opening the form. The oembed lookup runs
 * server-side in api/admin/podcast/fetch; the cover is downloaded later, on
 * save, and only the stored assets file is shown here. A fetched-but-unsaved
 * thumbnail never becomes an img src.
 *
 * Consent is per provider and per tab, so an admin who has already loaded a
 * player on the public podcast page will not be asked again here.
 */
const SoundCloudPlayer = ({
  embed,
  title = "soundcloud player",
  cover,
}: Props) => (
  <EmbedConsentPlayer
    provider="soundcloud"
    src={getPodcastEmbedSrc(embed)}
    title={title}
    className={styles.player}
    allow="autoplay; encrypted-media"
    cover={ownAssetSrc(cover || PODCAST_PLACEHOLDER)}
    coverAlt=""
  />
)

export default SoundCloudPlayer
