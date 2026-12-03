/* ==========================================================================
   THE CA SORTER — Houses, Lore, Crests & 12 Detailed CA@BC Scenarios
   ========================================================================== */

export const HOUSES = {
  aethelis: {
    id: 'aethelis',
    name: 'House Aethelis',
    order: 'The Observatory Order',
    motto: 'Per Astra Ad Veritatem',
    mottoTranslation: 'Through the Stars to Truth',
    primary: '#5b8def',
    secondary: '#1c3357',
    accent: '#d8b36a',
    glow: 'rgba(91, 141, 239, 0.34)',
    particleColors: ['#5b8def', '#d8b36a', '#a8c7fa', '#f4ece0'],
    hqCentral: 'Buehler Planetarium (Bldg 16) & Science Rotunda (Bldg 15)',
    hqNorth: 'Building 62 Upper Stacks & North Science Wing',
    hqNote: 'Where midnight derivations, lab notebooks, and 18-credit schedule optimizations quietly happen.',
    lore: 'Members of House Aethelis are the architects of precision at The College Academy. You treat Broward College registration like a grandmaster opening, thrive in the quiet hum of the Science Rotunda and Buehler Planetarium, and find genuine satisfaction in untangling problems that make everyone else close their laptop. Whether debugging code at 11:55 PM or mapping out Calculus 1 proofs on a Building 17 whiteboard, you believe clarity is the highest form of magic.',
    courses: ['MAC 2311 · Calculus I', 'PHY 2048 · General Physics', 'COP 1334 · Intro to C++', 'AST 1002 · Astronomy', 'CHM 1045 · Gen Chemistry'],
    clubs: ['Robotics & Coding Guild', 'Mu Alpha Theta', 'BC STEM Scholars', 'Astronomy Society'],
    studyTwin: 'House Bellatrix',
    studyTwinReason: 'Turns your airtight logic into unforgettable storytelling.',
    rival: 'House Vespera',
    rivalReason: 'Reminds you to actually step outside the Science Rotunda and touch grass.',
    archetypes: {
      intellect: 'Arch-Calculator of Building 15',
      artistry: 'Celestial Systems Designer',
      ambition: 'Master of the 18-Credit Gambit',
      empathy: 'Patient Lab-Partner Sage',
      adaptability: '11:58 PM D2L Alchemist'
    }
  },
  bellatrix: {
    id: 'bellatrix',
    name: 'House Bellatrix',
    order: 'The Bailey Hall Syndicate',
    motto: 'Ars Longa, Spiritus Liber',
    mottoTranslation: 'Art Endures, the Spirit is Free',
    primary: '#d44d6f',
    secondary: '#6b1830',
    accent: '#e6be78',
    glow: 'rgba(212, 77, 111, 0.36)',
    particleColors: ['#d44d6f', '#e6be78', '#f28ca6', '#f4ece0'],
    hqCentral: 'Bailey Hall (Bldg 4) & Bldg 17 Quiet Humanities Stacks',
    hqNorth: 'Omni Auditorium (Bldg 60) & Courtyard Benches',
    hqNote: 'Where ENC 1102 essays become manifestos and two-hour gaps turn into sketchbook sessions.',
    lore: 'House Bellatrix claims the storytellers, aesthetes, and fearless thinkers of CA. You did not come to Broward College just to check off AA prerequisites — you came for the freedom to build a schedule around ideas that actually move you. You turn LIT 2000 prompts into literature, craft the Yearbook spreads everyone keeps forever, and bring the unmistakable soul of Bailey Hall into every seminar discussion.',
    courses: ['ENC 1102 · Comp II', 'LIT 2000 · Intro to Literature', 'THE 2000 · Theatre Appreciation', 'PHI 2010 · Philosophy', 'ARH 2000 · Art History'],
    clubs: ['CA Yearbook Club', 'Literary & Zine Collective', 'Bailey Hall Performing Arts', 'Film & Media Society'],
    studyTwin: 'House Aethelis',
    studyTwinReason: 'Gives your wildest creative concepts a rock-solid blueprint.',
    rival: 'House Corvus',
    rivalReason: 'Too busy running Robert’s Rules of Order in Bldg 5 to appreciate good subtext.',
    archetypes: {
      intellect: 'Philosopher of the Quiet Stacks',
      artistry: 'Sovereign of Bailey Hall',
      ambition: 'Visionary Creative Director',
      empathy: 'Chronicler of the CA Spirit',
      adaptability: 'Improvisational Essay Alchemist'
    }
  },
  corvus: {
    id: 'corvus',
    name: 'House Corvus',
    order: 'The Building 5 Strategists',
    motto: 'Consilio et Audacia',
    mottoTranslation: 'By Strategy and Boldness',
    primary: '#b374e8',
    secondary: '#451a57',
    accent: '#d8b36a',
    glow: 'rgba(179, 116, 232, 0.34)',
    particleColors: ['#b374e8', '#d8b36a', '#d7b4f7', '#f4ece0'],
    hqCentral: 'Building 5 (CA Command) & Building 19 (Student Affairs)',
    hqNorth: 'Building 47 (North CA HQ) & Building 46 Student Services',
    hqNote: 'Where BC club presidencies, Bright Futures roadmaps, and General Assembly scripts are forged.',
    lore: 'House Corvus is the strategic engine of The College Academy. While most high schoolers are still asking for hall passes, you are running Broward College organizations, commanding the General Assembly microphone, and booking advising appointments on BC Navigate before seats even open. Ambitious, eloquent, and perpetually two steps ahead, you treat CA as a launchpad to the world’s top universities.',
    courses: ['ECO 2013 · Macroeconomics', 'SPC 1608 · Public Speaking', 'POS 2041 · American Gov', 'MAN 2021 · Management', 'MAR 2011 · Marketing'],
    clubs: ['Student Government (SGA)', 'Debate & Model UN', 'DECA / Business Leaders', 'CA Student Ambassadors'],
    studyTwin: 'House Vespera',
    studyTwinReason: 'Pairs your executive drive with unmistakable heart.',
    rival: 'House Bellatrix',
    rivalReason: 'Refuses to stick to the meeting agenda you color-coded.',
    archetypes: {
      intellect: 'Grand Strategist of Building 5',
      artistry: 'Silver-Tongued Keynote Architect',
      ambition: 'Chancellor of Campus Affairs',
      empathy: 'Coalition Builder of BC',
      adaptability: 'Master of the Last-Minute Pivot'
    }
  },
  vespera: {
    id: 'vespera',
    name: 'House Vespera',
    order: 'The Memorial Lake Keepers',
    motto: 'Cor Fortis, Manus Parata',
    mottoTranslation: 'A Strong Heart, a Ready Hand',
    primary: '#4eb883',
    secondary: '#173d2c',
    accent: '#e0c078',
    glow: 'rgba(78, 184, 131, 0.32)',
    particleColors: ['#4eb883', '#e0c078', '#8ee3b6', '#f4ece0'],
    hqCentral: 'Memorial Lake & Health Science Simulation (Bldg 8) / ASC (Bldg 17)',
    hqNorth: 'North Wetlands Courtyard & Bldg 62 Tutoring Commons',
    hqNote: 'Where NHS service drives, peer tutoring circles, and lifelong CA friendships take root.',
    lore: 'House Vespera is the warm heartbeat that makes The College Academy feel like family. You are the first to show up to Friday CARES, the steady voice tutoring a friend in Building 17 before a brutal midterm, and the quiet force behind NHS’s 200-member service projects. Drawn to medicine, psychology, and human impact, you prove that excellence at CA is never about competing — it is about lifting the whole cohort together.',
    courses: ['BSC 2010 · General Biology', 'PSY 2012 · General Psychology', 'HSC 1531 · Medical Terminology', 'SYG 2000 · Sociology', 'DEP 2004 · Human Development'],
    clubs: ['National Honor Society (NHS)', 'Pre-Med & HOSA', 'Amnesty & Service League', 'CA Peer Mentors'],
    studyTwin: 'House Corvus',
    studyTwinReason: 'Turns your community vision into campus-wide action.',
    rival: 'House Aethelis',
    rivalReason: 'Occasionally needs you to remind them that humans are not variables.',
    archetypes: {
      intellect: 'Diagnostician of Building 8',
      artistry: 'Empathic Story-Keeper',
      ambition: 'Servant-Leader of NHS',
      empathy: 'Guardian of Memorial Lake',
      adaptability: 'Calm Anchor in Finals Storm'
    }
  }
};

export const SECRET_EVIL_HOUSE = {
  id: 'maleficus',
  name: 'House Maleficus',
  order: 'The Forbidden 11:59 PM Syndicate',
  motto: 'Nulla Gratia, Sola Chaos',
  mottoTranslation: 'No Mercy, Only Chaos',
  primary: '#e6192e',
  secondary: '#2d060b',
  accent: '#ff6b4a',
  glow: 'rgba(230, 25, 46, 0.45)',
  particleColors: ['#e6192e', '#ff6b4a', '#7a0918', '#f4ece0'],
  hqCentral: 'Parking Garage Level 4 (Bldg 108) & Unmarked Corridor Behind Bldg 5',
  hqNorth: 'Flickering Stairwell of Bldg 47 & Haunted Vending Alcove',
  hqNote: 'Where unsubmitted D2L drafts vanish, Expo markers mysteriously dry out, and chaos is plotted in hushed whispers.',
  lore: 'The Sorter visibly recoiled the moment it read your mind. You were never meant for Aethelis, Bellatrix, Corvus, or Vespera — you belong to the forbidden fifth order that College Academy administration refuses to print in the handbook. You are the menace who hits "Reply All" on a campus-wide email, uploads corrupted PDFs at 11:58:59 PM to buy fourteen extra hours, treats the 2.5 GPA floor like a limbo bar, and makes even the Broward College geese cross the sidewalk when you approach Memorial Lake.',
  courses: [
    'EVL 2001 · Applied Chaos Theory',
    'D2L 1159 · Corrupted File Forgery',
    'ENC 666 · Weaponized Reply-All',
    'LAW 2400 · Syllabus Loophole Exploitation',
    'PSY 2999 · Group Project Sabotage'
  ],
  clubs: [
    'Unsanctioned Parking Garage Council',
    'Anti-Honors Society',
    'Midnight Fire-Alarm Guild',
    'Campus Goose Syndicate'
  ],
  studyTwin: 'None (Everyone left the group chat)',
  studyTwinReason: 'Even your closest allies mysteriously "forgot" to share the Google Doc with you.',
  rival: 'Academic Integrity & Building 5 Admin',
  rivalReason: 'They have a thick manila folder with your name on it and zero proof… yet.',
  archetypes: {
    intellect: 'Architect of the 11:58 PM Corrupted PDF',
    artistry: 'Harbinger of the Broken Projector',
    ambition: 'Overlord of Parking Garage Level 4',
    empathy: 'Master of Weaponized Group Chats',
    adaptability: 'Supreme Chaos Menace of Broward College'
  }
};

/**
 * Generates an ornate heraldic SVG crest for each CA House.
 */
export function getHouseCrestSVG(houseId, className = '') {
  const h = houseId === 'maleficus' ? SECRET_EVIL_HOUSE : (HOUSES[houseId] || HOUSES.corvus);
  const symbols = {
    aethelis: `
      <circle cx="60" cy="64" r="24" fill="none" stroke="${h.accent}" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="60" cy="64" r="15" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <path d="M60 34 L65 59 L90 64 L65 69 L60 94 L55 69 L30 64 L55 59 Z" fill="${h.accent}" opacity="0.92"/>
      <circle cx="60" cy="64" r="5" fill="#120d16" stroke="${h.accent}" stroke-width="1.5"/>
    `,
    bellatrix: `
      <path d="M40 86 C34 62, 42 42, 60 36 C78 42, 86 62, 80 86" fill="none" stroke="${h.accent}" stroke-width="2.4"/>
      <path d="M46 84 L74 84 M51 48 L51 82 M60 44 L60 82 M69 48 L69 82" stroke="${h.accent}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M60 28 L64 38 L74 38 L66 44 L69 54 L60 48 L51 54 L54 44 L46 38 L56 38 Z" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.2"/>
    `,
    corvus: `
      <path d="M36 46 L46 36 L60 44 L74 36 L84 46 L78 58 L42 58 Z" fill="${h.accent}" opacity="0.92"/>
      <path d="M42 66 L78 88 M78 66 L42 88" stroke="${h.accent}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="42" cy="66" r="5" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <circle cx="78" cy="66" r="5" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <circle cx="60" cy="77" r="6" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.5"/>
    `,
    vespera: `
      <path d="M60 34 L72 48 L72 78 L60 90 L48 78 L48 48 Z" fill="none" stroke="${h.accent}" stroke-width="2.2"/>
      <path d="M60 46 C66 56, 66 68, 60 76 C54 68, 54 56, 60 46 Z" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.3"/>
      <path d="M36 74 C38 56, 44 48, 50 44 M84 74 C82 56, 76 48, 70 44" fill="none" stroke="${h.accent}" stroke-width="2" stroke-linecap="round"/>
      <path d="M42 84 C52 92, 68 92, 78 84" fill="none" stroke="${h.primary}" stroke-width="2.2" stroke-linecap="round"/>
    `,
    maleficus: `
      <path d="M34 32 C38 48, 46 54, 60 54 C74 54, 82 48, 86 32 C84 52, 78 62, 68 64 L72 90 L60 98 L48 90 L52 64 C42 62, 36 52, 34 32 Z" fill="${h.primary}" opacity="0.92" stroke="${h.accent}" stroke-width="1.8"/>
      <path d="M48 68 L56 73 L48 76 Z M72 68 L64 73 L72 76 Z" fill="#0c0406"/>
      <path d="M54 84 L60 88 L66 84" fill="none" stroke="#0c0406" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44 38 L60 24 L76 38" fill="none" stroke="${h.accent}" stroke-width="2" stroke-linecap="round"/>
    `
  };

  return `
    <svg viewBox="0 0 120 136" class="${className}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shield-${houseId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${h.secondary}"/>
          <stop offset="100%" stop-color="#110b15"/>
        </linearGradient>
      </defs>
      <path d="M14 14 L60 4 L106 14 L106 72 C106 102, 84 120, 60 130 C36 120, 14 102, 14 72 Z"
            fill="url(#shield-${houseId})" stroke="${h.accent}" stroke-width="3"/>
      <path d="M21 20 L60 12 L99 20 L99 70 C99 95, 80 111, 60 120 C40 111, 21 95, 21 70 Z"
            fill="none" stroke="${h.primary}" stroke-width="1.4" opacity="0.75"/>
      ${symbols[houseId] || symbols.corvus}
    </svg>
  `;
}

/* ==========================================================================
   7 VISUAL POTTERMORE-STYLE CA@BC QUESTIONS
   layout: 'split' (2-choice dramatic duel) or 'grid' (4-choice art gallery)
   ========================================================================== */
export const QUESTIONS = [
  {
    chapter: 'Trial I',
    layout: 'split',
    title: 'Dawn or Midnight?',
    prompt: 'When does your mind truly come alive at CA?',
    options: [
      {
        lead: 'Dawn',
        sub: '8:00 AM sunrise over Davie',
        image: 'assets/art/q1_dawn.jpg',
        houses: { corvus: 2, vespera: 2 },
        traits: { ambition: 2, empathy: 2 }
      },
      {
        lead: 'Midnight',
        sub: '11:58 PM under the stars',
        image: 'assets/art/q1_midnight.jpg',
        houses: { aethelis: 2, bellatrix: 2 },
        traits: { intellect: 2, artistry: 2 }
      }
    ]
  },
  {
    chapter: 'Trial II',
    layout: 'grid',
    title: 'Where on campus do you belong?',
    prompt: 'Follow the place that calls to you between classes.',
    options: [
      {
        lead: 'Buehler Planetarium',
        sub: 'Quiet dome & cosmic logic',
        image: 'assets/art/q2_planetarium.jpg',
        houses: { aethelis: 4 },
        traits: { intellect: 4 }
      },
      {
        lead: 'Bailey Hall',
        sub: 'Velvet curtains & spotlight',
        image: 'assets/art/q2_bailey.jpg',
        houses: { bellatrix: 4 },
        traits: { artistry: 4 }
      },
      {
        lead: 'Building 5 Council',
        sub: 'Where leaders plot the semester',
        image: 'assets/art/q2_bldg5.jpg',
        houses: { corvus: 4 },
        traits: { ambition: 4 }
      },
      {
        lead: 'Memorial Lake',
        sub: 'Calm water & good company',
        image: 'assets/art/q2_lake.jpg',
        houses: { vespera: 4 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Trial III',
    layout: 'split',
    title: 'Solo Grind or Study Squad?',
    prompt: 'Finals week arrives. How do you conquer it?',
    options: [
      {
        lead: 'Solo Sanctuary',
        sub: 'Headphones on, locked in',
        image: 'assets/art/q3_solo.jpg',
        houses: { aethelis: 2, bellatrix: 2 },
        traits: { intellect: 2, artistry: 2 }
      },
      {
        lead: 'Study Circle',
        sub: 'Whiteboards & late-night laughs',
        image: 'assets/art/q3_squad.jpg',
        houses: { vespera: 2, corvus: 2 },
        traits: { empathy: 2, ambition: 2 }
      }
    ]
  },
  {
    chapter: 'Trial IV',
    layout: 'grid',
    title: 'Choose a relic from Building 5',
    prompt: 'Four objects rest on a candlelit oak desk. Only one hums for you.',
    options: [
      {
        lead: 'Brass Astrolabe',
        sub: 'Precision & hidden patterns',
        image: 'assets/art/q4_astrolabe.jpg',
        houses: { aethelis: 4 },
        traits: { intellect: 3, adaptability: 1 }
      },
      {
        lead: 'Crimson Journal',
        sub: 'Untold stories & gold ink',
        image: 'assets/art/q4_journal.jpg',
        houses: { bellatrix: 4 },
        traits: { artistry: 3, empathy: 1 }
      },
      {
        lead: 'Crossed Gold Keys',
        sub: 'Ambition & unlocked doors',
        image: 'assets/art/q4_keys.jpg',
        houses: { corvus: 4 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'Emerald Lantern',
        sub: 'Warmth in any storm',
        image: 'assets/art/q4_lantern.jpg',
        houses: { vespera: 4 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  },
  {
    chapter: 'Trial V',
    layout: 'split',
    title: 'A Broward storm hits. You…',
    prompt: 'Sideways rain traps you between Bldg 5 and Bldg 17.',
    options: [
      {
        lead: 'Wait in the Archway',
        sub: 'Read the radar & time the lull',
        image: 'assets/art/q5_radar.jpg',
        houses: { aethelis: 2, vespera: 2 },
        traits: { intellect: 2, adaptability: 2 }
      },
      {
        lead: 'Sprint Through the Rain',
        sub: 'Embrace the lightning & chaos',
        image: 'assets/art/q5_sprint.jpg',
        houses: { corvus: 2, bellatrix: 2 },
        traits: { ambition: 2, adaptability: 3 }
      }
    ]
  },
  {
    chapter: 'Trial VI',
    layout: 'grid',
    title: 'Pick your dream free elective',
    prompt: 'Three free Broward College credits, zero prerequisites.',
    options: [
      {
        lead: 'Astronomy & Code',
        sub: 'Decode the universe',
        image: 'assets/art/q6_stem.jpg',
        houses: { aethelis: 4 },
        traits: { intellect: 4 }
      },
      {
        lead: 'Theatre & Film',
        sub: 'Create something unforgettable',
        image: 'assets/art/q6_arts.jpg',
        houses: { bellatrix: 4 },
        traits: { artistry: 4 }
      },
      {
        lead: 'Law & Strategy',
        sub: 'Master the art of power',
        image: 'assets/art/q6_strategy.jpg',
        houses: { corvus: 4 },
        traits: { ambition: 4 }
      },
      {
        lead: 'Psych & Medicine',
        sub: 'Heal & understand minds',
        image: 'assets/art/q6_health.jpg',
        houses: { vespera: 4 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Trial VII',
    layout: 'split',
    title: 'Masterplan or Pure Spark?',
    prompt: 'One final instinct before the Sorter speaks.',
    options: [
      {
        lead: 'The Masterplan',
        sub: 'Every credit & move mapped out',
        image: 'assets/art/q7_plan.jpg',
        houses: { aethelis: 2, corvus: 2 },
        traits: { intellect: 2, ambition: 2 }
      },
      {
        lead: 'The Spark',
        sub: 'Follow pure inspiration & heart',
        image: 'assets/art/q7_spark.jpg',
        houses: { bellatrix: 2, vespera: 2 },
        traits: { artistry: 2, empathy: 2 }
      }
    ]
  }
];
