export default interface Track {
  n: string
  artist: string
  artistHref: string
  // second artist of a collab
  artist2?: string
  artist2Href?: string
  feat?: string
  featHref?: string
  // shown before the featured artist's link
  featPrefix?: string
  title: string
  // omit `audio` to render the track without a player
  audio?: string
}
