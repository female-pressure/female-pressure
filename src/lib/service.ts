import { e164Regex } from "./zod"

const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const webLinkRegex =
  /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/

const determineContactType = (
  contact: string
): { email: string | null; web_link: string | null; phone: string | null } => {
  if (emailRegex.test(contact)) {
    return { email: contact, web_link: null, phone: null }
  }
  if (e164Regex.test(contact)) {
    return { email: null, web_link: null, phone: contact }
  }
  if (webLinkRegex.test(contact)) {
    return { email: null, web_link: contact, phone: null }
  }
  return { email: null, web_link: contact, phone: null }
}

const detectServiceFromUrl = (url: string): string => {
  const urlLower = url.toLowerCase()
  switch (true) {
    case urlLower.includes("soundcloud.com"):
      return "soundcloud"
    case urlLower.includes("bandcamp.com"):
      return "bandcamp"
    case urlLower.includes("spotify.com"):
      return "spotify"
    case urlLower.includes("youtube.com") || urlLower.includes("youtu.be"):
      return "youtube"
    case urlLower.includes("facebook.com"):
      return "facebook"
    case urlLower.includes("instagram.com"):
      return "instagram"
    case urlLower.includes("twitter.com") || urlLower.includes("x.com"):
      return "x"
    case urlLower.includes("tiktok.com"):
      return "tiktok"
    case urlLower.includes("linkedin.com"):
      return "linkedin"
    case urlLower.includes("github.com"):
      return "github"
    case urlLower.includes("vimeo.com"):
      return "vimeo"
    case urlLower.includes("mixcloud.com"):
      return "mixcloud"
    case urlLower.includes("discogs.com"):
      return "discogs"
    case urlLower.includes("beatport.com"):
      return "beatport"
    case urlLower.includes("resonate.is"):
      return "resonate.is"
    case urlLower.includes("hearthis.at"):
      return "hearthis"
    case urlLower.includes("myspace.com"):
      return "myspace"
    case urlLower.includes("tumblr.com"):
      return "tumblr"
    case urlLower.includes("twitch.tv"):
      return "twitch"
    case urlLower.includes("reddit.com"):
      return "reddit"
    case urlLower.includes("flickr.com"):
      return "flickr"
    case urlLower.includes("wordpress.com"):
      return "wordpress"
    case urlLower.includes("blogspot.com"):
      return "blogspot"
    case urlLower.includes("paper.li"):
      return "paper.li"
    case urlLower.includes("linktree.com"):
      return "linktree"
    case urlLower.includes("buymusic.club"):
      return "buymusic.club"
    case urlLower.includes("currents.fm"):
      return "currents.fm"
    case urlLower.includes("residentadvisor.net"):
      return "residentadvisor"
    case urlLower.includes("ra.co"):
      return "ra"
    default:
      return "web"
  }
}

export { determineContactType, detectServiceFromUrl }
