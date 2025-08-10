import { e164Regex } from "./zod"

const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const webLinkRegex =
  /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/

const determineContactType = ({
  contact,
}: {
  contact: string
}): { email: string | null; web_link: string | null; phone: string | null } => {
  if (emailRegex.test(contact)) {
    return { email: contact, web_link: null, phone: null }
  }
  if (webLinkRegex.test(contact)) {
    return { email: null, web_link: contact, phone: null }
  }
  if (e164Regex.test(contact)) {
    return { email: null, web_link: null, phone: contact }
  }
  return { email: null, web_link: null, phone: null }
}

const detectServiceFromUrl = (url: string): string => {
  const urlLower = url.toLowerCase()
  if (urlLower.includes("soundcloud.com")) return "soundcloud"
  if (urlLower.includes("bandcamp.com")) return "bandcamp"
  if (urlLower.includes("spotify.com")) return "spotify"
  if (urlLower.includes("youtube.com") || urlLower.includes("youtu.be"))
    return "youtube"
  if (urlLower.includes("facebook.com")) return "facebook"
  if (urlLower.includes("instagram.com")) return "instagram"
  if (urlLower.includes("twitter.com") || urlLower.includes("x.com")) return "x"
  if (urlLower.includes("tiktok.com")) return "tiktok"
  if (urlLower.includes("linkedin.com")) return "linkedin"
  if (urlLower.includes("github.com")) return "github"
  if (urlLower.includes("vimeo.com")) return "vimeo"
  if (urlLower.includes("mixcloud.com")) return "mixcloud"
  if (urlLower.includes("discogs.com")) return "discogs"
  if (urlLower.includes("beatport.com")) return "beatport"
  if (urlLower.includes("resonate.is")) return "resonate.is"
  if (urlLower.includes("hearthis.at")) return "hearthis"
  if (urlLower.includes("myspace.com")) return "myspace"
  if (urlLower.includes("tumblr.com")) return "tumblr"
  if (urlLower.includes("twitch.tv")) return "twitch"
  if (urlLower.includes("reddit.com")) return "reddit"
  if (urlLower.includes("flickr.com")) return "flickr"
  if (urlLower.includes("wordpress.com")) return "wordpress"
  if (urlLower.includes("blogspot.com")) return "blogspot"
  if (urlLower.includes("paper.li")) return "paper.li"
  if (urlLower.includes("linktree.com")) return "linktree"
  if (urlLower.includes("buymusic.club")) return "buymusic.club"
  if (urlLower.includes("currents.fm")) return "currents.fm"
  if (urlLower.includes("residentadvisor.net")) return "residentadvisor"
  if (urlLower.includes("ra.co")) return "ra"
  return "web"
}

export { determineContactType, detectServiceFromUrl }
