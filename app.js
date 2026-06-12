import { schemes, schemesMetadata } from "./schemes.js";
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

const DATA_REVIEW_DATE = schemesMetadata.reviewedOn || "11 June 2026";
const SCHEME_AUDIT = validateSchemeData(schemes);
if (SCHEME_AUDIT.issueCount) {
  console.warn("Scheme data issues detected:", SCHEME_AUDIT.issues);
}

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
  "Jammu & Kashmir": "JK", "Ladakh": "LA",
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
  { value: "12thpass", label: "Completed Class 12 / College" },
  { value: "diploma",  label: "Diploma" },
  { value: "iti",      label: "ITI" },
  { value: "ug",       label: "Undergraduate" },
  { value: "pg",       label: "Postgraduate" },
  { value: "mphil",    label: "MPhil" },
  { value: "phd",      label: "PhD" },
];
const LEVEL_SCHEME_MAP = {
  class1:   "school", class2: "school", class3: "school",
  class4:   "school", class5: "school", class6: "school",
  class7:   "school", class8: "school", class9: "school",
  class10:  "school", class11: "school", class12: "school",
  "12thpass": "ug",
  diploma: "diploma",
  iti: "iti",
  ug: "ug",
  pg: "pg",
  mphil: "mphil",
  phd: "phd",
};
function getPrimaryMarks(user) {
  const lvl = user.level;
  if (["ug", "pg", "mphil", "phd", "diploma", "iti", "12thpass"].includes(lvl)) {
    return user.degreeMarks || user.marks12 || user.marks10 || 0;
  }
  if (["class11", "class12"].includes(lvl)) return user.marks12 || user.marks10 || 0;
  if (lvl === "class10") return user.marks10 || 0;
  return user.marks10 || 0;
}
document.addEventListener("DOMContentLoaded", () => {
  populateLanguageSelect();
  populateStateSelect();
  populateLevelSelect();
  setupIncomePrefix();
  setupMarksValidation();
  setupProgressTracker();
  setupFormSubmit();
  setupDashboardEvents();
  setupModal();
  document.getElementById("startQuizBtn")?.addEventListener("click", () => {
    showScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  loadFromUrl();
  applyLanguage();
  // Auto-run if URL has a saved profile (e.g. from a shared link)
  if (appState._autoRun) {
    appState._autoRun = false;
    // Small delay so DOM is fully ready
    setTimeout(() => runEvaluation(), 50);
  } else if (!navigator.onLine) {
    showScreen("offline");
  } else {
    showScreen("welcome");
  }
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
  const inp10 = document.getElementById("field-marks10");
  const inp12 = document.getElementById("field-marks12");

  // Disable marks entry for class 1–9 — they don't have board exam marks yet
  const noMarksLevels = ["class1","class2","class3","class4","class5","class6","class7","class8","class9"];
  const lockMarks = noMarksLevels.includes(lvl);
  if (inp10) {
    inp10.disabled = lockMarks;
    inp10.classList.toggle("field-disabled", lockMarks);
    if (lockMarks) { inp10.value = ""; inp10.classList.remove("error"); }
  }
  if (inp12) {
    inp12.disabled = lockMarks;
    inp12.classList.toggle("field-disabled", lockMarks);
    if (lockMarks) { inp12.value = ""; inp12.classList.remove("error"); }
  }

  if (!lvl) { h10.textContent = ""; h12.textContent = ""; return; }

  const tH = getText();
  if (["class1","class2","class3","class4","class5",
       "class6","class7","class8","class9"].includes(lvl)) {
    h10.textContent = tH.hintsNotRequired || "Not required for your class — leave blank if not applicable";
    h10.className = "field-hint";
    h12.textContent = tH.hintsNotRequired || "Not required for your class — leave blank if not applicable";
    h12.className = "field-hint";
  } else if (["class10"].includes(lvl)) {
    h10.textContent = tH.hintsClass10Primary || "✓ Used for eligibility checks";
    h10.className = "field-hint ok";
    h12.textContent = tH.hintsClass12Leave || "Leave blank if not yet completed";
    h12.className = "field-hint";
  } else if (["class11","class12"].includes(lvl)) {
    h10.textContent = tH.hintsClass10Primary2 || "✓ Primary marks for eligibility";
    h10.className = "field-hint ok";
    h12.textContent = tH.hintsClass12Leave || "Leave blank if not yet completed";
    h12.className = "field-hint";
  } else if (lvl === "12thpass") {
    h10.textContent = tH.hintsClass10Fallback || "Used as fallback if Class 12 not entered";
    h10.className = "field-hint";
    h12.textContent = tH.hintsClass12Primary || "✓ Primary marks for college scholarships";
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
  ["field-marks10", "field-marks12", "field-degreeMarks"].forEach(id => {
    const inp = document.getElementById(id);
    if (!inp) return;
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
function setupProgressTracker() {
  const tracked = ["field-name", "field-state", "field-level", "field-board",
                   "field-marks10", "field-marks12", "field-degreeMarks",
                   "field-age", "field-stream", "field-category",
                   "field-gender", "field-minority", "field-income"];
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
   renderDashboard(appState.user, appState.ranked);
    showScreen("dashboard");
    btn.disabled = false;
    btnText.textContent = "Find My Scholarships →";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 350);
}

function collectUser() {
  const g = id => document.getElementById(id)?.value ?? "";
  const disability = document.querySelector('input[name="disability"]:checked')?.value === "yes";
  const age = parseInt(document.getElementById('field-age')?.value) || 0;
  const abroad = document.querySelector('input[name="abroad"]:checked')?.value === "yes";
  const technicalInstitute = document.querySelector('input[name="technical"]:checked')?.value === "yes";
  const firstGeneration = document.querySelector('input[name="firstgen"]:checked')?.value === "yes";
  const singleGirlChild = document.querySelector('input[name="singlegirl"]:checked')?.value === "yes";
  const orphan = document.querySelector('input[name="orphan"]:checked')?.value === "yes";
  const minority = g("field-minority");
  const parentOccupation = g("field-parentocc");
  const sportsQuota = g("field-sports");
  const stream = g("field-stream");
  const degreeMarks = parseFloat(g("field-degreeMarks")) || 0;

  return {
    name:       g("field-name").trim() || "Student",
    state:      g("field-state"),
    stateCode:  STATE_CODE_MAP[g("field-state")] || "Other",
    level:      g("field-level"),
    schemeLevel: LEVEL_SCHEME_MAP[g("field-level")] || "school",
    board:      g("field-board"),
    marks10:    parseFloat(g("field-marks10")) || 0,
    marks12:    parseFloat(g("field-marks12")) || 0,
    degreeMarks,
    age,
    stream,
    category:   g("field-category"),
    gender:     g("field-gender"),
    minority:   minority !== "none",
    minorityCommunity: minority,
    income:     parseInt(g("field-income")) || 0,
    disability,
    abroad,
    firstGeneration,
    singleGirlChild,
    orphan,
    parentOccupation,
    sportsQuota,
    technicalInstitute,
  };
}
function rankSchemes(user) {
  const primaryMarks = getPrimaryMarks(user);
  const higherEdMarks = user.degreeMarks || user.marks12 || user.marks10 || 0;

  return schemes.map(scheme => {
    let score = 0;
    let eligible = true;
    const reasons = [];
    const blocks  = [];
    const warnings = [];

    const tR = getText();

    // State match (20pts)
    const stateOk = scheme.states.includes("all") ||
                    scheme.states.includes(user.stateCode);
    if (stateOk) {
      score += 20;
      if (!scheme.states.includes("all"))
        reasons.push(`${tR.reasonStateMatch || "Available in"} ${user.state}`);
      else
        reasons.push(tR.reasonStateAll || "Available across India");
    } else {
      eligible = false;
      blocks.push(tR.blockStateOnly || "Only for specific states");
    }

    // Education level (25pts)
    const levelOk = scheme.level.includes(user.schemeLevel);
    if (levelOk) { score += 25; reasons.push(tR.reasonLevelMatch || "Matches your education level"); }
    else { eligible = false; blocks.push(tR.blockLevelMismatch || "Education level doesn't match"); }

    // Income (20pts)
    const hasIncomeCap = Number.isFinite(scheme.maxIncome) && scheme.maxIncome > 0;
    if (hasIncomeCap) {
      const limitL = (scheme.maxIncome / 100000).toFixed(0);
      if (user.income > 0 && user.income <= scheme.maxIncome) {
        score += 20;
        reasons.push(`${tR.reasonIncomeOk || "Income within"} ?${limitL}L ${tR.reasonIncomeLimit || "limit"}`);
      } else if (user.income === 0) {
        score += 10;
        warnings.push(tR.reasonIncomeNeed || "Enter income for better accuracy");
      } else {
        eligible = false;
        blocks.push(`${tR.blockIncomeExceeds || "Income exceeds"} ?${limitL}L ${tR.blockIncomeLimit || "limit"}`);
      }
    } else {
      score += 10;
      reasons.push(tR.reasonIncomeNoCap || "No income cap stated");
    }

    // Category (15pts)
    if (scheme.categories.includes(user.category)) {
      score += 15;
      reasons.push(`${tR.reasonCategoryOk || "Your category"} (${user.category}) ${tR.reasonCategoryEligible || "is eligible"}`);
    }

    // Stream (subject fit)
    if (scheme.eligibleStreams && scheme.eligibleStreams.length) {
      if (user.stream && scheme.eligibleStreams.includes(user.stream)) {
        score += 8;
        reasons.push(`${tR.reasonStreamOk || "Stream matches"} ${user.stream}`);
      } else {
        eligible = false;
        blocks.push(tR.blockStreamMismatch || "Your stream does not match this scheme");
      }
    }

    // Marks (10pts)
    if (primaryMarks >= scheme.minMarks) {
      score += 10;
      reasons.push(`${tR.reasonMarksOk || "Marks above"} ${scheme.minMarks}% ${tR.reasonMarksMin || "minimum"}`);
    } else if (primaryMarks === 0 &&
      ["class1", "class2", "class3", "class4", "class5", "class6", "class7", "class8"].includes(user.level)) {
      score += 8;
    } else if (scheme.minMarks > 0) {
      eligible = false;
      blocks.push(`${tR.blockMarksBelow || "Marks below"} ${scheme.minMarks}% ${tR.blockMarksReq || "requirement"}`);
    }

    if (scheme.minDegreeMarks > 0) {
      if (higherEdMarks >= scheme.minDegreeMarks) {
        score += 10;
        reasons.push(`${tR.reasonDegreeOk || "Latest marks above"} ${scheme.minDegreeMarks}%`);
      } else if (higherEdMarks === 0) {
        warnings.push(tR.reasonDegreeNeed || "Enter your latest degree percentage for better matching");
      } else {
        eligible = false;
        blocks.push(`${tR.blockDegreeBelow || "Latest marks below"} ${scheme.minDegreeMarks}% requirement`);
      }
    }

    // Gender (5pts)
    if (scheme.gender === "any" || scheme.gender === user.gender) {
      score += 5;
      if (scheme.gender !== "any") reasons.push(tR.reasonGenderOk || "Gender criteria met");
    } else {
      eligible = false;
      blocks.push(`${tR.blockGenderOnly || "This scheme is for"} ${scheme.gender} ${tR.blockGenderStudents || "students only"}`);
    }

    // Minority (5pts)
    if (scheme.minorityOnly) {
      if (user.minority) { score += 5; reasons.push(tR.reasonMinorityOk || "Minority community criteria met"); }
      else { eligible = false; blocks.push(tR.blockMinorityOnly || "For minority community students only"); }
    }

    // Disability
    if (scheme.requiresDisability) {
      if (user.disability) { score += 5; reasons.push(tR.reasonDisabilityOk || "Disability certificate criteria met"); }
      else { eligible = false; blocks.push(tR.blockDisabilityReq || "Requires disability certificate"); }
    }

    if (scheme.firstGeneration) {
      if (user.firstGeneration) { score += 5; reasons.push(tR.reasonFirstGenOk || "First-generation criterion met"); }
      else { eligible = false; blocks.push(tR.blockFirstGenOnly || "For first-generation college students only"); }
    }

    if (scheme.singleGirlChild) {
      if (user.singleGirlChild) { score += 5; reasons.push(tR.reasonSingleGirlOk || "Single girl child criterion met"); }
      else { eligible = false; blocks.push(tR.blockSingleGirlOnly || "For single girl child students only"); }
    }

    if (scheme.orphan) {
      if (user.orphan) { score += 5; reasons.push(tR.reasonOrphanOk || "Orphan / single-parent criterion met"); }
      else { eligible = false; blocks.push(tR.blockOrphanOnly || "For orphan / eligible single-parent students only"); }
    }

    if (scheme.parentOccupation && scheme.parentOccupation.length) {
      if (scheme.parentOccupation.includes(user.parentOccupation)) {
        score += 5;
        reasons.push(tR.reasonParentOccOk || "Family background criterion met");
      } else {
        eligible = false;
        blocks.push(tR.blockParentOccOnly || "Family occupation does not match");
      }
    }

    if (scheme.sportsQuota && scheme.sportsQuota.length) {
      if (scheme.sportsQuota.includes(user.sportsQuota)) {
        score += 5;
        reasons.push(tR.reasonSportsOk || "Sports / NCC / Scouts criterion met");
      } else {
        eligible = false;
        blocks.push(tR.blockSportsOnly || "Sports / NCC / Scouts criterion does not match");
      }
    }

    if (scheme.requiresTechnicalInstitute) {
      if (user.technicalInstitute) {
        score += 5;
        reasons.push(tR.reasonTechOk || "Technical institute criterion met");
      } else {
        eligible = false;
        blocks.push(tR.blockTechOnly || "Requires an AICTE-approved technical institute");
      }
    }

    if (scheme.abroad) {
      if (user.abroad) {
        score += 5;
        reasons.push(tR.reasonAbroadOk || "Overseas study criterion met");
      } else {
        eligible = false;
        blocks.push(tR.blockAbroadOnly || "For overseas study only");
      }
    }

    if (scheme.specialEligibility) warnings.push(scheme.specialEligibility);
    if (scheme.ageLimit && user.age && user.age > scheme.ageLimit) {
      eligible = false;
      blocks.push(`Age limit: ${scheme.ageLimit} years`);
    } else if (scheme.ageLimit) {
      warnings.push(`Age limit: ${scheme.ageLimit} years`);
    }
    if (scheme.institutes && scheme.institutes.length > 0) {
      warnings.push(`Only at select institutes (e.g., ${scheme.institutes.slice(0, 3).join(', ')}${scheme.institutes.length > 3 ? '...' : ''})`);
    }
    if (scheme.note) warnings.push(scheme.note);

    const pct = Math.round(Math.min(score, 100));
    const tier = eligible && pct >= 80 ? "high"
               : eligible && pct >= 55 ? "medium"
               : "low";

    return { scheme, score: pct, tier, eligible, reasons, blocks, warnings };
  })
  .filter(r => r.score >= 20)
  .sort((a, b) => b.score - a.score);
}
function renderDashboard(user, ranked) {
  // ── Greeting
  const isReturn = !!getUrlParam("name");
  const tG = getText();
  const eligibleCount = ranked.filter(r => r.eligible).length;
  const schWord = eligibleCount === 1
    ? (tG.greetingScholarship || "scholarship")
    : (tG.greetingScholarships || "scholarships");
  document.getElementById("dashGreeting").innerHTML = isReturn
    ? `${esc(tG.greetingReturn || "Welcome back 👋")} <span class="name-hl">${esc(user.name)}</span>, <span class="count-hl">${eligibleCount} ${esc(schWord)}</span>`
    : `${esc(tG.greetingNew || "Hi 👋")} <span class="name-hl">${esc(user.name)}</span> — ${esc(tG.greetingQualify || "you qualify for")} <span class="count-hl">${eligibleCount} ${esc(schWord)}</span>`;

  // ── Profile pill tags
  const lvlLabel = LEVEL_OPTIONS.find(o => o.value === user.level)?.label || user.level;
  document.getElementById("dashProfilePill").innerHTML = [
    user.state, lvlLabel, user.category,
    user.income > 0 ? `₹${(user.income/100000).toFixed(1)}L income` : null
  ].filter(Boolean).map(t => `<span class="profile-tag">${esc(t)}</span>`).join("");

  // ── Sidebar profile
  renderProfileSummary(user, lvlLabel);
  renderCompleteness(user);

  // ── Social proof nudge
  const socialEl = document.getElementById("socialProof");
  if (socialEl) {
    const t2 = getText();
    socialEl.textContent = t2.socialProof || "🎓 2.4 lakh students applied. You've got this.";
  }

  // ── Summary bar
  const closingSoon = ranked.filter(r => {
    const d = getDaysUntil(r.scheme.deadline);
    return d !== null && d <= 30;
  }).length;
  const tSum = getText();
  const summaryBarEl = document.getElementById("resultsSummaryBar");
  if (summaryBarEl) summaryBarEl.innerHTML = `
    <div class="summary-trust fade-up fade-up-0">
      <strong>Reviewed ${esc(DATA_REVIEW_DATE)}</strong>
      <span>${esc(`${SCHEME_AUDIT.total} schemes · ${SCHEME_AUDIT.officialCount} official source links · ${schemesMetadata.sourcePolicy}`)}</span>
    </div>
    <div class="summary-stat fade-up fade-up-1">
      <strong>${eligibleCount}</strong>
      <span>${esc(tSum.summaryEligible || "Eligible schemes")}</span>
    </div>
    <div class="summary-stat fade-up fade-up-2">
      <strong>${ranked.length}</strong>
      <span>${esc(tSum.summaryTotal || "Total matches")}</span>
    </div>
    <div class="summary-stat fade-up fade-up-3">
      <strong>${closingSoon}</strong>
      <span>${esc(tSum.summaryClosing || "Closing in 30 days")}</span>
    </div>
    <button class="share-btn-dash" id="shareDashBtn">${esc(tSum.shareResultsBtn || "🔗 Share results")}</button>
  `;
  const emptyState = document.getElementById("dashboard-empty-state");
  if (emptyState) {
    emptyState.hidden = eligibleCount > 0;
  }
  document.getElementById("shareDashBtn")?.addEventListener("click", () => {
    const tS = getText();
    navigator.clipboard.writeText(window.location.href).then(() => {
      const el = document.getElementById("shareDashBtn");
      if (el) el.textContent = tS.linkCopiedBtn || "✓ Link copied!";
      setTimeout(() => {
        const el2 = document.getElementById("shareDashBtn");
        if (el2) el2.textContent = tS.shareResultsBtn || "🔗 Share results";
      }, 2000);
    });
  });

  renderAllSections();
  showEstimatorIfEligible();
  renderEstimator(user, ranked);
  renderGuide(ranked);
  renderTracker(ranked);
}

function renderProfileSummary(user, lvlLabel) {
  const tP = getText();
  const rows = [
    { k: tP.profileState    || "State",    v: user.state },
    { k: tP.profileLevel    || "Level",    v: lvlLabel },
    { k: tP.profileCategory || "Category", v: user.category },
    { k: tP.profileGender   || "Gender",   v: capitalise(user.gender) },
    { k: tP.profileAge      || "Age",      v: user.age ? String(user.age) : (tP.profileNotEntered || "Not entered") },
    { k: tP.profileStream   || "Stream",   v: user.stream || (tP.profileNotEntered || "Not entered") },
    { k: tP.profileIncome   || "Income",   v: user.income > 0 ? `?${user.income.toLocaleString("en-IN")}` : (tP.profileNotEntered || "Not entered") },
    { k: tP.profileMarks10  || "Class 10", v: user.marks10 > 0 ? user.marks10 + "%" : "?" },
    { k: tP.profileMarks12  || "Class 12", v: user.marks12 > 0 ? user.marks12 + "%" : "?" },
    { k: tP.profileDegree   || "Latest marks", v: user.degreeMarks > 0 ? user.degreeMarks + "%" : "?" },
  ];
  document.getElementById("profileSummary").innerHTML =
    rows.map(r => `
      <div class="profile-row">
        <span class="pkey">${esc(r.k)}</span>
        <span class="pval">${esc(r.v)}</span>
      </div>`).join("");
}

function renderCompleteness(user) {
  const fields = ["name", "state", "level", "marks10", "marks12", "degreeMarks", "category", "gender", "age", "stream", "income"];
  const filled = fields.filter(k => {
    const v = user[k];
    return v !== null && v !== undefined && v !== "" && v !== 0;
  }).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById("completenessFill").style.width = pct + "%";
  document.getElementById("completenessValue").textContent = pct + "%";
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
  const t = getText();
  const recommended = pool.filter(r => r.eligible && r.score >= 70).slice(0,5);
  const closing      = pool.filter(r => { const d = getDaysUntil(r.scheme.deadline); return d !== null && d <= 45; }).slice(0,5);
  const savedList    = pool.filter(r => saved.has(r.scheme.id));

  renderSection("recommended", recommended, t.noRecommended || "No highly-matched schemes found yet.");
  renderSection("closing",     closing,     t.noClosing     || "No schemes closing soon.");
  renderSection("all",         pool,        t.noAll         || "No schemes match your current filters.");
  renderSection("saved",       savedList,   t.noSaved       || "You haven't saved any schemes yet.");

  // Update guide selector
  const guideSelect = document.getElementById("guideSchemeSelect");
  guideSelect.innerHTML = ranked.slice(0,10)
    .map(r => `<option value="${r.scheme.id}">${esc(r.scheme.name)}</option>`).join("");
}

function getTrackerStore() {
  try {
    return JSON.parse(localStorage.getItem("applicationTracker") || "{}") || {};
  } catch {
    return {};
  }
}

function setTrackerStore(store) {
  localStorage.setItem("applicationTracker", JSON.stringify(store));
}

function updateTrackerEntry(schemeId, patch) {
  const store = getTrackerStore();
  store[schemeId] = {
    status: "not_started",
    note: "",
    updatedAt: new Date().toISOString(),
    ...store[schemeId],
    ...patch
  };
  setTrackerStore(store);
}

function removeTrackerEntry(schemeId) {
  const store = getTrackerStore();
  delete store[schemeId];
  setTrackerStore(store);
}

function renderTracker(ranked = appState.ranked) {
  const root = document.getElementById("trackerList");
  if (!root) return;

  const store = getTrackerStore();
  const trackedIds = Object.keys(store);
  const sourceItems = ranked.filter(r => trackedIds.includes(r.scheme.id));
  const t = getText();

  if (!sourceItems.length) {
    root.innerHTML = `
      <div class="tracker-empty">
        <strong>${esc(t.trackerEmpty || "No applications tracked yet.")}</strong>
      </div>`;
    return;
  }

  root.innerHTML = sourceItems.map(r => {
    const entry = store[r.scheme.id] || {};
    const statusLabelMap = {
      not_started: t.trackerStatusNotStarted || "Not started",
      applied: t.trackerStatusApplied || "Applied",
      pending: t.trackerStatusPending || "Verification pending",
      approved: t.trackerStatusApproved || "Approved",
      rejected: t.trackerStatusRejected || "Rejected",
    };
    const updatedLabel = entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString("en-IN") : "";
    return `
      <article class="tracker-card" data-scheme-id="${esc(r.scheme.id)}">
        <div class="tracker-card-top">
          <div>
            <div class="tracker-title">${esc(r.scheme.name)}</div>
            <div class="tracker-meta">${esc(r.scheme.source)}${updatedLabel ? ` · Updated ${esc(updatedLabel)}` : ""}</div>
          </div>
          <button class="tracker-remove" data-track-action="remove" data-id="${esc(r.scheme.id)}">Remove</button>
        </div>
        <div class="tracker-form">
          <div class="tracker-row">
            <label for="tracker-status-${esc(r.scheme.id)}">${esc(t.trackerStatus || "Status")}</label>
            <select id="tracker-status-${esc(r.scheme.id)}" data-track-action="status" data-id="${esc(r.scheme.id)}">
              ${Object.entries(statusLabelMap).map(([value, label]) => `<option value="${value}" ${entry.status === value ? "selected" : ""}>${esc(label)}</option>`).join("")}
            </select>
          </div>
          <div class="tracker-row">
            <label for="tracker-note-${esc(r.scheme.id)}">${esc(t.trackerNote || "Note")}</label>
            <textarea id="tracker-note-${esc(r.scheme.id)}" class="tracker-note" data-track-action="note" data-id="${esc(r.scheme.id)}" placeholder="Add a reminder, deadline, or document note...">${esc(entry.note || "")}</textarea>
          </div>
        </div>
      </article>
    `;
  }).join("");

  root.querySelectorAll("[data-track-action]").forEach(el => {
    const action = el.dataset.trackAction;
    const id = el.dataset.id;
    if (action === "status") {
      el.addEventListener("change", e => {
        updateTrackerEntry(id, { status: e.target.value });
      });
    }
    if (action === "note") {
      el.addEventListener("input", e => {
        updateTrackerEntry(id, { note: e.target.value });
      });
    }
    if (action === "remove") {
      el.addEventListener("click", () => {
        removeTrackerEntry(id);
        renderTracker(ranked);
      });
    }
  });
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
      if (action === "save")  toggleSave(id);
      if (action === "apply") { launchConfetti(btn); openNspModal(id); }
      if (action === "track") {
        updateTrackerEntry(id, { status: "applied" });
        showScreen("tracker");
        renderTracker(appState.ranked);
      }
      if (action === "guide") {
        document.getElementById("guideSchemeSelect").value = id;
        renderGuide(appState.ranked);
        document.getElementById("guideSteps")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function buildCard(result, index) {
 const { scheme, score, tier, eligible, reasons, blocks, warnings } = result;
  const { saved } = appState;
  const isSaved = saved.has(scheme.id);
  const days = getDaysUntil(scheme.deadline);

  const deadlineHtml = days === null
    ? `<span class="card-deadline">📅 ${esc(scheme.deadline)}</span>`
    : days <= 14
      ? `<span class="card-deadline urgent"><span class="days-num">${days}</span> <span class="days-label">days left</span> — ${esc(scheme.deadline)}</span>`
      : days <= 45
        ? `<span class="card-deadline soon"><span class="days-num">${days}</span> <span class="days-label">days left</span> — ${esc(scheme.deadline)}</span>`
        : `<span class="card-deadline safe"><span class="days-num">${days}</span> <span class="days-label">days left</span> — ${esc(scheme.deadline)}</span>`;

  const whyHtml = reasons.slice(0, 4).map(r =>
    `<div class="why-item"><span class="tick">✔</span>${esc(r)}</div>`
  ).join("");

  const blocksHtml = !eligible && blocks.length
    ? blocks.slice(0,2).map(b =>
        `<div class="why-item"><span style="color:var(--red)">✖</span>${esc(b)}</div>`
      ).join("")
    : "";

  const tags = [];
  const sourceHost = getSourceHost(scheme.source);
  if (!scheme.states.includes("all")) tags.push(`<span class="tag tag-blue">${esc(scheme.states.join(", "))}</span>`);
  tags.push(`<span class="tag tag-green">${esc(scheme.categories.join(" / "))}</span>`);
  if (scheme.minorityOnly) tags.push(`<span class="tag tag-amber">Minority</span>`);
  if (scheme.requiresDisability) tags.push(`<span class="tag tag-amber">Disability cert.</span>`);
  if (scheme.gender !== "any") tags.push(`<span class="tag tag-blue">${capitalise(scheme.gender)} only</span>`);
  if (scheme.abroad) tags.push(`<span class="tag tag-purple">🌍 Overseas</span>`);
  if (scheme.stipendMonthly) tags.push(`<span class="tag tag-blue">Monthly stipend</span>`);
  if (scheme.singleGirlChild) tags.push(`<span class="tag tag-amber">Single girl child</span>`);
  if (scheme.firstGeneration) tags.push(`<span class="tag tag-amber">First-gen</span>`);
  if (scheme.orphan) tags.push(`<span class="tag tag-amber">Orphan</span>`);
  if (scheme.requiresTechnicalInstitute) tags.push(`<span class="tag tag-blue">Technical institute</span>`);
  if (scheme.parentOccupation && scheme.parentOccupation.length) tags.push(`<span class="tag tag-green">Family background</span>`);
  if (scheme.eligibleStreams && scheme.eligibleStreams.length) tags.push(`<span class="tag tag-purple">${esc(scheme.eligibleStreams[0])} stream</span>`);
  if (scheme.specialEligibility) tags.push(`<span class="tag tag-amber">⚠️ Special criteria</span>`);

  return `
  <article class="scheme-card ${tier} fade-up" style="animation-delay:${index * 0.04}s" role="article">
    <div class="card-top">
  <h3 class="card-name">${esc(scheme.name)}</h3>
  <button class="aunty-speaker" onclick="event.stopPropagation(); auntySpeak(this)" aria-label="Listen to scholarship name">🔊</button>
  <div class="card-match">
    <div class="match-ring ${tier}" title="${score}% match">${score}%</div>
    <div class="match-label">Match</div>
  </div>
    </div>
    ${scheme.specialEligibility ? `<p class="card-special">📋 ${esc(scheme.specialEligibility)}</p>` : ''}
    ${warnings && warnings.length ? `<div class="card-warnings">${warnings.map(w => `<span class="card-warning-item">⚠️ ${esc(w)}</span>`).join('')}</div>` : ''}
    ${scheme.note ? `<p class="card-note">📝 ${esc(scheme.note)}</p>` : ''}
    ${sourceHost ? `<p class="card-source">Official source: <a href="${esc(scheme.source)}" target="_blank" rel="noreferrer">${esc(sourceHost)}</a></p>` : ''}
    <div class="card-tags">${tags.join("")}</div>

    <div class="card-amount">
      ₹${scheme.amountMin.toLocaleString("en-IN")}–${scheme.amountMax.toLocaleString("en-IN")}
      <span>/ year</span>
    </div>

    <div class="card-tags">${tags.join("")}</div>

    <div class="card-why">
      <strong>${esc(getText().whyQualify || "Why you qualify")}</strong>
      <div class="why-list">
        ${whyHtml}
        ${blocksHtml}
      </div>
    </div>

    <div class="card-actions">
      ${deadlineHtml}
     <button class="btn-card btn-card-outline" data-action="guide" data-id="${scheme.id}" onclick="openNSPGuide()">${esc(getText().howToApply || "How to apply")}</button>
   <button class="btn-card btn-card-primary" data-action="apply" data-id="${scheme.id}" onclick="openNSPGuide()">${esc(getText().applyNow || "Apply Now ↗")}</button>
      <button class="btn-card btn-card-outline" data-action="track" data-id="${scheme.id}">${esc(getText().trackerAdd || "Track application")}</button>
      <button class="btn-card btn-card-save ${isSaved ? "saved" : ""}"
              data-action="save" data-id="${scheme.id}"
              aria-label="${isSaved ? "Unsave" : "Save"} ${esc(scheme.name)}">
        ${isSaved ? esc(getText().savedScheme || "🔖 Saved") : esc(getText().saveScheme || "🔖 Save")}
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

  const tE = getText();
  root.innerHTML = `
    <div class="est-item fade-up fade-up-1">
      <div class="est-label">${esc(tE.estAidLabel || "Likely Annual Aid")}</div>
      <div class="est-value highlight">₹${fmt(aidMin)}–${fmt(aidMax)}</div>
    </div>
    <div class="est-item fade-up fade-up-2">
      <div class="est-label">${esc(tE.estAnnualLabel || "Est. Annual Net Cost")}</div>
      <div class="est-value">₹${fmt(netMin)}–${fmt(netMax)}</div>
    </div>
    <div class="est-item fade-up fade-up-3">
      <div class="est-label">${esc(tE.estTotalLabel || "Est. Total")} (${years} ${esc(tE.estYrs || "yrs")})</div>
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

  const tGd = getText();
  root.innerHTML = `
    <h3>${esc(localized.name)}</h3>
    <p>${esc(tGd.guideDocsLabel || "📄 Required Documents")}</p>
    <ul>${localized.docs.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    <p>${esc(tGd.guideStepsLabel || "📝 Application Steps")}</p>
    <ol>${localized.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
    <p style="margin-top:14px">
      <a href="${esc(scheme.source)}" target="_blank" rel="noreferrer"
         class="btn-card btn-card-primary">${esc(tGd.guideApplyBtn || "Apply on official portal ↗")}</a>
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
  if (name === 'folder') loadDocs();  // ← THIS IS THE ONLY NEW LINE
  if (name === 'tracker') renderTracker(appState.ranked);
}
window.showScreen = showScreen;
// ═══════════════════════════════════════════════════
//  i18n
// ═══════════════════════════════════════════════════
function getText() { return uiText[appState.lang] || uiText.en; }

function applyLanguage() {
  const t = getText();
  const el = id => document.getElementById(id);
const set = (id, val) => { 
  const elem = el(id);
  if (!elem) return;
  if (elem.children.length === 0) elem.innerHTML = val;
};
  const f = t.fields || {};

  // ── Quiz labels
  set("label-name",       f.name       || "Your Name");
  set("label-state",      f.state      || "State / Union Territory");
  set("label-level",      f.level      || "Education Level");
  set("label-board",      f.board      || "Education Board");
  set("label-marks10",    f.marks10    || "Class 10 Percentage");
  set("label-marks12",    f.marks12    || "Class 12 Percentage");
  set("label-category",   f.category   || "Social Category");
  set("label-gender",     f.gender     || "Gender");
  set("label-minority",   f.minority   || "Minority Community");
  set("label-income",     f.income     || "Annual Household Income");
  set("label-age",        f.age        || "Your Age");
  set("label-stream",     f.stream     || "Study Stream");
  set("label-degreeMarks", f.degreeMarks || "Latest qualifying exam / degree percentage");
  set("label-technical",  f.technical  || "Are you studying in an AICTE-approved technical institute?");
  set("label-disability", f.disability || "Do you have a disability certificate?");

  // ── Hero
  set("heroHeading", t.heroHeading || "Find scholarships you actually qualify for");
  set("heroSub",     t.heroSub     || "Answer a few quick questions. We match you with central & state schemes instantly.");
  if (el("findBtnText")) el("findBtnText").textContent = t.findBtn || "Find My Scholarships →";

  // ── Dashboard sidebar
  set("profileHeading",    t.profileHeading    || "Your Profile");
  set("filterHeading",     t.filterHeading     || "Filter Results");
  set("filterByLabel",     t.filterByLabel     || "Show");
  set("sortByLabel",       t.sortByLabel       || "Sort by");
  set("completenessLabel", t.completenessLabel || "Profile complete");
  if (el("editQuizBtn")) el("editQuizBtn").textContent = t.editProfile || "✏️ Edit answers";

  // ── Dashboard section headings
  set("heading-recommended", t.headingRecommended || "⭐ Recommended for you");
  set("heading-closing",     t.headingClosing     || "⏰ Closing soon");
  set("heading-all",         t.headingAll         || "📋 All matching schemes");
  set("heading-saved",       t.headingSaved       || "🔖 Saved scholarships");
  set("heading-estimator",   t.headingEstimator   || "💰 Cost after aid");
  set("heading-guide",       t.headingGuide       || "📋 How to apply");
  set("trackerHeading",      t.headingTracker     || "🗂️ Application Tracker");
  set("trackerSub",          t.trackerSub         || "Keep track of where you applied and what happens next.");
  set("guideSchemeLabel",    t.guideSelectLabel   || "Select a scheme");
  if (el("trackerBtn")) el("trackerBtn").textContent = t.trackerBtnLabel || "🗂️ Application Tracker";

  // ── NSP Modal static text
  set("nspModalTitle",    t.nspModalTitle    || "Follow these steps on the NSP Portal");
  set("nspModalSubtitle", t.nspModalSubtitle || "Don't worry — we'll guide you one step at a time 👍");
  set("nspStep1Text",     t.nspStep1         || "Open scholarships.gov.in in your browser");
  set("nspStep2Text",     t.nspStep2         || "Click the blue 'New Registration' button at the top left");
  set("nspStep3Text",     t.nspStep3         || "Enter your Aadhaar number and Date of Birth");
  set("nspStep4label",    t.nspStep4label    || "Search for this scholarship:");
  set("nspStep5Text",     t.nspStep5         || "Fill the form carefully and upload your documents");
  set("nspStep6Text",     t.nspStep6         || "Click Submit and write down your Application ID");
  if (el("nspGoBtn"))    el("nspGoBtn").textContent    = t.nspGoBtn    || "Go to NSP Portal →";
  set("nspComeBack",      t.nspComeBack      || "Come back here if you get stuck 🙂");

  // ── Rebuild filter/sort dropdowns with translated options
  const fSel = document.getElementById("filterSelect");
  const sSel = document.getElementById("sortSelect");
  if (fSel) {
    const fv = fSel.value;
    fSel.innerHTML = `
      <option value="all">${esc(t.filterAll     || "All schemes")}</option>
      <option value="eligible">${esc(t.filterEligible || "Eligible only")}</option>
      <option value="closing">${esc(t.filterClosing  || "Closing soon")}</option>
      <option value="saved">${esc(t.filterSaved    || "Saved")}</option>
    `;
    fSel.value = fv;
  }
  if (sSel) {
    const sv = sSel.value;
    sSel.innerHTML = `
      <option value="score">${esc(t.sortScore    || "Best match")}</option>
      <option value="amount">${esc(t.sortAmount   || "Highest amount")}</option>
      <option value="deadline">${esc(t.sortDeadline || "Deadline")}</option>
    `;
    sSel.value = sv;
  }

  // Refresh marks hints text for current language
  updateMarksHints();

  // Re-rank so "Why you qualify" reason strings regenerate in the new language
  if (appState.user && appState.ranked.length) {
    appState.ranked = rankSchemes(appState.user);
    renderAllSections();
  }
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
    degreeMarks: u.degreeMarks,
    age: u.age,
    stream: u.stream,
    category: u.category, gender: u.gender,
    minority: u.minorityCommunity, income: u.income,
    disability: u.disability ? "yes" : "no",
    abroad: u.abroad ? "yes" : "no",
    technical: u.technicalInstitute ? "yes" : "no",
    firstgen: u.firstGeneration ? "yes" : "no",
    singlegirl: u.singleGirlChild ? "yes" : "no",
    orphan: u.orphan ? "yes" : "no",
    parentocc: u.parentOccupation,
    sports: u.sportsQuota,
  });
  window.history.replaceState(null, "", `?${p.toString()}`);
}
function loadFromUrl() {
  const p = new URLSearchParams(window.location.search);
  if (!p.get("level")) return; // no saved state
  // Flag so bootstrap knows to auto-run after populating form
  appState._autoRun = true;

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== null && val !== "null") el.value = val;
  };

  const setRadio = (name, value) => {
    if (value !== "yes" && value !== "no") return;
    const el = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (el) el.checked = true;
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
  set("field-degreeMarks", p.get("degreeMarks"));
  set("field-age",      p.get("age"));
  set("field-stream",   p.get("stream"));
  set("field-category", p.get("category"));
  set("field-gender",   p.get("gender"));
  set("field-minority", p.get("minority"));
  set("field-income",   p.get("income"));
  set("field-parentocc", p.get("parentocc"));
  set("field-sports",    p.get("sports"));

  setRadio("disability", p.get("disability"));
  setRadio("abroad", p.get("abroad"));
  setRadio("technical", p.get("technical"));
  setRadio("firstgen", p.get("firstgen"));
  setRadio("singlegirl", p.get("singlegirl"));
  setRadio("orphan", p.get("orphan"));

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
function getSourceHost(source) {
  try {
    return new URL(source).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function validateSchemeData(list) {
  const seen = new Set();
  const issues = [];
  let officialCount = 0;

  for (const scheme of list) {
    const problems = [];
    if (!scheme.id) problems.push("missing id");
    if (!scheme.name) problems.push("missing name");
    if (!scheme.source) problems.push("missing source");
    if (typeof scheme.amountMin !== "number" || typeof scheme.amountMax !== "number") problems.push("missing amount range");
    if (!Array.isArray(scheme.level) || !scheme.level.length) problems.push("missing level");
    if (!Array.isArray(scheme.categories) || !scheme.categories.length) problems.push("missing categories");
    if (!Array.isArray(scheme.states) || !scheme.states.length) problems.push("missing states");
    if (!Array.isArray(scheme.docs) || !scheme.docs.length) problems.push("missing docs");
    if (!Array.isArray(scheme.steps) || !scheme.steps.length) problems.push("missing steps");

    if (scheme.id) {
      if (seen.has(scheme.id)) problems.push("duplicate id");
      seen.add(scheme.id);
    }

    const host = getSourceHost(scheme.source);
    if (host) officialCount += 1;
    else problems.push("invalid source url");

    if (problems.length) {
      issues.push({ id: scheme.id || "(unknown)", problems });
    }
  }

  return {
    total: list.length,
    officialCount,
    issueCount: issues.length,
    issues
  };
}

// ═══════════════════════════════════════════════════
//  NSP APPLICATION GUIDE MODAL
// ═══════════════════════════════════════════════════

function openNspModal(schemeId) {
  const result = appState.ranked.find(r => r.scheme.id === schemeId);
  if (!result) return;

  // If user has saved docs in My Folder, show the doc picker first
  if (window.ScholarAidFolder?.hasAnyDoc()) {
    window.ScholarAidFolder.openDocPicker(
      result.scheme.name,
      result.scheme.source
    );
    return;
  }

  const modal    = document.getElementById("nspModal");
  const nameEl   = document.getElementById("nspModalSchemeName");
  const inlineEl = document.getElementById("nspSchemeInline");
  const goBtnEl  = document.getElementById("nspGoBtn");

  // Set scheme name in banner and inline step
  const schemeName = result.scheme.name;
  nameEl.textContent = schemeName;
  nameEl.classList.add("visible");
  if (inlineEl) inlineEl.textContent = schemeName;

  // Point Go button to the scheme's actual source URL
  if (goBtnEl) {
    goBtnEl.href = result.scheme.source || "https://scholarships.gov.in/";
    const t = getText();
    goBtnEl.textContent = t.nspGoBtn || "Go to NSP Portal →";
  }

  // Reset all checkboxes and icons
  modal.querySelectorAll(".nsp-checkbox").forEach(cb => { cb.checked = false; });
  modal.querySelectorAll(".nsp-check-icon").forEach(ic => { ic.textContent = "☐"; });

  // Show modal
  modal.hidden = false;
  document.body.style.overflow = "hidden";

  // Focus close button for accessibility
  document.getElementById("nspModalClose")?.focus();
}

function closeNspModal() {
  const modal = document.getElementById("nspModal");
  modal.hidden = true;
  document.body.style.overflow = "";
}

function setupModal() {
  const modal = document.getElementById("nspModal");
  if (!modal) return;

  document.getElementById("nspModalClose")?.addEventListener("click", closeNspModal);

  // Click backdrop to close
  modal.addEventListener("click", e => {
    if (e.target === modal) closeNspModal();
  });

  // Escape key
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeNspModal();
  });

  // Checkbox tick/untick: ☐ → ✅
  modal.addEventListener("change", e => {
    if (!e.target.classList.contains("nsp-checkbox")) return;
    const icon = e.target.closest(".nsp-step-label")?.querySelector(".nsp-check-icon");
    if (icon) icon.textContent = e.target.checked ? "✅" : "☐";
  });
}

// ═══════════════════════════════════════════════════
//  CONFETTI — sparks on Apply click
// ═══════════════════════════════════════════════════
function launchConfetti(originEl) {
  const colors = ["#C4522A","#D4951A","#4A7C45","#E8C99A","#F2EBD9","#B84A2E","#6B4A2A"];
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const count = 28;
  const container = document.body;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement("div");
    dot.className = "confetti-dot";
    const size = 6 + Math.random() * 7;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const angle = (i / count) * 360;
    const dist = 60 + Math.random() * 90;
    const rad = (angle * Math.PI) / 180;
    const dx = Math.cos(rad) * dist;
    const dy = Math.sin(rad) * dist - 30; // bias upward
    const rotate = Math.random() * 540 - 270;
    const shape = Math.random() > 0.5 ? "50%" : "2px";

    Object.assign(dot.style, {
      position: "fixed",
      left: cx - size / 2 + "px",
      top: cy - size / 2 + "px",
      width: size + "px",
      height: size + "px",
      background: color,
      borderRadius: shape,
      pointerEvents: "none",
      zIndex: "9999",
      transition: "none",
      opacity: "1",
    });
    container.appendChild(dot);

    // Force reflow then animate
    dot.getBoundingClientRect();
    dot.style.transition = `transform ${0.55 + Math.random() * 0.3}s cubic-bezier(.2,.8,.3,1), opacity ${0.4 + Math.random() * 0.3}s ease ${0.3 + Math.random() * 0.2}s`;
    dot.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`;
    dot.style.opacity = "0";

    setTimeout(() => dot.remove(), 1100);
    
  }
}




function saveDoc(type, input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    localStorage.setItem('doc_' + type, e.target.result);
    const preview = document.getElementById(`preview-${type}`);
    const status = document.getElementById(`status-${type}`);
    if (preview) {
      preview.src = e.target.result;
      preview.hidden = false;
      preview.style.display = "block";
    }
    if (status) status.textContent = '✓ Saved';
  };
  reader.readAsDataURL(file);
}
window.saveDoc = saveDoc;   // ← ADD THIS

function loadDocs() {
  ['aadhaar','caste','income'].forEach(function(t) {
    const saved = localStorage.getItem('doc_' + t);
    if (saved) {
      const preview = document.getElementById(`preview-${t}`);
      const status = document.getElementById(`status-${t}`);
      if (preview) {
        preview.src = saved;
        preview.hidden = false;
        preview.style.display = "block";
      }
      if (status) status.textContent = '✓ Saved';
    }
  });
}
window.loadDocs = loadDocs;   // ← ADD THIS
// ========== NSP VISUAL GUIDE ==========

let currentSlide = 0;
const totalSlides = 4;

function openNSPGuide() {
  document.getElementById('nspGuideOverlay').classList.add('active');
  currentSlide = 0;
  updateSlide();
}

function closeNSPGuide() {
  document.getElementById('nspGuideOverlay').classList.remove('active');
}

function changeSlide(dir) {
  currentSlide += dir;
  if (currentSlide < 0) currentSlide = 0;
  if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
  updateSlide();
}

function updateSlide() {
  document.querySelectorAll('.nsp-guide-slide').forEach((s, i) => {
    s.classList.toggle('active', i === currentSlide);
  });

  document.querySelectorAll('.nsp-guide-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });

  document.getElementById('nspPrev').disabled = currentSlide === 0;
  document.getElementById('nspNext').disabled = currentSlide === totalSlides - 1;

  const btn = document.getElementById('nspPortalBtn');
  if (currentSlide === totalSlides - 1) {
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
}

function openNSPPortal() {
  window.open('https://scholarships.gov.in/', '_blank');
}

document.getElementById('nspGuideOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeNSPGuide();
});
function auntySpeak(btn, text) {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    return;
  }
  // Get the clean name from the card title
  var cardName = btn.closest('.scheme-card').querySelector('.card-name').childNodes[0].textContent.trim();
  var utterance = new SpeechSynthesisUtterance(cardName);
  utterance.lang = 'en-IN';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}





document.addEventListener('DOMContentLoaded', function() {
  if (typeof populateStateSelect === 'function') populateStateSelect();
  if (typeof populateLevelSelect === 'function') populateLevelSelect();
});
// ══ COST ESTIMATOR ══

const COST_TABLE = {
  govt:  { tuition: [8000,15000],  hostel: [15000,25000], books: [3000,6000],  living: [20000,30000] },
  aided: { tuition: [20000,45000], hostel: [20000,35000], books: [4000,8000],  living: [24000,36000] },
  private: { tuition: [50000,150000], hostel: [30000,60000], books: [5000,10000], living: [30000,48000] }
};

let estimatorCollegeType = 'govt';

function openEstimator() {
  const sel = document.getElementById('estCollegeState');
  sel.innerHTML = STATES_UTS.map(s => `<option value="${s}" ${s === appState.user.state ? 'selected' : ''}>${s}</option>`).join('');
  selectCollegeType('govt', document.querySelector('.est-option[data-type="govt"]'));
  document.getElementById('estimatorModal').hidden = false;
  updateEstimator();
}

function closeEstimator() {
  document.getElementById('estimatorModal').hidden = true;
}

function selectCollegeType(type, btn) {
  estimatorCollegeType = type;
  document.querySelectorAll('.est-option').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateEstimator();
}

function updateEstimator() {
  const costs = COST_TABLE[estimatorCollegeType];
  const collegeState = document.getElementById('estCollegeState').value;
  const homeState = appState.user.state;
  const needsHostel = collegeState !== homeState;
  
  const tbody = document.getElementById('estimatorTableBody');
  const items = [
    ['Tuition', costs.tuition],
    ['Hostel', needsHostel ? costs.hostel : [0,0]],
    ['Books', costs.books],
    ['Food & Living', costs.living]
  ];
  
  tbody.innerHTML = items.map(([label, range]) => `
    <tr>
      <td>${label} ${label === 'Hostel' && !needsHostel ? '(staying at home)' : ''}</td>
      <td>${range[1] === 0 ? '₹0' : `₹${range[0].toLocaleString('en-IN')}–${range[1].toLocaleString('en-IN')}`}</td>
    </tr>
  `).join('');
  
  const totalMin = items.reduce((s, [,r]) => s + r[0], 0);
  const totalMax = items.reduce((s, [,r]) => s + r[1], 0);
  document.getElementById('estTotal').textContent = `₹${totalMin.toLocaleString('en-IN')}–${totalMax.toLocaleString('en-IN')}`;
  
  // Scholarship offset
  const eligible = appState.ranked.filter(r => r.eligible);
  const topScholarship = eligible.length ? Math.max(...eligible.map(r => r.scheme.amountMax)) : 0;
  const combinedMax = eligible.reduce((s, r) => s + r.scheme.amountMax, 0);
  
  document.getElementById('estScholarshipList').innerHTML = eligible.slice(0, 4).map(r => `
    <div class="est-scholarship-row">
      <span>${r.scheme.name.substring(0, 35)}...</span>
      <strong>₹${r.scheme.amountMax.toLocaleString('en-IN')}</strong>
    </div>
  `).join('') || '<p style="font-size:13px;color:#8B6F4C;">No eligible scholarships yet.</p>';
  
  document.getElementById('estCombined').textContent = `₹${combinedMax.toLocaleString('en-IN')}/year`;
  
  const gapMin = Math.max(0, totalMin - combinedMax);
  const gapMax = Math.max(0, totalMax - combinedMax);
  
  document.getElementById('estGapAmount').textContent = gapMin === 0 && gapMax === 0 
    ? '🎉 Fully Covered!' 
    : `₹${gapMin.toLocaleString('en-IN')}–${gapMax.toLocaleString('en-IN')}`;
  
  document.getElementById('estGapMonthly').textContent = gapMax === 0 
    ? '' 
    : `≈ ₹${Math.round(gapMin/12).toLocaleString('en-IN')}–${Math.round(gapMax/12).toLocaleString('en-IN')}/month`;
  
  let message = '';
  if (gapMax === 0) message = '🎉 Your scholarships can fully cover your estimated costs!';
  else if (gapMin < 30000) message = '💡 The gap is small. Part-time work or family support can cover this.';
  else if (gapMin < 80000) message = '📋 Apply to multiple scholarships to close this gap. Every bit helps.';
  else message = '💪 Don\'t lose hope. Govt college + multiple scholarships can bring this down significantly.';
  
  document.getElementById('estGapMessage').textContent = message;
  
  // Update snapshot on dashboard
  document.getElementById('snapTop').textContent = `₹${topScholarship.toLocaleString('en-IN')}`;
  document.getElementById('snapCombined').textContent = `₹${combinedMax.toLocaleString('en-IN')}/year`;
}

// Show estimator only for Class 9+
function showEstimatorIfEligible() {
  const eligibleLevels = ['class9', 'class10', 'class11', 'class12', 'ug', 'pg', 'phd'];
  const show = eligibleLevels.includes(appState.user.level);
  document.getElementById('section-estimator').style.display = show ? 'block' : 'none';
}

// Call this inside renderDashboard after the user is available
// Add: showEstimatorIfEligible();
window.openEstimator = openEstimator;
window.closeEstimator = closeEstimator;
window.selectCollegeType = selectCollegeType;
window.openEstimator = function() {
  openEstimator();
};
