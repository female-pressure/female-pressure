export type FactsEntry = {
  /** festival / label / chart name, exactly as it appeared in 2013 */
  name: string
  /** one or more count lines belonging to that entry */
  lines: string[]
}

export type FactsGroup = {
  /** country heading, or null for sections that are not grouped by country */
  country: string | null
  entries: FactsEntry[]
}

export type FactsSection = {
  number: string
  title: string
  groups: FactsGroup[]
}

export const factsIntro =
  "electronic, pop, techno, dj-related counts… festival and label quotas as well as other numbers. these infos have been collected by female:pressure artists."

export const factsSections: FactsSection[] = [
  {
    number: "1",
    title: "festivals",
    groups: [
      {
        country: "australia",
        entries: [
          {
            name: "unsound Adelaide 2012",
            lines: ["total: 9 acts / female: 0 / mixed: 0 / male: 9"],
          },
        ],
      },
      {
        country: "austria",
        entries: [
          {
            name: "Ars Electronica 2012",
            lines: ["total: 130 / female: 32 / mixed: 3 / male: 95"],
          },
          {
            name: "e_may Festival 2012",
            lines: [
              "total: 22 composers / female: 22 / male: 0",
              "total: 8 paid commissions for compositions / female: 8 / male: 0",
              "total: 18 acts / female: 9 / mixed: 8 / male: 1",
            ],
          },
          {
            name: "music unlimited 2012",
            lines: ["total: 28 acts / female: 6 / mixed: 4 / male: 18"],
          },
          {
            name: "Springfestival 2013",
            lines: [
              "total: 74 acts / female: 2 / trans: 1 / mixed: 4 / male: 67",
            ],
          },
          {
            name: "Urban Art Forms 2013",
            lines: ["total: 50 acts / female: 1 / mixed: 2 / male: 47"],
          },
        ],
      },
      {
        country: "belgium",
        entries: [
          {
            name: "Dour Festival 2012",
            lines: ["total: 232 acts / female: 5 / mixed: 17 / male: 210"],
          },
          {
            name: "I Love Techno 2012",
            lines: ["total: 37 acts / female: 0 / mixed: 1 / male: 36"],
          },
        ],
      },
      {
        country: "canada",
        entries: [
          {
            name: "Mutek Montreal 2012",
            lines: ["total: 56 acts / female: 4 / mixed: 6 / male: 46"],
          },
        ],
      },
      {
        country: "croatia",
        entries: [
          {
            name: "LostTheory 2013",
            lines: ["total: 126 acts / female: 2 / mixed: 0 / male: 124"],
          },
        ],
      },
      {
        country: "czech republic",
        entries: [
          {
            name: "Lunchmeat Festival 2012",
            lines: ["total: 22 acts / female: 3 / mixed: 4 / male: 15"],
          },
        ],
      },
      {
        country: "denmark",
        entries: [
          {
            name: "Roskilde Festival 2011",
            lines: ["total: 226 acts / female: 14 / mixed: 23 / male: 189"],
          },
          {
            name: "SPOT Festival 2012",
            lines: [
              "total: 121 acts / female: 20 / mixed: 19 / male: 82",
              "total: 41 seminar speakers / female: 11 / male: 30",
            ],
          },
        ],
      },
      {
        country: "finland",
        entries: [
          {
            name: "Flow Festival 2012",
            lines: ["total: 133 acts / female: 7 / mixed: 24 / male: 102"],
          },
        ],
      },
      {
        country: "france",
        entries: [
          {
            name: "Les Femmes s'en Mêlent 2013",
            lines: ["total: 26 acts / female: 22 / mixed: 4 / male: 0"],
          },
          {
            name: "Nuits Sonores 2013",
            lines: ["total: 167 acts / female: 12 / mixed: 9 / male: 146"],
          },
        ],
      },
      {
        country: "germany",
        entries: [
          {
            name: "Berlin Festival 2012",
            lines: ["total: 87 acts / female: 12 / mixed: 9 / male: 66"],
          },
          {
            name: "c/o pop 2012",
            lines: ["total: 82 acts / female: 14 / mixed: 14 / male: 54"],
          },
          {
            name: "CTM Festival 2013",
            lines: [
              "total: 181 acts / female: 18 / mixed: 7 / unknown: 3 / male: 153",
            ],
          },
          {
            name: "frameworks festival 2013",
            lines: ["total: 9 acts / female: 1 / mixed: 0 / male: 8"],
          },
          {
            name: "Fusion Festival 2012",
            lines: ["total: 74 live acts / female: 4 / mixed: 3 / male: 67"],
          },
          {
            name: "Fusion Festival 2012",
            lines: ["total: 177 bands / female: 20 / mixed: 50 / male: 107"],
          },
          {
            name: "Krake Festival 2013",
            lines: ["total: 37 acts / female: 4 / mixed: 0 / male: 33"],
          },
          {
            name: "Les Femmes s'en Mêlent 2011",
            lines: ["total: 13 acts / female: 10 / mixed: 3 / male: 0"],
          },
          {
            name: "Melt! Festival 2012",
            lines: ["total: 59 main acts / female: 5 / mixed: 6 / male: 48"],
          },
          {
            name: "Wax Treatment Africa Special 2012",
            lines: ["total: 31 acts / female: 0 / mixed: 1 / male: 30"],
          },
        ],
      },
      {
        country: "georgia",
        entries: [
          {
            name: "unsound Tbilisi 2012",
            lines: ["total: 15 acts / female: 1 / mixed: 0 / male: 14"],
          },
        ],
      },
      {
        country: "japan",
        entries: [
          {
            name: "Metamorphose 2012",
            lines: ["total: 20 acts / female: 1 / mixed: 1 / male: 18"],
          },
          {
            name: "Sónar Sound Tokyo 2012",
            lines: ["total: 47 acts / female: 4 / mixed: 1 / male: 42"],
          },
          {
            name: "Taico Club 2012",
            lines: ["total: 25 acts / female: 0 / mixed: 4 / male: 21"],
          },
        ],
      },
      {
        country: "netherlands",
        entries: [
          {
            name: "TodaysArt 2012",
            lines: ["total: 198 acts / female: 12 / mixed: 10 / male: 176"],
          },
        ],
      },
      {
        country: "norway",
        entries: [
          {
            name: "Ekkofestivalen 2012",
            lines: ["total: 29 acts / female: 1 / mixed: 3 / male: 25"],
          },
          {
            name: "BY:LARM 2013",
            lines: ["total: 134 acts / female: 29 / mixed: 13 / male: 92"],
          },
        ],
      },
      {
        country: "poland",
        entries: [
          {
            name: "Les Femmes s'en Mêlent 2011",
            lines: ["total: 9 acts / female: 7 / mixed: 2 / male: 0"],
          },
          {
            name: "unsound 2012",
            lines: ["total: 95 acts / female: 7 / mixed: 5 / male: 83"],
          },
        ],
      },
      {
        country: "portugal",
        entries: [
          {
            name: "Boom Festival 2012",
            lines: [
              "total: 171 acts / female: 5 / mixed: 4 / unknown: 7 / male: 155",
            ],
          },
          {
            name: "Neopop Festival 2012",
            lines: ["total: 48 acts / female: 3 / mixed: 0 / male: 45"],
          },
        ],
      },
      {
        country: "spain",
        entries: [
          {
            name: "Mutek Espagne 2013",
            lines: ["total: 24 acts / female: 1 / mixed: 1 / male: 22"],
          },
          {
            name: "Sónar 2013",
            lines: ["total: 64 acts / female: 2 / mixed: 4 / male: 58"],
          },
        ],
      },
      {
        country: "sweden",
        entries: [
          {
            name: "Norbergfestival 2012",
            lines: ["total: 78 acts / female: 12 / mixed: 0 / male: 62"],
          },
          {
            name: "Volt Festival 2013",
            lines: ["total: 19 acts / female: 8 / mixed: 0 / male: 11"],
          },
          {
            name: "Volt Festival 2012",
            lines: ["total: 18 acts / female: 5 / mixed: 1 / male: 12"],
          },
        ],
      },
      {
        country: "switzerland",
        entries: [
          {
            name: "Electron Festival 2013",
            lines: ["total: 97 acts / female: 6 / mixed: 6 / male: 85"],
          },
        ],
      },
      {
        country: "united kingdom",
        entries: [
          {
            name: "50 Years of Minimalism 2012",
            lines: [
              "total repertoire: 18 / female: 1 / mixed: 1 / male: 16",
              "total performers: 9 / female: 4 / male: 5",
            ],
          },
          {
            name: "De Montfort electroacoustic concerts 2010",
            lines: [
              "curator: 1 male / guests: 2 male / symposium: 4 male",
              "concert: 7 male + semiconductor [1 male, 1 female]",
              "7 male performers / 2 female dancers",
            ],
          },
          {
            name: "Electric Spring 2013",
            lines: ["total: 15 acts / female: 1 / mixed: 0 / male: 14"],
          },
          {
            name: "F.O.N. Festival",
            lines: [
              "they had females headline, not 50/50 otherwise, but quite good",
            ],
          },
          {
            name: "Future Everything 2013",
            lines: ["total: 22 acts / female: 1 / mixed: 1 / male: 20"],
          },
          {
            name: "Instal 2010",
            lines: ["total: 30 acts / female: 2 / mixed: 0 / male: 28"],
          },
          {
            name: "Sonorities 2013",
            lines: ["total: 61 acts / female: 10 / mixed: 1 / male: 50"],
          },
          {
            name: "Sound and Music 2012 – Extreme Rituals: A Schimpfluch Carnival",
            lines: [
              "total discussion participants: 15 / female: 2 / male: 13",
              "total performance acts: 30 / female: 3 / male: 27",
            ],
          },
          {
            name: "Sound and Music 2010 – Cut & Splice: Transmission",
            lines: [
              "total repertoire: 10 / female: 0 / male: 10",
              "total performers: 5 / female: 2 / male: 3",
            ],
          },
          {
            name: "Supersonic Festival 2012",
            lines: ["total: 113 acts / female: 8 / mixed: 5 / male: 100"],
          },
        ],
      },
      {
        country: "USA",
        entries: [
          {
            name: "Communikey 2013",
            lines: ["total: 22 acts / female: 3 / mixed: 1 / male: 18"],
          },
          {
            name: "Electric Daisy Carnival New York 2012",
            lines: ["total: 81 acts / female: 6 / mixed: 4 / male: 71"],
          },
          {
            name: "Electric Daisy Carnival Orlando 2012",
            lines: ["total: 57 acts / female: 1 / mixed: 2 / male: 54"],
          },
          {
            name: "Movement 2013",
            lines: ["total: 77 acts / female: 8 / mixed: 1 / male: 68"],
          },
          {
            name: "San Francisco Electronic Music Festival 2000 – 2013",
            lines: ["total: 170 acts / female: 48 / mixed: 10 / male: 112"],
          },
        ],
      },
    ],
  },
  {
    number: "2",
    title: "labels",
    groups: [
      {
        country: "austria",
        entries: [
          {
            name: "Comfortzone [label owner female]",
            lines: ["female: 13 / trans: 2 / mixed: 3 / male: 3"],
          },
        ],
      },
      {
        country: "denmark",
        entries: [{ name: "RUMP Recordings", lines: ["female: 1 / male: 10"] }],
      },
      {
        country: "france",
        entries: [
          {
            name: "KITSUNE",
            lines: ["total: 8 acts / female: 0 / mixed: 1 / male: 7"],
          },
          { name: "BiP_HOp", lines: ["female: 6 / mixed: 3 / male: 67"] },
        ],
      },
      {
        country: "germany",
        entries: [
          {
            name: "Affin",
            lines: [
              "total: 140 releases / female: 1 / female remixers: 2 / male: 139",
            ],
          },
          {
            name: "BPITCH Control [label owner female]",
            lines: ["total: 37 acts / female: 10 / mixed: 5 / male: 25"],
          },
          {
            name: "Dial",
            lines: ["total: 18 acts / female: 1 / mixed: 1 / male: 16"],
          },
          {
            name: "DYNAMIC",
            lines: ["total: 15 acts / female: 0 / mixed: 0 / male: 15"],
          },
          {
            name: "Karaoke Kalk",
            lines: ["total: 70 releases / female: 3 / mixed: 10 / male: 57"],
          },
          {
            name: "Kalk Pets [a division of Karaoke Kalk]",
            lines: ["total: 22 releases / female: 0 / mixed: 5 / male: 17"],
          },
          {
            name: "Kompakt",
            lines: [
              "total: 81 album releases / female: 2 / mixed: 2 / male: 77",
            ],
          },
          {
            name: "monika enterprise [label owner female]",
            lines: [
              "total: 77 releases / female: 50 / mixed: 23 / male: 4",
              "total: 32 acts / female: 23 / mixed: 6 / male: 3",
            ],
          },
          {
            name: "MORR music",
            lines: [
              "total: 58 acts / female: 4 / mixed: 14 / male: 40",
              "total: 19 active artists / female: 4 / mixed: 6 / male: 9",
            ],
          },
          {
            name: "RASTER-NOTON",
            lines: [
              "total: 52 releases / female: 2 / male: 50",
              "total: 11 active artists / female: 1 / male: 10",
            ],
          },
          {
            name: "Shitkatapult",
            lines: ["total: 39 acts / female: 2 / mixed: 3 / male: 34"],
          },
        ],
      },
      {
        country: "united kingdom",
        entries: [
          {
            name: "LEAF",
            lines: ["total: 42 artists / female: 4 / mixed: 5 / male: 33"],
          },
          {
            name: "Ninja Tune",
            lines: ["total: 27 acts / female: 3 / mixed: 2 / male: 22"],
          },
          { name: "Touch.", lines: ["total: 13 acts / female: 2 / male: 11"] },
          {
            name: "Warp Records",
            lines: ["total: 36 acts / female: 4 / mixed: 2 / male: 30"],
          },
        ],
      },
      {
        country: "USA",
        entries: [
          {
            name: "Fool's Gold",
            lines: ["total: 52 acts / female: 2 / mixed: 2 / male: 48"],
          },
          {
            name: "Ghostly International",
            lines: ["total: 25 acts / female: 0 / mixed: 4 / male: 21"],
          },
          {
            name: "kranky",
            lines: ["total: 51 acts / female: 6 / mixed: 7 / male: 38"],
          },
          {
            name: "Mad Decent",
            lines: ["total: 30 acts / female: 2 / mixed: 1 / male: 27"],
          },
          {
            name: "Spectral Sound",
            lines: ["total: 21 acts / female: 1 / mixed: 0 / male: 20"],
          },
        ],
      },
    ],
  },
  {
    number: "3",
    title: "charts etc",
    groups: [
      {
        country: null,
        entries: [
          {
            name: "the poll on BBC6 Music",
            lines: [
              "to find the best 100 songs played on the station in the last ten years:",
              "no female acts in the top 10",
            ],
          },
          {
            name: "producers/writers UK",
            lines: ["the PRS membership of women songwriters is 14%"],
          },
          {
            name: "Resident Advisor DJ Poll 2012",
            lines: ["total: 100 acts / female: 9 / male: 91"],
          },
          {
            name: "bleeb 100 tracks 2012 [Warp label online distributor]",
            lines: ["female: 5 / male: 95"],
          },
          {
            name: "Radio Fritz 102,6 MHz",
            lines: [
              "part of Rundfunk Berlin/Brandenburg, youth oriented radio station with shows from several of the Berlin DJ's",
              "total: 117 presenters / female: 42 / male: 75",
            ],
          },
          {
            name: "Resident Advisor Podcasts 2012",
            lines: ["female: 3 / unknown: 1 / male: 48"],
          },
          {
            name: "Teder [pop-up radio in Israel]",
            lines: [
              "counting all the shows [all broadcasted streaming and live @ the venue], summer 2012:",
              "total: 173 acts / female: 7 / mixed: 15 / male: 151",
            ],
          },
          {
            name: "Shesek Club, Tel Aviv, line-up Feb 2013",
            lines: ["total: 30 acts / female: 1 / mixed: 2 / male: 27"],
          },
          {
            name: "Michatronix Club, Tel Aviv, line-up Jan 2013",
            lines: ["total: 32 acts / female: 4 / mixed: 0 / male: 28"],
          },
          {
            name: "Ego Club, Hamburg – line-up Feb 2013",
            lines: ["total: 18 DJs / female: 1 / male: 17"],
          },
          {
            name: "BPITCH Booking agency, Berlin",
            lines: ["total: 10 acts / female: 7 / male: 3"],
          },
        ],
      },
    ],
  },
]

/** section 4: the network's own numbers, kept as prose rather than counts */
export const networkNumbers = {
  number: "4",
  title: "female:pressure network numbers",
  headline: "1185 artists entries from 56 countries on 4 continents [feb 2013]",
  distributionLabel: "geographic distribution [feb 2013]",
  distribution: [
    "75 % from Europe",
    "20 % from North America",
    "2 % from Asia",
    "1.6 % from Latin America",
    "1 % from Australia & New Zealand",
    "0.4 % from Africa",
  ],
  activities: [
    "2 regular radio shows, 1 in Hamburg, 1 in Vienna",
    "monthly meetings in Vienna since April 2006",
    "monthly meetings in Berlin since January 2013",
  ],
  weAreLabel: "we are:",
  weAre: [
    "musicians who play live and/or produce music",
    "visual artists who vj, do graphic design, make videos and movies, are photographers… everything in the fields of electronic music, club culture, and digital arts",
    "composers and sound artists",
    "vocalists, mcs, rappers, and writers",
    "record label owners and managers",
    "booking agents, club and party promoters, music and artist managers",
    "sound engineers",
    "journalists, researchers, and cultural workers",
    "dancers and performance artists",
    "and, of course, djs",
  ],
}
