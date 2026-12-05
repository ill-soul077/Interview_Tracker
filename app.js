import { SHEETS, TUF_TOPIC_LINKS, openUrl } from "./data/tuf-links.js?v=5";
import { PHASE1_TOPICS, PHASE1_SUBJECTS, PHASE1_CURRICULUM, PRIORITY_LABELS } from "./data/syllabus-phase1.js?v=5";
import { PHASE2_TOPICS, PHASE2_SUBJECTS } from "./data/syllabus-phase2.js?v=5";
import { IMPORTANCE_GUIDE } from "./data/importance-guide.js?v=5";
import { QUIZ_BANK } from "./data/quiz-bank.js?v=5";
import { PLAYLIST_URL, PLAYLIST_VIDEOS, TOPIC_VIDEOS } from "./data/video-links.js?v=5";
import {
  TREE_SPECIES,
  POMODORO_PRESETS,
  BREAK_PRESETS,
  stageForProgress,
  renderTreeSvg,
  playForestChime,
  dhakaISODate,
  computeForestAnalytics,
} from "./data/forest.js?v=5";

const STORAGE_KEY = "prep-research-studio.v1";
const INTERVALS = [1, 7, 21, 45];
const DAY_MS = 86400000;

const ALL_TOPICS = [...PHASE1_TOPICS, ...PHASE2_TOPICS];
const TOPIC_MAP = new Map(ALL_TOPICS.map(t => [t.id, t]));

const PHASE_META = {
  phase1: {
    label: "Phase 1 · Interview Prep",
    shortLabel: "Interview Prep",
    heroTitle: "Phase 1 · SWE & CSE Lecturer Roadmap",
    heroSubtitle:
      "Master high-ROI interview essentials first. Every topic button opens the exact expanded section on TakeUForward or its primary reference—no manual searching, no duplicate checklists.",
    tracks: {
      all: "All Phase 1",
      shared: "Shared Core",
      swe: "SWE Interviews",
      lecturer: "BD CSE Lecturer",
    },
    subjects: PHASE1_SUBJECTS,
    topics: PHASE1_TOPICS,
  },
  phase2: {
    label: "Phase 2 · Research Lab",
    shortLabel: "Research Lab",
    heroTitle: "Phase 2 · AI/ML & Security Research Lab",
    heroSubtitle:
      "Transition from interview mastery into research depth: 3-pass paper reading, experimental rigor, Deep Learning/CV/LLMs, Provable Cryptography, Differential Privacy, and Adversarial AI Security.",
    tracks: {
      all: "All Research",
      "research-core": "Research & Math Core",
      "ai-research": "AI, ML, DL & NLP/CV",
      "sec-research": "Cybersecurity, Privacy & Crypto",
    },
    subjects: PHASE2_SUBJECTS,
    topics: PHASE2_TOPICS,
  },
};

const TRACK_BADGES = {
  shared: "Shared Core",
  swe: "SWE",
  lecturer: "Lecturer",
  "research-core": "Research Core",
  "ai-research": "AI / ML Research",
  "sec-research": "Security & Privacy",
};

const PAGE_TITLES = {
  topics: "Syllabus Hub",
  planner: "Planly Sprints",
  focus: "Focus Forest",
  guide: "What Matters Most",
  review: "Review Queue",
  resources: "Resources Hub",
};

const STATUS_LABELS = {
  new: "Not started",
  learning: "In progress",
  learned: "Learned",
};

const PLAN_TARGETS = {
  "p1-all": "Phase 1 · SWE + BD CSE Lecturer (Full)",
  "p1-swe": "Phase 1 · SWE Interviews Track",
  "p1-lecturer": "Phase 1 · BD CSE Lecturer Track",
  "p1-shared": "Phase 1 · Shared Core Foundation",
  "p2-all": "Phase 2 · AI/ML + Security Research (Full)",
  "p2-ai": "Phase 2 · AI, DL, CV & LLM Research",
  "p2-sec": "Phase 2 · Cybersecurity, Privacy & Crypto Research",
};

const PLAN_SCOPES = {
  essential: "Must-Do Essentials First (Fastest ROI)",
  "essential-next": "Essentials + Important Next Topics",
  all: "Complete Track (Include Selective/Advanced)",
};

const REST_DAYS = {
  "5": "Friday (Rest Day)",
  "6": "Saturday (Rest Day)",
  "0": "Sunday (Rest Day)",
  "-1": "No Fixed Rest Day (7 days/week)",
};

const dhakaDateFmt = new Intl.DateTimeFormat("en-BD", {
  month: "short",
  day: "numeric",
  timeZone: "Asia/Dhaka",
});

const dhakaWeekdayFmt = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "Asia/Dhaka",
});

function todayISO() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Dhaka",
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function parseISODate(iso) {
  const [y, m, d] = (iso || todayISO()).split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1, 6, 0, 0)); // 12:00 Asia/Dhaka
}

function addDaysISO(iso, offset) {
  const dt = parseISODate(iso);
  dt.setUTCDate(dt.getUTCDate() + offset);
  return dt.toISOString().slice(0, 10);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

function formatDuration(mins) {
  const total = Math.max(0, Math.round(mins || 0));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h}h`;
  return `${m}m`;
}

// Search index
const SEARCH_INDEX = new Map(
  ALL_TOPICS.map(t => {
    const tuf = TUF_TOPIC_LINKS[t.id];
    const vids = TOPIC_VIDEOS[t.id] || [];
    const linkTitles = [
      ...(tuf ? [tuf.primary[0], ...tuf.alt.map(a => a[0]), ...(tuf.read || [])] : []),
      ...(t.extraResources || []).map(r => r[0]),
      ...vids.map(v => `${v.title} ${v.channel}`),
    ];
    return [
      t.id,
      [t.title, t.summary, t.subject, t.prompt, TRACK_BADGES[t.track] || "", ...linkTitles]
        .join(" ")
        .toLowerCase(),
    ];
  })
);

function defaultPlan() {
  return {
    target: "p1-all",
    scope: "essential",
    dailyMinutes: 120,
    restDay: 5,
    startDate: todayISO(),
    completedBeforePlan: [],
    pinnedIds: [],
    selectedSprint: 0,
  };
}

function defaultForestPrefs() {
  return {
    species: "pine",
    focusMinutes: 25,
    monthOffset: 0,
    meadowScope: "week",
    investScope: "week",
  };
}

function sanitizeSessions(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter(s => s && typeof s === "object")
    .map(s => ({
      id: typeof s.id === "string" ? s.id.slice(0, 64) : `s_${Math.random().toString(36).slice(2, 10)}`,
      ts: Number.isFinite(s.ts) ? s.ts : Date.now(),
      date: /^\d{4}-\d{2}-\d{2}$/.test(s.date || "") ? s.date : dhakaISODate(s.ts || Date.now()),
      topicId: typeof s.topicId === "string" && TOPIC_MAP.has(s.topicId) ? s.topicId : null,
      minutes: Number.isFinite(s.minutes) ? Math.max(0, Math.round(s.minutes)) : 0,
      species: Object.hasOwn(TREE_SPECIES, s.species) ? s.species : "pine",
      status: ["planted", "withered", "logged", "active"].includes(s.status) ? s.status : "logged",
    }))
    .slice(-3000);
}

function sanitizeForestPrefs(raw) {
  const base = defaultForestPrefs();
  if (!raw || typeof raw !== "object") return base;
  return {
    species: Object.hasOwn(TREE_SPECIES, raw.species) ? raw.species : base.species,
    focusMinutes: Number.isInteger(raw.focusMinutes) && raw.focusMinutes >= 5 && raw.focusMinutes <= 180
      ? raw.focusMinutes
      : base.focusMinutes,
    monthOffset: Number.isInteger(raw.monthOffset) && raw.monthOffset >= -36 && raw.monthOffset <= 12
      ? raw.monthOffset
      : 0,
    meadowScope: raw.meadowScope === "month" ? "month" : "week",
    investScope: ["week", "month", "total"].includes(raw.investScope) ? raw.investScope : "week",
  };
}

function loadStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const progress = sanitizeProgress(raw.progress || {});
    const plan = sanitizePlan(raw.plan || {});
    const activePhase = raw.activePhase === "phase2" ? "phase2" : "phase1";
    const generalMinutes = Number.isFinite(raw.generalMinutes) ? Math.max(0, Math.round(raw.generalMinutes)) : 0;
    const sessions = sanitizeSessions(raw.sessions || []);
    const forestPrefs = sanitizeForestPrefs(raw.forestPrefs || {});

    // Migrate any pre-existing per-topic/general minutes if sessions is empty
    if (!sessions.length) {
      const today = dhakaISODate();
      for (const [tid, rec] of Object.entries(progress)) {
        if (rec.minutes > 0) {
          sessions.push({
            id: `mig_${tid}`,
            ts: Date.now(),
            date: today,
            topicId: tid,
            minutes: rec.minutes,
            species: "pine",
            status: "logged",
          });
        }
      }
      if (generalMinutes > 0) {
        sessions.push({
          id: "mig_general",
          ts: Date.now(),
          date: today,
          topicId: null,
          minutes: generalMinutes,
          species: "pine",
          status: "logged",
        });
      }
    }
    return { progress, plan, activePhase, generalMinutes, sessions, forestPrefs };
  } catch {
    return {
      progress: {},
      plan: defaultPlan(),
      activePhase: "phase1",
      generalMinutes: 0,
      sessions: [],
      forestPrefs: defaultForestPrefs(),
    };
  }
}

function sanitizeProgress(entries) {
  if (!entries || typeof entries !== "object" || Array.isArray(entries)) return {};
  const clean = {};
  for (const [id, rec] of Object.entries(entries)) {
    if (!TOPIC_MAP.has(id) || !rec || typeof rec !== "object") continue;
    const status = Object.hasOwn(STATUS_LABELS, rec.status) ? rec.status : "new";
    const due =
      status === "learned" && Number.isFinite(rec.due) && rec.due > 0 && rec.due <= 8640000000000000
        ? rec.due
        : null;
    const step = Number.isInteger(rec.step) ? Math.max(0, Math.min(rec.step, INTERVALS.length - 1)) : 0;
    const notes = typeof rec.notes === "string" ? rec.notes.slice(0, 4000) : "";
    const maxScore = QUIZ_BANK[id]?.length || 2;
    const best = Number.isInteger(rec.best) && rec.best >= 0 && rec.best <= maxScore ? rec.best : null;
    const minutes = Number.isFinite(rec.minutes) ? Math.max(0, Math.round(rec.minutes)) : 0;
    clean[id] = { status, due, step, notes, best, minutes };
  }
  return clean;
}

function sanitizePlan(raw) {
  const base = defaultPlan();
  if (!raw || typeof raw !== "object") return base;
  return {
    target: Object.hasOwn(PLAN_TARGETS, raw.target) ? raw.target : base.target,
    scope: Object.hasOwn(PLAN_SCOPES, raw.scope) ? raw.scope : base.scope,
    dailyMinutes: [60, 90, 120, 150, 180, 240].includes(Number(raw.dailyMinutes))
      ? Number(raw.dailyMinutes)
      : base.dailyMinutes,
    restDay: [-1, 0, 5, 6].includes(Number(raw.restDay)) ? Number(raw.restDay) : base.restDay,
    startDate: /^\d{4}-\d{2}-\d{2}$/.test(raw.startDate || "") ? raw.startDate : base.startDate,
    completedBeforePlan: Array.isArray(raw.completedBeforePlan)
      ? raw.completedBeforePlan.filter(id => TOPIC_MAP.has(id))
      : [],
    pinnedIds: Array.isArray(raw.pinnedIds) ? raw.pinnedIds.filter(id => TOPIC_MAP.has(id)) : [],
    selectedSprint: Number.isInteger(raw.selectedSprint) && raw.selectedSprint >= 0 ? raw.selectedSprint : 0,
  };
}

let store = loadStore();
const filters = { query: "", tier: "essential", status: "all" };
const openSubjects = new Map();

let activeModalTopicId = null;
let quizSession = null;
let noticeTimeout = null;

// Forest Pomodoro Runtime State
const timer = {
  running: false,
  mode: "focus", // "focus" | "short-break" | "long-break"
  topicId: null,
  targetSeconds: (store.forestPrefs?.focusMinutes || 25) * 60,
  remainingSeconds: (store.forestPrefs?.focusMinutes || 25) * 60,
  unbankedSeconds: 0,
  activeSessionId: null,
  cycleCount: 0,
  intervalId: null,
};

// DOM References
const mainEl = document.querySelector("#main");
const topicDialog = document.querySelector("#topic-dialog");
const quizDialog = document.querySelector("#quiz-dialog");
const planDialog = document.querySelector("#plan-dialog");
const backupDialog = document.querySelector("#backup-dialog");
const menuBtn = document.querySelector("#menu-button");
const navShade = document.querySelector("#nav-shade");
const noticeEl = document.querySelector("#notice");

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch {
    document.querySelector("#save-label").textContent = "Browser storage full — export backup";
    showToast("Storage unavailable. Please export a JSON backup.");
    return false;
  }
}

function getRecord(id) {
  return store.progress[id] ?? { status: "new", due: null, step: 0, notes: "", best: null, minutes: 0 };
}

function setRecord(id, patch) {
  store.progress[id] = { ...getRecord(id), ...patch };
  saveStore();
}

function isDue(id) {
  const rec = getRecord(id);
  return Boolean(rec.status === "learned" && rec.due && rec.due <= Date.now());
}

function fitsTrack(topic, phase, track) {
  if (topic.phase !== phase) return false;
  if (track === "all") return true;
  if (phase === "phase1") {
    if (track === "shared") return topic.track === "shared";
    return topic.track === track || topic.track === "shared";
  }
  if (track === "research-core") return topic.track === "research-core";
  return topic.track === track || topic.track === "research-core";
}

function primaryLinkForTopic(topic) {
  const tuf = TUF_TOPIC_LINKS[topic.id];
  if (tuf) {
    return {
      isTuf: true,
      buttonText: "Open on TUF ↗",
      fullLabel: tuf.primary[0],
      href: tuf.primary[1],
      alt: tuf.alt || [],
    };
  }
  const first = (topic.extraResources || topic.resources || [])[0];
  if (first) {
    return {
      isTuf: false,
      buttonText: "Study Source ↗",
      fullLabel: first[0],
      href: first[1],
      alt: [],
    };
  }
  return null;
}

function parseRoute() {
  const raw = location.hash.slice(1) || "topics";
  const [rawView, rawTrack] = raw.split("/");
  if (rawView === "phase2") {
    store.activePhase = "phase2";
  } else if (rawView === "phase1") {
    store.activePhase = "phase1";
  }
  const view = Object.hasOwn(PAGE_TITLES, rawView)
    ? rawView
    : rawView === "phase1" || rawView === "phase2"
      ? "topics"
      : "topics";
  const phaseObj = PHASE_META[store.activePhase];
  const track = Object.hasOwn(phaseObj.tracks, rawTrack) ? rawTrack : "all";
  return { view, track };
}

function totalStudiedMinutes() {
  const topicSum = Object.values(store.progress).reduce((acc, r) => acc + (r.minutes || 0), 0);
  return topicSum + (store.generalMinutes || 0);
}

// ============================================================================
// PLANLY SPRINT SCHEDULER ENGINE
// ============================================================================
function candidateTopicsForPlan(plan) {
  let pool = [];
  if (plan.target === "p1-all") pool = PHASE1_TOPICS;
  else if (plan.target === "p1-swe") pool = PHASE1_TOPICS.filter(t => fitsTrack(t, "phase1", "swe"));
  else if (plan.target === "p1-lecturer") pool = PHASE1_TOPICS.filter(t => fitsTrack(t, "phase1", "lecturer"));
  else if (plan.target === "p1-shared") pool = PHASE1_TOPICS.filter(t => t.track === "shared");
  else if (plan.target === "p2-all") pool = PHASE2_TOPICS;
  else if (plan.target === "p2-ai") pool = PHASE2_TOPICS.filter(t => fitsTrack(t, "phase2", "ai-research"));
  else if (plan.target === "p2-sec") pool = PHASE2_TOPICS.filter(t => fitsTrack(t, "phase2", "sec-research"));

  if (plan.scope === "essential") {
    pool = pool.filter(t => t.tier === "essential");
  } else if (plan.scope === "essential-next") {
    pool = pool.filter(t => t.tier === "essential" || t.tier === "next");
  }

  const preDone = new Set(plan.completedBeforePlan || []);
  const pinnedSet = new Set(plan.pinnedIds || []);
  const tierRank = { essential: 0, next: 1, advanced: 2 };

  const active = pool.filter(t => !preDone.has(t.id));
  active.sort((a, b) => {
    const ap = pinnedSet.has(a.id) ? 0 : 1;
    const bp = pinnedSet.has(b.id) ? 0 : 1;
    if (ap !== bp) return ap - bp;
    return tierRank[a.tier] - tierRank[b.tier];
  });
  return { pool, active };
}

function buildSprints() {
  const plan = store.plan;
  const { pool, active } = candidateTopicsForPlan(plan);
  const today = todayISO();
  const days = [];
  let cursor = 0;
  let dayOffset = 0;

  while (cursor < active.length || days.length < 7) {
    const dateISO = addDaysISO(plan.startDate, dayOffset);
    const dt = parseISODate(dateISO);
    const weekday = dt.getUTCDay();
    const isRest = plan.restDay >= 0 && weekday === plan.restDay;

    if (isRest) {
      days.push({
        dayNumber: dayOffset + 1,
        dateISO,
        dateLabel: dhakaWeekdayFmt.format(dt),
        isToday: dateISO === today,
        isRest: true,
        estMinutes: 0,
        items: [],
      });
    } else {
      const dayItems = [];
      let used = 0;
      while (cursor < active.length) {
        const nextTopic = active[cursor];
        if (dayItems.length > 0 && used + nextTopic.estMinutes > plan.dailyMinutes) {
          break;
        }
        dayItems.push(nextTopic);
        used += nextTopic.estMinutes;
        cursor += 1;
      }
      days.push({
        dayNumber: dayOffset + 1,
        dateISO,
        dateLabel: dhakaWeekdayFmt.format(dt),
        isToday: dateISO === today,
        isRest: false,
        estMinutes: used,
        items: dayItems,
      });
    }

    dayOffset += 1;
    if (cursor >= active.length && days.length % 7 === 0) break;
    if (dayOffset > 365) break;
  }

  const sprints = [];
  for (let i = 0; i < days.length; i += 7) {
    const chunk = days.slice(i, i + 7);
    const topicsInSprint = chunk.flatMap(d => d.items);
    const doneInSprint = topicsInSprint.filter(t => getRecord(t.id).status === "learned").length;
    const totalEst = chunk.reduce((s, d) => s + d.estMinutes, 0);
    sprints.push({
      index: sprints.length,
      title: `Sprint ${sprints.length + 1}`,
      days: chunk,
      totalTopics: topicsInSprint.length,
      doneTopics: doneInSprint,
      totalEstMinutes: totalEst,
    });
  }

  const totalLearnedInPool = pool.filter(t => getRecord(t.id).status === "learned").length;
  const lastStudyDay = [...days].reverse().find(d => d.items.length > 0);
  const missedPastTasks = days
    .filter(d => d.dateISO < today && !d.isRest)
    .flatMap(d => d.items)
    .filter(t => getRecord(t.id).status !== "learned");

  return {
    sprints,
    poolCount: pool.length,
    learnedCount: totalLearnedInPool,
    etaLabel: lastStudyDay ? lastStudyDay.dateLabel : "Complete!",
    missedCount: missedPastTasks.length,
    todayEntry: days.find(d => d.isToday) || days[0] || null,
  };
}

function rebalancePlanFromToday() {
  const alreadyLearned = ALL_TOPICS.filter(t => getRecord(t.id).status === "learned").map(t => t.id);
  store.plan.startDate = todayISO();
  store.plan.completedBeforePlan = alreadyLearned;
  store.plan.selectedSprint = 0;
  saveStore();
  render();
  showToast("Schedule rebalanced cleanly starting today!");
}

// ============================================================================
// CHROME & GLOBAL SHELL UPDATES
// ============================================================================
function updateChrome(view, track) {
  const phaseObj = PHASE_META[store.activePhase];
  document.querySelector("#top-phase").textContent = phaseObj.label;
  document.querySelector("#top-title").textContent = PAGE_TITLES[view];
  document.querySelector("#total-time-pill").textContent = `${formatDuration(totalStudiedMinutes())} studied`;

  // Phase completion percentages
  const p1Ess = PHASE1_TOPICS.filter(t => t.tier === "essential");
  const p1Done = p1Ess.filter(t => getRecord(t.id).status === "learned").length;
  document.querySelector("#phase1-pct").textContent = `${Math.round((p1Done / p1Ess.length) * 100)}% essentials`;

  const p2Ess = PHASE2_TOPICS.filter(t => t.tier === "essential");
  const p2Done = p2Ess.filter(t => getRecord(t.id).status === "learned").length;
  document.querySelector("#phase2-pct").textContent = `${Math.round((p2Done / p2Ess.length) * 100)}% essentials`;

  document.querySelectorAll("[data-set-phase]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.setPhase === store.activePhase));
  });

  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.dataset.page === view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // Review badge
  const dueCount = ALL_TOPICS.filter(t => isDue(t.id)).length;
  const revBadge = document.querySelector("#review-badge");
  revBadge.hidden = dueCount === 0;
  revBadge.textContent = String(dueCount);

  // Today's sprint tasks badge
  const { todayEntry } = buildSprints();
  const remToday = todayEntry
    ? todayEntry.items.filter(t => getRecord(t.id).status !== "learned").length
    : 0;
  const todayBadge = document.querySelector("#today-badge");
  todayBadge.hidden = remToday === 0;
  todayBadge.textContent = `${remToday} today`;

  // Planted trees badge
  const plantedCount = (store.sessions || []).filter(s => s.status === "planted").length;
  const treesBadge = document.querySelector("#trees-badge");
  if (treesBadge) {
    treesBadge.hidden = plantedCount === 0;
    treesBadge.textContent = `${plantedCount} 🌲`;
  }

  // Sidebar tracks for active phase
  const trackNav = document.querySelector("#sidebar-tracks");
  trackNav.innerHTML =
    `<p>${store.activePhase === "phase1" ? "INTERVIEW TRACKS" : "RESEARCH TRACKS"}</p>` +
    Object.entries(phaseObj.tracks)
      .map(([id, label]) => {
        const count = phaseObj.topics.filter(t => fitsTrack(t, store.activePhase, id)).length;
        const current = view === "topics" && track === id ? ' aria-current="true"' : "";
        const href = id === "all" ? "#topics" : `#topics/${id}`;
        return `<a href="${href}"${current}><span class="track-dot ${id}"></span><span>${escapeHtml(label)}</span><span class="track-count">${count}</span></a>`;
      })
      .join("");

  updateTimerUI();
}

// ============================================================================
// VIEW 1: SYLLABUS HUB
// ============================================================================
function renderTopicRow(topic, { reviewing = false } = {}) {
  const rec = getRecord(topic.id);
  const linkInfo = primaryLinkForTopic(topic);
  const dueText = rec.due ? (isDue(topic.id) ? "Review due now" : `Review ${dhakaDateFmt.format(rec.due)}`) : "";
  const quizText = rec.best !== null ? `Quiz · ${rec.best}/2` : "Quiz";

  const quickAltHtml =
    !reviewing && linkInfo && linkInfo.alt.length && !linkInfo.alt[0][0].includes("Optional")
      ? `<a class="alt-open-btn" href="${escapeHtml(linkInfo.alt[0][1])}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(linkInfo.alt[0][0])}">Alt Sheet ↗</a>`
      : "";

  const videos = TOPIC_VIDEOS[topic.id] || [];
  const quickVideoHtml =
    !reviewing && videos.length
      ? `<a class="video-open-btn" href="${escapeHtml(videos[0].url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(`${videos[0].title} · ${videos[0].channel}`)}">${escapeHtml(videos[0].shortLabel)}</a>`
      : "";

  const tuf = TUF_TOPIC_LINKS[topic.id];
  const tufReadInline =
    !reviewing && tuf?.read?.length
      ? `<div class="tuf-read-inline">
           <span class="tuf-read-tag">Read on TUF:</span>
           <ul>${tuf.read.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
         </div>`
      : "";

  return `<li class="topic-row${rec.status === "learned" ? " is-learned" : ""}">
    <input class="topic-check" type="checkbox" data-check="${topic.id}" aria-label="Mark ${escapeHtml(topic.title)} learned"${rec.status === "learned" ? " checked" : ""}>
    <div class="topic-body">
      <div class="topic-top-bar">
        <div class="topic-info">
          <h3><button type="button" class="topic-title-button" data-open-topic="${topic.id}">${escapeHtml(topic.title)}</button></h3>
          <p>${escapeHtml(topic.summary)}</p>
        </div>
        <div class="row-actions">
          ${
            reviewing
              ? `<button type="button" class="button button-soft button-sm" data-review-pass="${topic.id}">Recalled ✓</button>
                 <button type="button" class="button button-outline button-sm" data-review-retry="${topic.id}">Tomorrow</button>
                 <button type="button" class="text-button" data-open-topic="${topic.id}">Notes &amp; Prompt</button>`
              : `${
                  linkInfo
                    ? `<a class="direct-open-btn" href="${escapeHtml(linkInfo.href)}" target="_blank" rel="noopener noreferrer" title="Opens directly: ${escapeHtml(linkInfo.fullLabel)}">${escapeHtml(linkInfo.buttonText)}</a>`
                    : ""
                }
                ${quickVideoHtml}
                ${quickAltHtml}
                <button type="button" class="pomodoro-chip-btn" data-focus-topic="${topic.id}" title="Start a Forest Pomodoro session on this topic">🌱 Pomodoro</button>
                <button type="button" class="text-button" data-open-topic="${topic.id}">Details</button>`
          }
          <button type="button" class="button quiz-button" data-open-quiz="${topic.id}">${escapeHtml(quizText)}</button>
        </div>
      </div>
      ${tufReadInline}
      <div class="topic-meta">
        <span class="priority ${topic.tier}">${PRIORITY_LABELS[topic.tier]}</span>
        ${topic.track !== "shared" ? `<span class="badge-chip track">${escapeHtml(TRACK_BADGES[topic.track] || topic.track)}</span>` : ""}
        <span>Est. ${formatDuration(topic.estMinutes)}</span>
        ${rec.minutes ? `<span class="badge-chip time">${formatDuration(rec.minutes)} logged</span>` : ""}
        ${dueText ? `<span class="${isDue(topic.id) ? "badge-chip due" : ""}">${escapeHtml(dueText)}</span>` : rec.status === "learning" ? "<span>In progress</span>" : ""}
      </div>
    </div>
  </li>`;
}

function renderTopicsView(track) {
  const phase = store.activePhase;
  const phaseObj = PHASE_META[phase];
  const essScope = phaseObj.topics.filter(t => fitsTrack(t, phase, track) && t.tier === "essential");
  const essLearned = essScope.filter(t => getRecord(t.id).status === "learned").length;
  const quizzesTaken = phaseObj.topics.filter(t => fitsTrack(t, phase, track) && getRecord(t.id).best !== null).length;
  const dueInScope = phaseObj.topics.filter(t => fitsTrack(t, phase, track) && isDue(t.id)).length;
  const pct = essScope.length ? Math.round((essLearned / essScope.length) * 100) : 0;

  return `
    <section class="study-hero${phase === "phase2" ? " phase2-hero" : ""}">
      <div class="hero-copy">
        <p class="hero-kicker">${escapeHtml(phaseObj.tracks[track])}</p>
        <h1>${escapeHtml(phaseObj.heroTitle)}</h1>
        <p>${escapeHtml(phaseObj.heroSubtitle)}</p>
        <div class="hero-actions">
          <a class="hero-btn" href="#planner">◷ Open Planly Sprint Scheduler</a>
          <a class="hero-btn" href="#guide">★ See What Matters Most</a>
          ${
            phase === "phase1"
              ? `<button type="button" class="hero-btn" data-set-phase="phase2">Explore Phase 2 Research →</button>`
              : `<button type="button" class="hero-btn" data-set-phase="phase1">← Back to Phase 1 Interview Prep</button>`
          }
        </div>
      </div>
      <div class="hero-progress">
        <div>
          <span>Essential mastery</span>
          <strong>${essLearned}<small> / ${essScope.length}</small></strong>
        </div>
        <span class="percent-ring" style="--completion:${pct}%" aria-label="${pct}% complete">${pct}%</span>
        <div class="hero-meta">
          <span>${quizzesTaken} quizzes completed</span>
          <a href="#review">${dueInScope} reviews due</a>
        </div>
      </div>
    </section>

    <div class="study-layout">
      <section class="study-main" aria-label="Syllabus topics">
        <div class="study-heading">
          <h2>Subjects</h2>
          <nav class="segmented" aria-label="Filter by track">
            ${Object.entries(phaseObj.tracks)
              .map(([id, label]) => {
                const href = id === "all" ? "#topics" : `#topics/${id}`;
                return `<a href="${href}"${id === track ? ' aria-current="true"' : ""}>${escapeHtml(label)}</a>`;
              })
              .join("")}
          </nav>
        </div>

        <div class="study-filters">
          <div class="filter-bar">
            <label class="search">
              <span aria-hidden="true">⌕</span>
              <input type="search" id="topic-search" placeholder="Search topics, algorithms, papers, protocols..." aria-label="Search topics" value="${escapeHtml(filters.query)}">
            </label>
            <select class="filter-select" data-filter="status" aria-label="Filter by study status">
              ${Object.entries({ all: "All statuses", ...STATUS_LABELS })
                .map(([val, lab]) => `<option value="${val}"${val === filters.status ? " selected" : ""}>${lab}</option>`)
                .join("")}
            </select>
          </div>
          <div class="depth-switch" role="group" aria-label="Importance tier">
            ${Object.entries({
              essential: "Must-Do Essentials",
              all: "All Topics",
              next: "Study Next (Important)",
              advanced: "Selective / Advanced",
            })
              .map(
                ([id, label]) =>
                  `<button type="button" data-tier="${id}" aria-pressed="${id === filters.tier}">${label}</button>`
              )
              .join("")}
          </div>
        </div>

        <div id="topic-results">${renderFilteredSubjectGroups(track)}</div>
      </section>

      <aside class="subject-index" aria-label="Jump to subject">
        <h2>Jump to subject</h2>
        ${phaseObj.subjects
          .map(([name], idx) => {
            const req = phaseObj.topics.filter(t => t.subject === name && fitsTrack(t, phase, track) && t.tier === "essential");
            const allSubj = phaseObj.topics.filter(t => t.subject === name && fitsTrack(t, phase, track));
            if (!allSubj.length) return "";
            const done = req.filter(t => getRecord(t.id).status === "learned").length;
            const countText = req.length ? `${done}/${req.length}` : `${allSubj.filter(t => getRecord(t.id).status === "learned").length}/${allSubj.length}`;
            return `<button type="button" data-jump="${idx}"><span>${escapeHtml(name)}</span><small>${countText}</small></button>`;
          })
          .join("")}
      </aside>
    </div>
  `;
}

function renderFilteredSubjectGroups(track) {
  const phase = store.activePhase;
  const phaseObj = PHASE_META[phase];
  const terms = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const tierOrder = ["essential", "next", "advanced"];

  const matches = phaseObj.topics.filter(
    t =>
      fitsTrack(t, phase, track) &&
      (filters.tier === "all" || t.tier === filters.tier) &&
      (filters.status === "all" || getRecord(t.id).status === filters.status) &&
      terms.every(term => SEARCH_INDEX.get(t.id).includes(term))
  );

  const explicitFilter = Boolean(terms.length || filters.status !== "all");
  const groups = phaseObj.subjects
    .map(([subject, caption], index) => ({
      subject,
      caption,
      index,
      items: matches
        .filter(t => t.subject === subject)
        .sort((a, b) => tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier)),
    }))
    .filter(g => g.items.length > 0);

  const head = `<div class="results-head">
    <p class="result-count" role="status">${matches.length} ${matches.length === 1 ? "topic" : "topics"} across ${groups.length} ${groups.length === 1 ? "subject" : "subjects"}</p>
    ${
      matches.length
        ? `<div class="expand-actions">
             <button type="button" class="text-button" data-action="expand-all">Expand all</button>
             <button type="button" class="text-button" data-action="collapse-all">Collapse all</button>
           </div>`
        : `<button type="button" class="text-button" data-action="clear-filters">Reset filters</button>`
    }
  </div>`;

  if (!groups.length) {
    return (
      head +
      `<div class="empty">
         <h3>No topics match your current filter</h3>
         <p>Try switching from Essentials to All Topics, or clear your search query.</p>
         <button type="button" class="button button-outline" data-action="clear-filters">Clear filters</button>
       </div>`
    );
  }

  return (
    head +
    `<div class="subject-list">
      ${groups
        .map(({ subject, caption, index, items }, pos) => {
          const key = `${phase}:${subject}`;
          const isOpen = explicitFilter || (openSubjects.has(key) ? openSubjects.get(key) : pos === 0);
          const ess = phaseObj.topics.filter(t => t.subject === subject && fitsTrack(t, phase, track) && t.tier === "essential");
          const essDone = ess.filter(t => getRecord(t.id).status === "learned").length;
          const displayName = subject === "DSA" ? "Data structures & algorithms" : subject;
          const progLabel = ess.length
            ? `${essDone}/${ess.length} essential`
            : `${items.filter(t => getRecord(t.id).status === "learned").length}/${items.length} learned`;

          return `<details class="subject" id="subject-${index}" data-subject-key="${escapeHtml(key)}"${isOpen ? " open" : ""}>
            <summary>
              <span class="subject-caret" aria-hidden="true"></span>
              <span class="subject-name">
                <strong>${escapeHtml(displayName)}</strong>
                <small>${escapeHtml(caption)}</small>
              </span>
              <span class="subject-progress">${progLabel}</span>
            </summary>
            <ul class="topic-list">${items.map(t => renderTopicRow(t)).join("")}</ul>
          </details>`;
        })
        .join("")}
    </div>`
  );
}

// ============================================================================
// VIEW 2: PLANLY WEEKLY / DAILY SPRINT SCHEDULER
// ============================================================================
function renderPlannerView() {
  const plan = store.plan;
  const { sprints, poolCount, learnedCount, etaLabel, missedCount, todayEntry } = buildSprints();
  const sprintIdx = Math.min(plan.selectedSprint, Math.max(0, sprints.length - 1));
  const currentSprint = sprints[sprintIdx];
  const dueTopics = ALL_TOPICS.filter(t => isDue(t.id));
  const pct = poolCount ? Math.round((learnedCount / poolCount) * 100) : 0;
  const activeTimerTopic = timer.topicId ? TOPIC_MAP.get(timer.topicId) : null;

  return `
    <section class="page-intro">
      <h1>Planly Weekly Sprint Scheduler</h1>
      <p>Organizes your roadmap into realistic 7-day sprints around your daily time budget, tracks honest study minutes, prioritizes spaced-repetition reviews so you never forget old topics, and recovers missed days in one click.</p>
    </section>

    <div class="planner-top-grid">
      <div class="card">
        <div class="study-heading">
          <h2>Current Roadmap Plan (${pct}% Complete)</h2>
          <div class="expand-actions">
            <button type="button" class="button button-outline button-sm" data-action="open-plan-modal">Customize Plan</button>
            <button type="button" class="button button-soft button-sm" data-action="rebalance-plan" title="Shifts unfinished tasks cleanly to start from today">↻ Missed a Day? Rebalance</button>
          </div>
        </div>
        <p class="card-sub">${learnedCount} of ${poolCount} planned topics completed · Target finish: <strong>${escapeHtml(etaLabel)}</strong>${missedCount ? ` · <strong style="color:var(--rose)">${missedCount} past task(s) unfinished — click Rebalance to catch up!</strong>` : ""}</p>
        <div class="plan-summary-pills">
          <span class="plan-pill">${escapeHtml(PLAN_TARGETS[plan.target])}</span>
          <span class="plan-pill">${escapeHtml(PLAN_SCOPES[plan.scope])}</span>
          <span class="plan-pill">Daily budget: ${formatDuration(plan.dailyMinutes)}</span>
          <span class="plan-pill">${escapeHtml(REST_DAYS[String(plan.restDay)])}</span>
        </div>

        <h3>Today's Priority Desk (${todayEntry ? escapeHtml(todayEntry.dateLabel) : "Today"})</h3>
        <p class="card-sub">
          ${
            dueTopics.length
              ? `Start with <strong>${dueTopics.length} due recall review(s)</strong> (<a href="#review" style="color:var(--blue);font-weight:600">open Review Queue</a>) before new topics so memory stays sharp.`
              : "Zero overdue reviews right now—jump straight into today's sprint tasks below!"
          }
        </p>
        ${
          todayEntry && todayEntry.isRest
            ? `<div class="empty"><p style="margin:0">Today is your scheduled <strong>Rest / Buffer Day</strong>. Use it to rest or catch up lightly!</p></div>`
            : todayEntry && todayEntry.items.length
              ? `<ul class="day-tasks">
                  ${todayEntry.items.map(t => renderSprintTaskItem(t)).join("")}
                </ul>`
              : `<div class="empty"><p style="margin:0">All planned topics in this scope are complete! Switch scope or move to Phase 2 Research in Customize Plan.</p></div>`
        }
      </div>

      <div class="focus-timer-panel" style="background:linear-gradient(150deg,#0c261c,#16402e)">
        <div>
          <p class="hero-kicker">🌲 Forest Pomodoro Companion</p>
          <h2 style="margin:0;font-size:1.12rem">${activeTimerTopic ? escapeHtml(activeTimerTopic.title) : "Select any topic or plant a general tree"}</h2>
          <div class="focus-clock" id="planner-clock">${formatClock(timer.remainingSeconds)}</div>
          <p style="margin:0;font-size:0.82rem;color:#bbf7d0">
            Total studied: <strong>${formatDuration(totalStudiedMinutes())}</strong>
            · Planted trees: <strong>${(store.sessions || []).filter(s => s.status === "planted").length}</strong>
          </p>
        </div>
        <div class="focus-controls">
          <button type="button" class="button button-primary" style="background:#22c55e;color:#052012" data-action="toggle-timer">${timer.running ? "Pause Tree" : "🌱 Plant Pomodoro"}</button>
          <a class="hero-btn" href="#focus">Open Focus Forest &amp; Charts →</a>
        </div>
      </div>
    </div>

    <section aria-label="Weekly Sprints">
      <div class="study-heading">
        <h2>7-Day Sprints (${sprints.length} ${sprints.length === 1 ? "Sprint" : "Sprints"})</h2>
      </div>
      <div class="sprint-tabs" role="group" aria-label="Select sprint">
        ${sprints
          .map(
            sp =>
              `<button type="button" class="sprint-tab" data-select-sprint="${sp.index}" aria-pressed="${sp.index === sprintIdx}">
                 ${sp.title} · ${sp.doneTopics}/${sp.totalTopics} (${formatDuration(sp.totalEstMinutes)})
               </button>`
          )
          .join("")}
      </div>

      ${
        currentSprint
          ? `<div class="sprint-days-grid">
               ${currentSprint.days
                 .map(
                   day => `
                 <article class="day-card${day.isToday ? " is-today" : ""}${day.isRest ? " is-rest" : ""}">
                   <div class="day-head">
                     <strong>Day ${day.dayNumber} · ${escapeHtml(day.dateLabel)}${day.isToday ? " (Today)" : ""}</strong>
                     <small>${day.isRest ? "Day off" : `Est. ${formatDuration(day.estMinutes)}`}</small>
                   </div>
                   ${
                     day.isRest
                       ? `<p style="margin:6px 0;font-size:0.83rem;color:var(--muted)">Scheduled rest &amp; buffer day. Recharge or review weak notes.</p>`
                       : day.items.length
                         ? `<ul class="day-tasks">${day.items.map(t => renderSprintTaskItem(t)).join("")}</ul>`
                         : `<p style="margin:6px 0;font-size:0.83rem;color:var(--muted)">No remaining tasks scheduled for this day.</p>`
                   }
                 </article>`
                 )
                 .join("")}
             </div>`
          : ""
      }
    </section>
  `;
}

function renderSprintTaskItem(topic) {
  const rec = getRecord(topic.id);
  const link = primaryLinkForTopic(topic);
  const tuf = TUF_TOPIC_LINKS[topic.id];
  const videos = TOPIC_VIDEOS[topic.id] || [];
  return `<li class="day-task${rec.status === "learned" ? " is-learned" : ""}">
    <div class="day-task-top">
      <input class="topic-check" type="checkbox" data-check="${topic.id}"${rec.status === "learned" ? " checked" : ""} aria-label="Mark ${escapeHtml(topic.title)} learned">
      <div>
        <button type="button" class="topic-title-button" data-open-topic="${topic.id}">${escapeHtml(topic.title)}</button>
        ${tuf?.read?.length ? `<p class="sprint-read-hint"><strong>Read on TUF:</strong> ${escapeHtml(tuf.read.join(" · "))}</p>` : ""}
        <div class="topic-meta">
          <span class="priority ${topic.tier}">${PRIORITY_LABELS[topic.tier]}</span>
          <span>Est. ${formatDuration(topic.estMinutes)}</span>
          ${rec.minutes ? `<span class="badge-chip time">${formatDuration(rec.minutes)} logged</span>` : ""}
        </div>
      </div>
    </div>
    <div class="day-task-actions">
      ${link ? `<a class="direct-open-btn" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(link.fullLabel)}">${escapeHtml(link.buttonText)}</a>` : ""}
      ${videos.length ? `<a class="video-open-btn" href="${escapeHtml(videos[0].url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(videos[0].title)}">${escapeHtml(videos[0].shortLabel)}</a>` : ""}
      <button type="button" class="alt-open-btn" data-focus-topic="${topic.id}">◷ Focus</button>
      <button type="button" class="alt-open-btn" data-open-quiz="${topic.id}">${rec.best !== null ? `Quiz ${rec.best}/2` : "Quiz"}</button>
    </div>
  </li>`;
}

// ============================================================================
// VIEW 3: IMPORTANCE & STRATEGY GUIDE ("WHAT MATTERS MOST")
// ============================================================================
function renderGuideView() {
  return `
    <section class="page-intro">
      <h1>${escapeHtml(IMPORTANCE_GUIDE.intro.title)}</h1>
      <p>${escapeHtml(IMPORTANCE_GUIDE.intro.subtitle)}</p>
    </section>

    <section class="topic-group">
      <h2>TakeUForward (#learning-sheets) Verdict — Combine Only What Matters</h2>
      <div class="verdict-grid">
        ${IMPORTANCE_GUIDE.sheetVerdicts
          .map(
            v => `
          <article class="verdict-card ${v.tier}">
            <div>
              <span class="priority ${v.tier === "must" ? "essential" : v.tier === "maybe" ? "next" : "advanced"}">${escapeHtml(v.badge)}</span>
              <h3 style="margin:8px 0 6px;font-size:1rem">${escapeHtml(v.name)}</h3>
              <p style="margin:0;font-size:0.84rem;color:var(--muted)">${escapeHtml(v.verdict)}</p>
            </div>
            <div>
              <a class="direct-open-btn" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">Open Sheet Expanded ↗</a>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="topic-group">
      <h2>Topic Importance Tiers (Interviews → Research Readiness)</h2>
      <div class="tier-stack">
        ${IMPORTANCE_GUIDE.tiers
          .map(
            tier => `
          <article class="tier-box">
            <h3 style="margin:0 0 4px;font-size:1.05rem">${escapeHtml(tier.label)}</h3>
            <p style="margin:0;font-size:0.85rem;color:var(--muted)">${escapeHtml(tier.summary)}</p>
            <ul>
              ${tier.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>`
          )
          .join("")}
      </div>
    </section>

    <section class="topic-group">
      <h2>Critical Blind Spots Added Beyond TakeUForward</h2>
      <div class="verdict-grid">
        ${IMPORTANCE_GUIDE.missingFromTuf
          .map(
            m => `
          <article class="verdict-card must">
            <div>
              <h3 style="margin:0 0 6px;font-size:0.98rem">${escapeHtml(m.area)}</h3>
              <p style="margin:0 0 8px;font-size:0.84rem;color:var(--muted)">${escapeHtml(m.why)}</p>
            </div>
            <small style="font-weight:600;color:var(--blue)">Included in: ${escapeHtml(m.coveredIn)}</small>
          </article>`
          )
          .join("")}
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW 4: SPACED-REPETITION REVIEW QUEUE
// ============================================================================
function renderReviewView() {
  const scheduled = ALL_TOPICS.filter(t => getRecord(t.id).status === "learned" && getRecord(t.id).due).sort(
    (a, b) => getRecord(a.id).due - getRecord(b.id).due
  );
  const due = scheduled.filter(t => isDue(t.id));
  const upcoming = scheduled.filter(t => !isDue(t.id));

  return `
    <section class="page-intro">
      <h1>Spaced-Repetition Review Queue</h1>
      <p>Because forgetting happens naturally, checking off any Phase 1 or Phase 2 topic schedules automatic active-recall reviews at <strong>1 → 7 → 21 → 45 day</strong> intervals—keeping interview topics sharp even after you transition into research.</p>
    </section>

    <section class="topic-group">
      <h2>Due Now <span class="quiet-count">(${due.length})</span></h2>
      ${
        due.length
          ? `<ul class="topic-list standalone">${due.map(t => renderTopicRow(t, { reviewing: true })).join("")}</ul>`
          : `<div class="empty">
               <h3>Zero reviews overdue!</h3>
               <p>${scheduled.length ? "Your upcoming scheduled reviews appear below." : "Mark any syllabus topic as Learned to schedule its first 24-hour recall check."}</p>
               ${scheduled.length ? "" : `<a class="button button-primary" href="#topics">Go to Syllabus Hub</a>`}
             </div>`
      }
    </section>

    ${
      upcoming.length
        ? `<section class="topic-group">
             <h2>Upcoming Reviews <span class="quiet-count">(${upcoming.length})</span></h2>
             <ul class="topic-list standalone">${upcoming.map(t => renderTopicRow(t, { reviewing: true })).join("")}</ul>
           </section>`
        : ""
    }
  `;
}

// ============================================================================
// VIEW 5: RESOURCES HUB
// ============================================================================
function renderResourceCard([title, href]) {
  let host = "";
  try {
    host = new URL(href).hostname.replace(/^www\./, "");
  } catch {
    host = href;
  }
  return `<a class="resource-link" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
    <span style="color:var(--blue);font-weight:700" aria-hidden="true">↗</span>
    <span>
      <strong>${escapeHtml(title)}</strong>
      <small>${escapeHtml(host)}</small>
    </span>
  </a>`;
}

function renderResourcesView() {
  const tufDirectSheets = [
    ["Striver's A2Z DSA Sheet (Expanded Arrays)", openUrl(SHEETS.a2z, [1997, 2027])],
    ["Striver's 180 · Master SDE Patterns", openUrl(SHEETS.s180, [2217, 2218])],
    ["Striver's 75 · Fast Revision Sheet", openUrl(SHEETS.s75, [2205])],
    ["SQL 75 · Frequently Asked Interview Queries", openUrl(SHEETS.sql75, [2369, 2372])],
    ["DBMS · Databases & SQL Explained Deeply", openUrl(SHEETS.dbms, [2508, 2521])],
    ["Operating Systems by Striver", openUrl(SHEETS.os, [951, 952, 955])],
    ["Computer Networks by Striver", openUrl(SHEETS.cn, [935, 939, 941])],
    ["OOPs in Java Sheet", openUrl(SHEETS.oops, [132, 34])],
    ["Low Level Design (SOLID & Patterns)", openUrl(SHEETS.lld, [197, 35, 17])],
    ["C++ for Beginners (Pointers & STL)", openUrl(SHEETS.cpp, [2323, 2326])],
    ["TUF Aptitude · Quantitative, Logical & Verbal", SHEETS.quant],
  ];

  const seenUrls = new Set(tufDirectSheets.map(x => x[1]));
  const p1Extra = [];
  for (const item of PHASE1_CURRICULUM) {
    if (!item[1].includes("takeuforward.org") && !seenUrls.has(item[1])) {
      seenUrls.add(item[1]);
      p1Extra.push(item);
    }
  }
  for (const t of PHASE1_TOPICS) {
    for (const r of t.extraResources || []) {
      if (!r[1].includes("takeuforward.org") && !seenUrls.has(r[1])) {
        seenUrls.add(r[1]);
        p1Extra.push(r);
      }
    }
  }

  const p2Links = [];
  for (const t of PHASE2_TOPICS) {
    for (const r of t.extraResources || []) {
      if (!seenUrls.has(r[1])) {
        seenUrls.add(r[1]);
        p2Links.push(r);
      }
    }
  }

  const playlistCards = Object.values(PLAYLIST_VIDEOS).map(v => [
    `${v.title} · ${v.channel}`,
    v.url,
  ]);

  return `
    <section class="page-intro">
      <h1>Direct Study &amp; Research Resources Hub</h1>
      <p>Every link below takes you straight to your saved YouTube lectures, official TakeUForward sheets (pre-expanded), university course notes, or open-access AI/ML and Cybersecurity research portals.</p>
    </section>

    <section class="topic-group">
      <div class="study-heading">
        <h2>Your YouTube Viva &amp; One-Shot Lectures (12 Videos)</h2>
        <a class="video-open-btn" href="${escapeHtml(PLAYLIST_URL)}" target="_blank" rel="noopener noreferrer">▶ Open Full YouTube Playlist ↗</a>
      </div>
      <div class="resource-grid">${playlistCards.map(renderResourceCard).join("")}</div>
    </section>

    <section class="topic-group">
      <h2>TakeUForward Official Sheets (Pre-Expanded Deep Links)</h2>
      <div class="resource-grid">${tufDirectSheets.map(renderResourceCard).join("")}</div>
    </section>

    <section class="topic-group">
      <h2>Phase 2 · AI/ML/DL/NLP/CV &amp; Cybersecurity/Privacy/Crypto Research Portals</h2>
      <div class="resource-grid">${p2Links.map(renderResourceCard).join("")}</div>
    </section>

    <section class="topic-group">
      <h2>Phase 1 · Extra University &amp; Engineering References (Beyond TUF)</h2>
      <div class="resource-grid">${p1Extra.map(renderResourceCard).join("")}</div>
    </section>
  `;
}

// ============================================================================
// MODALS: TOPIC DETAILS, QUIZ, PLAN CONFIG
// ============================================================================
function openTopicModal(id) {
  const topic = TOPIC_MAP.get(id);
  if (!topic) return;
  activeModalTopicId = id;
  renderTopicModalContent(topic);
  if (!topicDialog.open) topicDialog.showModal();
}

function renderTopicModalContent(topic) {
  const rec = getRecord(topic.id);
  const tuf = TUF_TOPIC_LINKS[topic.id];
  const videos = TOPIC_VIDEOS[topic.id] || [];
  const extras = topic.extraResources || [];
  const isPinned = store.plan.pinnedIds.includes(topic.id);
  const analytics = computeForestAnalytics({
    sessions: store.sessions,
    topicMap: TOPIC_MAP,
    monthOffset: 0,
  });
  const tStat = analytics.topicStats.get(topic.id) || { today: 0, week: 0, month: 0, total: rec.minutes || 0, trees: 0 };
  const reviewCaption = rec.due
    ? isDue(topic.id)
      ? "Review is due now!"
      : `Next spaced-repetition review: ${dhakaDateFmt.format(rec.due)} (Step ${rec.step + 1}/${INTERVALS.length})`
    : "Mark this topic Learned to schedule automatic 1d → 7d → 21d → 45d reviews.";

  topicDialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <div class="detail-badges">
          <span class="subject-badge">${escapeHtml(topic.subject)}</span>
          <span class="priority ${topic.tier}">${PRIORITY_LABELS[topic.tier]}</span>
          <span class="badge-chip track">${escapeHtml(TRACK_BADGES[topic.track] || topic.track)}</span>
          <span class="badge-chip time">Week: ${formatDuration(tStat.week)} · Month: ${formatDuration(tStat.month)} · Total: ${formatDuration(Math.max(rec.minutes || 0, tStat.total))}</span>
        </div>
        <h2 id="topic-title">${escapeHtml(topic.title)}</h2>
      </div>
      <button type="button" class="close" data-action="close-topic" aria-label="Close">×</button>
    </div>

    <p class="detail-summary">${escapeHtml(topic.summary)}</p>

    <section class="detail-section">
      <h3>Direct Auto-Opened Study Links</h3>
      ${
        tuf
          ? `<div class="tuf-button-row">
               <a class="button button-primary" href="${escapeHtml(tuf.primary[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(tuf.primary[0])} ↗</a>
               ${tuf.alt
                 .map(
                   ([label, url]) =>
                     `<a class="button button-soft" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`
                 )
                 .join("")}
             </div>
             ${
               tuf.read?.length
                 ? `<div class="tuf-read-box">
                      <strong>What to Read / Solve on TUF:</strong>
                      <ul>${tuf.read.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                    </div>`
                 : ""
             }`
          : ""
      }
      ${
        videos.length
          ? `<div class="video-links-box">
               <strong>Saved Playlist Videos (Watch Lecture When You Prefer):</strong>
               <div class="tuf-button-row" style="margin:6px 0 0">
                 ${videos
                   .map(
                     v =>
                       `<a class="video-open-btn" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(v.title)} · ${escapeHtml(v.channel)} ↗</a>`
                   )
                   .join("")}
               </div>
             </div>`
          : ""
      }
      ${
        extras.length
          ? `<div class="resource-grid">${extras.map(renderResourceCard).join("")}</div>`
          : ""
      }
    </section>

    <section class="recall">
      <h3>Active Recall Prompt (Test Yourself Without Looking)</h3>
      <p>${escapeHtml(topic.prompt)}</p>
      <div class="detail-actions">
        <button type="button" class="button button-primary button-sm" data-open-quiz="${topic.id}">${rec.best !== null ? `Retake Quiz (Best ${rec.best}/2)` : "Take 2-Question Quiz"}</button>
        <button type="button" class="button button-outline button-sm" data-focus-topic="${topic.id}">◷ Start Focus Timer Here</button>
        <button type="button" class="button button-outline button-sm" data-log-topic-15m="${topic.id}">+15m Logged</button>
        <button type="button" class="button button-outline button-sm" data-pin-topic="${topic.id}">${isPinned ? "★ Prioritized in Plan" : "☆ Prioritize Next in Plan"}</button>
      </div>
    </section>

    <section class="detail-section">
      <label class="notes-label" for="topic-notes">Personal Key Takeaways / Mistakes to Remember</label>
      <textarea id="topic-notes" rows="3" maxlength="4000" placeholder="Jot down key invariants, tricky edge cases, paper takeaways, or mistakes you want future-you to remember...">${escapeHtml(rec.notes)}</textarea>
    </section>

    <section class="detail-section">
      <div class="status-grid">
        <div>
          <label class="notes-label" for="topic-status-select" style="margin-bottom:4px">Study Status</label>
          <select class="filter-select" id="topic-status-select">
            ${Object.entries(STATUS_LABELS)
              .map(([v, l]) => `<option value="${v}"${v === rec.status ? " selected" : ""}>${l}</option>`)
              .join("")}
          </select>
        </div>
        <p style="margin:0;font-size:0.8rem;color:var(--muted);max-width:340px">${escapeHtml(reviewCaption)}</p>
      </div>
      ${
        rec.status === "learned"
          ? `<div class="detail-actions">
               <button type="button" class="button button-soft button-sm" data-review-pass="${topic.id}">Recalled Cleanly (Advance Interval)</button>
               <button type="button" class="button button-outline button-sm" data-review-retry="${topic.id}">Felt Shaky · Review Tomorrow</button>
             </div>`
          : ""
      }
    </section>
  `;
}

function openQuizModal(id) {
  const topic = TOPIC_MAP.get(id);
  const questions = QUIZ_BANK[id];
  if (!topic || !questions) return;
  quizSession = {
    id,
    attempt: 0,
    offset: Math.floor(Math.random() * 3),
    submitted: false,
    picks: [],
  };
  renderQuizModal();
  if (!quizDialog.open) quizDialog.showModal();
}

function choiceOrder(qIdx) {
  const shift = (qIdx + quizSession.attempt + quizSession.offset) % 3;
  return [0, 1, 2].map(i => (i + shift) % 3);
}

function renderQuizModal() {
  const topic = TOPIC_MAP.get(quizSession.id);
  const questions = QUIZ_BANK[quizSession.id];
  const rec = getRecord(topic.id);

  let correctCount = 0;
  if (quizSession.submitted) {
    questions.forEach((_, idx) => {
      if (quizSession.picks[idx] === 0) correctCount += 1;
    });
  }

  quizDialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <p class="dialog-kicker">Active Recall Check</p>
        <h2 id="quiz-title">${escapeHtml(topic.title)}</h2>
      </div>
      <button type="button" class="close" data-action="close-quiz" aria-label="Close">×</button>
    </div>
    <p class="dialog-lead">
      ${
        quizSession.submitted
          ? `<strong>Score: ${correctCount} / ${questions.length}</strong> · Review the reasoning below.`
          : `${questions.length} conceptual questions${rec.best !== null ? ` · Best score: ${rec.best}/${questions.length}` : ""}`
      }
    </p>
    <form id="quiz-form">
      ${questions
        .map((q, qIdx) => {
          const [prompt, c0, c1, c2, explanation] = q;
          const options = [c0, c1, c2];
          const order = choiceOrder(qIdx);
          return `<fieldset class="quiz-question">
            <legend>${qIdx + 1}. ${escapeHtml(prompt)}</legend>
            ${order
              .map(origIdx => {
                const isPicked = quizSession.picks[qIdx] === origIdx;
                let cls = "quiz-choice";
                if (quizSession.submitted) {
                  if (origIdx === 0) cls += " correct";
                  else if (isPicked) cls += " incorrect";
                }
                return `<label class="${cls}">
                  <input type="radio" name="q-${qIdx}" value="${origIdx}" ${isPicked ? "checked" : ""} ${quizSession.submitted ? "disabled" : "required"}>
                  <span>${escapeHtml(options[origIdx])}${quizSession.submitted && origIdx === 0 ? " ✓" : ""}</span>
                </label>`;
              })
              .join("")}
            ${quizSession.submitted ? `<p class="quiz-explanation">${escapeHtml(explanation)}</p>` : ""}
          </fieldset>`;
        })
        .join("")}
      <div class="detail-actions">
        ${
          quizSession.submitted
            ? `<button type="button" class="button button-primary" data-action="retry-quiz">Try Shuffled Again</button>
               ${
                 correctCount === questions.length && rec.status !== "learned"
                   ? `<button type="button" class="button button-soft" data-quiz-mark-learned="${topic.id}">✓ Mark Topic Learned</button>`
                   : ""
               }
               <button type="button" class="button button-outline" data-action="close-quiz">Close</button>`
            : `<button type="submit" class="button button-primary">Check Answers</button>`
        }
      </div>
    </form>
  `;
}

function openPlanModal() {
  const plan = store.plan;
  planDialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <p class="dialog-kicker">Planly Configuration</p>
        <h2 id="plan-title">Customize Your Study Sprints</h2>
      </div>
      <button type="button" class="close" data-action="close-plan" aria-label="Close">×</button>
    </div>
    <p class="dialog-lead">Adjust your target track, topic depth, daily study budget, and weekly rest day. Your completed topics and notes are always preserved.</p>
    <form id="plan-form">
      <div class="form-grid">
        <label class="form-field" style="grid-column: 1 / -1">
          <span>Target Roadmap</span>
          <select name="target">
            ${Object.entries(PLAN_TARGETS)
              .map(([k, v]) => `<option value="${k}"${k === plan.target ? " selected" : ""}>${escapeHtml(v)}</option>`)
              .join("")}
          </select>
        </label>
        <label class="form-field" style="grid-column: 1 / -1">
          <span>Priority Scope</span>
          <select name="scope">
            ${Object.entries(PLAN_SCOPES)
              .map(([k, v]) => `<option value="${k}"${k === plan.scope ? " selected" : ""}>${escapeHtml(v)}</option>`)
              .join("")}
          </select>
        </label>
        <label class="form-field">
          <span>Daily Study Capacity</span>
          <select name="dailyMinutes">
            ${[
              [60, "1 hour / day"],
              [90, "1h 30m / day"],
              [120, "2 hours / day (Recommended)"],
              [150, "2h 30m / day"],
              [180, "3 hours / day"],
              [240, "4 hours / day"],
            ]
              .map(([m, lab]) => `<option value="${m}"${m === plan.dailyMinutes ? " selected" : ""}>${lab}</option>`)
              .join("")}
          </select>
        </label>
        <label class="form-field">
          <span>Weekly Rest / Catch-Up Day</span>
          <select name="restDay">
            ${Object.entries(REST_DAYS)
              .map(([k, lab]) => `<option value="${k}"${Number(k) === plan.restDay ? " selected" : ""}>${escapeHtml(lab)}</option>`)
              .join("")}
          </select>
        </label>
      </div>
      <div class="detail-actions">
        <button type="submit" class="button button-primary">Save &amp; Rebuild Sprints From Today</button>
        <button type="button" class="button button-outline" data-action="close-plan">Cancel</button>
      </div>
    </form>
  `;
  planDialog.showModal();
}

// ============================================================================
// VIEW 2.5: FOREST POMODORO GROVE & WEEKLY / MONTHLY TIME ANALYTICS (#focus)
// ============================================================================
function renderFocusForestView() {
  const prefs = store.forestPrefs;
  const analytics = computeForestAnalytics({
    sessions: store.sessions,
    topicMap: TOPIC_MAP,
    monthOffset: prefs.monthOffset,
  });

  const isBreak = timer.mode !== "focus";
  const elapsed = Math.max(0, timer.targetSeconds - timer.remainingSeconds);
  const pct = timer.targetSeconds > 0 ? Math.min(100, Math.round((elapsed / timer.targetSeconds) * 100)) : 0;
  const stageInfo = stageForProgress(pct, isBreak);
  const activeTopic = timer.topicId ? TOPIC_MAP.get(timer.topicId) : null;
  const activeTuf = activeTopic ? TUF_TOPIC_LINKS[activeTopic.id] : null;
  const activeVids = activeTopic ? TOPIC_VIDEOS[activeTopic.id] || [] : [];
  const activeLink = activeTopic ? primaryLinkForTopic(activeTopic) : null;

  // Topic dropdown options grouped by Phase & Subject
  const p1Groups = PHASE1_SUBJECTS.map(([subj]) => {
    const list = PHASE1_TOPICS.filter(t => t.subject === subj);
    return `<optgroup label="Phase 1 · ${escapeHtml(subj)}">${list
      .map(t => `<option value="${t.id}"${t.id === timer.topicId ? " selected" : ""}>${escapeHtml(t.title)}</option>`)
      .join("")}</optgroup>`;
  }).join("");
  const p2Groups = PHASE2_SUBJECTS.map(([subj]) => {
    const list = PHASE2_TOPICS.filter(t => t.subject === subj);
    return `<optgroup label="Phase 2 · ${escapeHtml(subj)}">${list
      .map(t => `<option value="${t.id}"${t.id === timer.topicId ? " selected" : ""}>${escapeHtml(t.title)}</option>`)
      .join("")}</optgroup>`;
  }).join("");

  // Meadow trees for selected scope (Week vs Month)
  const meadowSource = prefs.meadowScope === "month" ? analytics.monthSessions : analytics.weekSessions;
  const meadowTrees = meadowSource.filter(s => s.status === "planted" || s.status === "withered");

  // Weekly 7-day bar max
  const maxWeekDay = Math.max(60, ...analytics.weekDays.map(d => d.minutes));

  // Investment breakdown list
  const scopeKey = prefs.investScope; // "week" | "month" | "total"
  const rankedTopics = [...analytics.topicStats.values()]
    .filter(row => row[scopeKey] > 0)
    .sort((a, b) => b[scopeKey] - a[scopeKey]);
  const maxTopicMins = Math.max(1, rankedTopics[0]?.[scopeKey] || 1);

  const weekDiff = analytics.weekMinutes - analytics.prevWeekMinutes;
  const weekDiffLabel =
    analytics.prevWeekMinutes === 0
      ? "7-day rolling window"
      : weekDiff >= 0
        ? `+${formatDuration(weekDiff)} vs prior 7d`
        : `-${formatDuration(Math.abs(weekDiff))} vs prior 7d`;

  return `
    <section class="page-intro">
      <h1>Forest Pomodoro &amp; Time Investment Studio</h1>
      <p>Plant a tree when you start reading or watching a topic. Stay focused until the Pomodoro finishes so your tree blooms in your Forest, and track every hour invested across topics—weekly and monthly.</p>
    </section>

    <div class="forest-grid-top">
      <section class="forest-pod${timer.running ? " is-running" : ""}" id="forest-pod" aria-label="Pomodoro timer">
        <div class="forest-mode-pills" role="group" aria-label="Pomodoro mode">
          <button type="button" class="forest-mode-btn" data-pomo-mode="focus" aria-pressed="${timer.mode === "focus"}">🌱 Focus</button>
          <button type="button" class="forest-mode-btn" data-pomo-mode="short-break" aria-pressed="${timer.mode === "short-break"}">☕ Short Break (5m)</button>
          <button type="button" class="forest-mode-btn" data-pomo-mode="long-break" aria-pressed="${timer.mode === "long-break"}">🌤️ Long Break (15m)</button>
        </div>

        <div class="species-picker" role="group" aria-label="Choose tree species">
          ${Object.values(TREE_SPECIES)
            .map(
              sp =>
                `<button type="button" class="species-btn" data-set-species="${sp.id}" aria-pressed="${prefs.species === sp.id}" ${timer.running ? "disabled" : ""}>${sp.badge} ${escapeHtml(sp.name)}</button>`
            )
            .join("")}
        </div>

        <div class="forest-ring-wrap" id="forest-ring-wrap" style="--tree-pct:${pct}%">
          <div class="forest-ring-inner" id="forest-tree-mount">
            ${renderTreeSvg({ speciesId: prefs.species, stage: stageInfo.index, size: 164 })}
          </div>
        </div>

        <div class="forest-clock" id="forest-clock">${formatClock(timer.remainingSeconds)}</div>
        <p class="forest-stage-caption" id="forest-stage-caption">
          ${escapeHtml(stageInfo.label)} · Cycle ${(timer.cycleCount % 4) + 1} of 4
        </p>

        ${
          timer.mode === "focus"
            ? `<div class="forest-presets" role="group" aria-label="Pomodoro duration">
                 ${POMODORO_PRESETS.map(
                   p =>
                     `<button type="button" class="preset-btn" data-set-pomo-mins="${p.minutes}" aria-pressed="${prefs.focusMinutes === p.minutes}" ${timer.running ? "disabled" : ""}>${escapeHtml(p.label)}</button>`
                 ).join("")}
               </div>`
            : ""
        }

        <div class="forest-topic-picker">
          <select id="forest-topic-select" aria-label="Topic you are studying">
            <option value="">General Study / Review Session</option>
            ${p1Groups}
            ${p2Groups}
          </select>
        </div>

        <div class="forest-actions">
          <button type="button" class="btn-plant" data-action="toggle-timer">
            ${
              timer.running
                ? "⏸ Pause Session"
                : elapsed > 0
                  ? "▶ Resume Growing"
                  : timer.mode === "focus"
                    ? "🌱 Plant Tree (Start)"
                    : "☕ Start Break"
            }
          </button>
          ${
            elapsed > 0 || timer.running
              ? `<button type="button" class="btn-wither" data-action="wither-reset">${timer.mode === "focus" ? "🥀 Give Up" : "↺ Reset Break"}</button>`
              : `<button type="button" class="btn-forest-ghost" data-action="log-25m">+25m Log Offline</button>`
          }
        </div>
      </section>

      <section class="card" aria-label="Active reading companion">
        ${
          activeTopic
            ? `
              <div class="detail-badges">
                <span class="subject-badge">${escapeHtml(activeTopic.subject)}</span>
                <span class="priority ${activeTopic.tier}">${PRIORITY_LABELS[activeTopic.tier]}</span>
                <span class="badge-chip time">Invested: ${formatDuration(analytics.topicStats.get(activeTopic.id)?.total || getRecord(activeTopic.id).minutes)}</span>
              </div>
              <h2 style="margin:4px 0 6px">${escapeHtml(activeTopic.title)}</h2>
              <p class="card-sub">${escapeHtml(activeTopic.summary)}</p>

              <div class="tuf-button-row">
                ${activeLink ? `<a class="direct-open-btn" href="${escapeHtml(activeLink.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(activeLink.buttonText)}</a>` : ""}
                ${activeVids.map(v => `<a class="video-open-btn" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(v.shortLabel)} ↗</a>`).join("")}
                <button type="button" class="button quiz-button" data-open-quiz="${activeTopic.id}">Take Quiz</button>
              </div>

              ${
                activeTuf?.read?.length
                  ? `<div class="tuf-read-box" style="margin-top:8px">
                       <strong>What to Read / Solve on TUF While Your Tree Grows:</strong>
                       <ul>${activeTuf.read.map(r => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
                     </div>`
                  : ""
              }

              <div class="recall" style="margin-top:10px">
                <h3>Self-Test Prompt After This Pomodoro</h3>
                <p style="margin-bottom:0">${escapeHtml(activeTopic.prompt)}</p>
              </div>

              <div style="margin-top:12px">
                <label class="notes-label" for="forest-quick-notes">Session Notes for ${escapeHtml(activeTopic.title)}</label>
                <textarea id="forest-quick-notes" data-notes-for="${activeTopic.id}" rows="3" maxlength="4000" placeholder="Capture formulas, invariants, edge cases, or lecture notes while studying...">${escapeHtml(getRecord(activeTopic.id).notes)}</textarea>
              </div>
            `
            : `
              <h2>Companion Study Desk</h2>
              <p class="card-sub">Choose any topic in the dropdown on the left (or click <strong>🌱 Pomodoro</strong> on any row in the <a href="#topics" style="color:var(--blue);font-weight:600">Syllabus Hub</a>) to pin its direct TakeUForward sheet, YouTube lecture, reading checklist, and notes right beside your growing tree.</p>
              <div class="tier-box" style="background:#f8fafc">
                <h3 style="margin:0 0 6px;font-size:0.95rem">How the Forest Pomodoro Flow Works</h3>
                <ul style="margin:0;padding-left:18px;font-size:0.84rem;color:var(--ink-soft)">
                  <li><strong>Pick your topic &amp; tree species:</strong> 25m for focused recall/problems, 45m–60m for TUF modules or one-shot video lectures, 90m for Phase 2 research papers.</li>
                  <li><strong>Stay focused until 00:00:</strong> Your seed grows from sprout → sapling → lush canopy → full bloom in your weekly &amp; monthly Forest meadow.</li>
                  <li><strong>Every minute counts:</strong> Focused minutes automatically sync to that topic's weekly, monthly, and all-time investment charts below.</li>
                </ul>
              </div>
            `
        }
      </section>
    </div>

    <div class="stats-kpi-grid" aria-label="Study time summary">
      <div class="kpi-card">
        <span>Today (${escapeHtml(analytics.today)})</span>
        <strong>${formatDuration(analytics.todayMinutes)}</strong>
        <small>${analytics.weekSessions.filter(s => s.date === analytics.today && s.status === "planted").length} tree(s) planted today</small>
      </div>
      <div class="kpi-card">
        <span>This Week (Last 7 Days)</span>
        <strong>${formatDuration(analytics.weekMinutes)}</strong>
        <small>${escapeHtml(weekDiffLabel)} · Avg ${formatDuration(Math.round(analytics.weekMinutes / 7))}/day</small>
      </div>
      <div class="kpi-card">
        <span>${escapeHtml(analytics.monthLabel)}</span>
        <strong>${formatDuration(analytics.monthMinutes)}</strong>
        <small>${analytics.activeDaysInMonth} active study day(s) this month</small>
      </div>
      <div class="kpi-card">
        <span>All-Time &amp; Streak</span>
        <strong>${formatDuration(Math.max(totalStudiedMinutes(), analytics.allTimeMinutes))}</strong>
        <small>${analytics.streak} day streak · ${analytics.plantedTotal} healthy tree(s)</small>
      </div>
    </div>

    <section class="card" style="margin-bottom:20px" aria-label="Forest meadow">
      <div class="study-heading">
        <div>
          <h2>🌲 Your Grown Forest (${meadowTrees.filter(s => s.status === "planted").length} healthy${meadowTrees.some(s => s.status === "withered") ? ` · ${meadowTrees.filter(s => s.status === "withered").length} withered` : ""})</h2>
          <p class="card-sub" style="margin:2px 0 0">Every completed Pomodoro plants a permanent tree tagged with the exact topic you studied.</p>
        </div>
        <div class="segmented" role="group" aria-label="Forest meadow period">
          <button type="button" data-meadow-scope="week" aria-pressed="${prefs.meadowScope === "week"}">This Week</button>
          <button type="button" data-meadow-scope="month" aria-pressed="${prefs.meadowScope === "month"}">${escapeHtml(analytics.monthLabel)}</button>
        </div>
      </div>
      ${
        meadowTrees.length
          ? `<div class="meadow-patch">
               ${meadowTrees
                 .map(s => {
                   const tName = s.topicId && TOPIC_MAP.has(s.topicId) ? TOPIC_MAP.get(s.topicId).title : "General Study";
                   const tip = `${s.status === "withered" ? "Withered" : `${s.minutes}m`} · ${tName} (${s.date})`;
                   return `<div class="meadow-tree-tile" title="${escapeHtml(tip)}">
                     ${renderTreeSvg({ speciesId: s.species, stage: 4, withered: s.status === "withered", size: 50 })}
                     <small>${s.status === "withered" ? "Withered" : `${s.minutes}m`}</small>
                   </div>`;
                 })
                 .join("")}
             </div>`
          : `<div class="meadow-patch" style="justify-content:center;align-items:center;text-align:center">
               <p style="margin:0;color:#14532d;font-size:0.88rem;font-weight:600">🌱 Your meadow is ready—complete your first Pomodoro above to plant your first tree here!</p>
             </div>`
      }
    </section>

    <div class="analytics-two-col">
      <section class="card" aria-label="Weekly study chart">
        <h2>Weekly Focus (Last 7 Days)</h2>
        <p class="card-sub">Daily focused time invested over the past 7 days (${formatDuration(analytics.weekMinutes)} total).</p>
        <div class="week-bars">
          ${analytics.weekDays
            .map(d => {
              const heightPct = d.minutes > 0 ? Math.max(8, Math.round((d.minutes / maxWeekDay) * 100)) : 3;
              return `<div class="week-bar-col${d.isToday ? " is-today" : ""}" title="${d.iso}: ${formatDuration(d.minutes)}">
                <span class="week-bar-val">${d.minutes ? formatDuration(d.minutes) : "—"}</span>
                <div class="week-bar-track">
                  <div class="week-bar-fill" style="height:${heightPct}%"></div>
                </div>
                <span class="week-bar-day">${escapeHtml(d.dayShort)} ${d.dayNum}</span>
              </div>`;
            })
            .join("")}
        </div>
      </section>

      <section class="card" aria-label="Monthly calendar heatmap">
        <div class="study-heading" style="margin-bottom:6px">
          <h2>Monthly Consistency · ${escapeHtml(analytics.monthLabel)}</h2>
          <div class="expand-actions">
            <button type="button" class="button button-outline button-sm" data-month-shift="-1" aria-label="Previous month">◀ Prev</button>
            ${prefs.monthOffset !== 0 ? `<button type="button" class="button button-outline button-sm" data-month-shift="reset">Today</button>` : ""}
            <button type="button" class="button button-outline button-sm" data-month-shift="1" aria-label="Next month">Next ▶</button>
          </div>
        </div>
        <p class="card-sub">${formatDuration(analytics.monthMinutes)} invested across ${analytics.activeDaysInMonth} active day(s).</p>
        <div class="month-cal-weekdays">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>
        <div class="month-cal-grid">
          ${Array.from({ length: analytics.firstWeekday }, () => `<div class="cal-cell empty-pad"></div>`).join("")}
          ${analytics.monthDays
            .map(
              c =>
                `<div class="cal-cell lvl-${c.level}${c.isToday ? " is-today" : ""}" title="${c.iso}: ${formatDuration(c.minutes)}">
                   <span>${c.day}</span>
                   ${c.minutes ? `<small>${formatDuration(c.minutes)}</small>` : ""}
                 </div>`
            )
            .join("")}
        </div>
      </section>
    </div>

    <section class="card" aria-label="Time invested by topic">
      <div class="study-heading">
        <div>
          <h2>Time Invested Per Topic</h2>
          <p class="card-sub" style="margin:2px 0 0">See exactly where your weekly, monthly, and total study hours went.</p>
        </div>
        <div class="segmented" role="group" aria-label="Investment breakdown period">
          <button type="button" data-invest-scope="week" aria-pressed="${scopeKey === "week"}">This Week</button>
          <button type="button" data-invest-scope="month" aria-pressed="${scopeKey === "month"}">${escapeHtml(analytics.monthLabel)}</button>
          <button type="button" data-invest-scope="total" aria-pressed="${scopeKey === "total"}">All-Time</button>
        </div>
      </div>

      ${
        rankedTopics.length
          ? `<div class="invest-list">
               ${rankedTopics
                 .map(item => {
                   const val = item[scopeKey];
                   const barPct = Math.max(4, Math.round((val / maxTopicMins) * 100));
                   const isRealTopic = item.id !== "__general__" && TOPIC_MAP.has(item.id);
                   return `<div class="invest-row">
                     <div>
                       ${
                         isRealTopic
                           ? `<button type="button" class="topic-title-button" data-open-topic="${item.id}">${escapeHtml(item.title)}</button>`
                           : `<strong>${escapeHtml(item.title)}</strong>`
                       }
                       <small style="display:block;color:var(--muted);font-size:0.74rem">${escapeHtml(item.subject)}${item.trees ? ` · ${item.trees} 🌲` : ""}</small>
                     </div>
                     <div class="invest-bar-bg"><div class="invest-bar-fill" style="width:${barPct}%"></div></div>
                     <strong style="font-variant-numeric:tabular-nums">${formatDuration(val)}</strong>
                     ${
                       isRealTopic
                         ? `<button type="button" class="pomodoro-chip-btn" data-focus-topic="${item.id}">🌱 Focus</button>`
                         : `<span></span>`
                     }
                   </div>`;
                 })
                 .join("")}
             </div>`
          : `<div class="empty">
               <p style="margin:0">No study minutes logged in this period yet. Start a Pomodoro above or log a study block on any topic!</p>
             </div>`
      }
    </section>
  `;
}

// ============================================================================
// FOREST POMODORO TIMER & SESSION RECORDING ENGINE
// ============================================================================
function formatClock(sec) {
  const safe = Math.max(0, Math.round(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function recordStudyMinutes(topicId, addedMinutes, { sessionId = null, species = store.forestPrefs.species, status = "logged" } = {}) {
  const mins = Math.max(0, Math.round(addedMinutes || 0));
  if (mins <= 0 && status !== "withered" && status !== "planted") return null;

  const validTopicId = topicId && TOPIC_MAP.has(topicId) ? topicId : null;
  if (mins > 0) {
    if (validTopicId) {
      const rec = getRecord(validTopicId);
      store.progress[validTopicId] = { ...rec, minutes: (rec.minutes || 0) + mins };
    } else {
      store.generalMinutes = (store.generalMinutes || 0) + mins;
    }
  }

  let session = sessionId ? store.sessions.find(s => s.id === sessionId) : null;
  if (session) {
    session.minutes += mins;
    session.topicId = validTopicId;
    session.species = species;
    if (status) session.status = status;
  } else {
    session = {
      id: sessionId || `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      ts: Date.now(),
      date: dhakaISODate(),
      topicId: validTopicId,
      minutes: mins,
      species,
      status,
    };
    store.sessions.push(session);
  }
  saveStore();
  return session.id;
}

function flushTimerMinutes(finalStatus = null) {
  if (timer.mode !== "focus") {
    timer.unbankedSeconds = 0;
    return;
  }
  const wholeMinutes = Math.floor(timer.unbankedSeconds / 60);
  if (wholeMinutes > 0 || finalStatus === "planted") {
    timer.unbankedSeconds -= wholeMinutes * 60;
    timer.activeSessionId = recordStudyMinutes(timer.topicId, wholeMinutes, {
      sessionId: timer.activeSessionId,
      species: store.forestPrefs.species,
      status: finalStatus || "active",
    });
  } else if (finalStatus && timer.activeSessionId) {
    const existing = store.sessions.find(s => s.id === timer.activeSessionId);
    if (existing) {
      existing.status = finalStatus;
      saveStore();
    }
  }
}

function setPomodoroMode(mode, customFocusMins = null) {
  if (timer.running) {
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    timer.running = false;
    flushTimerMinutes("logged");
  }
  timer.mode = mode;
  timer.unbankedSeconds = 0;
  timer.activeSessionId = null;

  if (mode === "focus") {
    const mins = customFocusMins || store.forestPrefs.focusMinutes || 25;
    store.forestPrefs.focusMinutes = mins;
    saveStore();
    timer.targetSeconds = mins * 60;
    timer.remainingSeconds = mins * 60;
  } else if (mode === "short-break") {
    timer.targetSeconds = BREAK_PRESETS[0].minutes * 60;
    timer.remainingSeconds = timer.targetSeconds;
  } else {
    timer.targetSeconds = BREAK_PRESETS[1].minutes * 60;
    timer.remainingSeconds = timer.targetSeconds;
  }
  updateTimerUI();
}

function toggleTimer(forceStartTopicId = undefined) {
  if (forceStartTopicId !== undefined) {
    if (timer.running) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
      timer.running = false;
      flushTimerMinutes("logged");
    }
    timer.topicId = forceStartTopicId || null;
    timer.mode = "focus";
    timer.targetSeconds = (store.forestPrefs.focusMinutes || 25) * 60;
    timer.remainingSeconds = timer.targetSeconds;
    timer.unbankedSeconds = 0;
    timer.activeSessionId = null;
    startTimerLoop();
    location.hash = "#focus";
    render();
    const tName = timer.topicId ? TOPIC_MAP.get(timer.topicId)?.title : "General Study";
    showToast(`🌱 Planted ${TREE_SPECIES[store.forestPrefs.species].name} for "${tName}"!`);
    return;
  }

  if (timer.running) {
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    timer.running = false;
    flushTimerMinutes();
    updateTimerUI();
    if (parseRoute().view === "focus" || parseRoute().view === "planner") render();
  } else {
    if (timer.remainingSeconds <= 0) {
      setPomodoroMode(timer.mode);
    }
    startTimerLoop();
    if (parseRoute().view === "focus" || parseRoute().view === "planner") render();
  }
}

function completePomodoroSession() {
  clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.running = false;

  if (timer.mode === "focus") {
    // Credit any final partial minute needed so full Pomodoro duration is banked accurately
    const sessionSoFar = timer.activeSessionId
      ? store.sessions.find(s => s.id === timer.activeSessionId)?.minutes || 0
      : 0;
    const expectedMins = Math.round(timer.targetSeconds / 60);
    const remainderMins = Math.max(0, expectedMins - sessionSoFar);
    timer.unbankedSeconds = 0;
    timer.activeSessionId = recordStudyMinutes(timer.topicId, remainderMins, {
      sessionId: timer.activeSessionId,
      species: store.forestPrefs.species,
      status: "planted",
    });
    timer.activeSessionId = null;
    timer.cycleCount += 1;
    playForestChime();
    const nextBreak = timer.cycleCount % 4 === 0 ? "long-break" : "short-break";
    setPomodoroMode(nextBreak);
    showToast(
      nextBreak === "long-break"
        ? "🌸 4th Pomodoro complete! Tree planted—enjoy a 15m Long Break!"
        : "🌲 Pomodoro complete! Your tree is planted in your Forest—take a 5m break."
    );
  } else {
    playForestChime();
    setPomodoroMode("focus");
    showToast("☀️ Break finished! Ready to plant your next Focus tree.");
  }
  render();
}

function startTimerLoop() {
  clearInterval(timer.intervalId);
  timer.running = true;
  if (timer.mode === "focus" && !timer.activeSessionId) {
    timer.activeSessionId = `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
  updateTimerUI();

  // Timestamp-based ticking: browsers throttle timers in background tabs (you will be reading
  // TUF / watching a lecture in another tab), so we measure real elapsed wall-clock time
  // instead of trusting that setInterval fired exactly once per second.
  timer.lastTickTs = Date.now();
  timer.intervalId = setInterval(tickTimer, 1000);
}

function tickTimer() {
  if (!timer.running) return;
  const now = Date.now();
  const delta = Math.floor((now - timer.lastTickTs) / 1000);
  if (delta < 1) return;
  timer.lastTickTs += delta * 1000;

  const counted = Math.min(delta, timer.remainingSeconds);
  timer.remainingSeconds = Math.max(0, timer.remainingSeconds - delta);
  if (timer.mode === "focus") {
    timer.unbankedSeconds += counted;
    if (timer.unbankedSeconds >= 60) {
      flushTimerMinutes("active");
      const pill = document.querySelector("#total-time-pill");
      if (pill) pill.textContent = `${formatDuration(totalStudiedMinutes())} studied`;
    }
  }
  if (timer.remainingSeconds <= 0) {
    completePomodoroSession();
    return;
  }
  updateTimerUI();
}

// Catch up immediately when you switch back to this tab
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && timer.running) tickTimer();
});

function updateTimerUI() {
  const readout = document.querySelector("#timer-readout");
  const dot = document.querySelector("#timer-dot");
  const toggleBtn = document.querySelector("#timer-toggle-btn");
  const label = document.querySelector("#timer-topic-label");
  const plannerClock = document.querySelector("#planner-clock");
  const forestClock = document.querySelector("#forest-clock");
  const forestRing = document.querySelector("#forest-ring-wrap");
  const forestTreeMount = document.querySelector("#forest-tree-mount");
  const forestCaption = document.querySelector("#forest-stage-caption");
  const forestPod = document.querySelector("#forest-pod");

  const clockStr = formatClock(timer.remainingSeconds);
  if (readout) readout.textContent = clockStr;
  if (plannerClock) plannerClock.textContent = clockStr;
  if (forestClock) forestClock.textContent = clockStr;
  if (dot) dot.classList.toggle("running", timer.running);
  if (forestPod) forestPod.classList.toggle("is-running", timer.running);
  if (toggleBtn) toggleBtn.textContent = timer.running ? "Pause" : "Plant";

  const sp = TREE_SPECIES[store.forestPrefs.species] || TREE_SPECIES.pine;
  if (label) {
    const t = timer.topicId ? TOPIC_MAP.get(timer.topicId) : null;
    label.textContent = t ? `${sp.badge} ${t.title}` : `${sp.badge} ${sp.name} · Ready`;
  }

  if (forestRing && forestTreeMount && forestCaption) {
    const isBreak = timer.mode !== "focus";
    const elapsed = Math.max(0, timer.targetSeconds - timer.remainingSeconds);
    const pct = timer.targetSeconds > 0 ? Math.min(100, Math.round((elapsed / timer.targetSeconds) * 100)) : 0;
    const stage = stageForProgress(pct, isBreak);
    forestRing.style.setProperty("--tree-pct", `${pct}%`);
    const prevStage = forestTreeMount.dataset.stage;
    const nextStageKey = `${sp.id}:${stage.index}`;
    if (prevStage !== nextStageKey) {
      forestTreeMount.dataset.stage = nextStageKey;
      forestTreeMount.innerHTML = renderTreeSvg({ speciesId: sp.id, stage: stage.index, size: 164 });
    }
    forestCaption.textContent = `${stage.label} · Cycle ${(timer.cycleCount % 4) + 1} of 4`;
  }
}

// ============================================================================
// MAIN RENDER & EVENT DELEGATION
// ============================================================================
function render() {
  const { view, track } = parseRoute();
  updateChrome(view, track);

  if (view === "topics") mainEl.innerHTML = renderTopicsView(track);
  else if (view === "planner") mainEl.innerHTML = renderPlannerView();
  else if (view === "focus") mainEl.innerHTML = renderFocusForestView();
  else if (view === "guide") mainEl.innerHTML = renderGuideView();
  else if (view === "review") mainEl.innerHTML = renderReviewView();
  else if (view === "resources") mainEl.innerHTML = renderResourcesView();
}

function showToast(msg) {
  clearTimeout(noticeTimeout);
  noticeEl.textContent = msg;
  noticeEl.hidden = false;
  noticeTimeout = setTimeout(() => {
    noticeEl.hidden = true;
  }, 3400);
}

function toggleMobileNav(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  navShade.hidden = !open;
}

function markTopicStatus(id, newStatus) {
  const prev = getRecord(id);
  const patch = {
    status: newStatus,
    due: newStatus === "learned" ? prev.due || Date.now() + DAY_MS : null,
    step: newStatus === "learned" ? prev.step : 0,
  };
  setRecord(id, patch);
  if (newStatus === "learned" && prev.status !== "learned") {
    showToast("Marked Learned · First recall review scheduled for tomorrow.");
  }
}

function handleReviewOutcome(id, passed) {
  const rec = getRecord(id);
  const nextStep = passed ? Math.min(rec.step + 1, INTERVALS.length - 1) : 0;
  const days = passed ? INTERVALS[nextStep] : 1;
  setRecord(id, {
    status: "learned",
    step: nextStep,
    due: Date.now() + days * DAY_MS,
  });
  showToast(passed ? `Nice recall! Next review in ${days} day(s).` : "Scheduled for a fresh review tomorrow.");
  render();
  if (topicDialog.open && activeModalTopicId === id) {
    renderTopicModalContent(TOPIC_MAP.get(id));
  }
}

// Global Click Handler
document.addEventListener("click", e => {
  const target = e.target;

  // Phase switch
  const phaseTrigger = target.closest("[data-set-phase]");
  if (phaseTrigger) {
    const newPhase = phaseTrigger.dataset.setPhase;
    if (newPhase === "phase1" || newPhase === "phase2") {
      store.activePhase = newPhase;
      saveStore();
      location.hash = "#topics";
      render();
      toggleMobileNav(false);
    }
    return;
  }

  // Pomodoro mode pills
  const modeBtn = target.closest("[data-pomo-mode]");
  if (modeBtn) {
    setPomodoroMode(modeBtn.dataset.pomoMode);
    render();
    return;
  }

  // Tree species selector
  const speciesBtn = target.closest("[data-set-species]");
  if (speciesBtn && !timer.running) {
    const sp = speciesBtn.dataset.setSpecies;
    if (Object.hasOwn(TREE_SPECIES, sp)) {
      store.forestPrefs.species = sp;
      saveStore();
      render();
    }
    return;
  }

  // Pomodoro preset minutes
  const presetBtn = target.closest("[data-set-pomo-mins]");
  if (presetBtn && !timer.running) {
    setPomodoroMode("focus", Number(presetBtn.dataset.setPomoMins));
    render();
    return;
  }

  // Forest meadow scope (week / month)
  const meadowBtn = target.closest("[data-meadow-scope]");
  if (meadowBtn) {
    store.forestPrefs.meadowScope = meadowBtn.dataset.meadowScope === "month" ? "month" : "week";
    saveStore();
    render();
    return;
  }

  // Investment breakdown scope (week / month / total)
  const investBtn = target.closest("[data-invest-scope]");
  if (investBtn) {
    store.forestPrefs.investScope = investBtn.dataset.investScope;
    saveStore();
    render();
    return;
  }

  // Monthly calendar navigation
  const monthBtn = target.closest("[data-month-shift]");
  if (monthBtn) {
    const val = monthBtn.dataset.monthShift;
    store.forestPrefs.monthOffset = val === "reset" ? 0 : store.forestPrefs.monthOffset + Number(val);
    saveStore();
    render();
    return;
  }

  // Open topic details modal
  const openTopicBtn = target.closest("[data-open-topic]");
  if (openTopicBtn) {
    openTopicModal(openTopicBtn.dataset.openTopic);
    return;
  }

  // Open quiz modal
  const openQuizBtn = target.closest("[data-open-quiz]");
  if (openQuizBtn) {
    openQuizModal(openQuizBtn.dataset.openQuiz);
    return;
  }

  // Start focus Pomodoro on specific topic
  const focusBtn = target.closest("[data-focus-topic]");
  if (focusBtn) {
    if (topicDialog.open) topicDialog.close();
    toggleTimer(focusBtn.dataset.focusTopic);
    return;
  }

  // Quick +15m log on specific topic (inside Topic Details)
  const log15TopicBtn = target.closest("[data-log-topic-15m]");
  if (log15TopicBtn) {
    const tid = log15TopicBtn.dataset.logTopic15m;
    recordStudyMinutes(tid, 15, { status: "logged" });
    render();
    if (topicDialog.open && activeModalTopicId === tid) {
      renderTopicModalContent(TOPIC_MAP.get(tid));
    }
    showToast(`Logged +15m on "${TOPIC_MAP.get(tid)?.title}"`);
    return;
  }

  // Pin / prioritize topic in Planly
  const pinBtn = target.closest("[data-pin-topic]");
  if (pinBtn) {
    const tid = pinBtn.dataset.pinTopic;
    const idx = store.plan.pinnedIds.indexOf(tid);
    if (idx >= 0) store.plan.pinnedIds.splice(idx, 1);
    else store.plan.pinnedIds.unshift(tid);
    saveStore();
    if (topicDialog.open && activeModalTopicId === tid) {
      renderTopicModalContent(TOPIC_MAP.get(tid));
    }
    render();
    showToast(idx >= 0 ? "Removed priority pin from sprint plan." : "Pinned to top of your sprint plan!");
    return;
  }

  // Review pass / retry buttons
  const passBtn = target.closest("[data-review-pass]");
  if (passBtn) {
    handleReviewOutcome(passBtn.dataset.reviewPass, true);
    return;
  }
  const retryBtn = target.closest("[data-review-retry]");
  if (retryBtn) {
    handleReviewOutcome(retryBtn.dataset.reviewRetry, false);
    return;
  }

  // Quiz mark learned shortcut
  const quizLearnBtn = target.closest("[data-quiz-mark-learned]");
  if (quizLearnBtn) {
    markTopicStatus(quizLearnBtn.dataset.quizMarkLearned, "learned");
    quizDialog.close();
    render();
    return;
  }

  // Priority tier filter buttons
  const tierBtn = target.closest("[data-tier]");
  if (tierBtn) {
    filters.tier = tierBtn.dataset.tier;
    render();
    return;
  }

  // Subject jump sidebar
  const jumpBtn = target.closest("[data-jump]");
  if (jumpBtn) {
    const idx = jumpBtn.dataset.jump;
    let el = document.querySelector(`#subject-${idx}`);
    if (!el) {
      filters.query = "";
      filters.status = "all";
      filters.tier = "all";
      render();
      el = document.querySelector(`#subject-${idx}`);
    }
    if (el) {
      el.open = true;
      openSubjects.set(el.dataset.subjectKey, true);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  // Sprint selector tabs
  const sprintTab = target.closest("[data-select-sprint]");
  if (sprintTab) {
    store.plan.selectedSprint = Number(sprintTab.dataset.selectSprint) || 0;
    saveStore();
    render();
    return;
  }

  // Named data-action buttons
  const actionEl = target.closest("[data-action]");
  if (actionEl) {
    const act = actionEl.dataset.action;
    if (act === "expand-all" || act === "collapse-all") {
      const shouldOpen = act === "expand-all";
      document.querySelectorAll("details.subject").forEach(d => {
        d.open = shouldOpen;
        if (d.dataset.subjectKey) openSubjects.set(d.dataset.subjectKey, shouldOpen);
      });
    } else if (act === "clear-filters") {
      filters.query = "";
      filters.status = "all";
      filters.tier = "all";
      render();
    } else if (act === "close-topic") {
      topicDialog.close();
    } else if (act === "close-quiz") {
      quizDialog.close();
    } else if (act === "retry-quiz" && quizSession) {
      quizSession.attempt += 1;
      quizSession.submitted = false;
      quizSession.picks = [];
      renderQuizModal();
    } else if (act === "open-plan-modal") {
      openPlanModal();
    } else if (act === "close-plan") {
      planDialog.close();
    } else if (act === "rebalance-plan") {
      rebalancePlanFromToday();
    } else if (act === "toggle-timer") {
      toggleTimer();
    } else if (act === "log-25m") {
      recordStudyMinutes(timer.topicId, 25, {
        species: store.forestPrefs.species,
        status: "planted",
      });
      render();
      showToast("🌲 Planted a 25m offline study tree in your Forest!");
    } else if (act === "wither-reset") {
      if (timer.mode === "focus" && actionEl.dataset.confirmWither !== "yes") {
        actionEl.dataset.confirmWither = "yes";
        actionEl.textContent = "🥀 Confirm Give Up?";
        return;
      }
      clearInterval(timer.intervalId);
      timer.intervalId = null;
      timer.running = false;
      if (timer.mode === "focus") {
        flushTimerMinutes("logged");
        recordStudyMinutes(timer.topicId, 0, {
          species: store.forestPrefs.species,
          status: "withered",
        });
        showToast("Tree withered—take a breath and plant a fresh one when ready.");
      }
      setPomodoroMode(timer.mode);
      render();
    } else if (act === "close-backup") {
      backupDialog.close();
    } else if (act === "export-backup") {
      exportBackup();
    } else if (act === "import-backup") {
      document.querySelector("#backup-file-input").click();
    } else if (act === "reset-all-progress") {
      if (actionEl.dataset.confirmReset === "yes") {
        clearInterval(timer.intervalId);
        timer.intervalId = null;
        timer.running = false;
        localStorage.removeItem(STORAGE_KEY);
        store = loadStore();
        setPomodoroMode("focus", 25);
        actionEl.dataset.confirmReset = "";
        actionEl.textContent = "Reset Local Data";
        backupDialog.close();
        render();
        showToast("All local progress reset to a fresh start.");
      } else {
        actionEl.dataset.confirmReset = "yes";
        actionEl.textContent = "Click Again to Confirm Reset";
      }
    }
    return;
  }

  // Close mobile nav when clicking sidebar links
  if (target.closest(".sidebar a")) {
    toggleMobileNav(false);
  }
});

// Sidebar mini timer button & backup topbar button
document.querySelector("#timer-toggle-btn").addEventListener("click", () => {
  toggleTimer();
});

document.querySelector("#backup-button").addEventListener("click", () => {
  document.querySelector("#backup-status").textContent = "";
  backupDialog.showModal();
});

menuBtn.addEventListener("click", () => {
  toggleMobileNav(!document.body.classList.contains("menu-open"));
});

navShade.addEventListener("click", () => toggleMobileNav(false));

// Close dialogs when clicking backdrop
[topicDialog, quizDialog, planDialog, backupDialog].forEach(dlg => {
  dlg.addEventListener("click", e => {
    if (e.target === dlg) dlg.close();
  });
});

// Change events (checkboxes, status filters, Forest topic picker, modal selects, backup import)
document.addEventListener("change", e => {
  const target = e.target;

  if (target.id === "forest-topic-select") {
    if (timer.running) flushTimerMinutes("logged");
    timer.topicId = target.value || null;
    timer.activeSessionId = null;
    render();
    return;
  }

  if (target.matches("[data-check]")) {
    const id = target.dataset.check;
    markTopicStatus(id, target.checked ? "learned" : "new");
    render();
    return;
  }

  if (target.matches('[data-filter="status"]')) {
    filters.status = target.value;
    const resultsBox = document.querySelector("#topic-results");
    if (resultsBox) resultsBox.innerHTML = renderFilteredSubjectGroups(parseRoute().track);
    return;
  }

  if (target.id === "topic-status-select" && activeModalTopicId) {
    markTopicStatus(activeModalTopicId, target.value);
    render();
    renderTopicModalContent(TOPIC_MAP.get(activeModalTopicId));
    return;
  }

  if (target.id === "backup-file-input" && target.files?.[0]) {
    importBackupFile(target.files[0]);
    target.value = "";
  }
});

// Input events (live search & auto-saving notes in modal or Forest desk)
document.addEventListener("input", e => {
  const target = e.target;
  if (target.id === "topic-search") {
    filters.query = target.value;
    const resultsBox = document.querySelector("#topic-results");
    if (resultsBox) resultsBox.innerHTML = renderFilteredSubjectGroups(parseRoute().track);
    return;
  }
  if (target.id === "topic-notes" && activeModalTopicId) {
    setRecord(activeModalTopicId, { notes: target.value.slice(0, 4000) });
    return;
  }
  if (target.id === "forest-quick-notes" && target.dataset.notesFor) {
    setRecord(target.dataset.notesFor, { notes: target.value.slice(0, 4000) });
  }
});

// Remember manual accordion toggles
document.addEventListener(
  "toggle",
  e => {
    const d = e.target;
    if (d instanceof HTMLDetailsElement && d.dataset.subjectKey) {
      openSubjects.set(d.dataset.subjectKey, d.open);
    }
  },
  true
);

// Form submissions (Quiz & Planly Config)
document.addEventListener("submit", e => {
  if (e.target.id === "quiz-form" && quizSession) {
    e.preventDefault();
    const questions = QUIZ_BANK[quizSession.id];
    const picks = questions.map((_, qIdx) => {
      const checked = e.target.querySelector(`input[name="q-${qIdx}"]:checked`);
      return checked ? Number(checked.value) : -1;
    });
    const score = picks.filter(v => v === 0).length;
    const prevBest = getRecord(quizSession.id).best;
    setRecord(quizSession.id, { best: prevBest === null ? score : Math.max(prevBest, score) });
    quizSession.picks = picks;
    quizSession.submitted = true;
    renderQuizModal();
    render();
    return;
  }

  if (e.target.id === "plan-form") {
    e.preventDefault();
    const fd = new FormData(e.target);
    const alreadyLearned = ALL_TOPICS.filter(t => getRecord(t.id).status === "learned").map(t => t.id);
    store.plan = sanitizePlan({
      ...store.plan,
      target: fd.get("target"),
      scope: fd.get("scope"),
      dailyMinutes: Number(fd.get("dailyMinutes")),
      restDay: Number(fd.get("restDay")),
      startDate: todayISO(),
      completedBeforePlan: alreadyLearned,
      selectedSprint: 0,
    });
    if (String(store.plan.target).startsWith("p2-")) store.activePhase = "phase2";
    else store.activePhase = "phase1";
    saveStore();
    planDialog.close();
    render();
    showToast("Sprint schedule updated!");
  }
});

// Backup Export & Import (Supports v2 Studio backups + v1 legacy CS Study Tracker backups)
function exportBackup() {
  flushTimerMinutes();
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    activePhase: store.activePhase,
    generalMinutes: store.generalMinutes,
    forestPrefs: store.forestPrefs,
    sessions: store.sessions,
    plan: store.plan,
    progress: store.progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `prep-research-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  document.querySelector("#backup-status").textContent = "Backup JSON downloaded.";
}

async function importBackupFile(file) {
  const statusEl = document.querySelector("#backup-status");
  try {
    if (file.size > 2_000_000) throw new Error("Backup file too large.");
    const parsed = JSON.parse(await file.text());
    if (!parsed || (parsed.version !== 1 && parsed.version !== 2)) {
      throw new Error("Unrecognized backup format.");
    }
    const importedProgress = sanitizeProgress(parsed.progress || {});
    store.progress = { ...store.progress, ...importedProgress };
    if (parsed.version === 2) {
      if (parsed.plan) store.plan = sanitizePlan(parsed.plan);
      if (parsed.forestPrefs) store.forestPrefs = sanitizeForestPrefs(parsed.forestPrefs);
      if (Array.isArray(parsed.sessions)) {
        const seenIds = new Set(store.sessions.map(s => s.id));
        for (const s of sanitizeSessions(parsed.sessions)) {
          if (!seenIds.has(s.id)) store.sessions.push(s);
        }
      }
      if (parsed.activePhase === "phase1" || parsed.activePhase === "phase2") {
        store.activePhase = parsed.activePhase;
      }
      if (Number.isFinite(parsed.generalMinutes)) {
        store.generalMinutes = Math.max(store.generalMinutes, Math.round(parsed.generalMinutes));
      }
    }
    saveStore();
    render();
    statusEl.textContent = `Restored ${Object.keys(importedProgress).length} topic record(s) successfully.`;
    showToast("Backup imported successfully!");
  } catch (err) {
    statusEl.textContent = `Import failed: ${err.message || "Invalid JSON file"}`;
  }
}

window.addEventListener("hashchange", render);
render();
