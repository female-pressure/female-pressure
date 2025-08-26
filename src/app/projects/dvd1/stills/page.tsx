import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../../global.scss"
import "./stills.scss"
import Image from "next/image"
import Link from "next/link"

import { Metadata } from "next"

export const metadata: Metadata = {
  title: "dvd1",
}

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <h1>selected dvd1 stills</h1>

        <p>
          <span>
            to download stills in print quality please click on the images
          </span>
        </p>

        <table>
          <tbody>
            <tr>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/06_ridinmix_jade.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/06_ridinmix_jade_kl.jpg"
                    alt="jade"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/08_ridin_vj_azz.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/08_ridin_vj_azz_kl.jpg"
                    alt="vj azz"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <span>jade</span> - video for track 06: irradiation - ridin'
                <br />
                <br />
                <br />
              </td>
              <td align="center">
                <span>vj azz</span> - video for track 08: irradiation - ridin' /
                Electric Indigo Remix
                <br />
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/09_darkanimals_ccc.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/09_darkanimals_ccc_kl.jpg"
                    alt="c++"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/15_mindout_ni_laura.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/15_mindout_ni_laura_kl.jpg"
                    alt="Ni &amp; boesebertha"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <span>c++</span> - video for track 09: Chra - Dark Animals
                <br />
                <br />
                <br />
              </td>
              <td align="center">
                <span>Ni & boesebertha</span> - video for track 14: Chez Debs -
                Mind Out!
                <br />
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/19_darkling_novemba.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/19_darkling_novemba_kl.jpg"
                    alt="Nowemba"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/20_elektrabregenz.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/20_elektrabregenz_kl.jpg"
                    alt="Elektra Bregenz"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <span>Nowemba</span> - video for track 19: Clara Moto - Darkling
                <br />
                <br />
                <br />
              </td>
              <td align="center">
                <span>Elektra Bregenz</span> - video for track 20: Zo&euml;Xenia
                - Don't...
                <br />
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/21_foreshadows_ellae.jpg"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/21_foreshadows_ellae_kl.jpg"
                    alt="Ella Esque"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/collage.pdf"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/collage_kl.jpg"
                    alt="collage"
                    height="400"
                    width="500"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <span>Ella Esque</span> - video for track 21: DJ Da Cut -
                Foreshadows
                <br />
                <br />
                <br />
              </td>
              <td align="center">
                <span>collage of all videos</span> - by Electric Indigo
                <br />
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td align="center">
                <a
                  className="imageStills"
                  href="/images/stills/dvd_cover_big.png"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    src="/images/stills/dvd_cover_kl.png"
                    alt="dvd cover"
                    height="402"
                    width="300"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td align="center">
                <span>dvd cover</span> - by Beate Schachinger /{" "}
                <Link href="http://www.visualaffairs.at/" target="_blank">
                  visual affairs
                </Link>
                <br />
                <br />
                <br />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
