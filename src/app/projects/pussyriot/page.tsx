import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../global.scss"
import "./pussyriot.scss"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "pussy riot freedom",
}

export default () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <p>
          <Link
            href="https://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
            target="_blank"
          >
            <Image
              unoptimized={true}
              src="/images/pussyriot/pussyriot.gif"
              alt="pussy riot"
              width="206"
              height="206"
            />
          </Link>
        </p>
        <h1>pussy riot freedom compilation</h1>
        <h2> update dec. 30 </h2>
        <p>
          Following the release of Pussy Riot members{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Maria_Alyokhina"
            target="_blank"
          >
            Maria Alyokhina
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Nadezhda_Tolokonnikova"
            target="_blank"
          >
            Nadezhda Tolokonnikova
          </Link>
          , we have received confirmation from Hunter Heaney, executive director
          at{" "}
          <Link
            className="clickLink"
            href="http://www.voiceproject.org/"
            target="_blank"
          >
            The Voice Project
          </Link>
          , that they are still gathering and administrating funds for the
          future project{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Pussy_Riot"
            target="_blank"
          >
            Pussy Riot
          </Link>{" "}
          members are planning to implement in the coming weeks.We will keep you
          updated about the possible evolution regarding the{" "}
          <Link
            className="clickLink"
            href="https://femalepressure.bandcamp.com/"
            target="_blank"
          >
            funds you are donating
          </Link>
          .<br />
          More information to follow soon.
        </p>
        <p>
          This is what Hunter Heaney wrote on Dec. 28 2013:
          <br />
          <br />
          &quot;While we will start to take down public links to the Support
          Fund, we have just sent around an email yesterday to the women,
          families and group members stating that we will for now continue to
          take in the funds that are still coming in and distribute them as we
          have unless they would like something different done, so far that
          seems to be the plan. At the time of Nadya's and Masha's release,
          funds were being distributed 1/3 to Masha's mom, 1/3 to Nadya's dad
          (they each indicated in writing to us that this is where their
          portions should go, and then from there funds were used from there for
          various support and legal purposes) and 1/3 to the Pussy Riot
          collective.
          <br />
          <br />
          Nadya and Masha are working to set up a new prisoners rights group as
          you may have read about which will be seeking crowd funding, and we've
          requested a donation link there to direct people to when it is set up,
          though it's not yet up and running. This group will likely be separate
          from Pussy Riot. My suggestions would be to continue to send funds as
          they are for now until such a time as we get either different
          instructions from them or the new org is set up, at which time either
          funds can continue to come to us and we can make the donation there,
          or the donation button can be changed to go to the new organization if
          that is possible from their side, or we could simply transfer 100% to
          the collective to support future activities, but since things are in
          flux now, perhaps leaving things as they are until things with the
          newly released women are a bit more flushed out, which should happen
          fairly quickly I think. In terms of public information for now, I
          would just say the funds will be used to support Pussy Riot.&quot;
        </p>
        <h2> the origin </h2>
        <p>
          In early November 2013 Antye Greie-Ripatti (aka{" "}
          <Link
            className="clickLink"
            href="http://www.poemproducer.com/"
            target="_blank"
          >
            AGF
          </Link>
          ) expressed her frustration and sadness at the situation in Russia for
          protesters such as{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Pussy_Riot"
            target="_blank"
          >
            Pussy Riot
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="https://www.greenpeace.org/"
            target="_blank"
          >
            Greenpeace
          </Link>{" "}
          and asked via our mailing list if we would like to do something in
          support of Pussy Riot.
        </p>
        <p>
          Twenty of us said yes, and Glasgow based member Heidi Stewart (aka{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/a-bad-man"
            target="_blank"
          >
            A BAD MAN
          </Link>{" "}
          made the first concrete actions. Four weeks and many many emails later
          we had an international compilation mastered by AGF and artwork by
          female:pressure members{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/A-BAD-MAN-112653122162691/"
            target="_blank"
          >
            Heidi Stewart
          </Link>{" "}
          - drawing, and{" "}
          <Link
            className="clickLink"
            href="https://vimeo.com/jschuetzill"
            target="_blank"
          >
            Janina Sch&uuml;tz
          </Link>
          - graphic design. Some tracks have included tech footnotes by the
          artist, giving insight into their working methods and kit they use.
        </p>
        <h2> the compilation </h2>
        <p>
          Across a variety of countries, these electronic music producers of{" "}
          <Link
            className="clickLink"
            href="http://www.femalepressure.net/"
            target="_blank"
          >
            female:pressure
          </Link>{" "}
          offer their music in solidarity with{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Pussy_Riot"
            target="_blank"
          >
            Pussy Riot
          </Link>{" "}
          calling for freedom for imprisoned Pussy Riot members{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Nadezhda_Tolokonnikova"
            target="_blank"
          >
            Nadezhda Tolokonnikova
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Maria_Alyokhina"
            target="_blank"
          >
            Maria Alyokhina
          </Link>
          . We have heard that they may be set free, and hope that this effort
          increases exposure for their cause and celebrates their liberation.
        </p>
        <p>
          All money raised from this compilation will be donated directly to{" "}
          <Link
            className="clickLink"
            href="http://voiceproject.org/pussyriot/"
            target="_blank"
          >
            The Voice Project
          </Link>{" "}
          who is managing the International Support Fund for Pussy Riot.
        </p>
        <p>
          The Voice Project is managing the international support fund for{" "}
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Pussy_Riot"
            target="_blank"
          >
            Pussy Riot
          </Link>{" "}
          to aid with legal efforts to secure the freedom of the imprisoned
          members of the group, to meet the security, care and support needs of
          Nadya [
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Nadezhda_Tolokonnikova"
            target="_blank"
          >
            Nadezhda Tolokonnikova
          </Link>
          ] and Masha [
          <Link
            className="clickLink"
            href="http://en.wikipedia.org/wiki/Maria_Alyokhina"
            target="_blank"
          >
            Maria Alyokhina
          </Link>
          ] while they are incarcerated in the labor camps as well as care for
          their young children.
        </p>
        <h2> the tracks </h2>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=1/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by AGF (DE/FI)
        </Link>
        <p>
          Living in the arctic north I get to observe frozen landscapes a lot,
          it is incredible how versatile ice can break and it makes different
          sounds every time, depending on the way the ice froze, how fast for
          instance and on the temperature. The beat of the track was made of ice
          breaking and splashing. My daughter threw and cracked the ice while I
          recorded with a mobile Tascam recorder in Kilpisjarvi, Finland in
          2011. Later I sliced the recordings into the Logic sampler and crashed
          the beat. I dubbed with some bass, vocals and the iPad running iMPC
          and SAMPLR and SyloSynth. I mastered all tracks tof this compilation
          with Weiss Outboard Limiter.
          <br />
          In German we also have the saying of "Ice breaks" between people,
          where formerly there was a cold icy mood etc. Ice can break, sometimes
          it needs an ice breaker. I hope my track miraculously without him
          noticing melts Putin's heart.
          <br />
          Ice Breaker (Pussy Riot Solid Version) - written and performed by{" "}
          <Link
            className="clickLink"
            href="http://www.poemproducer.com/"
            target="_blank"
          >
            AGF
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=2/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Ipek Ipekcioglu feat. Asia Karajan
          (TR/CY/DE)
        </Link>
        <p>
          Atonal Resistance - written by{" "}
          <Link
            className="clickLink"
            href="http://www.djipek.com/"
            target="_blank"
          >
            Ipek Ipekcioglu
          </Link>{" "}
          / BerlinIstan{" "}
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=3/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Gudrun Gut (DE)
        </Link>
        <p>
          Mach Mich Gut - written by{" "}
          <Link
            className="clickLink"
            href="http://www.gudrungut.com/"
            target="_blank"
          >
            Gudrun Gut
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=4/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by SciFiSol (US)
        </Link>
        <p>
          This song is inspired in part by Videodrome, a film about a television
          programmer who discovers a broadcast signal featuring extreme violence
          and torture. In the film, reality unravels as the programmer discovers
          the signal's source, and in the interim renders the lines that
          separate reality and fantasy no longer apparent. Drawing
          interpretation from this theme, the lyrics to this song are about the
          growing political resistance just beyond what is reported on the
          nightly news, and speak of the urgent need to cast light upon and
          question the one behind the curtain who pulls the strings. Pussy Riot
          did just this, going out on a limb and taking the risks necessary to
          voice their important message that demands equality and highlights the
          importance of it. I support them and applaud them for their courage.
          <br />
          Nikki - written by{" "}
          <Link
            className="clickLink"
            href="http://www.scifisol.net/"
            target="_blank"
          >
            SciFiSol
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=5/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Olivia Louvel (UK/FR)
        </Link>
        <p>
          The methodology of this track is a combination of Pro-Tools and
          Ableton Live predominantly using Live's Beat Repeater clashing with
          the sound of a doll laughing or crying ( seems similar) which I had
          recorded previously. I chose this track for this compilation for a
          couple of reasons:
          <br />
          first because of the division, the divider, the rupture between
          mothers and children, the one who divides"You gonna make me cry" and
          secondly because of the insistent repetitive rhythmic pattern.
          <br />
          Eponymous track . The starting point for my album "Doll Divider" was
          derived from A4 paintings I made by using pages from fashion magazines
          and painting on top of the photos of the models to create an enhanced
          vivid distortion. Collectively these paintings are called "Processed
          Dolls".
          <br />
          Doll Divider - produced by{" "}
          <Link
            className="clickLink"
            href="http://www.olivialouvel.com/"
            target="_blank"
          >
            Olivia Louvel
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=6/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Caro C (UK)
        </Link>
        <p>
          This track came out on my debut album while I was in Berlin. I felt
          this track hit the spot for what I project to be the intentions of
          Pussy Riot.
          <br />
          For this track I created most of the arrangement and parts using
          hardware I collected over the years: Boss DR-770 & DR-660 drum
          machines; Roland SP-202 sampler; Alesis Air synth and vocals.
          <br />
          Then I took this live arrangement into the recording studio with
          Robert Ohm and we added additional production using Cubase.
          <br />V To The Dub (original wake up mix) - written by{" "}
          <Link
            className="clickLink"
            href="http://carocsound.com/"
            target="_blank"
          >
            Caro C
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=7/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Skr3amy (FR)
        </Link>
        <p>
          "Keeping You There" is about an insane man keeping a girl against her
          will. The hardest track I had to do, it took me 3 years. I used Logic
          in combination with Reason. I recorded the dialogue parts myself in a
          bathroom because of natural reverb, it was really interesting. I made
          it a real performance because playing the girl's part was very
          intense.
          <br />
          This was my first attempt to play with gender through voice effects,
          since I also recorded the man's voices myself.
          <br />
          I realized lately this track could also be about the Pussy Riot
          members and what's happening in Russia, with this mad man sending
          people to jail for political reasons.
          <br />
          Keeping You There - written and produced by Skr3amy
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=8/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Anna Bolena (IT/DE) &amp; Lady Maru
          (IT)
        </Link>
        <p>
          Rivolta - written by{" "}
          <Link
            className="clickLink"
            href="http://antonellapintus.blogspot.com/"
            target="_blank"
          >
            Anna Bolena
          </Link>{" "}
          and{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/ledi.maru.9"
            target="_blank"
          >
            Lady Maru
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=9/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by chra (AT)
        </Link>
        <p>
          this track was made partly during a train ride when i was reading the
          lettercorrespondence between Nadeshda Tolokonnikova and Slavoj Zizek.
          It was incredible to notice how strong words can be, so i decided to
          record an instrumental track in order to support this compilation.
          <br />
          "Two years of prison for Pussy Riot is our tribute to a destiny that
          gave us sharp ears, allowing us to sound the note A when everyone else
          is used to hearing G flat." NT 201302
          <br />
          I recorded some train noise w my iphone and used a sine wave program
          and reaktor gaugear, logic and ableton live.
          <br />
          Where is Nadeshda Tolokonnikova? - written by{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/chra"
            target="_blank"
          >
            chra
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=10/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Sonae (DE)
        </Link>
        <p>
          Entmutigt - written by{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/sonae"
            target="_blank"
          >
            Sonae
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=11/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Alice Rose (DK/DE)
        </Link>
        <p>
          Letting Go - written by{" "}
          <Link
            className="clickLink"
            href="http://www.alicerosemusic.com/"
            target="_blank"
          >
            Alice Rose
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=12/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Jennifer Touch (DE)
        </Link>
        <p>
          Fashion - written and produced by{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/touch.jennifer"
            target="_blank"
          >
            Jennifer Touch
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=13/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by A BAD MAN (UK)
        </Link>
        <p>
          Small Caverns And Bright Machines - written by{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/a-bad-man"
            target="_blank"
          >
            A BAD MAN
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=14/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Viy (IT/UK)
        </Link>
        <p>
          This track comes from a rhythm n'noise concept album called "Amoris
          Vulnus (The Wound Of Love)", dedicated to all victims of rape and
          abuse. I weave harsh noises and wailing, haunting vocals into a weft
          of techno beats to create a short-circuit between the enjoyment of the
          music and the terrifying tragedy it recalls.
          <br />
          Cries And Blisters - written by{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/viy-1"
            target="_blank"
          >
            Viy
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=15/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Xyramat (DE)
        </Link>
        <p>
          a work with the sound of a door in a prison
          <br />
          Open the doors for all pussy riots - written by{" "}
          <Link
            className="clickLink"
            href="https://soundcloud.com/xyramat"
            target="_blank"
          >
            Xyramat
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=16/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Vera Bremerton (IT/UK)
        </Link>
        <p>
          I wrote this track upon hearing the terrible news of Jyoti Singh
          Pandey being gang-raped and left to die in Delhi. Despite the anger
          and the sense of impotence it triggered in me, I wanted to give a
          message of hope: we must never stop fighting and striving for our
          lives and happiness. This is why the stanzas sound forlorn and
          desperate, but are then engulfed by the loud, high-pitched and
          strenuous chorus.
          <br />
          New Day - written by{" "}
          <Link
            className="clickLink"
            href="https://www.facebook.com/verabremertonpage"
            target="_blank"
          >
            Vera Bremerton
          </Link>
        </p>
        <iframe
          className="iframePussyRiot"
          src="https://bandcamp.com/EmbeddedPlayer/album=868599321/size=medium/bgcol=ffffff/linkcol=63b2cc/t=17/transparent=true/"
        ></iframe>
        <br />
        <Link
          className="clickLink"
          href="http://femalepressure.bandcamp.com/album/pussy-riot-freedom-compilation"
        >
          PUSSY RIOT FREEDOM compilation by Electric Indigo (AT)
        </Link>
        <p>
          "Waiting" is a snap-shot of a possibly endless process of
          deconstruction and disintegration. It is a live take and theoretically
          could sound different and last much longer. I processed recordings of
          breaking glasses in various, concurrent ways by means of granular
          synthesis and spectral interpolation. My favorite tools to do so are
          Robert Henke's MaxForLive devices{" "}
          <Link
            className="clickLink"
            href="http://roberthenke.com/technology/granulator.html"
            target="_blank"
          >
            Granulator
          </Link>{" "}
          and GrainFreeze and Michael Norris'{" "}
          <Link
            className="clickLink"
            href="http://www.michaelnorris.info/software/soundmagic-spectral.html"
            target="_blank"
          >
            Spectral DroneMaker
          </Link>
          .<br />
          All percussive sounds but the bass drum are made of granulated voices
          - these female voices are very present but hardly recognizable as
          such. Sometimes, though, voices seem to be counting... but they cannot
          proceed, they don't make headway. "Time stretch" takes on a different
          meaning while the glasses keep cracking.
          <br />
          Waiting - written and produced by{" "}
          <Link
            className="clickLink"
            href="http://indigo-inc.at/"
            target="_blank"
          >
            Electric Indigo
          </Link>
          , December 2013
        </p>
        <h2> press and reviews </h2>
        2013-12-12 - femmecult -{" "}
        <Link
          className="clickLink"
          href="http://www.femmecult.com/sound/pussy-riot-freedom-compilation/"
          target="_blank"
        >
          PUSSY RIOT FREEDOM COMPILATION
        </Link>
        <br />
        2013-12-12 - comfortzone -{" "}
        <Link
          className="clickLink"
          href="http://www.comfortzonemusic.com/pussy-riot-freedom-compilation"
          target="_blank"
        >
          PUSSY RIOT FREEDOM COMPILATION
        </Link>
        <br />
        2013-12-12 - popkontext -{" "}
        <Link
          className="clickLink"
          href="http://www.popkontext.de/index.php/2013/12/12/netzwerk-female-pressure-prasentiert-pussy-riot-freedom-compilation/"
          target="_blank"
        >
          Netzwerk Female Pressure pr&auml;sentiert Pussy Riot Freedom
          Compilation
        </Link>
        <br />
        2013-12-12 - the Strangler -{" "}
        <Link
          className="clickLink"
          href="http://lineout.thestranger.com/lineout/archives/2013/12/12/femalepressure-comp-benefits-imprisoned-pussy-riot-members"
          target="_blank"
        >
          female:pressure Comp Benefits Imprisoned Pussy Riot Members
        </Link>
        <br />
        2013-12-12 - nowamuzyka -{" "}
        <Link
          className="clickLink"
          href="http://www.nowamuzyka.pl/2013/12/12/nowa-elektronika-wspiera-pussy-riot/"
          target="_blank"
        >
          Nowa elektronika wspiera Pussy Riot
        </Link>
        <br />
        2013-12-13 - thegirlsare -{" "}
        <Link
          className="clickLink"
          href="http://www.thegirlsare.com/2013/12/13/read-all-about-it-femalepressure/"
          target="_blank"
        >
          All-female EDM and digital art collective female:pressure have
          released a new compilation album in aid of Pussy Riot.
        </Link>
        <br />
        2013-12-13 - electronic beats -{" "}
        <Link
          className="clickLink"
          href="http://www.electronicbeats.net/en/features/columns/editors-choice/editors-choice-december-13th-2013/"
          target="_blank"
        >
          Kanye East for Pussy Riot - "I Know That Pussy Riot Ain't Free"
        </Link>
        <br />
        2013-12-14 - clubbingspain.com -{" "}
        <Link
          className="clickLink"
          href="http://www.clubbingspain.com/noticias/2013/pussy-riot-freedom.html"
          target="_blank"
        >
          Pussy Riot Freedom
        </Link>
        <br />
        2013-12-16 - CAT WERK IMPRINT -{" "}
        <Link
          className="clickLink"
          href="http://www.catwerkimprint.com/pussy-riot-freedom-compilation/"
          target="_blank"
        >
          Pussy Riot Freedom compilation
        </Link>
        <br />
        2013-12-16 - FSK -{" "}
        <Link
          className="clickLink"
          href="http://www.fsk-hh.org/blog/2013/12/16/pussy_riot_freedom_compilation"
          target="_blank"
        >
          Pussy Riot Freedom Compilation
        </Link>
        <br />
        2013-12-16 - BLN.FM -{" "}
        <Link
          className="clickLink"
          href="http://www.bln.fm/2013/12/geballte-techno-frauen-power-fur-pussy-riot/"
          target="_blank"
        >
          Geballte Techno-Frauen-Power f&uuml;r Pussy Riot
        </Link>
        <br />
        2013-12-17 - WICKED STYLE -{" "}
        <Link
          className="clickLink"
          href="http://wickedstyle.neural.it/2013/12/femalepressure-pussy-riot-freedom-compilation/"
          target="_blank"
        >
          Female:Pressure - Pussy Riot Freedom Compilation
        </Link>
        <br />
        2013-12-17 - Women's View on News -{" "}
        <Link
          className="clickLink"
          href="http://www.womensviewsonnews.org/2013/12/supporting-pussy-riot/"
          target="_blank"
        >
          Supporting Pussy Riot
        </Link>
        <br />
        2013-12-18 - BLISSTOPIC -{" "}
        <Link
          className="clickLink"
          href="http://www.blisstopic.com/index.php/noticias/item/925-recopilacion-pussy-riot-freedom-female-pressure"
          target="_blank"
        >
          RECOPILACI&Oacute;N PUSSY RIOT FREEDOM
        </Link>
        <br />
        2013-12-18 - SIDE-LINE -{" "}
        <Link
          className="clickLink"
          href="http://www.side-line.com/news_comments.php?id=50561_0_2_0_C"
          target="_blank"
        >
          Olivia Louvel featured on 'Pussy Riot Freedom' compilation
        </Link>
        <br />
        2013-12-18 - Amnesty International Deutschland -{" "}
        <Link
          className="clickLink"
          href="http://www.amnesty.de/2013/12/17/pussy-riot-freedom-compilation-veroeffentlicht-am-11-dezember-2013"
          target="_blank"
        >
          PUSSY RIOT FREEDOM COMPILATION - VER&Ouml;FFENTLICHT AM 11. DEZEMBER
          2013
        </Link>
        <br />
        2013-12-18 - KITMONSTERS -{" "}
        <Link
          className="clickLink"
          href="http://www.kitmonsters.com/blog/pussy-riot-freedom-compilation"
          target="_blank"
        >
          Pussy Riot Freedom Compilation
        </Link>
        <br />
        2013-12-18 - FM4 -{" "}
        <Link
          className="clickLink"
          href="http://fm4.orf.at/stories/1730212/"
          target="_blank"
        >
          Pussy Riot bald frei
        </Link>
        <br />
        2013-12-18 - SPIN -{" "}
        <Link
          className="clickLink"
          href="http://www.spin.com/articles/pussy-riot-freedom-russian-amnesty-compilation-stream/"
          target="_blank"
        >
          Pussy Riot Members to Go Free as Russian Amnesty Passes
        </Link>
        <br />
        2013-12-19 - BBC -{" "}
        <Link
          className="clickLink"
          href="http://www.bbc.co.uk/programmes/b03ls9jt"
          target="_blank"
        >
          Arts Extra
        </Link>{" "}
        interview with Olivia Louvel at 2'10
        <br />
        2013-12-20 - taz.de -{" "}
        <Link
          className="clickLink"
          href="http://www.taz.de/Kuenstlersolidaritaet-mit-Pussy-Riot/!129753/"
          target="_blank"
        >
          K&uuml;nstlersolidarit&auml;t mit Pussy Riot: Noch viel mehr Druck
        </Link>
        <br />
        2013-12-20 - arte.tv -{" "}
        <Link
          className="clickLink"
          href="http://www.arte.tv/fr/interview-exclusive-des-pussy-riot/7730030.html"
          target="_blank"
        >
          TRACKS [fr]
        </Link>{" "}
        &amp;{" "}
        <Link
          className="clickLink"
          href="http://www.arte.tv/de/pussy-riot/7730026,CmC=7730030.html"
          target="_blank"
        >
          TRACKS [de]
        </Link>
        <br />
        2014-01-07 - Radio FRO -{" "}
        <Link
          className="clickLink"
          href="http://dorninger.servus.at/fadimat105_january2014"
          target="_blank"
        >
          Fadimat105
        </Link>
        <br />
        <h2> compilation credits </h2>
        <table>
          <tbody>
            <tr>
              <td>idea</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.poemproducer.com/"
                  target="_blank"
                >
                  AGF
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/A-BAD-MAN-112653122162691/"
                  target="_blank"
                >
                  A BAD MAN
                </Link>
              </td>
            </tr>

            <tr>
              <td>artwork</td>
              <td>
                <Link
                  className="clickLink"
                  href="https://vimeo.com/jschuetzill"
                  target="_blank"
                >
                  Janina Sch&uuml;tz
                </Link>{" "}
                - graphic design &amp;{" "}
                <Link
                  className="clickLink"
                  href="https://www.facebook.com/A-BAD-MAN-112653122162691/"
                  target="_blank"
                >
                  Heidi Stewart
                </Link>{" "}
                - drawing
              </td>
            </tr>

            <tr>
              <td>mastering</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.poemproducer.com/"
                  target="_blank"
                >
                  AGF
                </Link>
              </td>
            </tr>

            <tr>
              <td>track order</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.gudrungut.com/"
                  target="_blank"
                >
                  Gudrun Gut
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.poemproducer.com/"
                  target="_blank"
                >
                  AGF
                </Link>
              </td>
            </tr>

            <tr>
              <td>release text</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://carocsound.com/"
                  target="_blank"
                >
                  Caro C
                </Link>
              </td>
            </tr>

            <tr>
              <td>compilation title</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.gudrungut.com/"
                  target="_blank"
                >
                  Gudrun Gut
                </Link>
              </td>
            </tr>

            <tr>
              <td>bandcamp set-up</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.olivialouvel.com/"
                  target="_blank"
                >
                  Olivia Louvel
                </Link>
              </td>
            </tr>

            <tr>
              <td>contact with The Voice Project</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.olivialouvel.com/"
                  target="_blank"
                >
                  Olivia Louvel
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.voiceproject.org/"
                  target="_blank"
                >
                  Hunter Heaney
                </Link>
              </td>
            </tr>

            <tr>
              <td>contact with Amnesty Deutschland</td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.djipek.com/"
                  target="_blank"
                >
                  Ipek Ipekcioglu
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.amnesty.de/"
                  target="_blank"
                >
                  Anna Block
                </Link>
              </td>
            </tr>

            <tr>
              <td>
                distribution via{" "}
                <Link
                  className="clickLink"
                  href="https://itunes.apple.com/at/album/id785451416"
                  target="_blank"
                >
                  iTunes
                </Link>{" "}
                and other stores
              </td>
              <td>
                <Link
                  className="clickLink"
                  href="http://www.morrmusic.com/"
                  target="_blank"
                >
                  Jens Alder
                </Link>{" "}
                &amp;{" "}
                <Link
                  className="clickLink"
                  href="http://www.m-enterprise.de/"
                  target="_blank"
                >
                  Gudrun Gut
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
        <h2> contact </h2>
        <Link
          className="clickLink"
          href="https://femalepressure.bandcamp.com"
          target="_blank"
        >
          femalepressure.bandcamp.com
        </Link>
        <br />
        <br />
        For further requests and feedback please contact{" "}
        <Link className="clickLink" href="mailto:bandcamp@femalepressure.net">
          bandcamp at femalepressure dot net
        </Link>
        .
        <br />
        <br />
        <h2> artwork </h2>
        Click on the image below to download a 300 dpi version:
        <br />
        <br />
        <a className="clickLink" href="/images/pussyriotfreedom-300dpi.jpg">
          <Image
            unoptimized={true}
            src="/images/pussyriotfreedom.jpg"
            width="700"
            height="700"
            alt="PUSSY RIOT FREEDOM"
          />
        </a>
      </section>
    </>
  )
}
