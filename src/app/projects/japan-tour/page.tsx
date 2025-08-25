import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../global.scss"
import "./japan.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "japan",
}

export default () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <p>
          <Image
            unoptimized={true}
            className="imageStyleSet"
            src="/images/japan/2009-japan.svg"
            width="200"
            height="278"
            alt="mascot"
          />
        </p>
        <h1>japan tour 2009</h1>

        <table>
          <tbody>
            <tr>
              <td>
                <span className="colorStyleJapan">oct. 23</span>
              </td>
              <td>
                <span className="colorStyleJapan">osaka</span>
              </td>
              <td>akaso</td>
            </tr>

            <tr>
              <td>
                <span className="colorStyleJapan">oct. 24</span>
              </td>
              <td>
                <span className="colorStyleJapan">tokyo</span>
              </td>
              <td>amate-raxi</td>
            </tr>
            <tr>
              <td>
                <span className="colorStyleJapan">oct. 31</span>
              </td>
              <td>
                <span className="colorStyleJapan">naha city</span>
              </td>
              <td>nekketsu shakojo</td>
            </tr>
          </tbody>
        </table>
        <br />
        <Image
          unoptimized={true}
          className="imageStyleSet"
          src="/images/japan/ad_japan.gif"
          width="717"
          height="244"
          alt="ad japan"
        />
      </section>
      <section>
        <br />

        <table>
          <tbody>
            <tr>
              <td>
                <br />{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/r_c++indigoirradiationjadeK.jpg"
                    width="141"
                    height="94"
                    alt="dresses"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_indigoKL.jpg"
                    width="125"
                    height="94"
                    alt="indigo"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/j_c++_jadeKL.jpg"
                    width="125"
                    height="94"
                    alt="jade, c++"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_miekoKL.jpg"
                    width="141"
                    height="94"
                    alt="mieko"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_mieko_irradiation_indigoK.jpg"
                    width="125"
                    height="94"
                    alt="mieko"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_live2KL.jpg"
                    width="141"
                    height="94"
                    alt="live"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_mayuriKL.jpg"
                    width="141"
                    height="94"
                    alt="mayuri"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_haruka_etsuKL.jpg"
                    width="125"
                    height="94"
                    alt="haruka, etsu"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_etsuworkKL.jpg"
                    width="125"
                    height="94"
                    alt="etsu"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_etsuKL.jpg"
                    width="62"
                    height="94"
                    alt="etsu"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/d_harukaKL.jpg"
                    width="125"
                    height="94"
                    alt="sakota haruka"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/j_tokyometroKL.jpg"
                    width="125"
                    height="94"
                    alt="tokyo"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_tokiovonobenKL.jpg"
                    width="125"
                    height="94"
                    alt="tokyo"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/j_beachKL.jpg"
                    width="125"
                    height="94"
                    alt="mayuri, irradiation"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/p_calvin_indigoKL.jpg"
                    width="125"
                    height="94"
                    alt="calvin, indigo"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/m_beachKL.jpg"
                    width="125"
                    height="94"
                    alt="jade, c++"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/s_musubiyaKL.jpg"
                    width="125"
                    height="94"
                    alt="musubiya"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_aufbaunahaKL.jpg"
                    width="125"
                    height="94"
                    alt="nekketsu"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_visualnaha1KL.jpg"
                    width="125"
                    height="94"
                    alt="visual art"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_visualnaha2KL.jpg"
                    width="125"
                    height="94"
                    alt="visual art"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/c_visualnaha3KL.jpg"
                    width="125"
                    height="94"
                    alt="visual art"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/s_gapingfishKL.jpg"
                    width="125"
                    height="94"
                    alt="fish"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/s_suavefishKL.jpg"
                    width="125"
                    height="94"
                    alt="fish"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/s_picklesKL.jpg"
                    width="125"
                    height="94"
                    alt="pickles"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/p_dinnerKL.jpg"
                    width="125"
                    height="94"
                    alt="dinner"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="/projects/japan-tour/tourgallery"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/s_cablesKL.jpg"
                    width="62"
                    height="94"
                    alt="to narita"
                  />
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
        <br />
        <br />

        <table width="100%">
          <tbody>
            <tr>
              <td>
                <span>
                  line-up october 23, osaka @{" "}
                  <Link
                    className="clickLink"
                    href="https://www.instagram.com/explore/locations/410352197/japan/osaka/club-akaso/"
                    target="_blank"
                  >
                    akaso
                  </Link>
                </span>
              </td>
            </tr>

            <tr>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.indigo-inc.at/"
                  target="_blank"
                >
                  electric indigo
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/irradiationtemp"
                  target="_blank"
                >
                  irradiation
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.cccggg.net/"
                  target="_blank"
                >
                  c++
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.jade-enterprises.at/"
                  target="_blank"
                >
                  jade
                </Link>{" "}
                - live a/v show [vienna]
                <br />
                electric indigo - dj [vienna]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ra.co/dj/mayuri"
                  target="_blank"
                >
                  mayuri
                </Link>{" "}
                - dj [tokyo]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://www.residentadvisor.net/dj/yuriogusi/biography"
                  target="_blank"
                >
                  yuri ogusi
                </Link>{" "}
                - dj [osaka]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="http://www.myspace.com/ree_k"
                  target="_blank"
                >
                  ree.k
                </Link>{" "}
                - dj [tokyo]
                <br />
                ya&Delta;ma - dj [osaka]
                <br />
                jade - visual art [vienna]
                <br />
                c++ - visual art [vienna]
                <br />
                <br />
                <br />
              </td>

              <td></td>

              <td align="right" className="textStyleJapan">
                {" "}
                <a
                  className="clickLink"
                  href="/images/japan/osaka_front.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/osaka_frontKL.jpg"
                    width="120"
                    height="85"
                    alt="flyer front"
                  />
                </a>{" "}
                <a
                  className="clickLink"
                  href="/images/japan/osaka_back.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/osaka_backKL.jpg"
                    width="120"
                    height="85"
                    alt="flyer back"
                  />
                </a>
              </td>
            </tr>

            <tr>
              <td>
                <span>
                  line-up october 24, tokyo @{" "}
                  <Link
                    className="clickLink"
                    href="http://www.amrax.jp/"
                    target="_blank"
                  >
                    amate-raxi
                  </Link>
                </span>
                <br />
                open: 23:00 - 06:00, admission: 2000 yen
                <br />
              </td>
            </tr>

            <tr>
              <td>
                <span className="floorStyleJapan">main floor:</span>
                <br />{" "}
                <Link
                  className="clickLink"
                  href="http://www.indigo-inc.at/"
                  target="_blank"
                >
                  electric indigo
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/irradiationtemp"
                  target="_blank"
                >
                  irradiation
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.cccggg.net/"
                  target="_blank"
                >
                  c++
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.jade-enterprises.at/"
                  target="_blank"
                >
                  jade
                </Link>{" "}
                - live a/v show [vienna]
                <br />
                electric indigo - dj [vienna]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ra.co/dj/mayuri"
                  target="_blank"
                >
                  mayuri
                </Link>{" "}
                - dj [tokyo]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ra.co/dj/miekosuzuki"
                  target="_blank"
                >
                  mieko
                </Link>{" "}
                - dj [berlin / tokyo]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="http://www.sakotaharuka.com/"
                  target="_blank"
                >
                  sakota haruka
                </Link>{" "}
                - vj [tokyo]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ar.pinterest.com/etsulab"
                  target="_blank"
                >
                  etsu
                </Link>{" "}
                - vj [tokyo]
                <br />
                <br />
                <br />
              </td>

              <td className="textStyleJapan">
                <span className="floorStyleJapan">2nd floor:</span>
                <br />
                irradiation - dj [vienna]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="http://www.ele-king.net/chart/dj/kaori/"
                  target="_blank"
                >
                  kaori a.k.a. lady something different
                </Link>{" "}
                - dj [tokyo]
                <br />
                killy - dj [datura, tokyo]
                <br />
                kyoko - dj [datura, tokyo]
                <br />
                nanae - dj [datura, tokyo]
              </td>

              <td align="right" className="textStyleJapan">
                {" "}
                <a
                  className="clickLink"
                  href="/images/japan/tokyo_front.gif"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/tokyo_front_kl.gif"
                    width="120"
                    height="85"
                    alt="flyer front"
                  />
                </a>{" "}
                <a
                  className="clickLink"
                  href="/images/japan/tokyo_back.gif"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/tokyo_back_kl.gif"
                    width="120"
                    height="85"
                    alt="flyer back"
                  />
                </a>
              </td>
            </tr>

            <tr>
              <td>
                <span>
                  line-up october 31, naha @{" "}
                  <Link
                    className="clickLink"
                    href="http://nekke2.ti-da.net/d2009-10.html"
                    target="_blank"
                  >
                    nekketsu shakojo
                  </Link>
                </span>
              </td>
            </tr>

            <tr>
              <td>
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.indigo-inc.at/"
                  target="_blank"
                >
                  electric indigo
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/irradiationtemp"
                  target="_blank"
                >
                  irradiation
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.cccggg.net/"
                  target="_blank"
                >
                  c++
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.jade-enterprises.at/"
                  target="_blank"
                >
                  jade
                </Link>{" "}
                - live a/v show [vienna]
                <br />
                electric indigo - dj [vienna]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ra.co/dj/mayuri"
                  target="_blank"
                >
                  mayuri
                </Link>{" "}
                - dj [tokyo]
                <br />{" "}
                <Link
                  className="clickLink"
                  href="https://ra.co/dj/miekosuzuki"
                  target="_blank"
                >
                  mieko
                </Link>{" "}
                - dj [berlin / tokyo]
                <br />
                alaki - dj [naha]
                <br />
                jade - visual art [vienna]
                <br />
                c++ - visual art [vienna]
                <br />
                <br />
              </td>

              <td></td>

              <td align="right" className="textStyleJapan">
                {" "}
                <a
                  className="clickLink"
                  href="/images/japan/naha_front.gif"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/naha_frontKL.jpg"
                    width="85"
                    height="85"
                    alt="flyer front"
                  />
                </a>{" "}
                <a
                  className="clickLink"
                  href="/images/japan/naha_back.gif"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/naha_backKL.jpg"
                    width="85"
                    height="85"
                    alt="flyer back"
                  />
                </a>
              </td>
            </tr>
          </tbody>
        </table>

        <p className="text1StyleJapan">
          when celebrating the 10th anniversary of our international network of
          women in electronic music we came up with the idea to reflect the
          global character of female:pressure through a concert tour in japan.
          at this tour we want to emphasize not only the music but also the
          visual components of club culture. our goal is to present
          female:pressure and the platform's background within the
          &quot;japan-austria 2009&quot; year. originating in vienna, austria,
          female:pressure intends to further develop networking with asian djs,
          musicians and visual artists. this undertaking demonstrates the
          viability of contemporary cooperation crossing national and
          continental borders.
        </p>

        <p>
          in collaboration with{" "}
          <Link
            className="clickLink"
            href="http://www.metamo.info/"
            target="_blank"
          >
            mayuri akama
          </Link>
          . funded by{" "}
          <Link
            className="clickLink"
            href="http://www.stadtimpuls.at/"
            target="_blank"
          >
            verein stadtimpuls wien
          </Link>
          .
        </p>
        <p>
          mascot design by{" "}
          <Link
            className="clickLink"
            href="https://de-bug.de/mag/author/waldt/"
            target="_blank"
          >
            anton waldt
          </Link>
          ,{" "}
          <Link
            className="clickLink"
            href="http://de-bug.de/mag/7150.html"
            target="_blank"
          >
            de:bug
          </Link>{" "}
          ad by irradiation (graphics), c++ &amp; jade (motif):
        </p>

        <table>
          <tbody>
            <tr>
              <td valign="bottom">
                {" "}
                <a
                  className="clickLink"
                  href="/images/japan/anzeige.gif"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/anzeige_kl.gif"
                    width="100"
                    height="275"
                    alt="de:bug"
                  />
                </a>
              </td>

              <td align="center">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/a-DjsLntdWA"
                  title="YouTube video player"
                  frameBorder={0}
                ></iframe>
              </td>

              <td align="right" valign="bottom">
                {" "}
                <Link
                  className="clickLink"
                  href="http://www.austria-japan2009.org/"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/j-a.gif"
                    width="46"
                    height="40"
                    alt="japan-austria"
                  />
                </Link>{" "}
                <Link
                  className="clickLink"
                  href="http://www.stadtimpuls.at/"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/stadtimpuls_c.gif"
                    width="76"
                    height="40"
                    alt="stadtimpuls"
                  />
                </Link>
                <Image
                  unoptimized={true}
                  className="imageStyleSet"
                  src="/images/japan/wienkultur.gif"
                  width="81"
                  height="40"
                  alt="wienkultur"
                />{" "}
                <Link
                  className="clickLink"
                  href="http://www.wien.gv.at/menschen/frauen/"
                  target="_blank"
                >
                  <Image
                    unoptimized={true}
                    className="imageStyleSet"
                    src="/images/japan/ma57.gif"
                    width="108"
                    height="40"
                    alt="MA57"
                  />
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
