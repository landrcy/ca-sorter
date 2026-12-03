/* ==========================================================================
   THE CA SORTER — Main Application Controller
   ========================================================================== */

import { HOUSES, SECRET_EVIL_HOUSE, QUESTIONS, getHouseCrestSVG } from './data.js';
import { caAudio } from './audio.js';
import { initParticles } from './particles.js';
import { renderIDCard, downloadIDCardPNG } from './card-export.js';

const state = {
  view: 'landing',
  studentName: '',
  campus: 'central',
  currentQ: 0,
  answers: [], // array of chosen option indices
  lastResult: null,
  isAdvancing: false,
  secretEvilArmed: false
};

// DOM References
const els = {
  views: {
    landing: document.getElementById('view-landing'),
    quiz: document.getElementById('view-quiz'),
    ceremony: document.getElementById('view-ceremony'),
    result: document.getElementById('view-result')
  },
  btnHome: document.getElementById('btn-home'),
  btnCodex: document.getElementById('btn-codex'),
  btnAudio: document.getElementById('btn-audio'),
  audioIcon: document.getElementById('audio-icon'),
  audioLabel: document.getElementById('audio-label'),

  intakeForm: document.getElementById('intake-form'),
  studentName: document.getElementById('student-name'),
  studentCampus: document.getElementById('student-campus'),
  landingHousesGrid: document.getElementById('landing-houses-grid'),

  constellationBar: document.getElementById('constellation-bar'),
  constellationFill: document.getElementById('constellation-fill'),
  questionPanel: document.getElementById('question-panel'),
  quizMiniHat: document.getElementById('quiz-mini-hat'),
  transitionVeil: document.getElementById('transition-veil'),
  qChapter: document.getElementById('q-chapter'),
  qTitle: document.getElementById('q-title'),
  qScenario: document.getElementById('q-scenario'),
  optionsList: document.getElementById('options-list'),
  btnBack: document.getElementById('btn-back'),

  ceremonyStatus: document.getElementById('ceremony-status'),
  ceremonyMonologue: document.getElementById('ceremony-monologue'),

  revealCrestWrap: document.getElementById('reveal-crest-wrap'),
  revealStudentLine: document.getElementById('reveal-student-line'),
  revealHouseName: document.getElementById('reveal-house-name'),
  revealOrderName: document.getElementById('reveal-order-name'),
  revealMotto: document.getElementById('reveal-motto'),
  hatstallWrap: document.getElementById('hatstall-wrap'),
  revealLore: document.getElementById('reveal-lore'),
  radarSvg: document.getElementById('trait-radar-svg'),
  archetypeBadge: document.getElementById('archetype-badge'),
  affinityList: document.getElementById('affinity-list'),
  detailHq: document.getElementById('detail-hq'),
  detailHqNote: document.getElementById('detail-hq-note'),
  detailTwin: document.getElementById('detail-twin'),
  detailTwinNote: document.getElementById('detail-twin-note'),
  detailRivalNote: document.getElementById('detail-rival-note'),
  detailCourses: document.getElementById('detail-courses'),
  detailClubs: document.getElementById('detail-clubs'),
  idCardPreview: document.getElementById('id-card-preview'),
  idCardTilt: document.getElementById('id-card-tilt'),
  btnDownloadCard: document.getElementById('btn-download-card'),
  btnCopyShare: document.getElementById('btn-copy-share'),
  btnRetake: document.getElementById('btn-retake'),

  codexModal: document.getElementById('codex-modal'),
  codexGrid: document.getElementById('codex-grid'),
  btnCloseCodex: document.getElementById('btn-close-codex'),
  toast: document.getElementById('toast')
};

const particles = initParticles(document.getElementById('particle-canvas'));

/* ==========================================================================
   Initialization
   ========================================================================== */
function init() {
  renderLandingHouses();
  renderCodexModal();
  buildConstellationNodes();
  preloadTrial(0);
  bindEvents();
  setupIDCardTilt();
}

function renderLandingHouses() {
  const houseList = Object.values(HOUSES);
  els.landingHousesGrid.innerHTML = houseList
    .map(
      (h) => `
      <button type="button" class="house-mini-card" data-open-codex="${h.id}">
        <div class="house-mini-crest">${getHouseCrestSVG(h.id)}</div>
        <div class="house-mini-name">${h.name}</div>
        <div class="house-mini-order">${h.order}</div>
      </button>
    `
    )
    .join('');

  els.landingHousesGrid.querySelectorAll('.house-mini-card').forEach((card) => {
    card.addEventListener('mouseenter', () => caAudio.playHover());
    card.addEventListener('click', () => {
      caAudio.playChime(523.25, 0.25, 0.06);
      openCodex();
    });
  });
}

function renderCodexModal() {
  const houseList = Object.values(HOUSES);
  els.codexGrid.innerHTML = houseList
    .map(
      (h) => `
      <div class="codex-house-card" style="border-color: ${h.primary}55;">
        <div class="codex-house-top">
          <div class="codex-crest">${getHouseCrestSVG(h.id)}</div>
          <div>
            <h3 class="codex-name">${h.name}</h3>
            <p class="codex-sub">${h.order} · “${h.motto}”</p>
          </div>
        </div>
        <p class="codex-desc">${h.lore}</p>
        <p class="codex-hq"><strong>Central HQ:</strong> ${h.hqCentral}<br/><strong>North HQ:</strong> ${h.hqNorth}</p>
      </div>
    `
    )
    .join('');
}

function buildConstellationNodes() {
  QUESTIONS.forEach((_, idx) => {
    const node = document.createElement('span');
    node.className = 'constellation-node';
    node.dataset.index = idx;
    els.constellationBar.appendChild(node);
  });
}

/* ==========================================================================
   View Switching
   ========================================================================== */
function switchView(nextView) {
  const currentEl = els.views[state.view];
  const nextEl = els.views[nextView];
  if (!nextEl || state.view === nextView) return;

  currentEl.classList.remove('is-visible');
  setTimeout(() => {
    currentEl.classList.remove('is-active');
    nextEl.classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextEl.classList.add('is-visible');
      });
    });
  }, 240);

  state.view = nextView;
}

/* ==========================================================================
   Quiz Logic
   ========================================================================== */
function startQuiz() {
  state.studentName = els.studentName.value.trim() || 'CA Scholar';
  state.campus = els.studentCampus.value || 'central';
  state.currentQ = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  state.isAdvancing = false;

  // Reset house theme to default CA gold/crimson
  document.documentElement.style.setProperty('--house-primary', '#d8b36a');
  document.documentElement.style.setProperty('--house-glow', 'rgba(216, 179, 106, 0.28)');
  particles.setPalette(['#d8b36a', '#f0d394', '#b22d4c', '#8b5fbf']);

  caAudio.playSelect(0);
  renderQuestion(0);
  switchView('quiz');
}

function preloadTrial(index) {
  const q = QUESTIONS[index];
  if (!q) return;
  q.options.forEach((opt) => {
    if (opt.image) {
      const img = new Image();
      img.src = opt.image;
    }
  });
}

function renderQuestion(index) {
  const q = QUESTIONS[index];
  preloadTrial(index + 1);
  els.qChapter.textContent = `${q.chapter}  ·  ${index + 1} of ${QUESTIONS.length}`;
  els.qTitle.textContent = q.title;
  els.qScenario.textContent = q.prompt;

  // Reset hat tilt
  if (els.quizMiniHat) els.quizMiniHat.style.transform = 'rotate(0deg) scale(1)';

  const isSplit = q.layout === 'split';
  els.optionsList.className = `visual-options-wrap ${isSplit ? 'layout-split' : 'layout-grid'}`;

  const cardsHtml = q.options
    .map(
      (opt, optIdx) => `
      <button
        type="button"
        class="visual-choice-card"
        data-option="${optIdx}"
        style="animation-delay: ${optIdx * 85}ms"
      >
        <img class="visual-choice-bg" src="${opt.image}" alt="${opt.lead}" loading="eager" />
        <span class="visual-choice-scrim" aria-hidden="true"></span>
        <span class="visual-choice-shimmer" aria-hidden="true"></span>
        <span class="visual-choice-caption">
          <span class="visual-choice-lead">${opt.lead}</span>
          <span class="visual-choice-sub">${opt.sub}</span>
        </span>
      </button>
    `
    )
    .join('');

  els.optionsList.innerHTML = isSplit
    ? `${cardsHtml}<span class="split-or-badge" aria-hidden="true">OR</span>`
    : cardsHtml;

  els.optionsList.querySelectorAll('.visual-choice-card').forEach((card, idx) => {
    card.addEventListener('mouseenter', () => {
      caAudio.playHover();
      if (els.quizMiniHat) {
        const tilt = idx % 2 === 0 ? -9 : 9;
        els.quizMiniHat.style.transform = `rotate(${tilt}deg) scale(1.06)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      if (els.quizMiniHat) els.quizMiniHat.style.transform = 'rotate(0deg) scale(1)';
    });
    card.addEventListener('click', (e) => handleOptionSelect(Number(card.dataset.option), card, e));
  });

  els.btnBack.disabled = index === 0;
  updateConstellation(index);
}

function updateConstellation(activeIdx) {
  const pct = (activeIdx / (QUESTIONS.length - 1)) * 100;
  els.constellationFill.style.width = `${pct}%`;

  els.constellationBar.querySelectorAll('.constellation-node').forEach((node) => {
    const i = Number(node.dataset.index);
    node.classList.toggle('is-done', i < activeIdx);
    node.classList.toggle('is-current', i === activeIdx);
  });
}

function handleOptionSelect(optIndex, cardEl) {
  if (state.isAdvancing) return;
  state.isAdvancing = true;
  state.answers[state.currentQ] = optIndex;

  els.optionsList.classList.add('has-selection');

  // Chosen glow + dismissed dissolve choreography
  els.optionsList.querySelectorAll('.visual-choice-card').forEach((btn) => {
    const isChosen = Number(btn.dataset.option) === optIndex;
    btn.classList.toggle('is-chosen', isChosen);
    btn.classList.toggle('is-dismissed', !isChosen);
  });

  // Mini golden particle burst right from the clicked card!
  if (cardEl) {
    const rect = cardEl.getBoundingClientRect();
    particles.triggerBurst(
      ['#f0d394', '#d8b36a', '#ffffff'],
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
  }

  caAudio.playSelect(state.currentQ);

  // Sweep the golden mist veil & transition to next trial
  setTimeout(() => {
    if (state.currentQ < QUESTIONS.length - 1) {
      els.questionPanel.classList.add('is-transitioning');
      if (els.transitionVeil) els.transitionVeil.classList.add('is-active');

      setTimeout(() => {
        state.currentQ += 1;
        renderQuestion(state.currentQ);
        els.questionPanel.classList.remove('is-transitioning');
        if (els.transitionVeil) els.transitionVeil.classList.remove('is-active');
        state.isAdvancing = false;
      }, 340);
    } else {
      if (els.transitionVeil) els.transitionVeil.classList.add('is-active');
      setTimeout(() => {
        if (els.transitionVeil) els.transitionVeil.classList.remove('is-active');
        state.isAdvancing = false;
        runSortingCeremony();
      }, 320);
    }
  }, 460);
}

function goBackQuestion() {
  if (state.currentQ <= 0 || state.isAdvancing) return;
  caAudio.playHover();
  els.questionPanel.classList.add('is-transitioning');
  setTimeout(() => {
    state.currentQ -= 1;
    renderQuestion(state.currentQ);
    els.questionPanel.classList.remove('is-transitioning');
  }, 240);
}

/* ==========================================================================
   Scoring Engine
   ========================================================================== */
function computeSortingResult() {
  const houseScores = { admirals: 0, loungers: 0, bosses: 0, simps: 0 };
  const traitScores = { intellect: 0, artistry: 0, ambition: 0, empathy: 0, adaptability: 0 };

  state.answers.forEach((optIdx, qIdx) => {
    const opt = QUESTIONS[qIdx]?.options[optIdx ?? 0];
    if (!opt) return;
    Object.entries(opt.houses || {}).forEach(([hId, pts]) => {
      houseScores[hId] = (houseScores[hId] || 0) + pts;
    });
    Object.entries(opt.traits || {}).forEach(([tKey, pts]) => {
      traitScores[tKey] = (traitScores[tKey] || 0) + pts;
    });
  });

  // Total & percentages for houses
  const totalHousePts = Object.values(houseScores).reduce((a, b) => a + b, 0) || 1;
  const rankedHouses = Object.entries(houseScores)
    .map(([id, score]) => ({
      id,
      score,
      pct: Math.round((score / totalHousePts) * 100)
    }))
    .sort((a, b) => b.score - a.score);

  const winner = rankedHouses[0];
  const runnerUp = rankedHouses[1];
  const isHatstall = winner.pct - runnerUp.pct <= 5;

  // Normalize 5 traits into a pleasing 32–98 scale for radar visualization
  const maxTrait = Math.max(...Object.values(traitScores), 1);
  const normalizedTraits = {};
  Object.entries(traitScores).forEach(([k, v]) => {
    normalizedTraits[k] = Math.round(28 + (v / maxTrait) * 68);
  });

  const topTrait = Object.entries(traitScores).sort((a, b) => b[1] - a[1])[0][0];

  if (state.secretEvilArmed) {
    const evilHouse = SECRET_EVIL_HOUSE;
    return {
      studentName: state.studentName,
      campus: state.campus,
      house: evilHouse,
      isEvil: true,
      rankedHouses: [
        { id: 'educators', score: 100, pct: 100 },
        ...rankedHouses.map((h) => ({ ...h, pct: 0 }))
      ],
      runnerUp: HOUSES[winner.id],
      runnerUpName: HOUSES[winner.id].name,
      isHatstall: false,
      traits: normalizedTraits,
      topTrait,
      archetypeTitle: evilHouse.archetypes[topTrait] || evilHouse.order
    };
  }

  const house = HOUSES[winner.id];
  const archetypeTitle = house.archetypes[topTrait] || house.order;

  return {
    studentName: state.studentName,
    campus: state.campus,
    house,
    isEvil: false,
    rankedHouses,
    runnerUp: HOUSES[runnerUp.id],
    runnerUpName: HOUSES[runnerUp.id].name,
    isHatstall,
    traits: normalizedTraits,
    topTrait,
    archetypeTitle
  };
}

/* ==========================================================================
   Dramatic Sorting Ceremony
   ========================================================================== */
function typeText(el, text, speed = 28) {
  return new Promise((resolve) => {
    el.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      el.textContent += text.charAt(i);
      i += 1;
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

async function runSortingCeremony() {
  const result = computeSortingResult();
  state.lastResult = result;

  switchView('ceremony');
  caAudio.playCeremonySuspense();

  const campusPlace = result.campus === 'north' ? 'Building 47' : 'Building 5';
  const traitPhrases = {
    intellect: 'a razor-sharp analytical mind',
    artistry: 'an unmatched mastery of chill vibes',
    ambition: 'a bold streak of campus leadership',
    empathy: 'a rare and steady devotion to your people',
    adaptability: 'cool nerves when the 11:59 PM clock is ticking'
  };

  const lines = result.isEvil
    ? [
        `Ah… ${result.studentName}. Let us see what ${campusPlace} has awakened in you…`,
        `Wait… why is the candle flame turning crimson?`,
        `No… none of the student Houses will claim you. I sense 8:00 AM pop quizzes and zero extra credit…`,
        `There is only one forbidden place left… THE EVIL EDUCATORS!`
      ]
    : [
        `Ah… ${result.studentName}. Let us see what ${campusPlace} has awakened in you…`,
        `Intriguing. I sense ${traitPhrases[result.topTrait]}…`,
        result.isHatstall
          ? `A rare Hatstall! Both ${result.house.name} and ${result.runnerUp.name} call your name…`
          : `Yes… the resonance is unmistakable. I know exactly where you belong.`,
        `Better be… ${result.house.name.toUpperCase()}!`
      ];

  els.ceremonyStatus.textContent = 'Reading Your Scholar Signature…';
  await new Promise((r) => setTimeout(r, 420));

  for (let i = 0; i < lines.length; i++) {
    if (i === 2) {
      els.ceremonyStatus.textContent = result.isEvil
        ? 'Warning: Forbidden Faculty Resonance Detected…'
        : 'Weighing the Four Orders…';
    }
    if (i === 3) els.ceremonyStatus.textContent = 'The Sorter Has Spoken';
    await typeText(els.ceremonyMonologue, lines[i], i === 3 ? 38 : 26);
    await new Promise((r) => setTimeout(r, i === 3 ? 650 : 620));
  }

  // Reveal!
  revealResult(result);
}

/* ==========================================================================
   Result View, SVG Radar Chart & ID Card
   ========================================================================== */
function revealResult(result) {
  const { house, isEvil, studentName, campus, rankedHouses, isHatstall, runnerUp, traits, archetypeTitle } = result;

  // Apply house color theme dynamically
  document.documentElement.style.setProperty('--house-primary', house.primary);
  document.documentElement.style.setProperty('--house-secondary', house.secondary);
  document.documentElement.style.setProperty('--house-glow', house.glow);

  // Trigger dramatic particle burst + fanfare
  if (isEvil) {
    caAudio.playEvilRevealFanfare();
  } else {
    caAudio.playRevealFanfare();
  }
  particles.triggerBurst(house.particleColors);

  // Populate Hero
  els.revealCrestWrap.innerHTML = getHouseCrestSVG(house.id);
  els.revealStudentLine.textContent = `${studentName}  ·  ${campus === 'north' ? 'North Campus (Bldg 47)' : 'Central Campus (Bldg 5)'}`;
  els.revealHouseName.textContent = house.name;
  els.revealOrderName.textContent = house.order;
  els.revealMotto.textContent = `“${house.motto}” — ${house.mottoTranslation}`;
  els.revealLore.textContent = house.lore;

  if (isEvil) {
    els.hatstallWrap.innerHTML = `<div class="hatstall-banner" style="border-color: #e6192e; color: #ff8c75; background: rgba(230,25,46,0.14);">⚠ Forbidden Fifth Order · Unlisted in the CA Handbook</div>`;
  } else {
    els.hatstallWrap.innerHTML = isHatstall
      ? `<div class="hatstall-banner">✦ Rare Hatstall · Nearly tied with ${runnerUp.name}</div>`
      : '';
  }

  // Populate Trait Radar & Archetype
  renderTraitRadar(traits, house);
  els.archetypeBadge.textContent = `Title: ${archetypeTitle}`;

  // Populate House Affinity Bars
  els.affinityList.innerHTML = rankedHouses
    .map((item) => {
      const h = item.id === 'educators' ? SECRET_EVIL_HOUSE : HOUSES[item.id];
      return `
        <div class="affinity-item">
          <div class="affinity-row">
            <span class="affinity-house">${h.name}</span>
            <span class="affinity-pct">${isEvil && item.id !== 'educators' ? '0% (Rejected)' : `${item.pct}%`}</span>
          </div>
          <div class="affinity-track">
            <div class="affinity-fill" data-width="${item.pct}" style="background: linear-gradient(90deg, ${h.primary}, ${h.accent});"></div>
          </div>
        </div>
      `;
    })
    .join('');

  // Campus Profile Details
  els.detailHq.textContent = campus === 'north' ? house.hqNorth : house.hqCentral;
  els.detailHqNote.textContent = house.hqNote;
  els.detailTwin.textContent = `Study Twin: ${house.studyTwin}`;
  els.detailTwinNote.textContent = house.studyTwinReason;
  els.detailRivalNote.innerHTML = `<strong style="color: var(--gold);">Friendly Rival (${house.rival}):</strong> ${house.rivalReason}`;

  els.detailCourses.innerHTML = house.courses.map((c) => `<span class="academic-tag">${c}</span>`).join('');
  els.detailClubs.innerHTML = house.clubs.map((c) => `<span class="academic-tag">${c}</span>`).join('');

  // Render High-Res Official CA House ID Card
  renderIDCard(els.idCardPreview, result);

  switchView('result');

  // Animate affinity bar widths after transition settles
  setTimeout(() => {
    els.affinityList.querySelectorAll('.affinity-fill').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  }, 420);
}

function renderTraitRadar(traits, house) {
  const axes = [
    { key: 'intellect', label: 'Intellect' },
    { key: 'ambition', label: 'Ambition' },
    { key: 'adaptability', label: 'Adaptability' },
    { key: 'empathy', label: 'Empathy' },
    { key: 'artistry', label: 'Artistry' }
  ];

  const cx = 160;
  const cy = 148;
  const maxR = 96;
  const levels = [0.33, 0.66, 1.0];

  const pointAt = (axisIdx, ratio) => {
    const angle = -Math.PI / 2 + (axisIdx * 2 * Math.PI) / axes.length;
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  // Concentric pentagon webs
  const webPolygons = levels
    .map((lvl) => {
      const pts = axes.map((_, i) => pointAt(i, lvl).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(216,179,106,0.22)" stroke-width="1"/>`;
    })
    .join('');

  // Axis spokes & labels
  const spokes = axes
    .map((a, i) => {
      const [x2, y2] = pointAt(i, 1);
      const [lx, ly] = pointAt(i, 1.24);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="rgba(216,179,106,0.18)" stroke-width="1"/>
        <text x="${lx}" y="${ly + 4}" text-anchor="middle" fill="#cbbda9" font-family="Cinzel, serif" font-size="11" letter-spacing="0.08em">${a.label.toUpperCase()}</text>
      `;
    })
    .join('');

  // Data polygon & glowing vertices
  const dataPts = axes.map((a, i) => pointAt(i, (traits[a.key] || 40) / 100));
  const polyString = dataPts.map((p) => p.join(',')).join(' ');
  const dots = dataPts
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="4.2" fill="${house.accent}" stroke="#120d16" stroke-width="1.5"/>`
    )
    .join('');

  els.radarSvg.innerHTML = `
    ${webPolygons}
    ${spokes}
    <polygon points="${polyString}" fill="${house.primary}" fill-opacity="0.32" stroke="${house.primary}" stroke-width="2.4"/>
    ${dots}
  `;
}

/* ==========================================================================
   3D Hover Tilt on ID Card
   ========================================================================== */
function setupIDCardTilt() {
  const frame = els.idCardTilt;
  frame.addEventListener('mousemove', (e) => {
    const rect = frame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) scale(1.015)`;
  });
  frame.addEventListener('mouseleave', () => {
    frame.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

/* ==========================================================================
   Codex Modal & Toast
   ========================================================================== */
function openCodex() {
  els.codexModal.classList.add('is-open');
  requestAnimationFrame(() => els.codexModal.classList.add('is-visible'));
}

function closeCodex() {
  els.codexModal.classList.remove('is-visible');
  setTimeout(() => els.codexModal.classList.remove('is-open'), 260);
}

let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('is-shown'), 2800);
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function bindEvents() {
  els.intakeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    startQuiz();
  });

  els.btnHome.addEventListener('click', () => {
    state.secretEvilArmed = false;
    caAudio.playHover();
    switchView('landing');
  });

  els.btnAudio.addEventListener('click', () => {
    const on = caAudio.toggle();
    els.btnAudio.setAttribute('aria-pressed', String(on));
    els.audioIcon.textContent = on ? '♪' : '✕';
    els.audioLabel.textContent = on ? 'Sound On' : 'Muted';
  });

  els.btnCodex.addEventListener('click', () => {
    caAudio.playChime(587.33, 0.25, 0.06);
    openCodex();
  });

  els.btnCloseCodex.addEventListener('click', closeCodex);
  els.codexModal.addEventListener('click', (e) => {
    if (e.target === els.codexModal) closeCodex();
  });

  els.btnBack.addEventListener('click', goBackQuestion);

  els.btnDownloadCard.addEventListener('click', () => {
    if (!state.lastResult) return;
    caAudio.playChime(659.25, 0.35, 0.08);
    downloadIDCardPNG(els.idCardPreview, state.lastResult.studentName, state.lastResult.house.id);
    showToast('Official CA House ID Card downloaded!');
  });

  els.btnCopyShare.addEventListener('click', async () => {
    if (!state.lastResult) return;
    const { studentName, house, archetypeTitle, campus } = state.lastResult;
    const hq = campus === 'north' ? house.hqNorth : house.hqCentral;
    const text = `✦ The CA Sorter sorted ${studentName} into ${house.name} (${house.order})!\nTitle: ${archetypeTitle}\nCampus HQ: ${hq}\nMotto: "${house.motto}"`;
    try {
      await navigator.clipboard.writeText(text);
      caAudio.playChime(587.33, 0.28, 0.06);
      showToast('Result summary copied to clipboard!');
    } catch {
      showToast('Unable to copy — try downloading your ID Card instead.');
    }
  });

  els.btnRetake.addEventListener('click', () => {
    state.secretEvilArmed = false;
    caAudio.playChime(440, 0.3, 0.06);
    switchView('landing');
  });

  // Global keyboard handler (silently arms secret evil house on '1' anywhere)
  window.addEventListener('keydown', (e) => {
    if (e.key === '1' || e.code === 'Digit1' || e.code === 'Numpad1') {
      state.secretEvilArmed = true;
      return;
    }
    if (e.key === 'Escape' && els.codexModal.classList.contains('is-open')) {
      closeCodex();
      return;
    }
    if (state.view === 'quiz' && !els.codexModal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        goBackQuestion();
      }
    }
  });
}

init();
