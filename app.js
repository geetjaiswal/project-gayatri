import { schemes } from "./schemes.js";
import { uiText, languageOptions } from "./i18n.js";

// ═══════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════
const appState = {
  lang: "en",
  user: null,       // filled after quiz submission
  ranked: [],       // scored scheme list
  saved: new Set(), // saved scheme ids
  filter: "all",
  sort: "score"
};

// ═══════════════════════════════════════════════════
//  CONSTANTS
// ═══════════════════════════════════════════════════
const STATES_UTS = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  // Union Territories
  "Andaman and Nicobar Islands","Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu & Kashmir",
  "Ladakh","Lakshadweep","Puducherry"
];

// Map full state names → scheme state codes
const STATE_CODE_MAP = {
  "Uttar Pradesh": "UP", "Maharashtra": "MH", "Delhi": "DL",
  "Tamil Nadu": "TN", "Karnataka": "KA", "Gujarat": "GJ",
  "West Bengal": "WB",
  // North Eastern states (used by Ishan Uday)
  "Arunachal Pradesh": "AR", "Assam": "AS", "Manipur": "MN",
  "Meghalaya": "ML", "Mizoram": "MZ", "Nagaland": "NL",
  "Sikkim": "SK", "Tripura": "TR",
  // Everything else maps to "Other" for state-specific schemes
};

const LEVEL_OPTIONS = [
  { value: "class1",   label: "Class 1" },
  { value: "class2",   label: "Class 2" },
  { value: "class3",   label: "Class 3" },
  { value: "class4",   label: "Class 4" },
  { value: "class5",   label: "Class 5" },
  { value: "class6",   label: "Class 6" },
  { value: "class7",   label: "Class 7" },
  { value: "class8",   label: "Class 8" },
  { value: "class9",   label: "Class 9" },
  { value: "class10",  label: "Class 10" },
  { value: "class11",  label: "Class 11" },
  { value: "class12",  label: "Class 12" },
  { value: "12thpass", label: "12th Pass (applying for college)" },
];

// Which scheme.level values each UI level maps to
const LEVEL_SCHEME_MAP = {
  class1:   "school", class2: "school", class3: "school",
  class4:   "school", class5: "school", class6: "school",
  class7:   "school", class8: "school", class9: "school",
  class10:  "school", class11: "school", class12: "school",
  "12thpass": "ug"
};

// Which marks field is primary for scoring
function getPrimaryMarks(user) {
  const lvl = user.level;
  if (lvl === "12thpass")  return user.marks12 || user.marks10 || 0;
  if (["class11","class12"].includes(lvl)) return user.marks10 || 0;
  if (lvl === "class10")   return user.marks10 || 0;
  return user.marks10 || 0; // class1–9: marks not strictly required
}

// ═══════════════════════════════════════════════════
//  BOOTSTRAP
// ═══════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  populateLanguageSelect();
  populateStateSelect();
  populateLevelSelect();
  setupIncomePrefix();
  setupMarksValidation();
  setupProgressTracker();
  setupFormSubmit();
  setupDashboardEvents();
  loadFromUrl();
  applyLanguage();
});

// ═══════════════════════════════════════════════════
//  POPULATE SELECTS
// ═══════════════════════════════════════════════════
function populateLanguageSelect() {
  const sel = document.getElementById("language");
  sel.innerHTML = languageOptions.map(
    o => `<option value="${o.code}">${o.label}</option>`
  ).join("");
  sel.addEventListener("change", e => {
    appState.lang = e.target.value;
    applyLanguage();
  });
}

function populateStateSelect() {
  const sel = document.getElementById("field-state");
  sel.innerHTML = `<option value="">Select your state…</option>` +
    STATES_UTS.map(s => `<option value="${s}">${s}</option>`).join("");
}

function populateLevelSelect() {
  const sel = document.getElementById("field-level");
  sel.innerHTML = `<option value="">Select education level…</option>` +
    LEVEL_OPTIONS.map(o => `<option value="${o.value}">${o.label}</option>`).join("");

  sel.addEventListener("change", () => updateMarksHints());
}

// ═══════════════════════════════════════════════════
//  MARKS HINTS (conditional UX, no hiding)
// ═══════════════════════════════════════════════════
function updateMarksHints() {
  const lvl = document.getElementById("field-level").value;
  const h10 = document.getElementById("hint-marks10");
  const h12 = document.getElementById("hint-marks12");

  if (!lvl) { h10.textContent = ""; h12.textContent = ""; return; }

  if (["class1","class2","class3","class4","class5",
       "class6","class7","class8"].includes(lvl)) {
    h10.textContent = "Not required for your class — leave blank if not applicable";
    h10.className = "field-hint";
    h12.textContent = "Not required for your class — leave blank if not applicable";
    h12.className = "field-hint";
  } else if (["class9","class10"].includes(lvl)) {
    h10.textContent = "✓ Used for eligibility checks";
    h10.className = "field-hint ok";
    h12.textContent = "Leave blank if not yet completed";
    h12.className = "field-hint";
  } else if (["class11","class12"].includes(lvl)) {
    h10.textContent = "✓ Primary marks for eligibility";
    h10.className = "field-hint ok";
    h12.textContent = "Leave blank if not yet completed";
    h12.className = "field-hint";
  } else if (lvl === "12thpass") {
    h10.textContent = "Used as fallback if Class 12 not entered";
    h10.className = "field-hint";
    h12.textContent = "✓ Primary marks for college scholarships";
    h12.className = "field-hint ok";
  }
}

// ═══════════════════════════════════════════════════
//  INCOME — ₹ prefix visual
// ═══════════════════════════════════════════════════
function setupIncomePrefix() {
  const inp = document.getElementById("field-income");
  inp.classList.add("has-prefix");
}

// ═══════════════════════════════════════════════════
//  MARKS VALIDATION (0–100 only)
// ═══════════════════════════════════════════════════
function setupMarksValidation() {
  ["field-marks10", "field-marks12"].forEach(id => {
    const inp = document.getElementById(id);
    inp.addEventListener("input", () => {
      let v = parseFloat(inp.value);
      if (inp.value !== "" && (isNaN(v) || v < 0 || v > 100)) {
        inp.classList.add("error");
      } else {
        inp.classList.remove("error");
      }
    });
  });
}

// ═══════════════════════════════════════════════════
//  PROGRESS BAR (counts filled fields)
// ═══════════════════════════════════════════════════
function setupProgressTracker() {
  const tracked = ["field-name","field-state","field-level","field-board",
                   "field-marks10","field-marks12","field-category",
                   "field-gender","field-minority","field-income"];
  const update = () => {
    const filled = tracked.filter(id => {
      const el = document.getElementById(id);
      return el && el.value && el.value.trim() !== "" && el.value !== "0";
    }).length;
    const pct = Math.round((filled / tracked.length) * 100);
    document.getElementById("progressBar").style.width = pct + "%";
  };
  tracked.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", update);
    if (el) el.addEventListener("change", update);
  });
}

// ═══════════════════════════════════════════════════
//  FORM SUBMIT
// ═══════════════════════════════════════════════════
function setupFormSubmit() {
  document.getElementById("quizForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!validateForm()) return;
    runEvaluation();
  });
}

function validateForm() {
  let ok = true;

  const state = document.getElementById("field-state").value;
  if (!state) { highlight("field-state"); ok = false; }

  const level = document.getElementById("field-level").value;
  if (!level) { highlight("field-level"); ok = false; }

  ["field-marks10","field-marks12"].forEach(id => {
    const inp = document.getElementById(id);
    if (inp.value !== "") {
      const v = parseFloat(inp.value);
      if (isNaN(v) || v < 0 || v > 100) {
        inp.classList.add("error"); ok = false;
      }
    }
  });

  return ok;
}

function highlight(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("error");
  el.focus();
  el.addEventListener("change", () => el.classList.remove("error"), { once: true });
}

// ═══════════════════════════════════════════════════
//  MAIN EVALUATION
// ═══════════════════════════════════════════════════
function runEvaluation() {
  const btn = document.getElementById("findBtn");
  const btnText = document.getElementById("findBtnText");
  btn.disabled = true;
  btnText.innerHTML = `<span class="loading-spinner"></span> Checking…`;

  setTimeout(() => {
    appState.user = collectUser();
    appState.ranked = rankSchemes(appState.user);
    saveToUrl();
    renderDashboard();
    showScreen("dashboard");
    btn.disabled = false;
    btnText.textContent = "Find My Scholarships →";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 350);
}

function collectUser() {
  const g = id => document.getElementById(id)?.value ?? "";
  const disability = document.querySelector('input[name="disability"]:checked')?.value === "yes";
  const minority = g("field-minority");

  return {
    name:       g("field-name").trim() || "Student",
    state:      g("field-state"),
    stateCode:  STATE_CODE_MAP[g("field-state")] || "Other",
    level:      g("field-level"),
    schemeLevel: LEVEL_SCHEME_MAP[g("field-level")] || "school",
    board:      g("field-board"),
    marks10:    parseFloat(g("field-marks10")) || 0,
    marks12:    parseFloat(g("field-marks12")) || 0,
    category:   g("field-category"),
    gender:     g("field-gender"),
    minority:   minority !== "none",
    minorityCommunity: minority,
    income:     parseInt(g("field-income")) || 0,
    disability
  };
}

// ═══════════════════════════════════════════════════
//  SCORING ENGINE
// ═══════════════════════════════════════════════════
function rankSchemes(user) {
  const primaryMarks = getPrimaryMarks(user);

  return schemes.map(scheme => {
    let score = 0;
    let eligible = true;
    const reasons = [];
    const blocks  = [];

    // ── State match (20pts)
    const stateOk = scheme.states.includes("all") ||
                    scheme.states.includes(user.stateCode);
    if (stateOk) {
      score += 20;
      if (!scheme.states.includes("all")) reasons.push(`Available in ${user.state}`);
      else reasons.push("Available across India");
    } else {
      eligible = false;
      blocks.push(`Only for specific states`);
    }

    // ── Education level (25pts)
    const levelOk = scheme.level.includes(user.schemeLevel);
    if (levelOk) { score += 25; reasons.push(`Matches your education level`); }
    else { eligible = false; blocks.push("Education level doesn't match"); }

    // ── Income (20pts)
    if (user.income > 0 && user.income <= scheme.maxIncome) {
      score += 20; reasons.push(`Income within ₹${(scheme.maxIncome/100000).toFixed(0)}L limit`);
    } else if (user.income === 0) {
      score += 10; // partial — income not entered
    } else {
      eligible = false; blocks.push(`Income exceeds ₹${(scheme.maxIncome/100000).toFixed(0)}L limit`);
    }

    // ── Category (15pts)
    if (scheme.categories.includes(user.category)) {
      score += 15; reasons.push(`Your category (${user.category}) is eligible`);
    }
    // not a blocker — just doesn't add points

    // ── Marks (10pts)
    if (primaryMarks >= scheme.minMarks) {
      score += 10; reasons.push(`Marks above ${scheme.minMarks}% minimum`);
    } else if (primaryMarks === 0 &&
      ["class1","class2","class3","class4","class5","class6","class7","class8"]
        .includes(user.level)) {
      score += 8; // young students, marks not required
    } else {
      eligible = false; blocks.push(`Marks below ${scheme.minMarks}% requirement`);
    }

    // ── Gender (5pts)
    if (scheme.gender === "any" || scheme.gender === user.gender) {
      score += 5; if (scheme.gender !== "any") reasons.push("Gender criteria met");
    } else {
      eligible = false; blocks.push(`This scheme is for ${scheme.gender} students only`);
    }

    // ── Minority (5pts)
    if (scheme.minorityOnly) {
      if (user.minority) { score += 5; reasons.push("Minority community criteria met"); }
      else { eligible = false; blocks.push("For minority community students only"); }
    }

    // ── Disability
    if (scheme.requiresDisability) {
      if (user.disability) { score += 5; reasons.push("Disability certificate criteria met"); }
      else { eligible = false; blocks.push("Requires disability certificate"); }
    }

    const pct = Math.round(Math.min(score, 100));
    const tier = eligible && pct >= 80 ? "high"
               : eligible && pct >= 55 ? "medium"
               : "low";

    return { scheme, score: pct, tier, eligible, reasons, blocks };
  })
  .filter(r => r.score >= 20)
  .sort((a, b) => b.score - a.score);
}

// ═══════════════════════════════════════════════════
//  RENDER DASHBOARD
// ═══════════════════════════════════════════════════
function renderDashboard() {
  const { user, ranked } = appState;
  const t = getText();
  const eligibleCount = ranked.filter(r => r.eligible).length;

  // ── Greeting
  const isReturn = !!getUrlParam("name");
  document.getElementById("dashGreeting").innerHTML = isReturn
    ? `Welcome back 👋 <span class="name-hl">${esc(user.name)}</span>, we found <span class="count-hl">${eligibleCount} scholarships</span> for you`
    : `Hi 👋 <span class="name-hl">${esc(user.name)}</span> — you qualify for <span class="count-hl">${eligibleCount} scholarship${eligibleCount !== 1 ? "s" : ""}</span>`;

  // ── Profile pill tags
  const lvlLabel = LEVEL_OPTIONS.find(o => o.value === user.level)?.label || user.level;
  document.getElementById("dashProfilePill").innerHTML = [
    user.state, lvlLabel, user.category,
    user.income > 0 ? `₹${(user.income/100000).toFixed(1)}L income` : null
  ].filter(Boolean).map(t => `<span class="profile-tag">${esc(t)}</span>`).join("");

  // ── Sidebar profile
  renderProfileSummary(user, lvlLabel);
  renderCompleteness(user);

  // ── Summary bar
  const closingSoon = ranked.filter(r => {
    const d = getDaysUntil(r.scheme.deadline);
    return d !== null && d <= 30;
  }).length;
  document.getElementById("resultsSummaryBar").innerHTML = `
    <div class="summary-stat fade-up fade-up-1">
      <strong>${eligibleCount}</strong>
      <span>Eligible schemes</span>
    </div>
    <div class="summary-stat fade-up fade-up-2">
      <strong>${ranked.length}</strong>
      <span>Total matches</span>
    </div>
    <div class="summary-stat fade-up fade-up-3">
      <strong>${closingSoon}</strong>
      <span>Closing in 30 days</span>
    </div>
    <button class="share-btn-dash" id="shareDashBtn">🔗 Share results</button>
  `;
  document.getElementById("shareDashBtn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      document.getElementById("shareDashBtn").textContent = "✓ Link copied!";
      setTimeout(() => {
        const el = document.getElementById("shareDashBtn");
        if (el) el.textContent = "🔗 Share results";
      }, 2000);
    });
  });

  renderAllSections();
  renderEstimator(user, ranked);
  renderGuide(ranked);
}

function renderProfileSummary(user, lvlLabel) {
  const rows = [
    { k: "State", v: user.state },
    { k: "Level", v: lvlLabel },
    { k: "Category", v: user.category },
    { k: "Gender", v: capitalise(user.gender) },
    { k: "Income", v: user.income > 0 ? `₹${user.income.toLocaleString("en-IN")}` : "Not entered" },
    { k: "Class 10", v: user.marks10 > 0 ? user.marks10 + "%" : "—" },
    { k: "Class 12", v: user.marks12 > 0 ? user.marks12 + "%" : "—" },
  ];
  document.getElementById("profileSummary").innerHTML =
    rows.map(r => `
      <div class="profile-row">
        <span class="pkey">${esc(r.k)}</span>
        <span class="pval">${esc(r.v)}</span>
      </div>`).join("");
}

function renderCompleteness(user) {
  const fields = ["name","state","level","marks10","marks12","category","gender","income"];
  const filled = fields.filter(k => {
    const v = user[k];
    return v !== null && v !== undefined && v !== "" && v !== 0;
  }).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById("completenessFill").style.width = pct + "%";
  document.getElementById("completenessValue").textContent = pct + "%";
}

// ═══════════════════════════════════════════════════
//  SECTION RENDERING
// ═══════════════════════════════════════════════════
function renderAllSections() {
  const { ranked, filter, sort, saved } = appState;

  // Apply filter
  let pool = [...ranked];
  if (filter === "eligible") pool = pool.filter(r => r.eligible);
  if (filter === "closing")  pool = pool.filter(r => { const d = getDaysUntil(r.scheme.deadline); return d !== null && d <= 30; });
  if (filter === "saved")    pool = pool.filter(r => saved.has(r.scheme.id));

  // Apply sort
  if (sort === "amount")   pool.sort((a,b) => b.scheme.amountMax - a.scheme.amountMax);
  if (sort === "deadline") pool.sort((a,b) => (getDaysUntil(a.scheme.deadline)||999) - (getDaysUntil(b.scheme.deadline)||999));

  // Sections
  const recommended = pool.filter(r => r.eligible && r.score >= 70).slice(0,5);
  const closing      = pool.filter(r => { const d = getDaysUntil(r.scheme.deadline); return d !== null && d <= 45; }).slice(0,5);
  const savedList    = pool.filter(r => saved.has(r.scheme.id));

  renderSection("recommended", recommended, "No highly-matched schemes found yet.");
  renderSection("closing",     closing,     "No schemes closing soon.");
  renderSection("all",         pool,        "No schemes match your current filters.");
  renderSection("saved",       savedList,   "You haven't saved any schemes yet.");

  // Update guide selector
  const guideSelect = document.getElementById("guideSchemeSelect");
  guideSelect.innerHTML = ranked.slice(0,10)
    .map(r => `<option value="${r.scheme.id}">${esc(r.scheme.name)}</option>`).join("");
}

function renderSection(key, items, emptyMsg) {
  const el = document.getElementById(`cards-${key}`);
  const section = document.getElementById(`section-${key}`);
  if (!el || !section) return;

  if (!items.length) {
    el.innerHTML = `<div class="empty-state"><span class="emoji">🔍</span>${esc(emptyMsg)}</div>`;
    return;
  }

  el.innerHTML = items.map((r, i) => buildCard(r, i)).join("");

  // Bind card buttons
  el.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", e => {
      const action = btn.dataset.action;
      const id     = btn.dataset.id;
      if (action === "save")   toggleSave(id);
      if (action === "guide") {
        document.getElementById("guideSchemeSelect").value = id;
        renderGuide(appState.ranked);
        document.getElementById("guideSteps")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function buildCard(result, index) {
  const { scheme, score, tier, eligible, reasons, blocks } = result;
  const { saved } = appState;
  const isSaved = saved.has(scheme.id);
  const days = getDaysUntil(scheme.deadline);

  const deadlineHtml = days === null
    ? `<span class="card-deadline">📅 ${esc(scheme.deadline)}</span>`
    : days <= 14
      ? `<span class="card-deadline urgent">🔴 ${days} days left — ${esc(scheme.deadline)}</span>`
      : days <= 45
        ? `<span class="card-deadline soon">🟡 ${days} days left — ${esc(scheme.deadline)}</span>`
        : `<span class="card-deadline">📅 ${days} days left</span>`;

  const whyHtml = reasons.slice(0, 4).map(r =>
    `<div class="why-item"><span class="tick">✔</span>${esc(r)}</div>`
  ).join("");

  const blocksHtml = !eligible && blocks.length
    ? blocks.slice(0,2).map(b =>
        `<div class="why-item"><span style="color:var(--red)">✖</span>${esc(b)}</div>`
      ).join("")
    : "";

  const tags = [];
  if (!scheme.states.includes("all")) tags.push(`<span class="tag tag-blue">${esc(scheme.states.join(", "))}</span>`);
  tags.push(`<span class="tag tag-green">${esc(scheme.categories.join(" / "))}</span>`);
  if (scheme.minorityOnly) tags.push(`<span class="tag tag-amber">Minority</span>`);
  if (scheme.requiresDisability) tags.push(`<span class="tag tag-amber">Disability cert.</span>`);
  if (scheme.gender !== "any") tags.push(`<span class="tag tag-blue">${capitalise(scheme.gender)} only</span>`);

  return `
  <article class="scheme-card ${tier} fade-up" style="animation-delay:${index * 0.04}s" role="article">
    <div class="card-top">
      <h3 class="card-name">${esc(scheme.name)}</h3>
      <div class="card-match">
        <div class="match-ring ${tier}" title="${score}% match">${score}%</div>
        <div class="match-label">Match</div>
      </div>
    </div>

    <div class="card-amount">
      ₹${scheme.amountMin.toLocaleString("en-IN")}–${scheme.amountMax.toLocaleString("en-IN")}
      <span>/ year</span>
    </div>

    <div class="card-tags">${tags.join("")}</div>

    <div class="card-why">
      <strong>Why you qualify</strong>
      <div class="why-list">
        ${whyHtml}
        ${blocksHtml}
      </div>
    </div>

    <div class="card-actions">
      ${deadlineHtml}
      <button class="btn-card btn-card-outline" data-action="guide" data-id="${scheme.id}">How to apply</button>
      <a href="${esc(scheme.source)}" target="_blank" rel="noreferrer" class="btn-card btn-card-primary">Apply Now ↗</a>
      <button class="btn-card btn-card-save ${isSaved ? "saved" : ""}"
              data-action="save" data-id="${scheme.id}"
              aria-label="${isSaved ? "Unsave" : "Save"} ${esc(scheme.name)}">
        ${isSaved ? "🔖 Saved" : "🔖 Save"}
      </button>
    </div>
  </article>`;
}

// ═══════════════════════════════════════════════════
//  SAVE / BOOKMARK
// ═══════════════════════════════════════════════════
function toggleSave(id) {
  if (appState.saved.has(id)) appState.saved.delete(id);
  else appState.saved.add(id);
  renderAllSections();
}

// ═══════════════════════════════════════════════════
//  ESTIMATOR
// ═══════════════════════════════════════════════════
function renderEstimator(user, ranked) {
  const root = document.getElementById("estimatorPanel");
  if (!ranked.length) {
    root.innerHTML = `<p style="color:var(--ink-lt);font-size:14px">Complete the quiz to see your estimate.</p>`;
    return;
  }
  const isUG = user.schemeLevel === "ug";
  const tuition = isUG ? 90000 : 25000;
  const living  = isUG ? 65000 : 15000;
  const base    = tuition + living;
  const top3    = ranked.slice(0,3);
  const aidMin  = top3.reduce((s,r) => s + r.scheme.amountMin, 0);
  const aidMax  = top3.reduce((s,r) => s + r.scheme.amountMax, 0);
  const netMin  = Math.max(0, base - aidMax);
  const netMax  = Math.max(0, base - aidMin);
  const years   = isUG ? 4 : 2;

  root.innerHTML = `
    <div class="est-item fade-up fade-up-1">
      <div class="est-label">Likely Annual Aid</div>
      <div class="est-value highlight">₹${fmt(aidMin)}–${fmt(aidMax)}</div>
    </div>
    <div class="est-item fade-up fade-up-2">
      <div class="est-label">Est. Annual Net Cost</div>
      <div class="est-value">₹${fmt(netMin)}–${fmt(netMax)}</div>
    </div>
    <div class="est-item fade-up fade-up-3">
      <div class="est-label">Est. Total (${years} yrs)</div>
      <div class="est-value">₹${fmt(netMin*years)}–${fmt(netMax*years)}</div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════
//  APPLICATION GUIDE
// ═══════════════════════════════════════════════════
function renderGuide(ranked) {
  const root = document.getElementById("guideSteps");
  const selId = document.getElementById("guideSchemeSelect").value;
  if (!ranked.length || !root) return;

  const result = ranked.find(r => r.scheme.id === selId) || ranked[0];
  const scheme = result.scheme;
  const localized = getSchemeLocale(scheme);

  root.innerHTML = `
    <h3>${esc(localized.name)}</h3>
    <p>📄 Required Documents</p>
    <ul>${localized.docs.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    <p>📝 Application Steps</p>
    <ol>${localized.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
    <p style="margin-top:14px">
      <a href="${esc(scheme.source)}" target="_blank" rel="noreferrer"
         class="btn-card btn-card-primary">Apply on official portal ↗</a>
    </p>
  `;
}

// ═══════════════════════════════════════════════════
//  DASHBOARD EVENTS
// ═══════════════════════════════════════════════════
function setupDashboardEvents() {
  document.getElementById("editQuizBtn")?.addEventListener("click", () => {
    showScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("filterSelect")?.addEventListener("change", e => {
    appState.filter = e.target.value;
    renderAllSections();
  });

  document.getElementById("sortSelect")?.addEventListener("change", e => {
    appState.sort = e.target.value;
    renderAllSections();
  });

  document.getElementById("guideSchemeSelect")?.addEventListener("change", () => {
    renderGuide(appState.ranked);
  });

  document.getElementById("backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ═══════════════════════════════════════════════════
//  SCREEN SWITCHER
// ═══════════════════════════════════════════════════
function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
    s.hidden = true;
  });
  const target = document.getElementById(`screen-${name}`);
  if (target) { target.classList.add("active"); target.hidden = false; }
}

// ═══════════════════════════════════════════════════
//  i18n
// ═══════════════════════════════════════════════════
function getText() { return uiText[appState.lang] || uiText.en; }

function applyLanguage() {
  const t = getText();
  const el = id => document.getElementById(id);
  const set = (id, val) => { if (el(id)) el(id).textContent = val; };

  set("label-name",       t.fields?.name     || "Your Name");
  set("label-state",      t.fields?.state    || "State / Union Territory");
  set("label-level",      t.fields?.level    || "Education Level");
  set("label-board",      t.fields?.board    || "Education Board");
  set("label-marks10",    t.fields?.marks10  || "Class 10 Percentage");
  set("label-marks12",    t.fields?.marks12  || "Class 12 Percentage");
  set("label-category",   t.fields?.category || "Social Category");
  set("label-gender",     t.fields?.gender   || "Gender");
  set("label-minority",   t.fields?.minority || "Minority Community");
  set("label-income",     t.fields?.income   || "Annual Household Income");
  set("label-disability", t.fields?.disability || "Do you have a disability certificate?");
  set("heroHeading",      t.heroHeading  || "Find scholarships you actually qualify for");
  set("heroSub",          t.heroSub      || "Answer 8 quick questions. We match you with central & state schemes instantly.");
  if (el("findBtnText")) el("findBtnText").textContent = t.findBtn || "Find My Scholarships →";
}

// ═══════════════════════════════════════════════════
//  URL STATE
// ═══════════════════════════════════════════════════
function saveToUrl() {
  const u = appState.user;
  if (!u) return;
  const p = new URLSearchParams({
    lang: appState.lang,
    name: u.name, state: u.state, level: u.level,
    board: u.board, marks10: u.marks10, marks12: u.marks12,
    category: u.category, gender: u.gender,
    minority: u.minorityCommunity, income: u.income,
    disability: u.disability ? "yes" : "no"
  });
  window.history.replaceState(null, "", `?${p.toString()}`);
}

function loadFromUrl() {
  const p = new URLSearchParams(window.location.search);
  if (!p.get("level")) return; // no saved state

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== null && val !== "null") el.value = val;
  };

  if (p.get("lang") && uiText[p.get("lang")]) {
    appState.lang = p.get("lang");
    document.getElementById("language").value = p.get("lang");
  }

  set("field-name",     p.get("name"));
  set("field-state",    p.get("state"));
  set("field-level",    p.get("level"));
  set("field-board",    p.get("board"));
  set("field-marks10",  p.get("marks10"));
  set("field-marks12",  p.get("marks12"));
  set("field-category", p.get("category"));
  set("field-gender",   p.get("gender"));
  set("field-minority", p.get("minority"));
  set("field-income",   p.get("income"));

  if (p.get("disability") === "yes") {
    const yes = document.querySelector('input[name="disability"][value="yes"]');
    if (yes) yes.checked = true;
  }

  updateMarksHints();
}

function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ═══════════════════════════════════════════════════
//  SCHEME LOCALISATION
// ═══════════════════════════════════════════════════
function getSchemeLocale(scheme) {
  const lang = appState.lang;
  if (lang === "en" || !scheme.translations?.[lang]) {
    return { name: scheme.name, docs: scheme.docs, steps: scheme.steps };
  }
  const tr = scheme.translations[lang];
  return {
    name: tr.name   || scheme.name,
    docs: tr.docs   || scheme.docs,
    steps: tr.steps || scheme.steps
  };
}

// ═══════════════════════════════════════════════════
//  DEADLINE HELPERS
// ═══════════════════════════════════════════════════
function getDaysUntil(deadline) {
  const months = {
    jan:0,january:0, feb:1,february:1, mar:2,march:2,
    apr:3,april:3,   may:4,            jun:5,june:5,
    jul:6,july:6,    aug:7,august:7,   sep:8,september:8,
    oct:9,october:9, nov:10,november:10, dec:11,december:11
  };
  const parts = (deadline || "").trim().split(/\s+/);
  if (parts.length !== 2) return null;
  let day, month;
  if (!isNaN(parts[0])) { day = +parts[0]; month = months[parts[1].toLowerCase()]; }
  else if (!isNaN(parts[1])) { day = +parts[1]; month = months[parts[0].toLowerCase()]; }
  if (!day || month === undefined) return null;
  const now = new Date();
  let target = new Date(now.getFullYear(), month, day);
  if (target < now) target = new Date(now.getFullYear() + 1, month, day);
  return Math.ceil((target - now) / 86400000);
}

// ═══════════════════════════════════════════════════
//  UTILITIES
// ═══════════════════════════════════════════════════
function esc(str) {
  return String(str ?? "")
    .replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function fmt(n) { return Math.round(n).toLocaleString("en-IN"); }
function capitalise(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
