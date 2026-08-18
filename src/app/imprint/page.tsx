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
        <h1>imprint / legal notice</h1>
        <section>
          <h4>disclosure pursuant to § 25 medieng</h4>
        </section>
        <section>
          <h3>media owner</h3>
          <div>susanne kirchmayr</div>
        </section>

        <section>
          <h3>place of residence</h3>
          <div>vienna, austria</div>
        </section>

        <section>
          <h3>contact</h3>
          <div>
            <PublicEmail className="clickLink" {...EMAILS.info} />
          </div>
        </section>

        <section>
          <h3>website purpose</h3>
          <div>
            female:pressure is a non-commercial, independent, grass-roots,
            transnational network and database for women and marginalized
            genders in electronic music, sound practice, and the digital arts.
            the website exists to raise the visibility of its members and to
            support equality and diversity in electronic music and the digital
            arts. It also documents the network’s own projects and history.
          </div>
        </section>

        <section>
          <h3>personal data</h3>
          <div>
            how we handle personal data is set out in the{" "}
            <Link scroll href="/gdpr" className="clickLink">
              GDPR privacy notice
            </Link>
            .
          </div>
        </section>

        <section>
          <h3>
            reservation of rights regarding AI training & text and data mining
            [TDM]
          </h3>
          <div>
            female:pressure explicitly reserves its rights regarding text and
            data mining in accordance with article 4[3] of the EU Copyright
            Directive [Directive [EU] 2019/790] and § 42h of the Austrian
            Copyright Act [UrhG]. automated data extraction [scraping],
            harvesting, or harvesting of personal profiles, names, or contact
            data for the purpose of training machine learning models, artificial
            intelligence tools, or commercial databases is strictly prohibited
            without explicit written permission.
          </div>
        </section>
      </div>
    </>
  )
}

export default Imprint
