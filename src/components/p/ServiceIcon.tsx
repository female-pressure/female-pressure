"use client"

import { memo } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"

// the svgs in public/icons. a mask cannot tell that its image is missing, so an
// unknown service falls back to web here. temporary, until the names come from
// media_catalog
const icons = new Set([
  "bandcamp",
  "beatport",
  "blogspot",
  "bluesky",
  "buymusic.club",
  "currents.fm",
  "discogs",
  "facebook",
  "flickr",
  "github",
  "hearthis",
  "instagram",
  "linkedin",
  "linktree",
  "mixcloud",
  "myspace",
  "ra",
  "reddit",
  "residentadvisor",
  "resonate.is",
  "soundcloud",
  "spotify",
  "tiktok",
  "tumblr",
  "twitch",
  "vimeo",
  "web",
  "wordpress",
  "x",
  "youtube",
])

type Props = {
  service?: string
  size?: number
  color?: string
}

const ServiceIcon = memo(function ServiceIcon({
  service,
  size = 20,
  color = "var(--fp-accent-text, var(--fp-teal))",
}: Props) {
  const iconName = service && icons.has(service) ? service : "web"

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: size,
        minHeight: size,
      }}
    >
      <MaskedIcon
        src={`/icons/${iconName}.svg`}
        alt={`${iconName} icon`}
        size={size}
        color={color}
      />
    </div>
  )
})

ServiceIcon.displayName = "ServiceIcon"

export default ServiceIcon
