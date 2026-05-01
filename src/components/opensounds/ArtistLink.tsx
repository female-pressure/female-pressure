import Link from "next/link"

type Artist = { name: string; href: string; title?: string }

const ArtistLink = ({ name, href, title }: Artist) =>
  href ? (
    <Link
      className="clickLink"
      href={href as never}
      target="_blank"
      rel="noopener noreferrer"
      title={title ?? href}
    >
      {name}
    </Link>
  ) : (
    <>{name}</>
  )

export default ArtistLink
export type { Artist }
