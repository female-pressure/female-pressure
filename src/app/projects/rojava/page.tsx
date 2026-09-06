import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import { buildAssetUrl } from "@/lib/app"
import classnames from "classnames"

import styles from "./rojava.module.scss"
import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"

export const metadata: Metadata = GenerateMetaData({
  title: "#rojava",
  description:
    "female:pressure members released a compilation in 2016 to raise awareness and support the feminist resistance movement in northern syria.",
})

export default async () => {
  return (
    <div className={classnames(styles.rojavaPage, "contentTextWidth")}>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>#rojava</h1>
        <Link
          href="https://femalepressure.bandcamp.com/album/music-awareness-solidarity-w-rojava-revolution"
          target="_blank"
          rel="noopener noreferrer"
          title="https://femalepressure.bandcamp.com/album/music-awareness-solidarity-w-rojava-revolution"
        >
          <Image
            src={buildAssetUrl("images/project-logos/2016-rojava.svg")}
            unoptimized={true}
            alt="#rojava logo"
            width={100}
            height={100}
            className="logoImage"
            priority
          />
        </Link>
      </div>
      <section>
        <h2>about</h2>
        <p>
          This campaign primarily aims at raising awareness around the
          resistance movement currently taking place in the cantons of #Rojava
          [located in northern Syria], where women participate on all levels of
          decision making and building a new society from scratch, with built-in
          social, racial and ethnic justice, religious freedom, ecological
          principles and gender equality. Despite vast cultural and historical
          differences between Western countries and Kurdistan, the campaign uses
          art &amp; music to bridge these and build long-lasting real-life
          connections based on dialogue and respect, involving as many Kurdish
          musicians and activists as possible.
        </p>
        <p>
          female:pressure raises awareness for the women of Rojava, their
          struggle, ideas and implementations on the ground including famously
          defeating areas captured by the Islamic State. Mass media have been
          silent and struggle to report on the Kurdish region and the complex
          issues, due to the danger it holds through IS, war, airstrikes by
          Russia, USA and allies and the Turkish war on Kurds. As the PKK is
          officially named as a terrorist organisation [e.g. by USA &amp; the
          EU], many global and European news platforms do not report at all or
          if so, with a large bias in favour of Turkey's current government. The
          campaign aims to activate a dialogue, solidarity with women in war,
          investigate further into these complex issues and not to stay stagnant
          with inaction to the detriment of huge number of human rights
          violations in the area. The challenges addressed are huge: extremely
          complex global politics and economics, post-colonial challenges of
          war, systematic prejudice &amp; inequality, corruption, terrorism,
          fundamentalism, the role of the women in society. Awareness is
          necessary to activate critical reflection and action, the
          female:pressure network can help activate this.
        </p>

        <h2>bandcamp compilation</h2>
        <p>
          For March 8th, 2016 we have selected 12 tracks from the submissions to
          our call for a new bandcamp compilation. All revenue will go directly
          to the women of Rojava to build a women's village on location called{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/jinwarwomensvillage/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.facebook.com/jinwarwomensvillage/"
          >
            JINWAR - village of free women
          </Link>
          .
        </p>
        <EmbedConsentPlayer
          provider="bandcamp"
          src="https://bandcamp.com/EmbeddedPlayer/album=4146770271/size=large/bgcol=ffffff/linkcol=e99708/artwork=small/transparent=true/"
          title="bandcamp music player: pussy riot freedom-compilation: nikki by scifisol"
          className={styles.bandcampEmbedRojava}
          variant="overlay"
        />
      </section>

      <section>
        <h2>call for submissions</h2>
        <p>
          female:pressure is launching an awareness and solidarity campaign for
          the cantons of #Rojava [located in northern Syria], where women
          participate on all levels of decision making and building a new
          society from scratch, with built-in social, racial and ethnic justice,
          religious freedom, ecological principles and gender equality. With a
          series of music, media and sound art to listen, dance and fight to, we
          would like to send our love and strength to these women and spread a
          positive message in support of their efforts.
        </p>
        <p>
          We are calling for participation and submission of works. The work
          must be related and critically deal with the topic of #Rojava;
          otherwise there are no restrictions. Everybody is welcome! Please
          submit your works via{" "}
          <Link
            className="clickLink"
            href="https://archive.org"
            target="_blank"
            rel="noopener noreferrer"
            title="https://archive.org"
          >
            https://archive.org
          </Link>{" "}
          or any other way which can be embedded and distributed online such as
          Soundcloud, Mixcloud, Tumblr, Vimeo, Youtube, Facebook, Twitter or
          others.
        </p>
        <p>
          IMPORTANT: please tag everything with #femalepressure for #rojava
          #revolution #solidarity
        </p>
        <p>Spread and share the cause.</p>
        <p>
          Send an informal email with the link to your submission to:{" "}
          <PublicEmail className="clickLink" {...EMAILS.rojava} />.
        </p>
        <p>
          The final publication is planned for International Women's Day on 8
          March 2016. Deadline for our CTM presentation was 20 January 2016. New
          deadline for a final publication on 8 March is 29 February 2016!
        </p>
        <p>
          female:pressure is looking for Kurdish musicians, sound curators and
          cultural organisers to collaborate.
        </p>
        <p>
          Founded in 1998, female:pressure is an international network of over
          1,600 female artists from 66 countries [as at February 2016] in the
          broader fields of electronic music and arts.
        </p>
        <p>You never walk alone!</p>

        <h2>selected submissions</h2>
        <div className="videoGrid">
          <EmbedConsentPlayer
            provider="youtube"
            src="https://www.youtube-nocookie.com/embed/4HA43LrjcOA?si=J__KE3ce7U262TWc"
            variant="overlay"
            externalHref="https://www.youtube.com/watch?v=4HA43LrjcOA"
            title="youtube video player: shengal by adir jan"
            className="responsiveVideoWrapper"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <EmbedConsentPlayer
            provider="vimeo"
            src="https://player.vimeo.com/video/154703866?portrait=0"
            variant="overlay"
            externalHref="https://vimeo.com/154703866"
            title="vimeo video player: afraid of women by olivia louvel"
            className="responsiveVideoWrapper"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        <br />
        <EmbedConsentPlayer
          provider="soundcloud"
          src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/188185859&color=%23ffd201&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=false"
          title="soundcloud music player: #rojava - music, awareness & solidarity playlist"
          className={styles.soundcloudEmbedRojava}
          variant="overlay"
        />
        <br />
        <p>From the liner notes of "Women &amp; The Gun":</p>
        <p>
          <em>
            "In the revolution of Rojava, a practical defense of women's rights
            and the safety of women is ensured through the YPJ [People's
            Protection Units]. The Daesh [or I.S. for Islamic State] has from
            the very beginning of this war addressed its attacks on regions
            where Kurds mainly live, such as Schengal, Mosul, Raka, Heseke,
            Serekani, Kobani and Aleppo. Kurdish women, on the other hand, have
            taken on a leadership role in the defense against these attacks.
            With their identity as women of many ethnicities, the women have
            been present in all areas of the fight in Rojava. Women have also
            jointly begun a revolution socially and politically in Syria and
            Rojava and expand this more every day.
          </em>
        </p>
        <p>
          <em>
            "To understand the revolution in Rojava and the role of women in it,
            one has to be aware of the history of Kurdish movement and
            especially of the role of PKK [Kurdistan Workers' Party] in
            Kurdistan. What's happening there is based on more than 30 years of
            ideological work in both theoretical and practical aspects. Apart
            from a justified, self organized, armed struggle of women in
            Kurdistan against colonizing, oppressive regimes in this area [Iran,
            Turkey, Iraq and Syria], they have also done the same political work
            on a societal level to create awareness of the importance of the
            women's role in the revolutionary discourse.
          </em>
        </p>
        <p>
          <em>
            "Rojava is a chance for the whole world, especially for women and
            white feminism, to finally understand that the fight for women is
            nothing else than the struggle for revolution and justice, and the
            women there are a role model for us. They are building a society
            where women even write their revolutionary history, a history that
            until now has ignored the power of women. They have their destiny in
            their hand. Let us look to Rojava for getting hope for our lost
            world, and energy to continue our fight for a better life."
          </em>
        </p>
        <p>
          Sky Deep and Hev&icirc; are friends from two completely different
          worlds yet somehow, this song is a result of our worlds and passions
          combined. This song was born from the internal journeys that happen
          within the external environments that we endure everyday of our
          existence. It is a special moment when two people come together with
          intersecting journeys that result in art PLUS activism. We work
          towards freedom every day. This song is a piece of our soul. Hope
          lives in these frequencies.
        </p>

        <h2>posters</h2>
        <p>
          Posters by{" "}
          <Link
            className="clickLink"
            href="https://marinedrouan.eu/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://marinedrouan.eu/"
          >
            Marine Drouan
          </Link>
          , female:pressure #Rojava logo by{" "}
          <Link
            className="clickLink"
            href="https://alessandraleone.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://alessandraleone.com/"
          >
            Alessandra Leone
          </Link>
          .
        </p>

        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/rojava_4_posters_RGB-2.jpg")}
              alt="#rojava poster 2"
              unoptimized={true}
              width="1191"
              height="1684"
              className="imageStylePictures"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/rojava_4_posters_RGB-4.jpg")}
              alt="#rojava poster 4"
              unoptimized={true}
              width="1191"
              height="1684"
              className="imageStylePictures"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/rojava_4_posters_RGB-3.jpg")}
              alt="#rojava poster 3"
              unoptimized={true}
              width="1191"
              height="1684"
              className="imageStylePictures"
            />
          </figure>
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/rojava_4_posters_RGB-1.jpg")}
              alt="#rojava poster 1"
              unoptimized={true}
              width="1191"
              height="1684"
              className="imageStylePictures"
            />
          </figure>
        </div>
      </section>

      <section>
        <h2>ctm discourse - music, awareness &amp; solidarity for #rojava</h2>

        <p>
          We presented our #Rojava project at{" "}
          <Link
            className="clickLink"
            href="https://archive2013-2020.ctm-festival.de/festival2016/calendar/2016/02/06/event/tx_cal_phpicalendar/femalepressure-music-awareness-for-the-rojava-revolution/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://archive2013-2020.ctm-festival.de/festival2016/calendar/2016/02/06/event/tx_cal_phpicalendar/femalepressure-music-awareness-for-the-rojava-revolution/"
          >
            CTM Festival
          </Link>{" "}
          at Kunsthaus Bethanien, Berlin, on 6 February 2016, 1:30 pm CET:
        </p>
        <p>
          In December 2015, female:pressure launched a campaign to raise
          awareness and generate a debate on issues around solidarity with
          resistance movement currently taking place in the cantons of #Rojava
          (western Kurdistan, located in northern Syria), where women
          participate on all levels of decision making and building a new
          society from scratch, with built-in social, racial and ethnic justice,
          religious freedom, ecological principles and gender equality.
        </p>
        <p>
          With a series of music, media and sound art to listen, dance and fight
          to, female pressure would like to offer love and strength to these
          women, men and children and spread a positive message in support of
          their efforts.
        </p>
        <p>
          female:pressure is an anarchistic open grass-root organisation founded
          in 1998, is an international network of over 1,600 female artists from
          65 countries in the broader fields of electronic music and arts.
        </p>
        <p>
          At the CTM event Hev&icirc; who recently visited Rojava, will explain
          the background of the original struggle in the regions and share her
          thoughts on the role of art in this context. Ipek ipekcioglu will
          introduce her body of work and present her submission of a
          collaboration with Kurdish singer Sakina. We will listen to Sky Deep's
          submission featuring Hev&icirc; and she will present her work and
          thought process behind the piece. We will premier a video work by
          Olivia Louvel which deals with the women's militaristic struggle and
          attitudes.
        </p>
        <p>
          Antye Greie-Ripatti (AGF) and Annie Goh will lead the discussions and
          event.
        </p>
        <p>
          The discussion will be opened after 45 min and the aim is to discuss
          what we can learn from #Rojava, the role of art and music in the
          context of violent political struggle, how to show solidarity and
          create awareness using international networks such as female:pressure
          and the overall meaning of a campaign such as this.
        </p>

        <h4>panel participants:</h4>
        <p>
          The pseudonym Hev&icirc; means "hope" in Kurdish. She is an activist
          who recently spent some time in Rojava. She sees art as a tool to
          transform feelings and experiences, only meaningful when inherently
          connected to resistance. The resistance in Kurdistan is art, in the
          sense of life. Hope is the other name for resistance. Hev&icirc;
          embodies the stateless democracy principle and therefore does not want
          to be identified by nationality.
        </p>
        <p>
          Ipek Ipekcioglu is a Berlin & Istanbul-based queer music producer, DJ
          and curator. She focuses on contemporary socio-political issues of
          everyday life, transporting them into her music. She is well-known for
          her collaborations with Kurdish musicians in Turkey and worldwide such
          as Aynur Dogan, Sivan Perwer, Sakina Teyna, Bajar, Adir Jam and Hogir
          Goregen. Ipek has a political agenda related to womyn, immigrant and
          queer issues. In all musical events she has curated and participated
          in, she maintains a principle of cultural diversity. Ipek has been
          invited to take part at the first international Music Festival in the
          autonomous canton South Kurdistan in Northern Iraq.
        </p>
        <p>
          Antye Greie-Ripatti, i.e. AGF:poemproducer, is a digital songwriter,
          sound composer, poet, curator, and educator. Born in East Germany, she
          has been living and working in Hailuoto, Finland since 2008. As active
          member of female.pressure she has initiated the VISIBILITY compaign,
          realized the Nergirls collection and mix and the "Solidarity &
          Awareness with Rojava" campaign.
        </p>
        <p>
          Sky Deep is a Producer, DJ, Musician and Live Performer. She has been
          producing music for more than 10 years. Now living in Berlin, she has
          lived half her life in NYC and Los Angeles. She has DJ'd and played
          live throughout the US and Europe. Additionally, her performances and
          tracks have been featured on VH1, NBC and UPN. In 2012, she launched
          Reveller Records from her Brooklyn apartment and has continued
          managing it in Berlin.
        </p>
        <p>
          Annie Goh is an artist, researcher and educator working primarily with
          sound, space, gender and electronic media and their social and
          cultural contexts. Currently based in London and Berlin, she is a
          lecturer at Berlin University of Arts and a PhD student at Goldsmiths
          University, London. She has guest curated at the discourse program of
          CTM Festival since 2013.
        </p>

        <div className="picturesGrid">
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/2016-CTM-Rojava1.jpg")}
              alt="ctm 2016 rojava panel group photo"
              unoptimized={true}
              width="544"
              height="363"
              className="imageStylePictures"
            />
            <figcaption>
              Empty Taxi, Angie Balata, AGF, Annie Goh, Leyla Boran, Ipek
              Ipek&ccedil;ioglu, Leyla Ahmed @ CTM Festival Berlin, 2016
            </figcaption>
          </figure>
          <figure className="figurePictures">
            <Image
              src={buildAssetUrl("images/rojava/2016-CTM-Rojava2.jpg")}
              alt="ctm 2016 rojava panel group photo"
              width="544"
              height="363"
              unoptimized={true}
              className="imageStylePictures"
            />
            <figcaption>
              Akkamiau, Kritzkom, AGF, Annie Goh, Leyla Boran, Leyla Ahmed @ CTM
              Festival Berlin, 2016
            </figcaption>
          </figure>
        </div>
      </section>

      <section>
        <h2>background links</h2>
        <p>
          Where Do the Kurdish Militias Go From Here?
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.truthdig.com/articles/where-do-the-kurdish-militias-go-from-here/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.truthdig.com/articles/where-do-the-kurdish-militias-go-from-here/"
          >
            https://www.truthdig.com/articles/where-do-the-kurdish-militias-go-from-here/
          </Link>
        </p>
        <p>
          Es geht um die Existenz von Rojava
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.freie-radios.net/140566"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.freie-radios.net/140566"
          >
            https://www.freie-radios.net/140566
          </Link>
        </p>
        <p>
          No Friends [but the mountains]
          <br />{" "}
          <Link
            className="clickLink"
            href="https://vimeo.com/257718365"
            target="_blank"
            rel="noopener noreferrer"
            title="https://vimeo.com/257718365"
          >
            https://vimeo.com/257718365
          </Link>
        </p>
        <p>
          Nobel Laureates call to end the solitary confinement of Öcalan and all
          political prisoners in Turkey
          <br />{" "}
          <Link
            className="clickLink"
            href="https://dialogo2000.blogspot.com/2019/01/nobel-laureates-call-to-end-solitary.html"
            target="_blank"
            rel="noopener noreferrer"
            title="https://dialogo2000.blogspot.com/2019/01/nobel-laureates-call-to-end-solitary.html"
          >
            https://dialogo2000.blogspot.com/2019/01/nobel-laureates-call-to-
            end-solitary.html
          </Link>
        </p>
        <p>
          W&auml;hrend der t&uuml;rkische Staat in Richtung Diktatur schreitet,
          lebt in Rojava noch die Hoffnung
          <br />{" "}
          <Link
            className="clickLink"
            href="https://kontrast-blog.at/waehrend-der-tuerkische-staat-in-richtung-diktatur-schreitet-lebt-in-rojava-noch-die-hoffnung/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://kontrast-blog.at/waehrend-der-tuerkische-staat-in-richtung-diktatur-schreitet-lebt-in-rojava-noch-die-hoffnung/"
          >
            https://kontrast-blog.at/
            waehrend-der-tuerkische-staat-in-richtung-diktatur-schreitet-lebt-in-rojava-noch-die-hoffnung
          </Link>
        </p>
        <p>
          Rojava Revolution
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.opendemocracy.net/arab-awakening/evangelos-aretaios/rojava-revolution"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.opendemocracy.net/arab-awakening/evangelos-aretaios/rojava-revolution"
          >
            https://www.opendemocracy.net/arab-awakening/evangelos-aretaios/
            rojava-revolution
          </Link>
        </p>
        <p>
          Roj Women's Association
          <br />{" "}
          <Link
            className="clickLink"
            href="https://rojwomen.org.uk/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://rojwomen.org.uk/"
          >
            https://rojwomen.org.uk
          </Link>
        </p>
        <p>
          Western fascination with 'badass' Kurdish women
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.aljazeera.com/indepth/opinion/2014/10/western-fascination-with-badas-2014102112410527736.html"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.aljazeera.com/indepth/opinion/2014/10/western-fascination-with-badas-2014102112410527736.html"
          >
            http://www.aljazeera.com/indepth/opinion/
            2014/10/western-fascination-with-badas-2014102112410527736.html
          </Link>
        </p>
        <p>
          These Remarkable Women Are Fighting ISIS
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.marieclaire.com/culture/news/a6643/these-are-the-women-battling-isis/"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.marieclaire.com/culture/news/a6643/these-are-the-women-battling-isis/"
          >
            http://www.marieclaire.com/culture/news/a6643/these-are-the-women-
            battling-isis
          </Link>
        </p>
        <p>
          The society that doesn't elevate itself will decay
          <br />{" "}
          <Link
            className="clickLink"
            href="http://www.nytimes.com/2015/11/29/magazine/a-dream-of-utopia-in-hell.html"
            target="_blank"
            rel="noopener noreferrer"
            title="http://www.nytimes.com/2015/11/29/magazine/a-dream-of-utopia-in-hell.html"
          >
            http://www.nytimes.com/2015/11/29/magazine/a-dream-of-utopia-in-hell.html
          </Link>
        </p>
        <p>
          Rojava: A democratic system in progress
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.youtube.com/watch?v=a_dchu1i8cs"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.youtube.com/watch?v=a_dchu1i8cs"
          >
            https://www.youtube.com/watch?v=a_dchu1i8cs
          </Link>
        </p>
        <p>
          #WHYSYRIA
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.youtube.com/watch?v=LJtUQjJC4a0"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.youtube.com/watch?v=LJtUQjJC4a0"
          >
            https://www.youtube.com/watch?v=LJtUQjJC4a0
          </Link>
        </p>
        <p>
          Dilar Dirik: The Kurdish Women's Movement
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.amazon.com/Kurdish-Womens-Movement-History-Practice/dp/0745341934"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.amazon.com/Kurdish-Womens-Movement-History-Practice/dp/0745341934"
          >
            https://www.amazon.com/Kurdish-Womens-Movement-History-Practice/dp/0745341934
          </Link>
        </p>
        <p>
          Rojava vs the World: The radical fight for survival, independence and
          freedom
          <br />{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/this-is-hell/837dilardirik"
            target="_blank"
            rel="noopener noreferrer"
            title="https://soundcloud.com/this-is-hell/837dilardirik"
          >
            https://soundcloud.com/this-is-hell/837dilardirik
          </Link>
        </p>
        <p>
          Hystereo #18 - Riot Grrls and Rojava
          <br />{" "}
          <Link
            className="clickLink"
            href="https://www.mixcloud.com/BCR_Radio/hystereo-18-riot-grrls-and-rojava/"
            target="_blank"
            rel="noopener noreferrer"
            title="https://www.mixcloud.com/BCR_Radio/hystereo-18-riot-grrls-and-rojava/"
          >
            https://www.mixcloud.com/BCR_Radio/hystereo-18-riot-grrls-and-rojava
          </Link>
        </p>
      </section>
    </div>
  )
}
