import Link from "next/link"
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
        <div className={style.eye}>
          <div className={style.eyeContainer}>
            <div className={`${style.circle} ${style.lightBlue}`}></div>
            <div
              className={`${style.circle} ${style.yellow} ${style.centerVertically}`}
            ></div>
            <div
              className={`${style.circle} ${style.green} ${style.centerVertically}`}
            ></div>
          </div>
        </div>
        <div className={`${style.eye} ${style.mirrored}`}>
          <div className={style.eyeContainer}>
            <div className={`${style.circle} ${style.lightBlue}`}></div>
            <div
              className={`${style.circle} ${style.yellow} ${style.centerVertically}`}
            ></div>
            <div
              className={`${style.circle} ${style.green} ${style.centerVertically}`}
            ></div>
          </div>
        </div>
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
