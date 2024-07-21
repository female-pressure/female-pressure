import Link from "next/link"

export default function NotFound() {
  return (
    <div>
      <h1>404 error – page not found</h1>
      <div>
        <Link href="/">go to startpage</Link>
      </div>
    </div>
  )
}
