// PERSPECTIVES festival 2013 programme: the talks and the workshops, transcribed
// from the retired WordPress pages
//   https://femalepressure.wordpress.com/festival2013/talk-guests/
//   https://femalepressure.wordpress.com/festival2013/workshops/

export type ProgrammeLink = {
  label: string
  url: string
}

export type Talk = {
  time: string
  title: string
  /** the "by ..." or "Moderated by ... / with ..." credit line */
  speakers: string
  description: string
}

export type TalkDay = {
  day: string
  items: Talk[]
}

export type Instructor = {
  name: string
  /** continues the sentence started by the name, which renders bold before it */
  bio: string
  links: ProgrammeLink[]
}

export type Workshop = {
  date: string
  title: string
  by: string
  description: string
  descriptionLinks: ProgrammeLink[]
  requirements: string
  requirementLinks: ProgrammeLink[]
  instructorLabel: string
  instructors: Instructor[]
}

export type WorkshopSection = {
  title: string
  workshops: Workshop[]
}

export const talksIntro: string[] = [
  "In order to explore the issue described above we have organised TALKING PERSPECTIVES, a programme of talks that will bring together a range of key actors in the field, who work, write and conduct research as artists and curators, for discussions and an open exchange of experiences and perspectives - with the ultimate goal of developing concrete approaches and solutions for the future together.",
  "Please note that most of the talks will be given in German. If you like to support us as an on-site translator, please feel free to let us know.",
]

export const talkDays: TalkDay[] = [
  {
    day: "Thursday, September 12",
    items: [
      {
        time: "4:00 pm",
        title: "Welcome to the female:pressure PERSPECTIVES Festival",
        speakers:
          "by Susanne Kirchmayr [Electric Indigo, founder of female:pressure]",
        description:
          "As a preliminary talk leading into the main topic, Susanne Kirchmayr will present the female:pressure network, founded in back in 1998, and the results of the latest FACTS report.",
      },
      {
        time: "4:30 pm",
        title:
          "Keynote: Diversity and Otherness: The Polarising Nature of Pop Music",
        speakers: "by Susanne Binas-Preisendörfer [University of Oldenburg]",
        description:
          "Susanne Binas-Preisendörfer will then give a second preliminary talk on the exclusion mechanisms currently practised in pop music.",
      },
      {
        time: "5:00 pm",
        title: "Panel #1: Status Quo - situation of women in electronic music",
        speakers:
          "Moderated by Stefanie Alisch [Musicologist, DJ] / with Andrea Götzke [newthinking], Katrin Richter [Wicked Magazine Buenos Aires, DJ], Nico Deuster [Krake Festival], Susanne Binas-Preisendörfer [University of Oldenburg], Susanne Kirchmayr [female:pressure]",
        description:
          "For our first talk round ‘Status Quo’ we have invited several experts from research, cultural promotion, artists, curators and journalists to discuss the current situation of women in electronic music from a range of different perspectives. What is the status quo today? What positive changes have been achieved since the founding of female:pressure 15 years ago and what needs to happen now as a matter of urgency? As a starting point we will discuss here the possible reasons behind the results of the FACTS studies and the extreme inequality in the presence of female and male acts, analyse the relevant factors, dynamics and mechanisms, and define potential solutions to be explored together in the following panels.",
      },
      {
        time: "6:30 pm",
        title:
          "Panel #2: Going Public - visibility of women in electronic music",
        speakers:
          "Moderated by Sonja Eismann [Missy Magazin] / with Anne Roth [50prozent.blog, Tactical Tech], Sascha Kösch [De:Bug], Sandra Passaro [Stars & Heroes, public relations], Vina Yun [journalist]",
        description:
          "The female:pressure database currently lists around 1,300 women from 58 countries who are active in electronic music and the digital arts. This represents only a small segment of all the women working in the field. In this regard, rather than perpetuating an alleged lack of female artists, we need to question why female DJs and producers seem to be less visible to the public than their male counterparts. In our second panel ‘Going Public’ we will discuss the reasons behind this lack of visibility of women with representatives from [music] journalism and public relations.",
      },
    ],
  },
  {
    day: "Friday, September 13",
    items: [
      {
        time: "4:30 pm",
        title:
          "Keynote: Social Networks and Gendered Trajectories in European DJ Cultures",
        speakers: "by Rosa Reitsamer [Institute for Music Sociology, Vienna]",
        description:
          "As a preliminary talk leading into the second part of the talks programme, Rosa Reitsamer will speak about career trajectories in European DJ culture and reveal the barriers often encountered by women DJs in particular.",
      },
      {
        time: "5:00 pm",
        title:
          "Panel #3: Bookers' Roundtable - decision-making and booking practices",
        speakers:
          "Moderated by Sonja Eismann [Missy Magazin] / with Jan Rohlf [CTM Festival], Mats Almegård [Volt Festival/SE], Rosa Reitsamer [Institute for Music Sociology, Vienna], Stefan Lehmkuhl [Melt! Festival], Leah King & Maebh Murphy [Listen Up! Festival]",
        description:
          "In the third panel discussion ‘Bookers’ Roundtable’ we will engage the curators of the Melt! and CTM festivals - both of which were also included in the FACTS report - in a direct dialogue and ask them about the specific reasons behind the glaring inequality between female and male acts in their lineups. The Listen Up! Festival will be used as a contrasting example of an explicitly gender-focused approach and the various decisions made by the curators will be compared. Does the need for commercial success take precedence over a cultural and socially diverse festival programme? Are male-dominated festival lineups - such as this year’s Atonal Festival - actually more successful?",
      },
      {
        time: "6:30 pm",
        title: "Panel #4: Artists' Roundtable - experiences and strategies",
        speakers:
          "Moderated by Alexandra Dröner [Sick Girls, DJ] / with Acid Maria [DJ], Chra [artist/label owner], Gudrun Gut [artist/label owner], Sarah Farina [DJ/promoter]",
        description:
          "In the fourth panel discussion ‘Artists’ Roundtable’ the previously discussed factors will be summarised and, as a conclusion to the talks programme, the artists will be given the opportunity to discuss the issues from their own perspectives. We will explore the strategies they have developed for themselves in their professional lives: How do they deal with being the ‘token female’ at parties and festivals? What possibilities are there for successfully presenting one’s artistic work to the public regardless of gender? What recommendations would they give to other artists?",
      },
    ],
  },
]

export const workshopSections: WorkshopSection[] = [
  {
    title: "AUDIO WORKSHOPS",
    workshops: [
      {
        date: "12.09.2013",
        title: "NI Traktor workshop",
        by: "DJ freshfluke",
        description:
          "The workshops familiarizes participants with the functionalities of the software to improve one's DJ performance and to learn new techniques associated with Traktor.",
        descriptionLinks: [],
        requirements: "Laptop, NI Traktor software, optional: controller",
        requirementLinks: [],
        instructorLabel: "instructor:",
        instructors: [
          {
            name: "DJ freshfluke",
            bio: "is a pioneer in digital DJing. As long time author of the TRAKTOR DJ-Software manuals she loves to share her knowledge as forums moderator for Native Instruments and American DJ. She started in 1999, organized a lot of parties, was spinning on countless open mic sessions and has rocked the best hiphop clubs not only in Germany",
            links: [
              {
                label: "http://www.freshfluke.de",
                url: "http://www.freshfluke.de/",
              },
            ],
          },
        ],
      },
      {
        date: "13.09.2013",
        title: "Ableton Live 9 workshop",
        by: "Maya C. Sternel [Ableton certified trainer] & Madeleine Bloom",
        description:
          "The hands-on workshop introduces certain aspects of the extensive possibilities of Ableton Live with a special focus on programming beats and loops, remixing and performing live",
        descriptionLinks: [],
        requirements:
          "Laptop, Ableton Live 9 [Standard or Suite edition, available as free 30-days trial version], headphones, optional: audio interface, midi controllers",
        requirementLinks: [
          {
            label: "https://www.ableton.com/en/trial",
            url: "https://www.ableton.com/en/trial/",
          },
        ],
        instructorLabel: "instructors:",
        instructors: [
          {
            name: "Maya Consuelo Sternel",
            bio: '[a.k.a. Donna Maya] is a Berlin based musician, studied audio engineer and the very first female Ableton Certified Trainer. Her music is characterized by dubstep flavored beats, deep rooted bass lines and unexpected sound fills. Her creative style led to invitations to perform at Sonar in Barcelona, Transmediale in Berlin and at "Pinakothek der Moderne" in Munich. She released her music on national and international labels, composed turntable concerts for philharmonic orchestra and DJ as well as contributions for soundtracks like the movie "kurz und schmerzlos" by Fatih Akim. She regularly writes for the "Beat" magazine and is author of the book "Beat Programmierung". Maya teaches at the yoyosonic music institute as well as on her own online school UPSTART Online Music Education.',
            links: [
              { label: "https://donnamaya.de", url: "https://donnamaya.de/" },
            ],
          },
          {
            name: "Madeleine Bloom",
            bio: "is a musician, producer, multi-instrumentalist and singer from Berlin with her own label Quixotica Records. She studied Electroacoustic Music at the Franz Liszt Conservatory and employs the acquired methods to create her unique blend of electronica pop. Madeleine’s music has garnered praise from renowned producers like Guy Sigsworth and Rupert Hine as well as a personal invitation from Grammy winner Imogen Heap to support her live. In the last few years she's worked as a technical support for Ableton. Now she runs Sonic Bloom, continuing to help other people to make music teaching Ableton Live and music production in online courses, workshops and one-to-one lessons",
            links: [
              {
                label: "https://sonicbloom.net",
                url: "https://sonicbloom.net/",
              },
              {
                label: "http://madeleinebloom.com",
                url: "http://madeleinebloom.com/",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "VIDEO WORKSHOPS",
    workshops: [
      {
        date: "12.09.2013",
        title: "modul8 workshop",
        by: "VJ Kalma",
        description:
          "An introduction of Modul8 software, a very flexible tool , used in domains as diverse as VJing, contemporary art, live performances, theater and video production. You'll learn how to produce your own video clips and mix them in real time",
        descriptionLinks: [],
        requirements:
          "Mac computer and a video editor software, video cameras, MIDI controllers are welcome. We'll supply a full Modul8 license, that will work for one month",
        requirementLinks: [
          {
            label: "https://www.garagecube.com/modul8-v2",
            url: "https://www.garagecube.com/modul8-v2/",
          },
        ],
        instructorLabel: "instructor:",
        instructors: [
          {
            name: "VJ kalma",
            bio: "is a visual artist and sound technician living in Berlin. Her way of viewing visual art can’t separated from her sound background. Her work is spontaneous and an experimentation between languages",
            links: [
              {
                label: "https://www.kalmalab.com",
                url: "https://www.kalmalab.com/",
              },
            ],
          },
        ],
      },
      {
        date: "13.09.2013",
        title: "Isadora + Ableton Live workshop",
        by: "StratoFyzika [ Aikia & Akkamiau ]",
        description:
          "Introduction to video/audio interaction for performance and live visuals, using Ableton Live and Isadora. We’ll learn how these softwares work and how they can be linked together, as well as how to set up live video and sound production together with external MIDI devices, creating easy patches and use them in real time production",
        descriptionLinks: [],
        requirements:
          "Mac or PC computer and the software, video cameras, MIDI controllers, synthesizers are welcome. Please install a version of Isadora and Live 9",
        requirementLinks: [
          {
            label: "https://troikatronix.com/get-it",
            url: "https://troikatronix.com/get-it/",
          },
          {
            label: "https://www.ableton.com/en/trial",
            url: "https://www.ableton.com/en/trial/",
          },
        ],
        instructorLabel: "instructors:",
        instructors: [
          {
            name: "StratoFyzika",
            bio: "is a collective creating movement-based interactive audiovisual performances. Three artists of various backgrounds; each representing one “stratum” audio, visual and movement layer. We continue in the tradition of Gesamtkunstwerk, researching sound waves, visual projection and dance movements connected through interactive technologies as an interdisciplinary way to achieve an aesthetic and sensorial experience, where numbers, frequencies and bodies merge into a final equation on stage. This workshop will be held by two members Akkamiau / audio [CZ] and Aikia / video [IT]",
            links: [
              {
                label: "http://cargocollective.com/StratoFyzika",
                url: "http://cargocollective.com/StratoFyzika",
              },
            ],
          },
          {
            name: "Aikia",
            bio: "- stage name of Alessandra Leone - born 1983 in Milan, currently based in Berlin. Trained [motion] graphics designer and self taught programmer. Highly fascinated by perception, consciousness and reality, with a strong eye for detail and a passion for creating interesting interactive experiences and animated sequences, is live video performer,motion graphics animator, editor and teacher. Is part of Stratofyzika - collective creating movement-based interactive audiovisual performances - and open*cluster - vjing collaborative project",
            links: [
              {
                label: "https://alessandraleone.com",
                url: "https://alessandraleone.com/",
              },
            ],
          },
          {
            name: "Akkamiau",
            bio: "* photo grabber * video artheist * music composter * stories generator * * experiments on the field of visual and audio art always tweaking around the equations, weird matters, spiritual energy, fictional time and space * freezing past in obsessive loops of moving pictures, illusive disappearing installations, sound labyrinths of hermetical knowledge * soft paws on the path * * audio and visual production of performance artist Lenka Kocisova, recently PhD. student at the Faculty of Fine Arts VUT Brno, Czech republic",
            links: [
              {
                label: "https://akkamiau.weebly.com",
                url: "https://akkamiau.weebly.com/",
              },
            ],
          },
        ],
      },
    ],
  },
]

export const workshopFee =
  "Workshop fee: € 10  [per workshop / per participant]. Number of participants is limited!"

// ---------------------------------------------------------------------------
// the 2015 edition. no pages survive for it: everything below comes from the
// description of the festival video, which is linked rather than embedded.

export type Act2015 = {
  name: string
  country: string
  /** f:p profile slug, e.g. "aschka" for /p/aschka. absent when there is no profile */
  profile?: string
  /** external link, used for the visualpulse vimeo group */
  url?: string
  /** the part of the name before the linked bit, when only part of it links */
  namePrefix?: string
}

export const festival2015 = {
  title: "female:pressure PERSPECTIVES festival 2015",
  dateline: "25 september 2015 :// about blank, berlin",
  about:
    "The Perspectives festival is back after the first successful event that took place in 2013 with the objective of raising awareness on gender issues and increasing the visibility of female artists in the electronic music scene. female:pressure, an international network and database of 1,520 women musicians, artists and academics in 66 countries, is the inspiration behind the festival series with concerts, DJs, VJs and talks.",
  lineup: [
    { name: "Aschka", country: "CA", profile: "aschka" },
    { name: "Borusiade", country: "RO", profile: "borusiade" },
    { name: "Clara Moto", country: "AT", profile: "clara-moto" },
    { name: "Donna Maya", country: "DE", profile: "donna-maya" },
    { name: "Dorit Chrysler", country: "US", profile: "dorit-chrysler" },
    // hiT\u0341H\u0259r\u02c8to\u0361o is no longer a member, so only aikia links
    {
      namePrefix: "hiT\u0341H\u0259r\u02c8to\u0361o + ",
      name: "aikia",
      country: "CZ + IT",
      profile: "aikia",
    },
    { name: "Kaltès", country: "BE", profile: "kaltes" },
    { name: "Kate Miller", country: "AU", profile: "kate-miller" },
    { name: "Magda El Bayoumi", country: "DE", profile: "magda-el-bayoumi" },
    { name: "Monya", country: "DE", profile: "monya" },
    { name: "Perera Elsewhere", country: "UK", profile: "mother-perera" },
    { name: "Reka", country: "ES", profile: "reka" },
    {
      name: "female:pressure visualpulse",
      country: "",
      url: "https://vimeo.com/groups/fpvisualpulse",
    },
  ] as Act2015[],
  panel: {
    title: "Perspectives and Limits of Sub-Cultural Diversity",
    curatedBy: "Bianca Ludewig",
    curatedByProfile: "jukebox-utopia",
  },
  video: {
    label: "female:pressure PERSPECTIVES festival 2015 [video]",
    url: "https://www.youtube.com/watch?v=4A5I-F03Rds",
  },
  credits: [
    "camera by Beate Kunath and Akkamiau",
    "edit by Alessandra Aikia Leone",
    "music by Aschka",
  ],
  funding: [
    "Kindly supported by Senate Chancellery Cultural Affairs Women Artists Program.",
    "Funded by Musicboard Berlin GmbH",
  ],
}
