let locations = 
{
  "Europe": {
    "United Kingdom": {
      "London": 2,
      "Leeds": 1,
      "Rhyl": 1,
      "Bristol": 1,
      "Halle": 1,
      "Birmingham": 1
    },
    "Germany": {
      "Berlin": 8,
      "Hamburg": 3,
      "Dortmund": 1,
      "Munich": 1,
      "Freiburg im Breisgau": 1,
      "Halle": 1
    },
    "Austria": {
      "Vienna": 4,
      "Innsbruck": 1
    },
    "France": {
      "Lyon": 1
    },
    "Switzerland": {
      "Zurich": 1,
      "Geneva": 1
    },
    "Russia": {
      "Moscow": 1
    },
    "Belgium": {
      "Brussels": 1
    },
    "Serbia": {
      "Subotica": 1
    }
  },
  "North America": {
    "United States": {
      "San Francisco, CA": 1,
      "Washington D.C., DC": 1,
      "Oakland, CA": 1,
      "New York": 1
    },
    "Canada": {
      "Montreal": 1
    },
    "Mexico": {
      "Mexico City": 1
    }
  },
  "South America": {
    "Colombia": {
      "Bogotá": 1
    }
  },
  "Africa": {
    "Israel": {
      "Haifa": 1
    }
  },
  "Asia": {
    "Turkey": {
      "Istanbul": 1
    }
  }
}


let members = [
  {
    "display_name": "lorna clarkson",
    "location": "Sydney - Australia",
    "musicgenres": ["tech house", "electro"],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "lorna-clarkson"
  },
  {
    "display_name": "marcia carr",
    "location": "London - United Kingdom",
    "musicgenres": [
      "drum n bass",
      "funky techno",
      "reggae",
      "hip hop",
      "house",
      "garage house",
      "brazil",
      "nu jazz"
    ],
    "workfields": [
      "booking",
      "dancer",
      "dj",
      "sound engineer",
      "event management",
      "music producer",
      "pr",
      "journalist"
    ],
    "aliases": [],
    "slug": "marcia-carr"
  },
  {
    "display_name": "laurie spiegel",
    "location": "New York - United States",
    "musicgenres": ["contemporary classical"],
    "workfields": ["composer", "visuals"],
    "aliases": [],
    "slug": "laurie-spiegel"
  },
  {
    "display_name": "nic endo",
    "location": "Berlin - Germany",
    "musicgenres": [
      "noise",
      "experimental electronics",
      "digital hardcore",
      "nu jazz"
    ],
    "workfields": ["music producer", "composer"],
    "aliases": [],
    "slug": "nic-endo"
  },
  {
    "display_name": "xenia beliayeva",
    "location": "Hamburg - Germany",
    "musicgenres": [
      "experimental techno",
      "heavy listening",
      "broken beats",
      "electronica",
      "minimal house",
      "ambient"
    ],
    "workfields": [
      "dj",
      "cover artwork",
      "record label owner",
      "music producer"
    ],
    "aliases": [],
    "slug": "xenia-beliayeva"
  },
  {
    "display_name": "paula temple",
    "location": "Berlin - Germany",
    "musicgenres": ["detroit techno", "dark techno"],
    "workfields": ["music producer", "dj"],
    "aliases": [],
    "slug": "paula-temple"
  },
  {
    "display_name": "pauline marcelle",
    "location": "Vienna - Austria",
    "musicgenres": [],
    "workfields": ["filmmaking", "animation", "video installations"],
    "aliases": [],
    "slug": "pauline-marcelle"
  },
  {
    "display_name": "timika",
    "location": "Subotica - Serbia",
    "musicgenres": ["house", "minimal house", "tech house"],
    "workfields": ["event management", "dj"],
    "aliases": [],
    "slug": "timika"
  },
  {
    "display_name": "mia zabelka",
    "location": "Vienna - Austria",
    "musicgenres": ["experimental electronics", "electronica"],
    "workfields": ["composer", "live performer"],
    "aliases": [],
    "slug": "mia-zabelka"
  },
  {
    "display_name": "kelly sylvia",
    "location": "London - United Kingdom",
    "musicgenres": ["house", "deep house", "deep techno", "electronica"],
    "workfields": ["dj", "singer", "music producer"],
    "aliases": [],
    "slug": "kelly-sylvia"
  },
  {
    "display_name": "kxr",
    "location": "Hamburg - Germany",
    "musicgenres": [],
    "workfields": [
      "filmmaking",
      "video installations",
      "vj",
      "live video mixing"
    ],
    "aliases": [],
    "slug": "kxr"
  },
  {
    "display_name": "sona",
    "location": "Vienna - Austria",
    "musicgenres": ["minimal techno", "minimal house"],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "sona"
  },
  {
    "display_name": "ana",
    "location": "Munich - Germany",
    "musicgenres": [
      "deep techno",
      "deep house",
      "dub house",
      "minimal house",
      "ambient",
      "electronica",
      "tech house",
      "dub techno",
      "minimal techno",
      "funky techno"
    ],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "ana"
  },
  {
    "display_name": "mandy jordan",
    "location": "Kamenz - Germany",
    "musicgenres": [
      "minimal techno",
      "deep techno",
      "minimal house",
      "deep house"
    ],
    "workfields": ["booking agent"],
    "aliases": [],
    "slug": "mandy-jordan"
  },
  {
    "display_name": "priscilla hernandez",
    "location": "Barcelona - Spain",
    "musicgenres": ["new age"],
    "workfields": [
      "record label owner",
      "singer",
      "live performer",
      "music producer",
      "illustration"
    ],
    "aliases": [],
    "slug": "priscilla-hernandez"
  },
  {
    "display_name": "ellen pitches",
    "location": "Hamburg - Germany",
    "musicgenres": ["tech house", "electro"],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "ellen-pitches"
  },
  {
    "display_name": "jee-nice",
    "location": "Brussels - Belgium",
    "musicgenres": ["hip hop"],
    "workfields": ["journalist", "dj", "filmmaking", "photography"],
    "aliases": [],
    "slug": "jee-nice"
  },
  {
    "display_name": "aessa",
    "location": "Paris - France",
    "musicgenres": [
      "disco house",
      "funk",
      "disco",
      "afrobeat",
      "synth-pop",
      "soundscape",
      "new wave",
      "new age",
      "electronica",
      "ambient",
      "vocal house",
      "tribal house",
      "nu-disco",
      "italo disco",
      "garage house",
      "funky house",
      "electro house",
      "deep house",
      "house"
    ],
    "workfields": [
      "instrument maker",
      "slide projections",
      "animation",
      "graphic design",
      "sound art",
      "instrumentalist",
      "dj"
    ],
    "aliases": [],
    "slug": "aessa"
  },
  {
    "display_name": "panzerella",
    "location": "Freiburg im Breisgau - Germany",
    "musicgenres": ["dance-punk", "punk", "rock"],
    "workfields": ["dj"],
    "aliases": ["princess of darkness"],
    "slug": "panzerella"
  },
  {
    "display_name": "olga bohan",
    "location": "Moscow - Russia",
    "musicgenres": [
      "tech house",
      "techno",
      "deep house",
      "deep techno",
      "minimal techno"
    ],
    "workfields": ["graphic design", "dj"],
    "aliases": [],
    "slug": "olga-bohan"
  },
  {
    "display_name": "sandra marques",
    "location": "Zurich - Switzerland",
    "musicgenres": [
      "tech house",
      "progressive house",
      "funky house",
      "techno",
      "deep house"
    ],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "sandra-marques"
  },
  {
    "display_name": "bruce.li",
    "location": "Berlin - Germany",
    "musicgenres": ["techno"],
    "workfields": ["event management", "graphic design", "web design"],
    "aliases": [],
    "slug": "bruce-li"
  },
  {
    "display_name": "rach_el",
    "location": "Amsterdam - The Netherlands",
    "musicgenres": [
      "detroit techno",
      "big beat",
      "drum n bass",
      "jungle",
      "uk garage",
      "2-step",
      "techno",
      "deep house",
      "electro house",
      "ambient",
      "rock",
      "electronic rock",
      "deep techno",
      "electro",
      "dub",
      "easy listening",
      "electronica",
      "experimental electronics",
      "heavy listening",
      "neue musik",
      "new wave",
      "tech house",
      "bastard pop",
      "ebm",
      "dance-punk",
      "indie",
      "industrial",
      "electroclash",
      "minimal techno",
      "punk"
    ],
    "workfields": [
      "event management",
      "photography",
      "graphic design",
      "live video mixing",
      "dj",
      "live performer"
    ],
    "aliases": ["budapest delight"],
    "slug": "rach-el"
  },
  {
    "display_name": "gina c",
    "location": "San Francisco, CA - United States",
    "musicgenres": [
      "dubstep",
      "rock",
      "idm",
      "tech house",
      "minimal house",
      "deep house",
      "ambient",
      "jazz"
    ],
    "workfields": [
      "comics",
      "web design",
      "sound engineer",
      "sound art",
      "researcher",
      "music publishing",
      "music producer",
      "consultant",
      "media management",
      "composer",
      "web art",
      "3d modeling",
      "animation",
      "photography",
      "interactive art",
      "installations"
    ],
    "aliases": [],
    "slug": "gina-c"
  },
  {
    "display_name": "maria ploskow",
    "location": "Munich - Germany",
    "musicgenres": [],
    "workfields": ["drawing", "installations", "filmmaking"],
    "aliases": [],
    "slug": "maria-ploskow"
  },
  {
    "display_name": "amy claro",
    "location": "Leeds - United Kingdom",
    "musicgenres": [
      "trip hop",
      "glitch hop",
      "broken beats",
      "drum n bass",
      "electro",
      "glitch",
      "electroacoustic",
      "electropop"
    ],
    "workfields": [
      "live performer",
      "music producer",
      "singer",
      "composer",
      "instrumentalist",
      "songwriter"
    ],
    "aliases": [],
    "slug": "amy-claro"
  },
  {
    "display_name": "kaffe matthews",
    "location": "London - United Kingdom",
    "musicgenres": ["electronica"],
    "workfields": ["music producer"],
    "aliases": [],
    "slug": "kaffe-matthews"
  },
  {
    "display_name": "neotropic",
    "location": "London - United Kingdom",
    "musicgenres": ["experimental electronics"],
    "workfields": ["music producer", "live performer", "filmmaking"],
    "aliases": [],
    "slug": "neotropic"
  },
  {
    "display_name": "miss bianka",
    "location": "Montreal - Canada",
    "musicgenres": ["techno", "acid techno", "progressive house"],
    "workfields": ["dj", "event management", "booking", "pr", "music producer"],
    "aliases": [],
    "slug": "miss-bianka"
  },
  {
    "display_name": "birgit payr",
    "location": "Innsbruck - Austria",
    "musicgenres": [],
    "workfields": ["vinyl manufacturer"],
    "aliases": ["additiv media"],
    "slug": "birgit-payr"
  },
  {
    "display_name": "sparatik",
    "location": "San Francisco, CA - United States",
    "musicgenres": [
      "nu jazz",
      "tribal house",
      "funky house",
      "dub house",
      "deep house",
      "trip hop",
      "hip hop",
      "disco house",
      "funky techno",
      "detroit techno",
      "drum n bass",
      "chicago house",
      "dub",
      "jungle"
    ],
    "workfields": [
      "cover artwork",
      "web design",
      "graphic design",
      "dj",
      "music producer",
      "illustration",
      "3d modeling"
    ],
    "aliases": [],
    "slug": "sparatik"
  },
  {
    "display_name": "juliet sikora",
    "location": "Dortmund - Germany",
    "musicgenres": ["deep house", "house", "tech house"],
    "workfields": ["record label owner"],
    "aliases": [],
    "slug": "juliet-sikora"
  },
  {
    "display_name": "cosmanova",
    "location": "Vienna - Austria",
    "musicgenres": ["electronica", "latin"],
    "workfields": ["music producer", "singer"],
    "aliases": [],
    "slug": "cosmanova"
  },
  {
    "display_name": "pheeva",
    "location": "Rhyl - United Kingdom",
    "musicgenres": [
      "funky techno",
      "acid techno",
      "dub techno",
      "drum n bass",
      "techno"
    ],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "pheeva"
  },
  {
    "display_name": "bjoo",
    "location": "Washington D.C., DC - United States",
    "musicgenres": ["drum n bass"],
    "workfields": ["dj", "painting", "music videos", "photography"],
    "aliases": [],
    "slug": "bjoo"
  },
  {
    "display_name": "lynnetic",
    "location": "Berlin - Germany",
    "musicgenres": ["electronica", "electro", "progressive house", "house"],
    "workfields": ["dj", "music producer", "booking", "singer"],
    "aliases": [],
    "slug": "lynnetic"
  },
  {
    "display_name": "larissa kapp",
    "location": "Hamburg - Germany",
    "musicgenres": ["house", "electronica"],
    "workfields": [
      "music producer",
      "record label owner",
      "songwriter",
      "singer",
      "live performer",
      "lyricist"
    ],
    "aliases": [],
    "slug": "larissa-kapp"
  },
  {
    "display_name": "ursula pelczar",
    "location": "Berlin - Germany",
    "musicgenres": [],
    "workfields": ["live video mixing", "animation", "vj"],
    "aliases": ["babyplastic"],
    "slug": "ursula-pelczar"
  },
  {
    "display_name": "doris schmid",
    "location": "Berlin - Germany",
    "musicgenres": [],
    "workfields": [
      "music videos",
      "installations",
      "painting",
      "photography",
      "video installations",
      "filmmaking"
    ],
    "aliases": [],
    "slug": "doris-schmid"
  },
  {
    "display_name": "effy b.",
    "location": "Lyon - France",
    "musicgenres": [
      "future bass",
      "cumbia",
      "afrobeat",
      "r&b",
      "hip hop",
      "wonky",
      "footwork",
      "bass music"
    ],
    "workfields": ["dj", "radio host"],
    "aliases": [],
    "slug": "effy-b"
  },
  {
    "display_name": "cachorra",
    "location": "Madrid - Spain",
    "musicgenres": ["electronica", "folk"],
    "workfields": ["visuals", "composer"],
    "aliases": [],
    "slug": "cachorra"
  },
  {
    "display_name": "rumex",
    "location": "Budapest - Hungary",
    "musicgenres": ["experimental electronics", "techno", "ambient"],
    "workfields": [
      "filmmaking",
      "dj",
      "music producer",
      "composer",
      "vj",
      "music videos"
    ],
    "aliases": [],
    "slug": "rumex"
  },
  {
    "display_name": "deadlift",
    "location": "Berlin - Germany",
    "musicgenres": ["electro", "broken beats", "new age", "house", "techno"],
    "workfields": ["radio host", "dj", "live performer", "music producer"],
    "aliases": ["djboyzclub", "bonka"],
    "slug": "deadlift"
  },
  {
    "display_name": "iz",
    "location": "Istanbul - Turkey",
    "musicgenres": [
      "industrial techno",
      "footwork",
      "grime",
      "new wave",
      "synth-pop",
      "indie",
      "minimal techno",
      "dub techno"
    ],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "iz"
  },
  {
    "display_name": "dj ask nicely",
    "location": "Oakland, CA - United States",
    "musicgenres": [
      "jazz",
      "detroit techno",
      "idm",
      "downtempo",
      "deep house",
      "disco"
    ],
    "workfields": ["radio host", "journalist", "dj", "visuals"],
    "aliases": [],
    "slug": "dj-ask-nicely"
  },
  {
    "display_name": "starlitegalaxia",
    "location": "Bogotá - Colombia",
    "musicgenres": [
      "disco",
      "house",
      "latin",
      "funk",
      "cumbia",
      "tribal house",
      "chicago house",
      "afro house",
      "acid house",
      "reggaeton"
    ],
    "workfields": [
      "dj",
      "singer",
      "cultural worker",
      "creative director",
      "costume design",
      "graphic design",
      "dancer",
      "live performer"
    ],
    "aliases": ["luzestrella", "maria del rosario"],
    "slug": "starlitegalaxia"
  },
  {
    "display_name": "yo lee",
    "location": "Halle - Germany",
    "musicgenres": ["bass music", "house", "uk garage"],
    "workfields": ["dj"],
    "aliases": [],
    "slug": "yo-lee"
  },
  {
    "display_name": "rudith pd",
    "location": "Barcelona - Spain",
    "musicgenres": ["reggae", "latin", "soul", "funk"],
    "workfields": [
      "live video mixing",
      "dj",
      "music producer",
      "radio host",
      "vj"
    ],
    "aliases": [],
    "slug": "rudith-pd"
  },
  {
    "display_name": "klinthæll",
    "location": "Berlin - Germany",
    "musicgenres": ["house", "idm", "electro", "deep house"],
    "workfields": [
      "composer",
      "dj",
      "music producer",
      "instrumentalist",
      "live performer",
      "sound engineer"
    ],
    "aliases": [],
    "slug": "klinthaell"
  },
  {
    "display_name": "hypnotic black magic",
    "location": "Berlin - Germany",
    "musicgenres": ["ambient", "dark techno", "deep techno"],
    "workfields": ["event management", "dj"],
    "aliases": [],
    "slug": "hypnotic-black-magic"
  },
  {
    "display_name": "jana falcon",
    "location": "Berlin - Germany",
    "musicgenres": ["house", "2-step", "uk garage", "disco"],
    "workfields": ["sound engineer", "dj", "music producer"],
    "aliases": [],
    "slug": "jana-falcon"
  },
  {
    "display_name": "cristina massieur",
    "location": "Mexico City - Mexico",
    "musicgenres": ["techno", "electro", "disco", "post-punk", "ambient"],
    "workfields": [
      "vocalist",
      "music producer",
      "lyricist",
      "live performer",
      "dj",
      "photography"
    ],
    "aliases": [],
    "slug": "cristina-massieur"
  },
  {
    "display_name": "rouge-ah",
    "location": "Berlin - Germany",
    "musicgenres": ["noise", "experimental electronics", "ambient"],
    "workfields": [
      "music producer",
      "photography",
      "graphic design",
      "live performer",
      "instrumentalist",
      "composer"
    ],
    "aliases": [],
    "slug": "rouge-ah"
  },
  {
    "display_name": "gioski",
    "location": "Geneva - Switzerland",
    "musicgenres": ["broken beats", "techno", "industrial", "electronica"],
    "workfields": ["music producer", "dj"],
    "aliases": [],
    "slug": "gioski"
  },
  {
    "display_name": "soft cou",
    "location": "Sydney - Australia",
    "musicgenres": ["electronica"],
    "workfields": [
      "singer",
      "dj",
      "live performer",
      "video art",
      "music producer"
    ],
    "aliases": [],
    "slug": "soft-cou"
  },
  {
    "display_name": "cyber witch",
    "location": "Haifa - Israel",
    "musicgenres": [
      "techno",
      "witch house",
      "industrial",
      "dark techno",
      "ambient"
    ],
    "workfields": [
      "dj",
      "event management",
      "live performer",
      "music producer",
      "radio host",
      "vocalist",
      "sound design",
      "sound art",
      "songwriter",
      "sound engineer",
      "curator"
    ],
    "aliases": [],
    "slug": "cyber-witch"
  }
]

export {locations, members}
