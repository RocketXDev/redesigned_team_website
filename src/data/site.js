// Site-wide content. Edit here and every page updates.
// Competition results live in ./competitions.json (kept up to date by scripts/update-competitions.mjs).

import videosData from './videos.json';

export const site = {
  name: 'Leah Neset & Artem Markelov',
  shortName: 'Neset & Markelov',
  url: 'https://nesetmarkelov.com',
  tagline: 'Skate with purpose. Trust the process.',
  description:
    'Official website of Leah Neset and Artem Markelov, U.S. senior ice dancers training in Colorado Springs. 2024 World Junior Champions, 2023 Junior Grand Prix Final Champions and three-time U.S. Junior Champions.',
  location: 'Colorado Springs, Colorado',
};

// Donations on /donate.
// Card payments (plus Apple Pay, Google Pay, Cash App Pay) go through Square — the same account as the
// store. Set SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID on the host to turn them on (see README).
// No API keys? Put a Square donation link (where donors type their own amount) in `squareLink` instead.
export const donate = {
  // Venmo username without the @. Shows a "Venmo" button when set.
  venmo: 'artemka',
  // Optional fallback: a Square payment link set to "Donation" (donor enters the amount).
  squareLink: null,
  amounts: [25, 50, 100, 250],
  defaultAmount: 50,
  minAmount: 1,
  maxAmount: 10000,
  description: 'Donation to Leah Neset & Artem Markelov — skating expenses and coaching',
};

export const socials = {
  teamInstagram: { label: 'Instagram', handle: '@neset_markelov.team', url: 'https://www.instagram.com/neset_markelov.team/' },
  facebook: { label: 'Facebook', handle: 'Leah & Artem', url: 'https://www.facebook.com/leahartem.nesetmarkelov/' },
  youtube: { label: 'YouTube', handle: 'Leah Neset & Artem Markelov', url: 'https://www.youtube.com/@leahnesetartemmarkelov4588' },
  leahInstagram: { label: 'Instagram', handle: '@leahneset', url: 'https://www.instagram.com/leahneset/' },
  artemInstagram: { label: 'Instagram', handle: '@artem_markellov', url: 'https://www.instagram.com/artem_markellov/' },
};

// Shown as medal cards under the home page hero.
export const highlights = [
  { title: 'World Junior Champions', detail: '2024 · Taipei', medal: true },
  { title: 'Junior Grand Prix Final Champions', detail: '2023 · Beijing', medal: true },
  { title: '3× U.S. Junior Champions', detail: '2022 · 2023 · 2024', medal: true },
  { title: 'Senior Grand Prix', detail: 'Skate America · France · Canada', medal: false },
];

export const personalBests = [
  { segment: 'Total', score: '179.38', event: 'Skate America 2024' },
  { segment: 'Rhythm Dance', score: '72.48', event: 'Junior Grand Prix Final 2023' },
  { segment: 'Free Dance', score: '109.70', event: 'Skate America 2024' },
];

export const story = [
  'Leah and Artem met through an online ice dance partner search. Artem, then skating in Moscow, saw Leah’s profile and reached out to her coach, Elena Dostatni, about a tryout. In March 2020 he moved from Russia to Colorado Springs — days before borders closed for the COVID-19 pandemic — without speaking English, to begin the partnership.',
  'Three seasons later they were the best junior team in the world. In 2023–24 they went undefeated: wins at Lake Placid, Junior Grand Prix Thailand and Japan, the Junior Grand Prix Final — with a then world junior record rhythm dance of 72.48 — a third straight U.S. junior title, and the World Junior Championships in Taipei.',
  'Since moving up to the senior level in 2024 they have competed on the ISU Grand Prix at Skate America, Grand Prix de France and Skate Canada, and on the Challenger Series around the world. Their goal is to one day represent the United States at the Olympic Winter Games.',
];

export const timeline = [
  { year: '2020', title: 'A partnership begins', text: 'Artem moves from Moscow to Colorado Springs in March to skate with Leah. They finish 6th in their first U.S. Championships together.' },
  { year: '2022', title: 'First national title', text: 'International debut at Lake Placid and on the Junior Grand Prix, then gold at the U.S. Junior Championships.' },
  { year: '2023', title: 'On the world stage', text: 'Second U.S. junior title, Junior Grand Prix bronze in Italy and 5th at the World Junior Championships in Calgary.' },
  { year: '2023', title: 'Junior Grand Prix Final champions', text: 'Wins in Thailand and Japan, then gold at the Final in Beijing with a world junior record rhythm dance.' },
  { year: '2024', title: 'World Junior champions', text: 'An undefeated season ends with a record third U.S. junior title and the World Junior crown in Taipei.' },
  { year: '2024', title: 'Senior debut', text: 'Bronze at the Lombardia Trophy, then a Grand Prix debut at Skate America with a personal best of 179.38.' },
  { year: '2026', title: 'Building the senior career', text: 'A new season on the Grand Prix at Grand Prix de France and Skate America, with an eye on the Olympic dream.' },
];

export const athletes = [
  {
    key: 'leah',
    name: 'Leah Neset',
    photo: '/leah.jpg',
    photoAlt: 'Leah Neset as a young skater',
    instagram: socials.leahInstagram,
    facts: [
      ['Born', 'December 7, 2005'],
      ['Hometown', 'Minot, North Dakota'],
      ['Started skating', 'Age 3'],
      ['Studies', 'Educational Studies, Western Governors University'],
      ['Off the ice', 'Piano, skiing, paddleboarding, wake surfing, baking'],
    ],
    bio: [
      'Leah grew up in Minot, North Dakota, and began skating at age three. Her mom, Cheri, was a figure skater and Leah’s first coach; her dad, Kris, played hockey. She also competed in gymnastics growing up.',
      'In 2018, at age 12, she moved to Colorado Springs with her mom and sister Kylie to train with Elena Dostatni. With her first partner she won silver at the 2019 U.S. Championships, then spent a season passing four gold and six international dance tests while she searched for a new partner.',
      'A graduate of Ignite Christian Academy, Leah now studies special and elementary education at Western Governors University.',
    ],
  },
  {
    key: 'artem',
    name: 'Artem Markelov',
    photo: '/artem.jpg',
    photoAlt: 'Artem Markelov as a young skater',
    instagram: socials.artemInstagram,
    facts: [
      ['Born', 'July 10, 2003'],
      ['Hometown', 'Volzhsky, Russia'],
      ['Started skating', 'Age 9'],
      ['Studies', 'Computer Science, Western Governors University'],
      ['Off the ice', 'Coding, building websites, hiking, biking, soccer, water sports'],
    ],
    bio: [
      'Artem was born in Volzhsky, Russia, and took up skating at nine after a friend’s birthday party at the rink. As a singles skater he learned up to a double Axel and triple loop.',
      'At 15 he moved to Moscow on his own to pursue ice dance and competed one season at the advanced novice level. Looking for a new partner, he found Leah’s profile and contacted her coach — and in March 2020 he moved to Colorado Springs, learning English while training full time.',
      'He finished high school in Russia in 2021, studied at the University of Colorado Colorado Springs, and now studies computer science at Western Governors University. He also built this website.',
    ],
  },
];

export const team = [
  { role: 'Coach', names: 'Elena Dostatni' },
  { role: 'Choreography', names: 'Massimo Scali, Nikolai Morozov, Elena Dostatni' },
  { role: 'Costumes', names: 'Mathieu Caron, Tatiana Kulikova' },
  { role: 'Club', names: 'Magic City Figure Skating Club' },
  { role: 'Training base', names: 'Colorado Springs, Colorado' },
];

export const sponsors = [
  { name: 'MK Blades', url: 'https://www.mkblades.com/', text: 'Precision figure skating blades, trusted by skaters for over a century.' },
  { name: 'SkatesUS', url: 'https://skatesus.com/', text: 'Figure skating boots, blades and expert fitting.' },
  { name: 'Save The Duck', url: 'https://www.savetheduck.com/', text: 'Animal-free outerwear, keeping us warm on and off the ice.' },
];

export const products = [
  { name: 'NM Hoodie', price: '$40', image: '/nm-merch-transparent.png', url: 'https://docs.google.com/forms/d/e/1FAIpQLSd9UzgIyPMst0uqA4h1nfFslhVnPTO2gcch5C6yk-HAnnLPPA/viewform?usp=header', note: 'Black hoodie with the gold “Skate with purpose” logo' },
  { name: 'NM Keychain', price: '$8', image: '/keychain.png', url: 'https://square.link/u/xnjfaMdA', note: 'Team logo keychain' },
  { name: 'NM Pin', price: '$6', image: '/pin.png', url: 'https://square.link/u/dvjmIwfu', note: 'Enamel team logo pin' },
];

// YouTube videos live in ./videos.json, newest first (kept up to date by scripts/update-videos.mjs).
// Add new ones at the top of the right season. `source` is the channel that uploaded it.
// `geo: true` = official ISU upload, which is blocked in the U.S.
// To keep the updater from re-adding a video you removed, put its id in `hidden`.
export const videos = videosData.seasons;

// Interviews and features about the team.
export const interviews = [
  { id: 'L1BsuolfOvg', title: 'Chasing the Olympic Dream', segment: 'Podcast', source: 'Church Pew Sports Podcast' },
  { id: 'ZJairtSHET4', title: 'Interview after World Juniors', segment: 'Interview', source: 'Ice Skating International Online' },
];

export const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/competitions', label: 'Competitions' },
  { href: '/videos', label: 'Videos' },
  { href: '/social', label: 'Social' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/donate', label: 'Support' },
  { href: '/store', label: 'Store' },
];
