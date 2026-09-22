import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"
import { ownAssetSrc, PODCAST_COVER_PLACEHOLDER } from "@/lib/app"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudPlayer.module.scss"

type Props = {
  embed: string
  title?: string
  /* assets path, or null when the episode has no stored cover yet */
  cover?: string | null
}

/*
 * The admin preview is gated like every public embed, so opening the form does
 * not send an admin's ip to soundcloud. The oembed lookup runs server-side and
 * the cover is downloaded on save, so only the stored assets file is shown
 * here — a fetched but unsaved thumbnail never becomes an img src.
 *
 * Consent is per provider and per tab, so an admin who loaded a player on the
 * public podcast page is not asked again.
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
    cover={ownAssetSrc(cover || PODCAST_COVER_PLACEHOLDER)}
    coverAlt=""
  />
)

export default SoundCloudPlayer
