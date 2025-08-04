import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"

import style from "./not-found.module.scss"
import ScrollToTopOnMount from "./components/shared/ScrollToTopOnMount"

export const metadata: Metadata = {
  title: "not found",
}

export default function NotFound() {
  return (
    <section className={style.notFoundPage}>
      <ScrollToTopOnMount />
      <div className={style.eyes}>
        <Image
          src="/images/2013-FACTS-dots-L.gif"
          width={300}
          height={300}
          alt="( o)"
          className={style.eye}
          unoptimized={true}
        />
        <Image
          src="/images/2013-FACTS-dots-R.gif"
          width={300}
          height={300}
          alt="(o )"
          className={style.eye}
          unoptimized={true}
        />
      </div>
      <div className={style.center}>
        sorry, we can{"'"}t find the requested page
      </div>
      <div className={style.center}>
        <Link href="/" className={style.link}>
          back to home
        </Link>
      </div>
    </section>
  )
}
