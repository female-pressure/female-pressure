import type { Rule } from "../rule.ts"
import { byStatus } from "../judge.ts"

// oembed answers 404 for an embed url, so it is asked about the video instead
const embed = /^https?:\/\/(www\.)?youtube(-nocookie)?\.com\/embed\/([\w-]+)/

const rule: Rule = {
  medium: "youtube",
  checker: "api",
  order: 1,
  links: "youtube videos, playlists, short links and embeds",
  checks:
    "asks youtube's oEmbed service: 200 ok, 404 or 400 broken; an embed is asked as its video",
  // videos and playlists. channels are youtube-channel-status
  applies:
    /^https?:\/\/((www\.|m\.|music\.)?youtube\.com\/(watch\?(.*&)?v=|playlist\?(.*&)?list=)|youtu\.be\/[^/?#]+|(www\.)?youtube(-nocookie)?\.com\/embed\/[\w-]+)/,
  mayConclude: "both",
  request: (link) => {
    const id = embed.exec(link)?.[3]
    const target = id ? `https://www.youtube.com/watch?v=${id}` : link
    return {
      url:
        "https://www.youtube.com/oembed?format=json&url=" +
        encodeURIComponent(target),
    }
  },
  judge: (answer) => byStatus(answer.status),
  testLinks: {
    alive: "https://www.youtube.com/watch?v=a_dchu1i8cs",
    dead: "https://www.youtube.com/watch?v=fpprobe9x7q",
  },
}

export default rule
