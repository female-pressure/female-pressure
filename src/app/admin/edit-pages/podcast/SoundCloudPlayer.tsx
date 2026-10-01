import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"
import { ownAssetSrc, PODCAST_COVER_PLACEHOLDER } from "@/lib/app"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudPlayer.module.scss"

type Props = {
  embed: string
  title?: string
  cover?: string | null
  // an unsaved cover via our preview route; wins over `cover`
  coverSrc?: string
}

// gated like every public embed, so opening the form sends no admin ip to
// soundcloud; an unsaved cover comes through our preview route for the same
// reason. consent is per provider and tab, so it carries over from public pages
const SoundCloudPlayer = ({
  embed,
  title = "soundcloud player",
  cover,
  coverSrc,
}: Props) => {
  const episodeCover = coverSrc ?? ownAssetSrc(cover)
  return (
    <EmbedConsentPlayer
      provider="soundcloud"
      src={getPodcastEmbedSrc(embed)}
      title={title}
      className={styles.player}
      allow="autoplay; encrypted-media"
      cover={episodeCover ?? ownAssetSrc(PODCAST_COVER_PLACEHOLDER)}
      coverIsPlaceholder={!episodeCover}
      coverAlt=""
    />
  )
}

export default SoundCloudPlayer
