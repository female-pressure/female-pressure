import Link from "next/link"

type Artist = { name: string; href: string }

const ArtistLink = ({ name, href }: Artist) =>
  href ? (
    <Link
      className="clickLink"
      href={href as never}
      target="_blank"
      rel="noopener noreferrer"
    >
      {name}
    </Link>
  ) : (
    <>{name}</>
  )

export default ArtistLink
export type { Artist }
