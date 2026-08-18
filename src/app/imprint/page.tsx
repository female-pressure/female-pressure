import React from "react"
import Link from "next/link"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"

export const metadata: Metadata = GenerateMetaData({
  title: "imprint",
  description: "the female:pressure imprint",
})

const Imprint: React.FC = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <h1>imprint</h1>
        <section>
          <h3>media owner and person responsible for content</h3>
          <p>susanne kirchmayr, vienna, austria.</p>
        </section>

        <section>
          <h3>contact</h3>
          <p>
            <PublicEmail className="clickLink" {...EMAILS.info} />
          </p>
        </section>

        <section>
          <h3>what this website is for</h3>
          <p>
            female:pressure is a non-commercial, grass-roots, transnational
            network and database of women, transgender, transfeminine,
            transmasculine, intersex, genderqueer, gender nonconforming,
            a-gender and non-binary people operating in electronic music, sound
            practice, and the digital arts. the website makes their work visible
            and searchable, and documents the network’s own projects and
            history.
          </p>
        </section>

        <section>
          <h3>basic direction</h3>
          <p>
            this website is independent and non-commercial. it exists to raise
            the visibility of its members and to support equality and diversity
            in electronic music and the digital arts.
          </p>
        </section>

        <section>
          <h3>personal data</h3>
          <p>
            how we handle personal data is set out in the{" "}
            <Link scroll href="/gdpr" className="clickLink">
              GDPR privacy notice
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  )
}

export default Imprint
