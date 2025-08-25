import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../../global.scss"
import "./tourgallery.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "japan - tourgallery",
}

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <table>
          <tbody>
            <tr>
              <td width="20%">
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/2009-japan.svg"
                  width="105"
                  height="143"
                  alt="mascot"
                />
              </td>

              <td>
                <h1>female:pressure in japan tour gallery</h1>

                <table>
                  <tbody>
                    <tr>
                      <td>
                        <span className="colorStyleTourgallery">
                          oct. 23, 2009
                        </span>
                      </td>
                      <td>
                        <span>osaka</span>
                      </td>
                      <td>
                        <span className="color1StyleTourgalleryTourgallery">
                          akaso
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <span className="colorStyleTourgallery">
                          oct. 24, 2009
                        </span>
                      </td>
                      <td>
                        <span>tokyo</span>
                      </td>
                      <td>
                        <span className="color1StyleTourgallery">
                          amate-raxi
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <span className="colorStyleTourgallery">
                          oct. 31, 2009
                        </span>
                      </td>
                      <td>
                        <span>naha, okinawa</span>
                      </td>
                      <td>
                        <span className="color1StyleTourgallery">
                          nekketsu shakojo
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>

              <td>
                <br />
                <br />
                please find our tour documentary on{" "}
                <Link
                  className="clickLink"
                  href="http://www.youtube.com/femalepressure"
                  target="_blank"
                >
                  youtube.com/femalepressure
                </Link>
                <br />
                more tour videos on{" "}
                <Link
                  className="clickLink"
                  href="http://vimeo.com/femalepressure/videos"
                  target="_blank"
                >
                  vimeo.com/femalepressure
                </Link>
              </td>
            </tr>
          </tbody>
        </table>

        <br />

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/r_c++indigoirradiationjade.jpg"
                  width="565"
                  height="375"
                  alt="dresses"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_reek.jpg"
                  width="500"
                  height="375"
                  alt="ree.k"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_indigo.jpg"
                  width="500"
                  height="375"
                  alt="electric indigo"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                c++, electric indigo, irradiation, jade backstage in oska.
                dresses by karin krank.
                <span className="fotoStyleTourgallery">
                  photo by regina leibetseder-l&ouml;w
                </span>
              </td>
              <td className="captionTourgallery">
                ree.k djing at akaso, visual art by jade.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
              <td className="captionTourgallery">
                electric indigo djing at akaso, visual art by c++.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_vjboothtokyo.jpg"
                  width="500"
                  height="375"
                  alt="vj booth"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_mieko.jpg"
                  width="565"
                  height="375"
                  alt="mieko"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_mieko_irradiation_indigo.jpg"
                  width="500"
                  height="375"
                  alt="mieko"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                vj booth at amate-raxi with haruka's equipment.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                mieko djing at amate-raxi, visuals by sakota haruka.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                mieko at the end of her set, irradiation &amp; indigo
                applauding. visuals by etsu.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/j_c++_jade.jpg"
                  width="500"
                  height="375"
                  alt="jade, c++"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_live1.jpg"
                  width="565"
                  height="375"
                  alt="live"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_live2.jpg"
                  width="500"
                  height="375"
                  alt="live"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                jade &amp; c++ diabolical right before their performance.
                <span className="fotoStyleTourgallery">
                  photo by michaela schwentner
                </span>
              </td>
              <td className="captionTourgallery">
                irradiation, electric indigo, jade &amp; c++ live.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                irradiation, electric indigo, jade &amp; c++ live.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_mayuri.jpg"
                  width="565"
                  height="375"
                  alt="mayuri"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_haruka_etsu.jpg"
                  width="500"
                  height="375"
                  alt="haruka, etsu"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_etsuwork.jpg"
                  width="500"
                  height="375"
                  alt="etsu"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                mayuri djing at amate-raxi.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                sakota haruka &amp; etsu vjing.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                etsu choosing her sheets.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_etsu.jpg"
                  width="249"
                  height="375"
                  alt="etsu"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/d_haruka.jpg"
                  width="500"
                  height="375"
                  alt="sakota haruka"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/j_tokyometro.jpg"
                  width="500"
                  height="375"
                  alt="tokyo"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_tokiovonoben.jpg"
                  width="311"
                  height="375"
                  alt="tokyo"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                etsu drawing live.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                sakota haruka at work.
                <span className="fotoStyleTourgallery">
                  photo by daisuke takahashi
                </span>
              </td>
              <td className="captionTourgallery">
                tokyo metro.
                <span className="fotoStyleTourgallery">
                  photo by michaela schwentner
                </span>
              </td>
              <td className="captionTourgallery">
                tokyo.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/j_beach.jpg"
                  width="500"
                  height="375"
                  alt="mayuri, irradiation"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/p_calvin_indigo.jpg"
                  width="500"
                  height="375"
                  alt="calvin, indigo"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/m_beach.jpg"
                  width="500"
                  height="375"
                  alt="jade, c++"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                mayuri and irradiation upon arrival on okinawa.
                <span className="fotoStyleTourgallery">
                  photo by michaela schwentner
                </span>
              </td>
              <td className="captionTourgallery">
                calvin, promoter of nekketsu shakojo, and indigo enjoying the
                beach.
                <span className="fotoStyleTourgallery">
                  photo by irradiation
                </span>
              </td>
              <td className="captionTourgallery">
                jade and c++, a taifun just passed...
                <span className="fotoStyleTourgallery">
                  photo by mayuri akama
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/s_musubiya.jpg"
                  width="500"
                  height="375"
                  alt="musubiya"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/m_ocean.jpg"
                  width="500"
                  height="375"
                  alt="mieko, irradiation"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/p_mieko_ferry.jpg"
                  width="500"
                  height="375"
                  alt="mieko ferry"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                view from our guest house :) musubiya in the north of okinawa.
                <span className="fotoStyleTourgallery">
                  photo by susanne kirchmayr
                </span>
              </td>
              <td className="captionTourgallery">
                mieko and irradiation snorkeling.
                <span className="fotoStyleTourgallery">
                  photo by mayuri akama
                </span>
              </td>
              <td className="captionTourgallery">
                mieko on the ferry.
                <span className="fotoStyleTourgallery">
                  photo by irradiation
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_mayurihiroregimieko.jpg"
                  width="500"
                  height="375"
                  alt="mayuri, regina, mieko"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_aufbaunaha1.jpg"
                  width="500"
                  height="375"
                  alt="nekketsu"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_aufbaunaha2.jpg"
                  width="500"
                  height="375"
                  alt="nekketsu"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                mayuri, hiro, regina, mieko.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
              <td className="captionTourgallery">
                setting up @ nekketsu-shakojo.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
              <td className="captionTourgallery">
                setting up @ nekketsu-shakojo.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_visualnaha1.jpg"
                  width="500"
                  height="375"
                  alt="visual art"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_visualnaha2.jpg"
                  width="500"
                  height="375"
                  alt="visual art"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/c_visualnaha3.jpg"
                  width="500"
                  height="375"
                  alt="visual art"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                visual art by c++ &amp; jade.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
              <td className="captionTourgallery">
                visual art by c++ &amp; jade.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
              <td className="captionTourgallery">
                visual art by c++ &amp; jade.
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/s_gapingfish.jpg"
                  width="500"
                  height="375"
                  alt="fish"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/s_suavefish.jpg"
                  width="500"
                  height="375"
                  alt="fish"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/s_pickles.jpg"
                  width="500"
                  height="375"
                  alt="pickles"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                market in naha.
                <span className="fotoStyleTourgallery">
                  photo by susanne kirchmayr
                </span>
              </td>
              <td className="captionTourgallery">
                marine creature.
                <span className="fotoStyleTourgallery">
                  photo by susanne kirchmayr
                </span>
              </td>
              <td className="captionTourgallery">
                okinawa style pickles.
                <span className="fotoStyleTourgallery">
                  photo by susanne kirchmayr
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <tbody>
            <tr>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/p_dinner.jpg"
                  width="500"
                  height="375"
                  alt="dinner"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/s_publicclock.jpg"
                  width="500"
                  height="375"
                  alt="narita express"
                />
              </td>
              <td>
                <Image
                  className="imageStyleTourgallery"
                  unoptimized={true}
                  src="/images/japan/p_fujijama.jpg"
                  width="500"
                  height="375"
                  alt="mount fuji"
                />
              </td>
            </tr>
            <tr>
              <td className="captionTourgallery">
                indigo, mieko, calvin, hevi, hiro, mayuri after another great
                dinner.{" "}
                <span className="fotoStyleTourgallery">
                  photo by irradiation
                </span>
              </td>
              <td className="captionTourgallery">
                narita express view.
                <span className="fotoStyleTourgallery">
                  photo by susanne kirchmayr
                </span>
              </td>
              <td className="captionTourgallery">
                leaving japan...
                <span className="fotoStyleTourgallery">
                  photo by christina goestl
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
