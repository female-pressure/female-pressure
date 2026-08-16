// FACTS 2013 comments, carried over from the two retired WordPress pages.
//
// Source of truth: the WordPress.com WXR export (Tools -> Export -> All content),
// parsed straight from <wp:comment> so every word is verbatim. Only approved,
// non-pingback comments are kept. Pingbacks/trackbacks were dropped (most of the
// linked 2013 blogs are gone) and four link-spam comments were removed.
//
// Author websites are not linked: many 2013 URLs are dead, and a live link on an
// archived name invites rot. URLs that appear inside a comment body are part of
// the comment and stay as written.

export type FactsComment = {
  author: string
  /** ISO date, e.g. "2013-02-07" */
  date: string
  /** time as shown on the old page, e.g. "3:02 pm" */
  time?: string
  /** the comment text, verbatim; newlines are preserved on render */
  text: string
  /** author of the comment this one replies to, if it was threaded */
  replyTo?: string
}

/** comments from https://femalepressure.wordpress.com/facts-graphic/ */
export const graphicsComments: FactsComment[] = [
  {
    author: "Adi-j",
    date: "2013-12-12",
    time: "7:32 pm",
    text: "I can only talk out of my own experience of 17 years of being a DJ. \nI have to state here that the moment you stop differentiating yourself and categorize yourself as a female DJ, is the moment you will start growing in the scene! \nI probably never had a weekend without a gig.... Not sure in how many years. \nPut your ass on production and lookup! \nYou'll all get there if you're good!",
  },
  {
    author: "DJ Shiva",
    date: "2014-02-05",
    time: "6:15 pm",
    replyTo: "Adi-j",
    text: "You're missing the point entirely.",
  },
  {
    author: "Lina",
    date: "2015-07-26",
    time: "10:03 am",
    text: 'Hey, great work!! To see this numbers is actutally very impressive - i hope they\'ll change soon. \nCould you tell me: \nWhat exactly is counted in the category "Label"? Is is the numbers of artist at a label oder the number of employees? Or is it the gender of the artists who released in the specific year on the label? \nI got the same question about the category "club" in the report from 2015. What is counted there? The number of females who performed at the club in 2014?\n\nBest wishes and thanks,\nLina',
  },
  {
    author: "Aruna Majhi Samanta",
    date: "2019-03-23",
    time: "6:07 pm",
    text: "Hi.\nI am  Aruna from India and of age 29 years and  have pursued my degree in classical music and have a great interest towards sound and music.Due to some reasons i had to stop music and do  my studies .Other than a singer i am an architect and about to finish my masters in urban design.But the thing is  whatever I try to do ,I  never get the peace since I feel somewhere  I m missing the peace of music.So I want to join for  DJ.But I don't have much knowledge about the technical aspects of disc.So can you help in deciding whether to go for the  course or not.",
  },
  {
    author: "eindigo",
    date: "2019-03-26",
    time: "12:01 pm",
    replyTo: "Aruna Majhi Samanta",
    text: "Hi Aruna, if you already have a special taste in music, then I'd definitely say: yes, go for it! Taste and selection are the most important basis for being a DJ, imho. But then you need to practice, too. Maybe there are workshops you could attend in your area?",
  },
  {
    author: "Aruna Majhisamanta",
    date: "2019-03-30",
    time: "6:04 pm",
    replyTo: "eindigo",
    text: "Thank you  for your reply.Yeah,There must be.Or else I will Find one and join.Right now my final sem exams are going on.Will look into it definitely once i am done with it.",
  },
]

/** comments from https://femalepressure.wordpress.com/facts-graphic/facts2013/ */
export const numbersComments: FactsComment[] = [
  {
    author: "vjmina",
    date: "2013-02-07",
    time: "3:02 pm",
    text: "GO GIRLS!!!! I admit I wasn't aware of all these things before you really put the finger on it. It's just... amazing ...",
  },
  {
    author: "Rona Geffen",
    date: "2013-02-07",
    time: "3:30 pm",
    text: "yo! me again :)\nfirst of all - cool & respect 2 all yall sistas.\n2nd thing - shouldnt the F:P count be relevant for 2013?\n\nx",
  },
  {
    author: "Olivia Louvel",
    date: "2013-02-07",
    time: "3:48 pm",
    text: "brilliant thanks mina for gathering all of this here, it's taking shape,it would be good to add our info source for PRS + BBC 6 poll http://www.prsformusic.com/aboutus/press/latestpressreleases/Pages/Wherearethewomeninmusic.aspx, can't find the article from BB6, anyone?",
  },
  {
    author: "vjmina",
    date: "2013-02-07",
    time: "4:18 pm",
    text: "Updated with infos from Mo Loschelder | media loca.\nWell, I'm almost proud to see France is doing good with festivals. As far as I know, no, we don't have any \"quota\".",
  },
  {
    author: "Celeste Lear",
    date: "2013-02-07",
    time: "10:08 pm",
    text: "Wow, it's sobering really. I realize that the music industry has been predominantly male based since it's inception, but you'd think that over the decades women would have gained a bit more footing. As a female in the music production/DJ world, it definitely feels like a fight, and it feels like there is generally a lot of blatant disregard for my work. I have definitely battled with self confidence issues over the years due to this reality as I'm sure a lot of females in the arts do. As an independent label owner in the US, I have done my best to represent and expose prominent female talent through the release of compilation CDs called \"Digital Bliss\" Volume's 1 and 2 - but of course, releasing music these days is seriously an uphill battle unless you have a good budget for marketing. Anyway, much respect to my tenacious ladies who keep honoring and raising their own unique voices !! Go go go!!!",
  },
  {
    author: "vjmina",
    date: "2013-02-09",
    time: "8:41 am",
    text: "Post updated with infos from Mo about TodaysArt NL. I have enhanced all the numbers for  better visibility..",
  },
  {
    author: "vjmina",
    date: "2013-02-10",
    time: "1:25 pm",
    text: 'Updated with infos of WarpRecords :) If your comment is NOT displayed here, contact me, somtimes it goes to spam due to the content "numbers + web adress" spam parameters...',
  },
  {
    author: "Holly",
    date: "2013-02-10",
    time: "5:57 pm",
    text: "Hello wonderful female:pressure fact finders! I have complied a few more statistics for from a small selection of events in the UK, all collected to the best of my knowledge from websites, programs and personal experience. I will try to add some more over the next few days. Keep up the pressure! With love and respect, Holly xx.\n1) sonorities festival 2013\n\nfemale: 10\nmale: 50\nmixed: 1 (4 male: 1 female)\n\n+ New York University’s Steinhardt School of Culture, Education and Human \nDevelopment.\n+ SU1 Students Union\n+ Ulster Orchestra\n\nhttp://www.sonorities.org.uk/\n\n\n\n2) Supersonix Festival 2012\n\nfemale: 8\nmale: 100\nmixed: 5\n\nhttp://www.supersonicfestival.com/news/tag/supersonic-festival-2012/\n\n\n3) 50 Years of Minimalism: Dawn (2012)\n\nRepertoire: \nmale: 16  \nfemale: 1 \n+ Sonic Youth\n\nPerformers:\nmale: 5\nfemale: 4\nhttp://www.kingsplace.co.uk/whats-on-book-tickets/curated-weeks/50-years-of-minimalism-with-the-labeques\n\n\n\n4) Extreme Rituals: A Schimpfluch Carnival (Sound and Music UK) (2012)\n\nDiscussion: \nFemale: 2\nMale: 13\n\nPerformances:\nfemale: 3\nmale: 27\n\nhttp://www.soundandmusic.org/projects/extreme-rituals-schimpfluch-carnival\n\n\n\n5) Instal 10: Braver Newer Musics\nFemale: 2\nmale: 28\nhttp://arika.org.uk/instal/2010/programme.php\n\n\n\n6) Cut and Splice festival Transmission 2011 Thu 4 - Sat 6 Nov from 6.30pm at Wilton’s Music Hall, London\nrepertoire:  100% male - 8 composers, 2 groups\nperformers:  at least 5 male with maybe 1 or 2 female (need to check)\ninstallation: 50:50\nhttp://soundandmusic.org/projects/cut-splice-transmission\n\n7) De Montfort electroacoustic concerts\n\n27-10-10\ncurator: male\nguests: 2 male\nsymposium:  4 male\nconcert: 7 male + semiconductor (1 male, 1 female)\nhttp://www.mti.dmu.ac.uk/events.htm \n\n26-10-11\n7 male performers\n2 female dancers\n\nhttp://www.mti.dmu.ac.uk/events.htm",
  },
  {
    author: "ggut",
    date: "2013-02-10",
    time: "8:56 pm",
    text: "what about france and skandinavia? uk?\nwe need more counts.\nthis is so interesting. and electronic music seems to be so modern.....\nliterature has much more female writers and the arts too.\ntse.\ngo girls!",
  },
  {
    author: "vjmina",
    date: "2013-02-11",
    time: "1:35 pm",
    text: "Page updated! :)",
  },
  {
    author: "ronageffen",
    date: "2013-02-13",
    time: "9:44 pm",
    replyTo: "Holly",
    text: "wow great job! work it :)",
  },
  {
    author: "vjmina",
    date: "2013-02-14",
    time: "1:39 pm",
    text: "Page updated :) Thanks girls for all this (absolutely stunning) infos.",
  },
  {
    author: "eindigo",
    date: "2013-02-22",
    time: "7:31 pm",
    replyTo: "Rona Geffen",
    text: "hi rona, i just updated the most important f:p numbers today. the artist entries are changing every day :)\n\nfor the percentages: it is just additional work... if you think it is very important to have the 2013 values, please feel free to count and calculate! \n\njust look for the respective categories / countries etc on www.femalepressure.net",
  },
  {
    author: "vjmina",
    date: "2013-02-27",
    time: "6:10 pm",
    text: "Page updated :)",
  },
  {
    author: "ggut",
    date: "2013-03-03",
    time: "3:14 pm",
    text: "on the labels:\nNOTE:\ncounted were: \nActs/Arists, Artist Albums or Releases.\nsome sent by label, some counted on homepage.\nthis is just an overview - not a scientific search.\n(Für Zählfehler wird keine Haftung übernommen)",
  },
  {
    author: "Girls Gone VInyl",
    date: "2013-03-04",
    time: "6:51 pm",
    text: "to all of our fellow female artists! \nkeep on pushing to the top!\ncheck out our documentary set to release later in 2013\nwith arists like Kate Simko, tINI, Heidi, erika, colette and about 65 more",
  },
  {
    author: "Patrizia Oliva",
    date: "2013-03-06",
    time: "12:56 pm",
    text: "I already notice that, everywhere i play music i see how male musicians have much more space, i came from Italy and this country even is not mention wOW!!! i share my strenght!",
  },
  {
    author: "jazzco",
    date: "2013-03-19",
    time: "12:54 pm",
    text: "not sayin' this is not an issue, please don't get me wrong - but need to correct the count on springfestival to prevent them from being the jackass, as with feelipa and etepetete, there are at least a few female representatives (of which i would still love to see more on the lineup as well).",
  },
  {
    author: "eindigo",
    date: "2013-03-19",
    time: "9:28 pm",
    text: "hi jazzoo, thanks for pointing this out! indeed - the count was too early and needed to be updated. now, springfestival has 74 acts / speakers on their program website: 1 female, 1 mixed, 1 trans, and 1 artist - doze - who i could not identify.",
  },
  {
    author: "jazzco",
    date: "2013-03-19",
    time: "10:08 pm",
    replyTo: "eindigo",
    text: "thanks for setting this straight :) still not quite correct though, as both feelipa and the etepetete collective are plain females afaik - not sure though who the mixed and transvestite refer to, maybe one of the female artists's counts went into there by accident. doze are two boys btw and though they do great music, i'm afraid they won't force up the count :(\n\nbig up anyway for setting this study up - independently if there's a average of zero or two female acts in a festival lineup, it's obvious there's a slight gender gap to put it in neat terms.",
  },
  {
    author: "eindigo",
    date: "2013-03-19",
    time: "10:37 pm",
    replyTo: "jazzco",
    text: "don't see feelipa on http://www.springfestival.at/lineup.\nand thanks for enlightening me on etepetete. i found another crew called etepetete too, but this one is probably the one playing at springfestival since they live in vienna and graz: https://www.facebook.com/etepetetegirls\nso, now we have 2 female acts, 1 mixed (hvob), 1 trans/vestite (mykki blanco)",
  },
  {
    author: "jazzco",
    date: "2013-03-20",
    time: "12:58 pm",
    replyTo: "jazzco",
    text: "hmm not sure why she isn't billed on the website lineup but she'll definitely be playing - confusingly, she's announced on another part of the site (http://www.springfestival.at/blog/springfestival-announces-first-names) and on facebook: https://www.facebook.com/events/363519303701963",
  },
  {
    author: "digitalpug",
    date: "2013-10-16",
    time: "3:19 pm",
    text: "Thanks so much for sharing these info!",
  },
  {
    author: "sixpillarstopersia",
    date: "2014-09-16",
    time: "6:34 pm",
    text: "thanks so much for doing this, do it again, has anything changed?!",
  },
  {
    author: "eindigo",
    date: "2014-09-17",
    time: "6:09 am",
    replyTo: "sixpillarstopersia",
    text: "i hope we'll do another survey in the coming years!",
  },
  {
    author: "sixpillarstopersia",
    date: "2014-09-17",
    time: "9:33 am",
    replyTo: "eindigo",
    text: "I'm going to refer to this one tonight in our talk",
  },
]
