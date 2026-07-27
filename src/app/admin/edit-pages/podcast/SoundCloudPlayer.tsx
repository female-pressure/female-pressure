import {
  getPodcastEmbedSrc,
  isPodcastIframeHtml,
} from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudPlayer.module.scss"

type Props = {
  embed: string
  title?: string
}

const SoundCloudPlayer = ({ embed, title = "soundcloud player" }: Props) => {
  const src = getPodcastEmbedSrc(embed)

  if (!src) {
    return null
  }

  return (
    <div className={styles.player}>
      <iframe allow="autoplay; encrypted-media" src={src} title={title} />
    </div>
  )
}

export default SoundCloudPlayer
