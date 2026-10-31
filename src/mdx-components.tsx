import Link from "next/link"
import type { Route } from "next"
import type { MDXComponents } from "mdx/types"

const components: MDXComponents = {
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link className="clickLink" href={href as Route}>
        {children}
      </Link>
    ) : (
      <a
        className="clickLink"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
}

export function useMDXComponents(): MDXComponents {
  return components
}
