// Forest-Inspired Pomodoro Engine: Multi-stage SVG tree artwork, Web Audio chime,
// and Weekly / Monthly / Per-Topic time-investment analytics (Asia/Dhaka timezone).

export const TREE_SPECIES = {
  pine: {
    id: "pine",
    name: "Alpine Pine",
    badge: "🌲",
    leafMain: "#1f7a4c",
    leafLight: "#34a86c",
    leafDark: "#145334",
    accent: "#f59e0b",
  },
  sakura: {
    id: "sakura",
    name: "Cherry Sakura",
    badge: "🌸",
    leafMain: "#ec4899",
    leafLight: "#f9a8d4",
    leafDark: "#be185d",
    accent: "#fef08a",
  },
  oak: {
    id: "oak",
    name: "Emerald Oak",
    badge: "🌳",
    leafMain: "#2c8c4b",
    leafLight: "#5fd080",
    leafDark: "#1b5e32",
    accent: "#ef4444",
  },
  banyan: {
    id: "banyan",
    name: "Bengal Banyan",
    badge: "🌿",
    leafMain: "#15803d",
    leafLight: "#4ade80",
    leafDark: "#14532d",
    accent: "#fb923c",
  },
  bamboo: {
    id: "bamboo",
    name: "Zen Bamboo",
    badge: "🎍",
    leafMain: "#16a34a",
    leafLight: "#86efac",
    leafDark: "#166534",
    accent: "#fde047",
  },
};

export const POMODORO_PRESETS = [
  { minutes: 25, label: "25m · Classic" },
  { minutes: 45, label: "45m · Deep Study" },
  { minutes: 60, label: "60m · Lecture" },
  { minutes: 90, label: "90m · Research" },
];

export const BREAK_PRESETS = [
  { minutes: 5, label: "5m · Short Break" },
  { minutes: 15, label: "15m · Long Break" },
];

export function stageForProgress(pct, isBreak = false) {
  if (isBreak) {
    return { index: 4, label: "Resting beneath your shade · Recharge your mind" };
  }
  if (pct >= 100) return { index: 4, label: "Full Bloom! Tree planted in your Forest" };
  if (pct >= 75) return { index: 3, label: "Lush Mature Canopy · Almost there!" };
  if (pct >= 45) return { index: 2, label: "Growing Strong · Branches taking shape" };
  if (pct >= 20) return { index: 1, label: "Young Sapling · Stay in the flow" };
  return { index: 0, label: "Seed Sprouting · Keep your focus steady" };
}

// Renders scalable Forest tree SVG (stages 0..4, or withered)
export function renderTreeSvg({ speciesId = "pine", stage = 4, withered = false, size = 180 }) {
  const sp = TREE_SPECIES[speciesId] || TREE_SPECIES.pine;

  if (withered) {
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg is-withered">
      <ellipse cx="80" cy="136" rx="44" ry="11" fill="#475569" opacity="0.45"/>
      <path d="M77 135 L77 82 L58 63 M80 96 L101 74 M80 110 L63 97" stroke="#78716c" stroke-width="6" stroke-linecap="round" fill="none"/>
      <circle cx="56" cy="133" r="3" fill="#a8a29e"/>
      <circle cx="98" cy="135" r="2.5" fill="#a8a29e"/>
    </svg>`;
  }

  // Soil island base
  const ground = `
    <ellipse cx="80" cy="136" rx="48" ry="12" fill="#234d36"/>
    <ellipse cx="80" cy="133" rx="42" ry="9" fill="#2f6b48"/>
  `;

  if (stage === 0) {
    // Stage 0: Sprout
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
      ${ground}
      <ellipse cx="80" cy="133" rx="14" ry="5" fill="#5c4033"/>
      <path d="M80 132 Q80 114 80 106" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M80 112 Q66 102 68 94 Q78 96 80 110 Z" fill="${sp.leafLight}"/>
      <path d="M80 110 Q94 100 92 92 Q82 94 80 108 Z" fill="${sp.leafMain}"/>
    </svg>`;
  }

  if (stage === 1) {
    // Stage 1: Young Sapling
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
      ${ground}
      <path d="M80 133 L80 86" stroke="#7c5338" stroke-width="6" stroke-linecap="round"/>
      <path d="M80 106 L67 95 M80 99 L93 88" stroke="#7c5338" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="80" cy="78" r="18" fill="${sp.leafMain}"/>
      <circle cx="66" cy="90" r="12" fill="${sp.leafDark}"/>
      <circle cx="94" cy="86" r="13" fill="${sp.leafLight}"/>
    </svg>`;
  }

  // Stages 2, 3, 4 per species
  const scale = stage === 2 ? 0.84 : stage === 3 ? 0.94 : 1;
  const blossoms =
    stage === 4
      ? `<circle cx="64" cy="62" r="4" fill="${sp.accent}"/>
         <circle cx="95" cy="58" r="4" fill="${sp.accent}"/>
         <circle cx="80" cy="44" r="4.2" fill="${sp.accent}"/>
         <circle cx="58" cy="84" r="3.6" fill="${sp.accent}"/>
         <circle cx="101" cy="82" r="3.6" fill="${sp.accent}"/>`
      : "";

  if (sp.id === "pine") {
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
      ${ground}
      <g transform="translate(80,134) scale(${scale}) translate(-80,-134)">
        <rect x="74" y="102" width="12" height="32" rx="3" fill="#6b442a"/>
        <polygon points="80,58 40,110 120,110" fill="${sp.leafDark}"/>
        <polygon points="80,40 46,88 114,88" fill="${sp.leafMain}"/>
        <polygon points="80,24 54,66 106,66" fill="${sp.leafLight}"/>
        ${blossoms}
      </g>
    </svg>`;
  }

  if (sp.id === "bamboo") {
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
      ${ground}
      <g transform="translate(80,134) scale(${scale}) translate(-80,-134)">
        <rect x="65" y="42" width="7" height="92" rx="3" fill="${sp.leafDark}"/>
        <rect x="78" y="30" width="8" height="104" rx="3" fill="${sp.leafMain}"/>
        <rect x="92" y="50" width="7" height="84" rx="3" fill="${sp.leafDark}"/>
        <line x1="64" y1="70" x2="73" y2="70" stroke="#bbf7d0" stroke-width="2"/>
        <line x1="77" y1="60" x2="87" y2="60" stroke="#bbf7d0" stroke-width="2"/>
        <line x1="77" y1="92" x2="87" y2="92" stroke="#bbf7d0" stroke-width="2"/>
        <line x1="91" y1="80" x2="100" y2="80" stroke="#bbf7d0" stroke-width="2"/>
        <ellipse cx="55" cy="54" rx="13" ry="5" transform="rotate(-25 55 54)" fill="${sp.leafLight}"/>
        <ellipse cx="106" cy="46" rx="14" ry="5" transform="rotate(24 106 46)" fill="${sp.leafLight}"/>
        <ellipse cx="60" cy="82" rx="12" ry="4.5" transform="rotate(-20 60 82)" fill="${sp.leafMain}"/>
        <ellipse cx="108" cy="74" rx="12" ry="4.5" transform="rotate(22 108 74)" fill="${sp.leafLight}"/>
        ${stage === 4 ? `<circle cx="82" cy="28" r="4.5" fill="${sp.accent}"/>` : ""}
      </g>
    </svg>`;
  }

  if (sp.id === "banyan") {
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
      ${ground}
      <g transform="translate(80,134) scale(${scale}) translate(-80,-134)">
        <path d="M73 134 L75 82 L90 82 L92 134 Z" fill="#6b442a"/>
        <line x1="58" y1="84" x2="58" y2="132" stroke="#7c5338" stroke-width="3" stroke-linecap="round"/>
        <line x1="103" y1="84" x2="103" y2="132" stroke="#7c5338" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="80" cy="68" rx="44" ry="26" fill="${sp.leafDark}"/>
        <ellipse cx="64" cy="64" rx="28" ry="20" fill="${sp.leafMain}"/>
        <ellipse cx="96" cy="62" rx="27" ry="19" fill="${sp.leafLight}"/>
        <ellipse cx="80" cy="50" rx="26" ry="17" fill="${sp.leafLight}"/>
        ${blossoms}
      </g>
    </svg>`;
  }

  // Oak & Sakura rounded lush canopy
  return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true" class="forest-tree-svg">
    ${ground}
    <g transform="translate(80,134) scale(${scale}) translate(-80,-134)">
      <path d="M74 134 L76 82 L84 82 L86 134 Z" fill="#6b442a"/>
      <path d="M80 96 L63 80 M80 92 L97 78" stroke="#6b442a" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="58" cy="74" r="22" fill="${sp.leafDark}"/>
      <circle cx="102" cy="74" r="22" fill="${sp.leafMain}"/>
      <circle cx="80" cy="54" r="27" fill="${sp.leafMain}"/>
      <circle cx="73" cy="48" r="19" fill="${sp.leafLight}"/>
      <circle cx="94" cy="62" r="16" fill="${sp.leafLight}"/>
      ${blossoms}
    </g>
  </svg>`;
}

// Gentle Web Audio API completion chime (zero external audio files needed)
export function playForestChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.78);
    });
  } catch {
    // Ignore autoplay restrictions gracefully
  }
}

// ============================================================================
// WEEKLY, MONTHLY & PER-TOPIC TIME ANALYTICS (Asia/Dhaka)
// ============================================================================
export function dhakaISODate(ts = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Dhaka",
  }).formatToParts(new Date(ts));
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function shiftISO(iso, deltaDays) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 6, 0, 0));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

const shortDayFmt = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  timeZone: "Asia/Dhaka",
});

const monthTitleFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

export function computeForestAnalytics({ sessions = [], topicMap, monthOffset = 0 }) {
  const today = dhakaISODate();
  const validSessions = sessions.filter(s => s && s.minutes > 0 && s.status !== "withered");

  // Map daily totals
  const byDate = new Map();
  for (const s of validSessions) {
    const d = s.date || dhakaISODate(s.ts || Date.now());
    byDate.set(d, (byDate.get(d) || 0) + s.minutes);
  }

  // Current streak (consecutive days up to today or yesterday)
  let streak = 0;
  let probe = byDate.get(today) > 0 ? today : shiftISO(today, -1);
  while ((byDate.get(probe) || 0) > 0) {
    streak += 1;
    probe = shiftISO(probe, -1);
  }

  // Last 7 days (Weekly window ending today)
  const weekDays = [];
  const weekStartISO = shiftISO(today, -6);
  let weekMinutes = 0;
  for (let i = -6; i <= 0; i++) {
    const iso = shiftISO(today, i);
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 6, 0, 0));
    const mins = byDate.get(iso) || 0;
    weekMinutes += mins;
    weekDays.push({
      iso,
      dayShort: shortDayFmt.format(dt),
      dayNum: d,
      minutes: mins,
      isToday: iso === today,
    });
  }

  // Previous 7 days for comparison
  let prevWeekMinutes = 0;
  for (let i = -13; i <= -7; i++) {
    prevWeekMinutes += byDate.get(shiftISO(today, i)) || 0;
  }

  // Selected Month (offset 0 = current month in Asia/Dhaka, -1 = previous month, etc.)
  const [ty, tm] = today.split("-").map(Number);
  const anchorMonth = new Date(Date.UTC(ty, tm - 1 + monthOffset, 1, 6, 0, 0));
  const year = anchorMonth.getUTCFullYear();
  const monthIdx = anchorMonth.getUTCMonth(); // 0..11
  const monthPrefix = `${year}-${String(monthIdx + 1).padStart(2, "0")}`;
  const daysInMonth = new Date(Date.UTC(year, monthIdx + 1, 0)).getUTCDate();
  const firstWeekday = new Date(Date.UTC(year, monthIdx, 1, 6, 0, 0)).getUTCDay(); // 0=Sun..6=Sat

  const monthDays = [];
  let monthMinutes = 0;
  let activeDaysInMonth = 0;
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${monthPrefix}-${String(day).padStart(2, "0")}`;
    const mins = byDate.get(iso) || 0;
    monthMinutes += mins;
    if (mins > 0) activeDaysInMonth += 1;
    monthDays.push({
      day,
      iso,
      minutes: mins,
      isToday: iso === today,
      level: mins === 0 ? 0 : mins < 45 ? 1 : mins < 120 ? 2 : 3,
    });
  }

  // Topic & Subject Breakdown for Weekly vs Selected Month vs All-Time
  const topicStats = new Map();
  const ensure = tid => {
    const key = tid || "__general__";
    if (!topicStats.has(key)) {
      const t = tid ? topicMap.get(tid) : null;
      topicStats.set(key, {
        id: key,
        title: t ? t.title : "General Study Session",
        subject: t ? t.subject : "General",
        today: 0,
        week: 0,
        month: 0,
        total: 0,
        trees: 0,
      });
    }
    return topicStats.get(key);
  };

  let todayMinutes = 0;
  let allTimeMinutes = 0;
  for (const s of validSessions) {
    const d = s.date || dhakaISODate(s.ts || Date.now());
    const entry = ensure(s.topicId && topicMap.has(s.topicId) ? s.topicId : null);
    entry.total += s.minutes;
    allTimeMinutes += s.minutes;
    if (s.status === "planted") entry.trees += 1;
    if (d === today) {
      entry.today += s.minutes;
      todayMinutes += s.minutes;
    }
    if (d >= weekStartISO && d <= today) {
      entry.week += s.minutes;
    }
    if (d.startsWith(monthPrefix)) {
      entry.month += s.minutes;
    }
  }

  const weekSessions = sessions.filter(s => {
    const d = s.date || dhakaISODate(s.ts || Date.now());
    return d >= weekStartISO && d <= today;
  });

  const monthSessions = sessions.filter(s => {
    const d = s.date || dhakaISODate(s.ts || Date.now());
    return d.startsWith(monthPrefix);
  });

  return {
    today,
    todayMinutes,
    weekMinutes,
    prevWeekMinutes,
    monthMinutes,
    allTimeMinutes,
    streak,
    activeDaysInMonth,
    monthLabel: monthTitleFmt.format(anchorMonth),
    monthPrefix,
    firstWeekday,
    weekDays,
    monthDays,
    weekSessions,
    monthSessions,
    plantedTotal: sessions.filter(s => s.status === "planted").length,
    topicStats,
  };
}
