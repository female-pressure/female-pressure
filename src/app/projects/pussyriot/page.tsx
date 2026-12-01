import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import { buildAssetUrl } from "@/lib/app"

import styles from "./pussyriot.module.scss"
import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"

export const metadata: Metadata = GenerateMetaData({
  title: "pussy riot freedom compilation",
  description:
    "female:pressure members released a compilation to support the imprisoned members of pussy riot in 2013.",
})

export default () => {
  return (
    <div className={styles.pussyRiotPage}>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>pussy riot freedom compilation</h1>
        <Link
          href="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          target="_blank"
          rel="noopener noreferrer"
          title="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          <Image
            unoptimized={true}
            src={buildAssetUrl("images/pussyriot/pussyriot.gif")}
            alt="pussy riot freedom logo"
            width={100}
            height={100}
            className="logoImage"
            priority
          />
        </Link>
      </div>
      <div className="contentWidth">
        <section>
          <h2>update dec. 30, 2013</h2>
          <p>
            Following the release of Pussy Riot members{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Maria_Alyokhina"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Maria_Alyokhina"
            >
              Maria Alyokhina
            </Link>{" "}
            and{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Nadya_Tolokonnikova"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Nadya_Tolokonnikova"
            >
              Nadya Tolokonnikova
            </Link>
            , we have received confirmation from Hunter Heaney, executive
            director at{" "}
            <Link
              className="clickLink"
              href="https://voiceproject.org/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://voiceproject.org/"
            >
              The Voice Project
            </Link>
            , that they are still gathering and administrating funds for the
            future project Pussy Riot members are planning to implement in the
            coming weeks.
          </p>
          <p>
            Here is what Hunter Heaney wrote on Dec. 28 2013:
            <br />
            <em>
              "While we will start to take down public links to the Support
              Fund, we have just sent around an email yesterday to the women,
              families and group members stating that we will for now continue
              to take in the funds that are still coming in and distribute them
              as we have unless they would like something different done, so far
              that seems to be the plan. At the time of Nadya's and Masha's
              release, funds were being distributed 1/3 to Masha's mom, 1/3 to
              Nadya's dad (they each indicated in writing to us that this is
              where their portions should go, and then from there funds were
              used from there for various support and legal purposes) and 1/3 to
              the Pussy Riot collective.
              <br />
              <br />
              Nadya and Masha are working to set up a new prisoners rights group
              as you may have read about which will be seeking crowd funding,
              and we've requested a donation link there to direct people to when
              it is set up, though it's not yet up and running. This group will
              likely be separate from Pussy Riot. My suggestions would be to
              continue to send funds as they are for now until such a time as we
              get either different instructions from them or the new org is set
              up, at which time either funds can continue to come to us and we
              can make the donation there, or the donation button can be changed
              to go to the new organization if that is possible from their side,
              or we could simply transfer 100% to the collective to support
              future activities, but since things are in flux now, perhaps
              leaving things as they are until things with the newly released
              women are a bit more flushed out, which should happen fairly
              quickly I think. In terms of public information for now, I would
              just say the funds will be used to support Pussy Riot."
            </em>
          </p>
          <h2> the origin </h2>
          <p>
            In early November 2013 Antye Greie-Ripatti aka{" "}
            <Link
              className="clickLink"
              href="https://www.poemproducer.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.poemproducer.com/"
            >
              AGF
            </Link>{" "}
            expressed her frustration and sadness at the situation in Russia for
            protesters such as{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Pussy_Riot"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Pussy_Riot"
            >
              Pussy Riot
            </Link>{" "}
            and{" "}
            <Link
              className="clickLink"
              href="https://www.greenpeace.org/global/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.greenpeace.org/global/"
            >
              Greenpeace
            </Link>{" "}
            and asked via our mailing list if we would like to do something in
            support of Pussy Riot.
          </p>
          <p>
            Twenty of us said yes and Glasgow based member Heidi Stewart aka{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/a-bad-man"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/a-bad-man"
            >
              A BAD MAN
            </Link>{" "}
            took the first concrete step to initiate the project. Four weeks and
            lots of emails later we had an international compilation mastered by
            AGF and an artwork by female:pressure members{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/people/A-BAD-MAN/100066730180683/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.facebook.com/people/A-BAD-MAN/100066730180683/"
            >
              Heidi Stewart
            </Link>{" "}
            [drawing] and{" "}
            <Link
              className="clickLink"
              href="https://vimeo.com/jschuetzill"
              target="_blank"
              rel="noopener noreferrer"
              title="https://vimeo.com/jschuetzill"
            >
              Janina Sch&uuml;tz
            </Link>{" "}
            [graphic design]. Some musicians included technical footnotes giving
            insight into their working methods and the equipment they use.
          </p>
          <h2>the compilation</h2>
          <p>
            Coming from different countries and various backgrounds, 18
            electronic music producers from the female:pressure network offer
            their music in solidarity with{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Pussy_Riot"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Pussy_Riot"
            >
              Pussy Riot
            </Link>{" "}
            calling for release of the imprisoned Pussy Riot members{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Nadya_Tolokonnikova"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Nadya_Tolokonnikova"
            >
              Nadya Tolokonnikova
            </Link>{" "}
            and{" "}
            <Link
              className="clickLink"
              href="https://en.wikipedia.org/wiki/Maria_Alyokhina"
              target="_blank"
              rel="noopener noreferrer"
              title="https://en.wikipedia.org/wiki/Maria_Alyokhina"
            >
              Maria Alyokhina
            </Link>
            . We have heard that they may be set free and hope that this effort
            increases exposure for their cause and celebrates their liberation.
          </p>
          <p>
            You can find the{" "}
            <Link
              className="clickLink"
              href="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
              target="_blank"
              rel="noopener noreferrer"
              title="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
            >
              PUSSY RIOT FREEDOM compilation
            </Link>{" "}
            on bandcamp. You can also find it on{" "}
            <Link
              className="clickLink"
              href="https://music.apple.com/at/album/female-pressure-presents-p-y-riot-freedom-compilation/785451416"
              target="_blank"
              rel="noopener noreferrer"
              title="https://music.apple.com/at/album/female-pressure-presents-p-y-riot-freedom-compilation/785451416"
            >
              Apple Music
            </Link>
            .
          </p>
          <p>
            All money raised from this compilation will be donated directly to{" "}
            <Link
              className="clickLink"
              href="https://web.archive.org/web/20200121003735/http://voiceproject.org/takeaction/pussyriot1937/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://web.archive.org/web/20200121003735/http://voiceproject.org/takeaction/pussyriot1937/"
            >
              The Voice Project
            </Link>
            . They are managing the International Support Fund for Pussy Riot to
            aid with legal efforts to secure the freedom of the imprisoned
            members of the group, to meet the security, care, and support needs
            of Nadya [Tolokonnikova] and Masha [Alyokhina] while they are
            incarcerated in the labor camps, and to care for their young
            children.
          </p>
          <h2>the tracks</h2>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=1/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: ice breaker by agf"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            01. Ice Breaker [Pussy Riot Solid Version] - written &amp; performed
            by{" "}
            <Link
              className="clickLink"
              href="https://www.poemproducer.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.poemproducer.com/"
            >
              AGF
            </Link>{" "}
            [DE/FI]
          </p>
          <p className={styles.trackInfo}>
            Living in the arctic north I get to observe frozen landscapes a lot,
            it is incredible how versatile ice can break and it makes different
            sounds every time, depending on the way the ice froze, how fast for
            instance and on the temperature. The beat of the track was made of
            ice breaking and splashing. My daughter threw and cracked the ice
            while I recorded with a mobile Tascam recorder in Kilpisjarvi,
            Finland in 2011. Later I sliced the recordings into the Logic
            sampler and crashed the beat. I dubbed with some bass, vocals and
            the iPad running iMPC and SAMPLR and SyloSynth. I mastered all
            tracks of this compilation with Weiss Outboard Limiter. In German we
            have the saying of "ice breaks" between people, where formerly there
            was a cold, icy mood. Ice can break, sometimes it needs an ice
            breaker. I hope my track miraculously, without him noticing melts
            Putin's heart.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=2/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: atonal restistance by ipek ipekcioglu"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p>
            02. Atonal Resistance - written by{" "}
            <Link
              className="clickLink"
              href="https://www.instagram.com/djipek"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.instagram.com/djipek"
            >
              Ipek Ipekcioglu
            </Link>{" "}
            feat. Asia Karajan [TR/CY/DE]
          </p>
          <div className={styles.trackInfo}></div>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=3/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: mach mich gut by gudrun gut"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p>
            03. Mach Mich Gut - written by{" "}
            <Link
              className="clickLink"
              href="https://www.gudrungut.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.gudrungut.com/"
            >
              Gudrun Gut
            </Link>{" "}
            [DE]
          </p>
          <div className={styles.trackInfo}></div>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=4/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: nikki by scifisol"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            04. Nikki - written by{" "}
            <Link
              className="clickLink"
              href="http://www.scifisol.net/"
              target="_blank"
              rel="noopener noreferrer"
              title="http://www.scifisol.net/"
            >
              SciFiSol
            </Link>{" "}
            [US]
          </p>
          <p className={styles.trackInfo}>
            This song is inspired in part by Videodrome, a film about a
            television programmer who discovers a broadcast signal featuring
            extreme violence and torture. In the film, reality unravels as the
            programmer discovers the signal's source, and in the interim renders
            the lines that separate reality and fantasy no longer apparent.
            Drawing interpretation from this theme, the lyrics to this song are
            about the growing political resistance just beyond what is reported
            on the nightly news, and speak of the urgent need to cast light upon
            and question the one behind the curtain who pulls the strings. Pussy
            Riot did just this, going out on a limb and taking the risks
            necessary to voice their important message that demands equality and
            highlights the importance of it. I support them and applaud them for
            their courage.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=5/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: doll divider by olivia louvel"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            05. Doll Divider - produced by{" "}
            <Link
              className="clickLink"
              href="https://www.olivialouvel.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.olivialouvel.com/"
            >
              Olivia Louvel
            </Link>{" "}
            [UK/FR]
          </p>
          <p className={styles.trackInfo}>
            The methodology of this track is a combination of Pro-Tools and
            Ableton Live predominantly using Live's Beat Repeater clashing with
            the sound of a doll laughing or crying [seems similar] which I had
            recorded previously. I chose this track for this compilation for a
            couple of reasons: first because of the division, the divider, the
            rupture between mothers and children, the one who divides "You gonna
            make me cry" and secondly because of the insistent repetitive
            rhythmic pattern. Eponymous track. The starting point for my album
            "Doll Divider" was derived from A4 paintings I made by using pages
            from fashion magazines and painting on top of the photos of the
            models to create an enhanced vivid distortion. Collectively these
            paintings are called "Processed Dolls".
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=6/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: v to the dub by caro c"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            06. V To The Dub [original wake up mix] - written by{" "}
            <Link
              className="clickLink"
              href="https://carosnatch.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://carosnatch.com/"
            >
              Caro C
            </Link>
          </p>
          <p className={styles.trackInfo}>
            This track came out on my debut album while I was in Berlin. I felt
            this track hit the spot for what I project to be the intentions of
            Pussy Riot. For this track I created most of the arrangement and
            parts using hardware I collected over the years: Boss DR-770 &
            DR-660 drum machines; Roland SP-202 sampler; Alesis Air synth and
            vocals. Then I took this live arrangement into the recording studio
            with Robert Ohm and we added additional production using Cubase.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=7/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: keeping you there by scr3amy"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            07. Keeping You There - written &amp; produced by Skr3amy [FR]
          </p>
          <p className={styles.trackInfo}>
            This track is about an insane man keeping a girl against her will.
            The hardest track I had to do, it took me 3 years. I used Logic in
            combination with Reason. I recorded the dialogue parts myself in a
            bathroom because of natural reverb, it was really interesting. I
            made it a real performance because playing the girl's part was very
            intense. This was my first attempt to play with gender through voice
            effects, since I also recorded the man's voices myself. I realized
            lately this track could also be about the Pussy Riot members and
            what's happening in Russia, with this mad man sending people to jail
            for political reasons.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=8/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: rivolta by anna bolena & lady maru"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            08. Rivolta - written by{" "}
            <Link
              className="clickLink"
              href="http://antonellapintus.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="http://antonellapintus.blogspot.com/"
            >
              Anna Bolena
            </Link>{" "}
            [IT/DE] and{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/ledi.maru.9"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.facebook.com/ledi.maru.9"
            >
              Lady Maru
            </Link>{" "}
            [IT]
          </p>
          <p className={styles.trackInfo}></p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=9/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: where is nadeshda tolokonnikova? by chra"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            09. Where is Nadeshda Tolokonnikova? - written by{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/chra"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/chra"
            >
              chra
            </Link>{" "}
            [AT]
          </p>
          <p className={styles.trackInfo}>
            this track was made partly during a train ride when i was reading
            the letter correspondence between Nadeshda Tolokonnikova and Slavoj
            Zizek. It was incredible to notice how strong words can be, so i
            decided to record an instrumental track in order to support this
            compilation. "Two years of prison for Pussy Riot is our tribute to a
            destiny that gave us sharp ears, allowing us to sound the note A
            when everyone else is used to hearing G flat." [NT 201302] I
            recorded some train noise with my iphone and used a sine wave
            program and reaktor gaugear, logic and ableton live.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=10/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: entmutigt by sonae"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            10. Entmutigt - written by{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/sonae"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/sonae"
            >
              Sonae
            </Link>{" "}
            [DE]
          </p>
          <p className={styles.trackInfo}></p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=11/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: letting go by alice rose"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            11. Letting Go - written by{" "}
            <Link
              className="clickLink"
              href="https://alicerosemusic.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://alicerosemusic.com/"
            >
              Alice Rose
            </Link>{" "}
            [DK/DE]
          </p>
          <p className={styles.trackInfo}></p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=12/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: fashion by jennifer touch"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            12. Fashion - written &amp; produced by{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/touch.jennifer"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.facebook.com/touch.jennifer"
            >
              Jennifer Touch
            </Link>{" "}
            [DE]
          </p>
          <p className={styles.trackInfo}></p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=13/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: small caverns and bright machines by a bad man"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            13. Small Caverns And Bright Machines - written by{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/a-bad-man"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/a-bad-man"
            >
              A BAD MAN
            </Link>{" "}
            [UK]
          </p>
          <p className={styles.trackInfo}></p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=14/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: cries and blisters by viy"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            14. Cries And Blisters - written by{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/viy-1"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/viy-1"
            >
              Viy{" "}
            </Link>
            [IT/UK]
          </p>
          <p className={styles.trackInfo}>
            This track comes from a rhythm n' noise concept album called "Amoris
            Vulnus [The Wound Of Love]", dedicated to all victims of rape and
            abuse. I weave harsh noises and wailing, haunting vocals into a weft
            of techno beats to create a short-circuit between the enjoyment of
            the music and the terrifying tragedy it recalls.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=15/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: open the doors for all pussy riots by xyramat"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            15. Open the doors for all pussy riots - written by{" "}
            <Link
              className="clickLink"
              href="https://soundcloud.com/xyramat"
              target="_blank"
              rel="noopener noreferrer"
              title="https://soundcloud.com/xyramat"
            >
              Xyramat
            </Link>{" "}
            [DE]
          </p>
          <p className={styles.trackInfo}>
            a work with the sound of a door in a prison
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=16/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: new day by vera bremerton"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            16. New Day - written by{" "}
            <Link
              className="clickLink"
              href="https://www.facebook.com/verabremertonpage"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.facebook.com/verabremertonpage"
            >
              Vera Bremerton
            </Link>{" "}
            [IT/UK]
          </p>
          <p className={styles.trackInfo}>
            I wrote this track upon hearing the terrible news of Jyoti Singh
            Pandey being gang-raped and left to die in Delhi. Despite the anger
            and the sense of impotence it triggered in me, I wanted to give a
            message of hope: we must never stop fighting and striving for our
            lives and happiness. This is why the stanzas sound forlorn and
            desperate, but are then engulfed by the loud, high-pitched and
            strenuous chorus.
          </p>
          <EmbedConsentPlayer
            provider="bandcamp"
            src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=17/transparent=true/"
            title="bandcamp music player: pussy riot freedom-compilation: waiting by electric indigo"
            className={styles.embedTrack}
            iframeClassName={styles.iframePussyRiot}
            externalHref="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
          />
          <p className="tracklisting">
            17. Waiting - written & produced by{" "}
            <Link
              className="clickLink"
              href="https://indigo-inc.at/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://indigo-inc.at/"
            >
              Electric Indigo
            </Link>{" "}
            [AT], December 2013
          </p>
          <p className={styles.trackInfo}>
            This track is a snapshot of a possibly endless process of
            deconstruction and disintegration. It is a live take which could
            sound differently and last much longer. I layered recordings of
            breaking glasses processing them by means of granular synthesis and
            spectral interpolation. My favorite tools to do so are Robert
            Henke's{" "}
            <Link
              className="clickLink"
              href="https://roberthenke.com/technology/granulator.html"
              target="_blank"
              rel="noopener noreferrer"
              title="https://roberthenke.com/technology/granulator.html"
            >
              Granulator
            </Link>{" "}
            and GrainFreeze and Michael Norris'{" "}
            <Link
              className="clickLink"
              href="https://michaelnorris.info/software/soundmagic-spectral/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://michaelnorris.info/software/soundmagic-spectral/"
            >
              Spectral DroneMaker
            </Link>
            . All percussive sounds except the bass drum are made of granulated
            voices. These female voices are present but hardly recognizable as
            such. Sometimes, though, voices seem to be counting but they cannot
            proceed, they can't make headway. "Time stretch" takes on a
            different meaning while the glasses keep cracking.
          </p>
          <h2> press and reviews </h2>
          <p className="tracklisting">
            2013-12-12- femmecult
            <br />
            <Link
              className="clickLink"
              href="https://www.femmecult.com/sound/pussy-riot-freedom-compilation/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.femmecult.com/sound/pussy-riot-freedom-compilation/"
            >
              <em>PUSSY RIOT FREEDOM COMPILATION</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-12 - comfortzone
            <br />
            <em>PUSSY RIOT FREEDOM COMPILATION</em>
          </p>
          <p className="tracklisting">
            2013-12-12 - popkontext
            <br />
            <em>
              Netzwerk Female Pressure pr&auml;sentiert Pussy Riot Freedom
              Compilation
            </em>
          </p>
          <p className="tracklisting">
            2013-12-12 - the Strangler
            <br />
            <em>female:pressure Comp Benefits Imprisoned Pussy Riot Members</em>
          </p>
          <p className="tracklisting">
            2013-12-12 - nowamuzyka
            <br />
            <Link
              className="clickLink"
              href="https://www.nowamuzyka.pl/2013/12/12/nowa-elektronika-wspiera-pussy-riot/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.nowamuzyka.pl/2013/12/12/nowa-elektronika-wspiera-pussy-riot/"
            >
              <em>Nowa elektronika wspiera Pussy Riot</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-13 - thegirlsare
            <br />
            <em>
              All-female EDM and digital art collective female:pressure have
              released a new compilation album in aid of Pussy Riot.
            </em>
          </p>
          <p className="tracklisting">
            2013-12-13 - electronic beats
            <br />
            <em>
              Kanye East for Pussy Riot - "I Know That Pussy Riot Ain't Free"
            </em>
          </p>
          <p className="tracklisting">
            2013-12-14 - clubbingspain.com
            <br />
            <em>Pussy Riot Freedom</em>
          </p>
          <p className="tracklisting">
            2013-12-16 - CAT WERK IMPRINT
            <br />
            <em>Pussy Riot Freedom compilation</em>
          </p>
          <p className="tracklisting">
            2013-12-16 - FSK
            <br />
            <em>Pussy Riot Freedom Compilation</em>
          </p>
          <p className="tracklisting">
            2013-12-16 - BLN.FM
            <br />
            <em>Geballte Techno-Frauen-Power f&uuml;r Pussy Riot</em>
          </p>
          <p className="tracklisting">
            2013-12-17 - WICKED STYLE
            <br />
            <Link
              className="clickLink"
              href="https://web.archive.org/web/20260614062137/http://wickedstyle.neural.it/2013/12/femalepressure-pussy-riot-freedom-compilation/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://web.archive.org/web/20260614062137/http://wickedstyle.neural.it/2013/12/femalepressure-pussy-riot-freedom-compilation/"
            >
              <em>Female:Pressure - Pussy Riot Freedom Compilation</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-17 - Women's View on News
            <br />
            <Link
              className="clickLink"
              href="https://www.womensviewsonnews.org/2013/12/supporting-pussy-riot/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.womensviewsonnews.org/2013/12/supporting-pussy-riot/"
            >
              <em>Supporting Pussy Riot</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-18 - BLISSTOPIC
            <br />
            <em>RECOPILACI&Oacute;N PUSSY RIOT FREEDOM</em>
          </p>
          <p className="tracklisting">
            2013-12-18 - SIDE-LINE
            <br />
            <em>Olivia Louvel featured on 'Pussy Riot Freedom' compilation</em>
          </p>
          <p className="tracklisting">
            2013-12-18 - Amnesty Deutschland
            <br />
            <Link
              className="clickLink"
              href="https://www.amnesty.de/2013/12/17/pussy-riot-freedom-compilation-veroeffentlicht-am-11-dezember-2013"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.amnesty.de/2013/12/17/pussy-riot-freedom-compilation-veroeffentlicht-am-11-dezember-2013"
            >
              <em>
                PUSSY RIOT FREEDOM Compilation - ver&ouml;ffentlicht am 11.
                Dezember 2013
              </em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-18 - KITMONSTERS
            <br />
            <Link
              className="clickLink"
              href="http://www.kitmonsters.com/blog/pussy-riot-freedom-compilation"
              target="_blank"
              rel="noopener noreferrer"
              title="http://www.kitmonsters.com/blog/pussy-riot-freedom-compilation"
            >
              <em>Pussy Riot Freedom Compilation</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-18 - FM4
            <br />
            <Link
              className="clickLink"
              href="https://fm4v3.orf.at/stories/1730212/index.html"
              target="_blank"
              rel="noopener noreferrer"
              title="https://fm4v3.orf.at/stories/1730212/index.html"
            >
              <em>Pussy Riot bald frei</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-18 - SPIN
            <br />
            <Link
              className="clickLink"
              href="https://www.spin.com/2013/12/pussy-riot-freedom-russian-amnesty-compilation-stream/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.spin.com/2013/12/pussy-riot-freedom-russian-amnesty-compilation-stream/"
            >
              <em>Pussy Riot Members to Go Free as Russian Amnesty Passes</em>
            </Link>
          </p>
          <p className="tracklisting">
            2013-12-19 - BBC, Arts Extra
            <br />
            interview with Olivia Louvel at 2'10
          </p>
          <p className="tracklisting">
            2013-12-20 - taz.de
            <br />
            <Link
              className="clickLink"
              href="https://taz.de/Kuenstlersolidaritaet-mit-Pussy-Riot/!5052278/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://taz.de/Kuenstlersolidaritaet-mit-Pussy-Riot/!5052278/"
            >
              <em>
                K&uuml;nstlersolidarit&auml;t mit Pussy Riot: Noch viel mehr
                Druck
              </em>
            </Link>
          </p>
          <p className="tracklisting">2013-12-20 - arte.tv, TRACKS</p>
          <p className="tracklisting">2014-01-07 - Radio FRO, Fadimat105</p>
          <br />
          <h2>compilation credits</h2>
          <p>
            <Link
              className="clickLink"
              href="https://www.facebook.com/people/A-BAD-MAN/100066730180683/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.facebook.com/people/A-BAD-MAN/100066730180683/"
            >
              A BAD MAN
            </Link>{" "}
            aka Heidi Stewart: idea, artwork drawing
            <br />
            <Link
              className="clickLink"
              href="https://www.poemproducer.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.poemproducer.com/"
            >
              AGF
            </Link>
            : idea, mastering, track order
            <br />
            <Link
              className="clickLink"
              href="https://www.amnesty.de/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.amnesty.de/"
            >
              Anna Block
            </Link>
            : contact at Amnesty Deutschland
            <br />
            <Link
              className="clickLink"
              href="https://carosnatch.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://carosnatch.com/"
            >
              Caro C
            </Link>
            : release text
            <br />
            <Link
              className="clickLink"
              href="https://www.gudrungut.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.gudrungut.com/"
            >
              Gudrun Gut
            </Link>
            : compilation title, track order, distribution via iTunes etc.
            <br />
            <Link
              className="clickLink"
              href="http://www.voiceproject.org/"
              target="_blank"
              rel="noopener noreferrer"
              title="http://www.voiceproject.org/"
            >
              Hunter Heaney
            </Link>
            : contact at The Voice Project
            <br />
            <Link
              className="clickLink"
              href="https://www.instagram.com/djipek"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.instagram.com/djipek"
            >
              Ipek Ipekcioglu
            </Link>
            : liaison with Amnesty Deutschland <br />
            <Link
              className="clickLink"
              href="https://vimeo.com/jschuetzill"
              target="_blank"
              rel="noopener noreferrer"
              title="https://vimeo.com/jschuetzill"
            >
              Janina Sch&uuml;tz
            </Link>
            : artwork graphic design
            <br />
            <Link
              className="clickLink"
              href="https://morrmusic.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://morrmusic.com/"
            >
              Jens Alder
            </Link>
            : distribution via iTunes and other stores
            <br />
            <Link
              className="clickLink"
              href="https://www.olivialouvel.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://www.olivialouvel.com/"
            >
              Olivia Louvel
            </Link>
            : bandcamp setup, liaison with The Voice Project
          </p>
          <h2> contact </h2>
          <p>
            For further requests and feedback please contact{" "}
            <PublicEmail className="clickLink" {...EMAILS.bandcamp} />
            .<br />
            <Link
              className="clickLink"
              href="https://femalepressure.bandcamp.com"
              target="_blank"
              rel="noopener noreferrer"
              title="https://femalepressure.bandcamp.com"
            >
              femalepressure.bandcamp.com
            </Link>
          </p>
        </section>
      </div>
    </div>
  )
}
