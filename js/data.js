/* ==========================================================================
   THE CA SORTER — Houses, Lore, Crests & 7 Visual CA@BC Trials
   ========================================================================== */

export const HOUSES = {
  admirals: {
    id: 'admirals',
    name: 'The ASC Admirals',
    order: 'The Smart Group',
    motto: 'Scientia Est Potestas',
    mottoTranslation: 'Knowledge Is Power',
    primary: '#5b8def',
    secondary: '#1c3357',
    accent: '#d8b36a',
    glow: 'rgba(91, 141, 239, 0.34)',
    particleColors: ['#5b8def', '#d8b36a', '#a8c7fa', '#f4ece0'],
    hqCentral: 'Building 17 · 2nd Floor ASC & Science Rotunda (Bldg 15)',
    hqNorth: 'Building 62 Tutoring Commons & North Science Wing',
    hqNote: 'Where Calculus proofs, organic chemistry whiteboards, and color-coded study guides reign supreme.',
    lore: 'The ASC Admirals are the intellectual powerhouse of The College Academy. You live on the second floor of Building 17, read the syllabus cover-to-cover on Day 1, and treat an 18-credit STEM semester like a warm-up. While everyone else panics before a midterm, you are calmly explaining the hardest problem on the whiteboard — and secretly enjoying it.',
    courses: ['MAC 2311 · Calculus I', 'PHY 2048 · General Physics', 'COP 1334 · Intro to C++', 'AST 1002 · Astronomy', 'CHM 1045 · Gen Chemistry'],
    clubs: ['ASC Peer Tutors', 'Mu Alpha Theta', 'Robotics & Coding Guild', 'BC STEM Scholars'],
    studyTwin: 'The Broward Bosses',
    studyTwinReason: 'Pairs your unstoppable brainpower with their executive execution.',
    rival: 'The Honors Loungers',
    rivalReason: 'Infuriatingly gets an A after studying for twenty minutes on a couch.',
    archetypes: {
      intellect: 'Grand Admiral of the ASC',
      artistry: 'Celestial Theory Architect',
      ambition: 'Commander of the 18-Credit Fleet',
      empathy: 'Patient Whiteboard Sage',
      adaptability: '11:56 PM Formula Master'
    }
  },
  loungers: {
    id: 'loungers',
    name: 'The Honors Loungers',
    order: 'The Lazy Ones',
    motto: 'Otium Cum Dignitate',
    mottoTranslation: 'Minimum Effort, Maximum GPA',
    primary: '#d44d6f',
    secondary: '#6b1830',
    accent: '#e6be78',
    glow: 'rgba(212, 77, 111, 0.36)',
    particleColors: ['#d44d6f', '#e6be78', '#f28ca6', '#f4ece0'],
    hqCentral: 'Building 3 (Honors College Couches) & Bldg 17 Quiet Corners',
    hqNorth: 'Building 47 Lounge Sofas & North Library Upper Floor',
    hqNote: 'Where two-hour class gaps turn into legendary naps and 11:57 PM submissions still somehow earn an A.',
    lore: 'The Honors Loungers have perfected the ancient art of doing the absolute least while still surviving College Academy. You have claimed permanent territory on the Honors Lounge couches, mastered the power of strategic procrastination, and somehow write your best ENC 1102 essays with twelve minutes left on the D2L clock. Why stress when vibes and pure instinct get the job done?',
    courses: ['THE 2000 · Theatre Appreciation', 'HUM 1020 · Humanities', 'PHI 2010 · Philosophy', 'ARH 2000 · Art History', 'LIT 2000 · Literature'],
    clubs: ['Honors Lounge Couch Committee', 'Film & Media Society', 'CA Yearbook Club', 'Nap & Coffee Collective'],
    studyTwin: 'The Student Life Simps',
    studyTwinReason: 'Always brings you free snacks from the courtyard so you never have to stand up.',
    rival: 'The ASC Admirals',
    rivalReason: 'Way too awake at 8:00 AM for your peace of mind.',
    archetypes: {
      intellect: 'Effortless Couch Philosopher',
      artistry: 'Sovereign of the Two-Hour Break',
      ambition: 'CEO of Strategic Procrastination',
      empathy: 'Chillest Presence in Bldg 3',
      adaptability: '11:58 PM D2L Miracle Worker'
    }
  },
  bosses: {
    id: 'bosses',
    name: 'The Broward Bosses',
    order: 'The Leading Ones',
    motto: 'Consilio et Audacia',
    mottoTranslation: 'By Strategy and Boldness',
    primary: '#b374e8',
    secondary: '#451a57',
    accent: '#d8b36a',
    glow: 'rgba(179, 116, 232, 0.34)',
    particleColors: ['#b374e8', '#d8b36a', '#d7b4f7', '#f4ece0'],
    hqCentral: 'Building 5 (CA Command) & SGA Executive Suite',
    hqNorth: 'Building 47 (North CA HQ) & Student Government Office',
    hqNote: 'Where club presidencies, General Assembly speeches, and Ivy League roadmaps are forged.',
    lore: 'The Broward Bosses run this campus before even turning eighteen. You hold three club officer titles, know every advisor and administrator by first name, command the General Assembly mic without notes, and treat BC Navigate like a chessboard. Driven, sharp, and relentlessly ambitious, you are already plotting your next five moves while everyone else is still looking for Building 9.',
    courses: ['ECO 2013 · Macroeconomics', 'SPC 1608 · Public Speaking', 'POS 2041 · American Gov', 'MAN 2021 · Management', 'MAR 2011 · Marketing'],
    clubs: ['Student Government (SGA)', 'Debate & Model UN', 'DECA / Business Leaders', 'CA Student Ambassadors'],
    studyTwin: 'The ASC Admirals',
    studyTwinReason: 'Unstoppable duo when strategy meets raw academic firepower.',
    rival: 'The Student Life Simps',
    rivalReason: 'Spends 45 minutes socializing before you can even start the agenda.',
    archetypes: {
      intellect: 'Grand Strategist of Building 5',
      artistry: 'Silver-Tongued Keynote Boss',
      ambition: 'Supreme Chancellor of Broward College',
      empathy: 'Coalition Builder of CA',
      adaptability: 'Master of the Executive Pivot'
    }
  },
  simps: {
    id: 'simps',
    name: 'The Student Life Simps',
    order: 'The Friendly Ones',
    motto: 'Semper Ad Mensam',
    mottoTranslation: 'First to Every Event & Every Friend in Need',
    primary: '#4eb883',
    secondary: '#173d2c',
    accent: '#e0c078',
    glow: 'rgba(78, 184, 131, 0.32)',
    particleColors: ['#4eb883', '#e0c078', '#8ee3b6', '#f4ece0'],
    hqCentral: 'Building 19 (Student Affairs) & Memorial Lake Courtyard',
    hqNorth: 'Building 46 Student Life Plaza & North Wetlands Courtyard',
    hqNote: 'Where free pizza, Friday CARES energy, NHS drives, and lifelong CA friendships live.',
    lore: 'The Student Life Simps are the pure, warm heartbeat of College Academy. You know literally everyone on campus, never miss a Student Life free-merch or food pop-up, hype up every General Assembly, and make nervous juniors feel like family on Day 1. Whether organizing NHS service projects or turning a random courtyard bench into a hangout, you are the reason people love CA.',
    courses: ['PSY 2012 · General Psychology', 'SYG 2000 · Sociology', 'BSC 2010 · General Biology', 'DEP 2004 · Human Development', 'COM 1000 · Communications'],
    clubs: ['Student Life Event Crew', 'National Honor Society (NHS)', 'CA Peer Mentors', 'Amnesty & Service League'],
    studyTwin: 'The Honors Loungers',
    studyTwinReason: 'Best hangout energy on campus — zero stress, maximum laughs.',
    rival: 'The Broward Bosses',
    rivalReason: 'Always trying to turn your fun club socials into a formal board meeting.',
    archetypes: {
      intellect: 'Social Encyclopedia of Campus',
      artistry: 'Vibe Curator of Building 19',
      ambition: 'President of Every Fun Club',
      empathy: 'Guardian Angel of Memorial Lake',
      adaptability: 'Ultimate Campus Connector'
    }
  }
};

export const SECRET_EVIL_HOUSE = {
  id: 'educators',
  name: 'The Evil Educators',
  order: 'The Forbidden Faculty Syndicate',
  motto: 'Nulla Extra Credita',
  mottoTranslation: 'No Extra Credit, No Mercy',
  primary: '#e6192e',
  secondary: '#2d060b',
  accent: '#ff6b4a',
  glow: 'rgba(230, 25, 46, 0.45)',
  particleColors: ['#e6192e', '#ff6b4a', '#7a0918', '#f4ece0'],
  hqCentral: 'The Locked Faculty Lounge Behind Bldg 5 & Grading Dungeon',
  hqNorth: 'The Flickering Faculty Corridor of Bldg 47',
  hqNote: 'Where 8:00 AM pop quizzes are forged, D2L dropboxes lock at 11:58 PM, and extra credit goes to die.',
  lore: 'The Sorter visibly shuddered. You were never meant to sit with the students — you belong to The Evil Educators, the forbidden fifth order whispered about in Building 5 hallways. You assign 12-page MLA essays over Thanksgiving break, say "the bell doesn’t dismiss you, I do" in a college lecture hall, deduct 15 points for using the wrong font size, and smile warmly when someone asks if the final exam is cumulative.',
  courses: [
    'EVL 2001 · Surprise 8:00 AM Pop Quizzes',
    'D2L 1158 · Early Dropbox Lockouts',
    'ENC 666 · Holiday Break Essay Design',
    'GRD 404 · Denying 89.9% Round-Ups',
    'LEC 3000 · Reading Straight Off 90 Slides'
  ],
  clubs: [
    'Anti-Extra-Credit Coalition',
    'No-Late-Work Guild',
    'Cumulative Final Society',
    'Red Pen & Scantron Council'
  ],
  studyTwin: 'None (Everyone dropped your class before Add/Drop)',
  studyTwinReason: 'Your RateMyProfessors score is a 1.1 with 47 chili-pepper warnings.',
  rival: 'Every Single CA Student & Academic Happiness',
  rivalReason: 'You genuinely enjoy saying "this will be on the exam" right as class ends.',
  archetypes: {
    intellect: 'Grand Overlord of the Cumulative Final',
    artistry: 'Architect of the 90-Slide Lecture',
    ambition: 'Supreme Warden of the 89.9% B+',
    empathy: 'Keeper of the Locked D2L Dropbox',
    adaptability: 'Master of the Unannounced Pop Quiz'
  }
};

/**
 * Generates an ornate heraldic SVG crest for each CA House.
 */
export function getHouseCrestSVG(houseId, className = '') {
  const h = houseId === 'educators' ? SECRET_EVIL_HOUSE : (HOUSES[houseId] || HOUSES.bosses);
  const symbols = {
    admirals: `
      <circle cx="60" cy="64" r="24" fill="none" stroke="${h.accent}" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="60" cy="64" r="15" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <path d="M60 34 L65 59 L90 64 L65 69 L60 94 L55 69 L30 64 L55 59 Z" fill="${h.accent}" opacity="0.92"/>
      <circle cx="60" cy="64" r="5" fill="#120d16" stroke="${h.accent}" stroke-width="1.5"/>
    `,
    loungers: `
      <path d="M40 86 C34 62, 42 42, 60 36 C78 42, 86 62, 80 86" fill="none" stroke="${h.accent}" stroke-width="2.4"/>
      <path d="M46 84 L74 84 M51 48 L51 82 M60 44 L60 82 M69 48 L69 82" stroke="${h.accent}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M60 28 L64 38 L74 38 L66 44 L69 54 L60 48 L51 54 L54 44 L46 38 L56 38 Z" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.2"/>
    `,
    bosses: `
      <path d="M36 46 L46 36 L60 44 L74 36 L84 46 L78 58 L42 58 Z" fill="${h.accent}" opacity="0.92"/>
      <path d="M42 66 L78 88 M78 66 L42 88" stroke="${h.accent}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="42" cy="66" r="5" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <circle cx="78" cy="66" r="5" fill="none" stroke="${h.primary}" stroke-width="2.2"/>
      <circle cx="60" cy="77" r="6" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.5"/>
    `,
    simps: `
      <path d="M60 34 L72 48 L72 78 L60 90 L48 78 L48 48 Z" fill="none" stroke="${h.accent}" stroke-width="2.2"/>
      <path d="M60 46 C66 56, 66 68, 60 76 C54 68, 54 56, 60 46 Z" fill="${h.primary}" stroke="${h.accent}" stroke-width="1.3"/>
      <path d="M36 74 C38 56, 44 48, 50 44 M84 74 C82 56, 76 48, 70 44" fill="none" stroke="${h.accent}" stroke-width="2" stroke-linecap="round"/>
      <path d="M42 84 C52 92, 68 92, 78 84" fill="none" stroke="${h.primary}" stroke-width="2.2" stroke-linecap="round"/>
    `,
    educators: `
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
      ${symbols[houseId] || symbols.bosses}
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
        houses: { bosses: 2, simps: 2 },
        traits: { ambition: 2, empathy: 2 }
      },
      {
        lead: 'Midnight',
        sub: '11:58 PM under the stars',
        image: 'assets/art/q1_midnight.jpg',
        houses: { admirals: 2, loungers: 2 },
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
        lead: 'Bldg 17 ASC & Planetarium',
        sub: 'Whiteboards, quiet dome & pure focus',
        image: 'assets/art/q2_planetarium.jpg',
        houses: { admirals: 4 },
        traits: { intellect: 4 }
      },
      {
        lead: 'Honors Lounge & Bailey Hall',
        sub: 'Comfy couches, naps & chill vibes',
        image: 'assets/art/q2_bailey.jpg',
        houses: { loungers: 4 },
        traits: { artistry: 4 }
      },
      {
        lead: 'Building 5 Command',
        sub: 'Where leaders run the semester',
        image: 'assets/art/q2_bldg5.jpg',
        houses: { bosses: 4 },
        traits: { ambition: 4 }
      },
      {
        lead: 'Memorial Lake & Student Life',
        sub: 'Good friends, events & free snacks',
        image: 'assets/art/q2_lake.jpg',
        houses: { simps: 4 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Trial III',
    layout: 'split',
    title: 'Solo Grind or Study Squad?',
    prompt: 'Finals week arrives. How do you survive it?',
    options: [
      {
        lead: 'Solo Sanctuary',
        sub: 'Headphones on, do not disturb',
        image: 'assets/art/q3_solo.jpg',
        houses: { admirals: 2, loungers: 2 },
        traits: { intellect: 2, artistry: 2 }
      },
      {
        lead: 'Study Circle',
        sub: 'Whiteboards & late-night laughs',
        image: 'assets/art/q3_squad.jpg',
        houses: { simps: 2, bosses: 2 },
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
        sub: 'Precision & hidden formulas',
        image: 'assets/art/q4_astrolabe.jpg',
        houses: { admirals: 4 },
        traits: { intellect: 3, adaptability: 1 }
      },
      {
        lead: 'Crimson Journal',
        sub: 'Daydreams, doodles & zero stress',
        image: 'assets/art/q4_journal.jpg',
        houses: { loungers: 4 },
        traits: { artistry: 3, adaptability: 1 }
      },
      {
        lead: 'Crossed Gold Keys',
        sub: 'Ambition & unlocked doors',
        image: 'assets/art/q4_keys.jpg',
        houses: { bosses: 4 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'Emerald Lantern',
        sub: 'Warmth for everyone around you',
        image: 'assets/art/q4_lantern.jpg',
        houses: { simps: 4 },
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
        sub: 'Check radar & stay dry (and comfy)',
        image: 'assets/art/q5_radar.jpg',
        houses: { admirals: 2, loungers: 2 },
        traits: { intellect: 2, adaptability: 2 }
      },
      {
        lead: 'Sprint Through the Rain',
        sub: 'Lead the charge & laugh through it',
        image: 'assets/art/q5_sprint.jpg',
        houses: { bosses: 2, simps: 2 },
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
        houses: { admirals: 4 },
        traits: { intellect: 4 }
      },
      {
        lead: 'Film & Chill Humanities',
        sub: 'Easy A & great aesthetics',
        image: 'assets/art/q6_arts.jpg',
        houses: { loungers: 4 },
        traits: { artistry: 4 }
      },
      {
        lead: 'Law & Strategy',
        sub: 'Master the art of leadership',
        image: 'assets/art/q6_strategy.jpg',
        houses: { bosses: 4 },
        traits: { ambition: 4 }
      },
      {
        lead: 'Psych & Community',
        sub: 'Connect with & lift people',
        image: 'assets/art/q6_health.jpg',
        houses: { simps: 4 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Trial VII',
    layout: 'split',
    title: 'Masterplan or Pure Vibe?',
    prompt: 'One final instinct before the Sorter speaks.',
    options: [
      {
        lead: 'The Masterplan',
        sub: 'Every credit & goal mapped out',
        image: 'assets/art/q7_plan.jpg',
        houses: { admirals: 2, bosses: 2 },
        traits: { intellect: 2, ambition: 2 }
      },
      {
        lead: 'Pure Vibe',
        sub: 'Go with the flow & enjoy the ride',
        image: 'assets/art/q7_spark.jpg',
        houses: { loungers: 2, simps: 2 },
        traits: { artistry: 2, empathy: 2 }
      }
    ]
  }
];
