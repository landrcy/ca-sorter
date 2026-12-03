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
   12 DETAILED, SCENARIO-DRIVEN CA@BC QUESTIONS
   Each option weights:
     houses: { aethelis, bellatrix, corvus, vespera }
     traits: { intellect, artistry, ambition, empathy, adaptability }
   ========================================================================== */
export const QUESTIONS = [
  {
    chapter: 'Chapter I',
    location: 'myBC Registration · 7:00 AM',
    title: 'The Fall Schedule Gambit',
    scenario:
      'Registration opens for your 15-credit Fall term. Unlike a traditional high school, nobody is handing you a pre-built bell schedule — every time block, professor, and campus gap is yours to design. How do you construct your semester?',
    options: [
      {
        lead: 'Optimize like an algorithm.',
        sub: 'Spreadsheet of RateMyProfessors data, back-to-back STEM blocks in Bldg 15, and zero wasted transit minutes.',
        houses: { aethelis: 3, corvus: 1 },
        traits: { intellect: 3, ambition: 1 }
      },
      {
        lead: 'Curate an atmosphere, not just credits.',
        sub: 'Late-morning Humanities & Philosophy seminars with long golden-hour breaks to read, sketch, or write.',
        houses: { bellatrix: 3, aethelis: 1 },
        traits: { artistry: 3, adaptability: 1 }
      },
      {
        lead: 'Front-load mornings so afternoons belong to leadership.',
        sub: 'Clear out Tuesdays and Thursdays by 1:00 PM for SGA meetings, club pitches, and campus networking.',
        houses: { corvus: 3, vespera: 1 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'Coordinate with your crew and keep breathing room.',
        sub: 'Line up shared breaks for Building 17 study sessions, NHS volunteering, and keeping everyone’s sanity intact.',
        houses: { vespera: 3, bellatrix: 1 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter II',
    location: 'D2L Dropbox · 11:42 PM',
    title: 'The Seventeen-Minute Crisis',
    scenario:
      'A major ENC 1102 / Honors project locks on D2L at 11:59 PM. Your Wi-Fi stutters right as you spot a glaring flaw in your second section. The clock is ticking.',
    options: [
      {
        lead: 'Switch to hotspot and surgically patch the logic.',
        sub: 'Strip out the weak claim, tighten the citations, verify the PDF export, and submit at 11:56 PM with zero panic.',
        houses: { aethelis: 3, corvus: 1 },
        traits: { intellect: 2, adaptability: 2 }
      },
      {
        lead: 'Rewrite the conclusion so brilliantly it eclipses the flaw.',
        sub: 'If the middle is imperfect, make the voice and final metaphor so memorable the professor forgives everything.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, adaptability: 1 }
      },
      {
        lead: 'Submit the clean draft now, then email the professor proactively.',
        sub: 'Lock in the timestamp first so you never eat a late penalty, then professionally pitch a polished addendum.',
        houses: { corvus: 3, aethelis: 1 },
        traits: { ambition: 2, adaptability: 2 }
      },
      {
        lead: 'Check the group chat first — if D2L is lagging for others, rally.',
        sub: 'Screenshot the glitch, calm down two panicking classmates, and upload together once the portal stabilizes.',
        houses: { vespera: 3, corvus: 1 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter III',
    location: 'A. Hugh Adams Central / North Campus · 11:30 AM',
    title: 'The Two-Hour Gap Between Classes',
    scenario:
      'You just walked out of a morning lecture and your next professor does not start until 1:30 PM. The South Florida sun is blazing, and the entire college campus is yours. Where do you vanish?',
    options: [
      {
        lead: 'Second floor of the Library or near the Science Rotunda.',
        sub: 'Noise-canceling headphones on, whiteboard markers out, turning lecture notes into a clean mental model.',
        houses: { aethelis: 3 },
        traits: { intellect: 3, ambition: 1 }
      },
      {
        lead: 'A quiet corner near Bailey Hall or the hidden humanities stacks.',
        sub: 'People-watching, journaling, listening to an album front-to-back, and pretending campus is an indie film set.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, empathy: 1 }
      },
      {
        lead: 'Building 5 / Building 47 lounge or Student Affairs (Bldg 19).',
        sub: 'Checking in with advisors, plotting the next club event, and somehow ending up in three productive conversations.',
        houses: { corvus: 3 },
        traits: { ambition: 3, intellect: 1 }
      },
      {
        lead: 'Out by Memorial Lake or the ASC tutoring tables.',
        sub: 'Grabbing lunch with friends, helping a junior navigate their first college syllabus, and actually decompressing.',
        houses: { vespera: 3 },
        traits: { empathy: 3, artistry: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter IV',
    location: 'Friday CARES · 10:00 AM',
    title: 'The Friday Morning Choice',
    scenario:
      'No regular college lectures this morning — it is Friday CARES at CA. Four rooms are open across Building 5 and Building 9, each pulling at a different part of you.',
    options: [
      {
        lead: 'Room 9/206 Math & PSAT Strategy Lab.',
        sub: 'Dissecting the hardest practice problems and reverse-engineering why the test writers love trap answers.',
        houses: { aethelis: 3, corvus: 1 },
        traits: { intellect: 3, ambition: 1 }
      },
      {
        lead: 'College Essay Workshop & Yearbook Layout Corner.',
        sub: 'Helping refine personal statements until every opening sentence hits like a lightning bolt.',
        houses: { bellatrix: 3, vespera: 1 },
        traits: { artistry: 3, empathy: 1 }
      },
      {
        lead: 'University Rep Visit & QuestBridge / Bright Futures App Lab.',
        sub: 'Asking sharp questions to the admissions officer and dialing in your scholarship timeline early.',
        houses: { corvus: 3, aethelis: 1 },
        traits: { ambition: 3, intellect: 1 }
      },
      {
        lead: 'NHS Service Project & Peer Tutoring Room.',
        sub: 'Packing care kits for local patients and walking nervous classmates through next week’s exam.',
        houses: { vespera: 3 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Chapter V',
    location: 'General Assembly Auditorium',
    title: 'When the Spotlight Glitches',
    scenario:
      'The entire CA student body is packed into the auditorium for General Assembly. Right as the student-led segment begins, the projector freezes and awkward silence ripples across 400 seats. What is your instinct?',
    options: [
      {
        lead: 'Slip straight to the AV booth to diagnose the HDMI/display feed.',
        sub: 'You do not need the spotlight — you just want the system fixed in thirty seconds flat.',
        houses: { aethelis: 3, vespera: 1 },
        traits: { intellect: 2, adaptability: 2 }
      },
      {
        lead: 'Turn the silence into a bit.',
        sub: 'Drop a perfectly timed witty riff or improvise a live dramatic intro so the crowd laughs with you.',
        houses: { bellatrix: 3, corvus: 1 },
        traits: { artistry: 2, adaptability: 2 }
      },
      {
        lead: 'Step up to the mic and command the room without the slides.',
        sub: 'You already know the talking points — keep the momentum rolling like it was planned all along.',
        houses: { corvus: 3 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'Signal the nervous presenter from the front row to steady them.',
        sub: 'Start an encouraging wave of applause and hand them a backup cue card so they never feel alone onstage.',
        houses: { vespera: 3, bellatrix: 1 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter VI',
    location: 'Shared Google Slides · 9:15 PM',
    title: 'The Honors Group Project Meltdown',
    scenario:
      'Four CA students, one high-stakes Honors presentation tomorrow morning. One teammate over-researched 40 pages of raw data, and another still has "TBD" on three blank slides. How do you rescue it?',
    options: [
      {
        lead: 'Distill the 40 pages into three razor-sharp charts and a clean thesis.',
        sub: 'Cut the noise, verify every number, and make the core argument impossible to poke holes in.',
        houses: { aethelis: 3 },
        traits: { intellect: 3, adaptability: 1 }
      },
      {
        lead: 'Take over the visual direction and narrative arc.',
        sub: 'Redesign the deck from scratch with cohesive typography and a hook that wakes up a 9:30 AM lecture hall.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, ambition: 1 }
      },
      {
        lead: 'Jump on a 10-minute call and assign exact micro-deadlines.',
        sub: 'No drama, no passive-aggressive comments — clear roles, a 10:30 PM checkpoint, and a rehearsed handoff.',
        houses: { corvus: 3 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'DM the quiet teammate first to see if they are overwhelmed.',
        sub: 'Co-write their slides together on a quick call so everyone walks in confident and nobody gets thrown under the bus.',
        houses: { vespera: 3 },
        traits: { empathy: 3, intellect: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter VII',
    location: 'Professor’s Office Hours',
    title: 'The Unexpected 84%',
    scenario:
      'You studied hard for a brutal college midterm and got an 84%. Not bad — your 2.5 GPA floor is miles away — yet you know you are capable of more. You knock on the professor’s door.',
    options: [
      {
        lead: 'Bring a list of the exact concepts you missed to dissect the edge cases.',
        sub: 'You do not care about begging for points; you want to understand the underlying principle cold.',
        houses: { aethelis: 3 },
        traits: { intellect: 4 }
      },
      {
        lead: 'Debate the interpretation of an open-ended essay question.',
        sub: 'You made a bold, unconventional argument — and you are ready to defend its nuance thoughtfully.',
        houses: { bellatrix: 3, corvus: 1 },
        traits: { artistry: 2, intellect: 2 }
      },
      {
        lead: 'Ask what separates an A student from a top-1% student in this class.',
        sub: 'Build a real rapport with the professor — because great mentors also write unforgettable recommendation letters.',
        houses: { corvus: 3 },
        traits: { ambition: 3, empathy: 1 }
      },
      {
        lead: 'Ask how to structure a study group so the whole row improves next exam.',
        sub: 'Half the class struggled on the same section, and you want to turn the feedback into a shared game plan.',
        houses: { vespera: 3, aethelis: 1 },
        traits: { empathy: 3, intellect: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter VIII',
    location: 'Walkway Between Bldg 5 & Bldg 17 · 2:15 PM',
    title: 'The Classic Broward Monsoon',
    scenario:
      'Out of nowhere, the sky turns dark violet and a sideways South Florida downpour traps you under an awning ten minutes before class with no umbrella. What happens next?',
    options: [
      {
        lead: 'Pull up live Doppler radar and calculate the exact 90-second lull.',
        sub: 'Map the covered breezeways building-by-building and arrive dry while everyone else is soaked.',
        houses: { aethelis: 3 },
        traits: { intellect: 2, adaptability: 2 }
      },
      {
        lead: 'Romanticize the storm for three full minutes.',
        sub: 'Take an aesthetic rain photo, queue up a moody soundtrack, and embrace arriving slightly dramatic.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, adaptability: 1 }
      },
      {
        lead: 'Negotiate a shared umbrella sprint with a passing classmate.',
        sub: 'Zero hesitation — you are not missing attendance or the first five minutes of a lecture over Florida weather.',
        houses: { corvus: 3, vespera: 1 },
        traits: { ambition: 2, adaptability: 2 }
      },
      {
        lead: 'Lend your extra hoodie to a shivering friend and wait it out together.',
        sub: 'Text the professor a polite heads-up and turn the storm delay into an unplanned heart-to-heart.',
        houses: { vespera: 3, bellatrix: 1 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter IX',
    location: 'Broward College Course Catalog',
    title: 'The Free Elective Wildcard',
    scenario:
      'All your high school and AA core requirements are locked in. You have 3 completely free college credits left — paid for by CA, zero strings attached. Which course do you impulsively enroll in?',
    options: [
      {
        lead: 'Observational Astronomy with Buehler Planetarium dome nights.',
        sub: 'Telescopes, orbital mechanics, and staring straight into deep space on a weeknight.',
        houses: { aethelis: 3, bellatrix: 1 },
        traits: { intellect: 3, artistry: 1 }
      },
      {
        lead: 'Creative Writing, Film Studies, or Stagecraft at Bailey Hall.',
        sub: 'A semester dedicated entirely to craft, critique, and making something that did not exist before.',
        houses: { bellatrix: 3 },
        traits: { artistry: 4 }
      },
      {
        lead: 'Constitutional Law, Negotiation, or Startup Entrepreneurship.',
        sub: 'Understanding how power, markets, and institutions actually move behind the scenes.',
        houses: { corvus: 3 },
        traits: { ambition: 3, intellect: 1 }
      },
      {
        lead: 'Abnormal Psychology, Bioethics, or Community Public Health.',
        sub: 'Exploring how human minds heal, connect, and survive under pressure.',
        houses: { vespera: 3 },
        traits: { empathy: 3, intellect: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter X',
    location: 'BC Courtyard · Club Rush',
    title: 'The Club Fair Gambit',
    scenario:
      'Tables line the sunlit plaza. Most of Broward College’s active clubs are secretly powered by College Academy students. You stop at the edge of the crowd — what actually pulls you in?',
    options: [
      {
        lead: 'A table with a live prototype, puzzle challenge, or hackathon flyer.',
        sub: 'You want a room full of builders where ideas get tested, not just talked about.',
        houses: { aethelis: 3 },
        traits: { intellect: 3, adaptability: 1 }
      },
      {
        lead: 'A handcrafted zine, theatre poster, or open-mic sign-up sheet.',
        sub: 'You are looking for the weird, brilliant creatives who make campus feel alive.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, empathy: 1 }
      },
      {
        lead: 'None of them quite fit — so you ask Student Life how to charter a new one.',
        sub: 'Why join an existing club when you can recruit a founding board and build a legacy from scratch?',
        houses: { corvus: 3, bellatrix: 1 },
        traits: { ambition: 4 }
      },
      {
        lead: 'NHS, Pre-Med, or an advocacy group organizing a real local drive.',
        sub: 'You want your extracurriculars to leave Broward County genuinely better than you found it.',
        houses: { vespera: 3 },
        traits: { empathy: 3, ambition: 1 }
      }
    ]
  },
  {
    chapter: 'Chapter XI',
    location: 'Graduation & Senior Send-Off',
    title: 'The Dual-Diploma Horizon',
    scenario:
      'Picture yourself walking across the stage with BOTH your high school diploma and your Associate of Arts degree in hand. Looking back at your two years at CA, what makes you proudest?',
    options: [
      {
        lead: 'That you mastered college-level rigor years ahead of schedule.',
        sub: 'You proved to yourself that no subject, syllabus, or challenge is too complex to conquer.',
        houses: { aethelis: 3, corvus: 1 },
        traits: { intellect: 3, ambition: 1 }
      },
      {
        lead: 'That you found your voice without ever conforming to a mold.',
        sub: 'You turned two intense years into a chapter rich with curiosity, taste, and self-discovery.',
        houses: { bellatrix: 3 },
        traits: { artistry: 3, adaptability: 1 }
      },
      {
        lead: 'That you built momentum — scholarships, leadership, and an unstoppable launchpad.',
        sub: 'You leveraged every advisor, credit, and opportunity CA offered to open doors worldwide.',
        houses: { corvus: 3 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'The tight-knit CA family you stood beside through every late night.',
        sub: 'No class rankings, no toxic rivalry — just people who genuinely cheered when you won.',
        houses: { vespera: 3 },
        traits: { empathy: 4 }
      }
    ]
  },
  {
    chapter: 'Chapter XII',
    location: 'The Hidden Study Above Building 5',
    title: 'The Final Relic of the Sorter',
    scenario:
      'Before the CA Sorter speaks your House aloud, four candlelit relics rest on an antique oak desk in a secret room above campus. Only one hums when you reach out. Which do you choose?',
    options: [
      {
        lead: 'A brass celestial astrolabe engraved with shifting equations.',
        sub: 'Cool to the touch, humming softly like the dome of the Buehler Planetarium at dusk.',
        houses: { aethelis: 4 },
        traits: { intellect: 3, artistry: 1 }
      },
      {
        lead: 'A crimson-bound leather journal whose pages shimmer with gold ink.',
        sub: 'It smells faintly of rain, cedar, and backstage velvet from Bailey Hall.',
        houses: { bellatrix: 4 },
        traits: { artistry: 3, empathy: 1 }
      },
      {
        lead: 'A heavy amethyst signet ring forged with twin crossed keys.',
        sub: 'It radiates quiet authority — the unmistakable weight of doors waiting to be unlocked.',
        houses: { corvus: 4 },
        traits: { ambition: 3, adaptability: 1 }
      },
      {
        lead: 'A warm glass lantern holding an ever-burning emerald flame.',
        sub: 'Steady even in a Broward storm, casting light far enough for everyone walking beside you.',
        houses: { vespera: 4 },
        traits: { empathy: 3, adaptability: 1 }
      }
    ]
  }
];
