import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudPlayer.module.scss"

type Props = {
  embed: string
  title?: string
}

/*
 * The admin preview is gated like every public embed, so an admin's own ip does
 * not reach soundcloud just by opening the form. Nothing else in this flow does:
 * the oembed lookup and the cover download both run server-side, in
 * api/admin/podcast/fetch, so gating here costs one click and nothing more.
 *
 * Consent is per provider and per tab, so an admin who has already loaded a
 * player on the public podcast page will not be asked again here.
 */
const SoundCloudPlayer = ({ embed, title = "soundcloud player" }: Props) => (
  <EmbedConsentPlayer
    provider="soundcloud"
    src={getPodcastEmbedSrc(embed)}
    title={title}
    className={styles.player}
    allow="autoplay; encrypted-media"
  />
)

export default SoundCloudPlayer
