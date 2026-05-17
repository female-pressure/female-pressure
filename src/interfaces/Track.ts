export default interface Track {
  n: string
  artist: string
  artistHref: string
  // optional second artist (for collabs like "Ravissa & Dunja")
  artist2?: string
  artist2Href?: string
  // optional featured artist (for "June feat. Suetoyou")
  feat?: string
  featHref?: string
  // optional prefix shown before the featured artist's link (e.g. "feat.")
  featPrefix?: string
  title: string
  // omit `audio` to render the track without a player
  audio?: string
}
