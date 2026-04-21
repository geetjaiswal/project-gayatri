import { schemes } from "./schemes.js";
import { languageOptions, uiText } from "./i18n.js";

const state = {
  lang: "en",
  ranked: []
};

const formFields = [
  { key: "state", type: "select", options: ["UP", "MH", "DL", "TN", "KA", "GJ", "WB", "Other"] },
  { key: "level", type: "select", options: ["school", "ug"] },
  { key: "income", type: "number", min: 0, max: 3000000, defaultValue: 180000 },
  { key: "category", type: "select", options: ["GEN", "OBC", "SC", "ST", "EWS"] },
  { key: "gender", type: "select", options: ["male", "female", "other"] },
  { key: "marks", type: "number", min: 0, max: 100, defaultValue: 68 },
  { key: "minority", type: "select", options: ["no", "yes"] },
  { key: "disability", type: "select", options: ["no", "yes"] }
];

bootstrap();

function bootstrap() {
  renderLanguageOptions();
  renderQuizForm();
  loadFromUrl();   // restore state from URL before binding/rendering
  bindEvents();
  applyLanguage();
  runEvaluation();
}

// ── URL sharing ───────────────────────────────────────────────────────────────

function loadFromUrl() {
  const params = new URLSearchParams(window.location.search);

  const lang = params.get("lang");
  if (lang && uiText[lang]) {
    state.lang = lang;
    document.getElementById("language").value = lang;
  }

  for (const field of formFields) {
    const val = params.get(field.key);
    if (val !== null) {
      const el = document.getElementById(`field-${field.key}`);
      if (el) el.value = val;
    }
  }
}

function saveToUrl() {
  const params = new URLSearchParams();
  params.set("lang", state.lang);
  for (const field of formFields) {
    const el = document.getElementById(`field-${field.key}`);
    if (el) params.set(field.key, el.value);
  }
  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, "", newUrl);
}

function renderShareButton() {
  const t = getText();
  let bar = document.getElementById("shareBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "shareBar";
    bar.className = "share-bar";
    const resultsSection = document.getElementById("results")
      ? document.getElementById("results").parentElement
      : null;
    if (resultsSection) resultsSection.appendChild(bar);
  }

  bar.innerHTML = `
    <button id="copyLinkBtn" class="btn-share" aria-label="${t.shareResults}">
      \u{1F517} ${t.shareResults}
    </button>
    <span id="shareCopied" class="share-copied" aria-live="polite"></span>
  `;

  document.getElementById("copyLinkBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      const copied = document.getElementById("shareCopied");
      copied.textContent = t.linkCopied;
      setTimeout(() => { copied.textContent = ""; }, 2500);
    });
  });
}

function bindEvents() {
  document.getElementById("language").addEventListener("change", (event) => {
    state.lang = event.target.value;
    applyLanguage();
    runEvaluation();
  });

  document.getElementById("findBtn").addEventListener("click", (event) => {
    event.preventDefault();
    runEvaluation();
  });

  document.getElementById("guideSchemeSelect").addEventListener("change", () => {
    renderSteps(state.ranked);
  });

  document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function renderLanguageOptions() {
  const select = document.getElementById("language");
  select.innerHTML = languageOptions.map((item) => `<option value="${item.code}">${item.label}</option>`).join("");
}

function renderQuizForm() {
  const root = document.getElementById("quizForm");
  const t = getText();
  root.innerHTML = formFields
    .map((field) => {
      if (field.type === "select") {
        return `
          <div class="field">
            <label id="label-${field.key}">${field.key}</label>
            <select id="field-${field.key}">
              ${field.options.map((opt) => `<option value="${opt}">${getOptionLabel(field.key, opt, t)}</option>`).join("")}
            </select>
          </div>
        `;
      }
      return `
        <div class="field">
          <label id="label-${field.key}">${field.key}</label>
          <input id="field-${field.key}" type="number" min="${field.min}" max="${field.max}" value="${field.defaultValue}" />
        </div>
      `;
    })
    .join("");
}

function applyLanguage() {
  const t = getText();

  // Capture current field values before re-rendering the form
  const savedValues = {};
  for (const field of formFields) {
    const el = document.getElementById(`field-${field.key}`);
    if (el) savedValues[field.key] = el.value;
  }

  renderQuizForm();

  // Restore saved values after re-render
  for (const field of formFields) {
    const el = document.getElementById(`field-${field.key}`);
    if (el && savedValues[field.key] !== undefined) {
      el.value = savedValues[field.key];
    }
  }
  setText("languageLabel", t.languageLabel);
  setText("quizHeading", t.quizHeading);
  setText("quizAssist", t.quizAssist);
  setText("resultsHeading", t.resultsHeading);
  setText("estimatorHeading", t.estimatorHeading);
  setText("stepsHeading", t.stepsHeading);
  setText("guideSchemeLabel", t.guideSchemeLabel);
  setText("findBtn", t.findBtn);

  for (const key of Object.keys(t.fields)) {
    setText(`label-${key}`, t.fields[key]);
  }

  if (!state.ranked.length) {
    setText("resultSummary", t.startQuizSummary);
  }
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function runEvaluation() {
  const button = document.getElementById("findBtn");
  const t = getText();
  button.disabled = true;
  button.textContent = t.loading;

  const user = getUserInput();
  const ranked = rankSchemes(user);
  state.ranked = ranked;
  renderResults(ranked);
  renderEstimator(ranked, user);
  renderGuideSelector(ranked);
  renderSteps(ranked);
  saveToUrl();
  renderShareButton();

  button.disabled = false;
  button.textContent = t.findBtn;
}

function getUserInput() {
  const getVal = (key) => document.getElementById(`field-${key}`)?.value ?? "";
  return {
    state: getVal("state"),
    level: getVal("level"),
    income: Number(getVal("income")),
    category: getVal("category"),
    gender: getVal("gender"),
    marks: Number(getVal("marks")),
    minority: getVal("minority") === "yes",
    disability: getVal("disability") === "yes"
  };
}

function rankSchemes(user) {
  return schemes
    .map((scheme) => {
      const reasons = [];
      let score = 0;
      let eligible = true;

      if (!(scheme.states.includes("all") || scheme.states.includes(user.state))) {
        eligible = false;
      } else {
        score += 15;
        reasons.push("State match");
      }
      if (scheme.level.includes(user.level)) {
        score += 20;
        reasons.push("Education level match");
      } else {
        eligible = false;
      }
      if (user.income <= scheme.maxIncome) {
        score += 20;
        reasons.push("Income within limit");
      } else {
        eligible = false;
      }
      if (scheme.categories.includes(user.category)) {
        score += 15;
        reasons.push("Category match");
      }
      if (user.marks >= scheme.minMarks) {
        score += 15;
        reasons.push("Marks criteria met");
      } else {
        eligible = false;
      }
      if (scheme.gender === "any" || scheme.gender === user.gender) {
        score += 10;
      } else {
        eligible = false;
      }
      if (scheme.minorityOnly && !user.minority) {
        eligible = false;
      } else if (scheme.minorityOnly && user.minority) {
        score += 5;
        reasons.push("Minority criteria met");
      }
      if (scheme.requiresDisability && !user.disability) {
        eligible = false;
      } else if (scheme.requiresDisability && user.disability) {
        score += 10;
        reasons.push("Disability criteria met");
      }

      const confidence = eligible ? (score >= 85 ? "High" : "Medium") : score >= 55 ? "Low" : "Not eligible";
      return { scheme, score, confidence, reasons, eligible };
    })
    .filter((item) => item.score >= 45)
    .sort((a, b) => b.score - a.score);
}

function renderResults(ranked) {
  const t = getText();
  const root = document.getElementById("results");
  const summary = document.getElementById("resultSummary");

  if (!ranked.length) {
    summary.textContent = t.noMatchesSummary;
    root.innerHTML = `<p class="muted">${t.noMatches}</p>`;
    return;
  }

  summary.textContent = t.resultCount.replace("{count}", String(ranked.length));
  root.innerHTML = ranked
    .map(
      ({ scheme, score, confidence }) => `
      <article class="result-card">
        <div class="result-head">
          <strong>${scheme.name}</strong>
          <span class="badge">${t.confidence}: ${translateConfidence(confidence, t)}</span>
        </div>
        <p class="funding-amount">${t.funding}: INR ${scheme.amountMin.toLocaleString()} - ${scheme.amountMax.toLocaleString()} ${t.perYear}</p>
        <p>${getDeadlineBadge(scheme.deadline, t)}</p>
        <p class="muted">${t.source}: <a href="${scheme.source}" target="_blank" rel="noreferrer">${scheme.source}</a></p>
        <p class="trust-note">${t.trustSource}</p>
      </article>
    `
    )
    .join("");
}

function renderEstimator(ranked, user) {
  const t = getText();
  const root = document.getElementById("estimator");
  if (!ranked.length) {
    root.innerHTML = `<p class="muted">${t.enterDetailsForEstimator}</p>`;
    return;
  }

  const baseTuition = user.level === "ug" ? 90000 : 25000;
  const baseLiving = user.level === "ug" ? 65000 : 15000;
  const yearlyBase = baseTuition + baseLiving;

  const topThree = ranked.slice(0, 3);
  const aidMin = topThree.reduce((sum, item) => sum + item.scheme.amountMin, 0);
  const aidMax = topThree.reduce((sum, item) => sum + item.scheme.amountMax, 0);
  const annualNetMin = Math.max(0, yearlyBase - aidMax);
  const annualNetMax = Math.max(0, yearlyBase - aidMin);
  const courseYears = user.level === "ug" ? 4 : 2;

  root.innerHTML = `
    <div class="field">
      <label>${t.likelyAid}</label>
      <p>INR ${aidMin.toLocaleString()} - ${aidMax.toLocaleString()}</p>
    </div>
    <div class="field">
      <label>${t.estimateAnnual}</label>
      <p>INR ${annualNetMin.toLocaleString()} - ${annualNetMax.toLocaleString()}</p>
    </div>
    <div class="field">
      <label>${t.estimateCourse}</label>
      <p>INR ${(annualNetMin * courseYears).toLocaleString()} - ${(annualNetMax * courseYears).toLocaleString()}</p>
    </div>
  `;
}

function renderSteps(ranked) {
  const t = getText();
  const root = document.getElementById("steps");
  const selectedSchemeId = document.getElementById("guideSchemeSelect").value;

  if (!ranked.length) {
    root.innerHTML = `<p class="muted">${t.noMatches}</p>`;
    return;
  }

  const selected = ranked.find((item) => item.scheme.id === selectedSchemeId) || ranked[0];
  const localized = getSchemeLocale(selected.scheme);
  const docs = localized.docs.map((doc) => `<li>${doc}</li>`).join("");
  const steps = localized.steps.map((step) => `<li>${step}</li>`).join("");
  root.innerHTML = `
    <h3>${t.selectedScheme}: ${localized.name}</h3>
    <p><strong>${t.requiredDocuments}</strong></p>
    <ul>${docs}</ul>
    <p><strong>${t.applicationSteps}</strong></p>
    <ol>${steps}</ol>
  `;
}

function renderGuideSelector(ranked) {
  const select = document.getElementById("guideSchemeSelect");
  const t = getText();
  if (!ranked.length) {
    select.innerHTML = `<option value="">${t.noGuidesAvailable}</option>`;
    select.disabled = true;
    return;
  }

  select.disabled = false;
  select.innerHTML = ranked
    .map(({ scheme }) => `<option value="${scheme.id}">${scheme.name}</option>`)
    .join("");
}

function getText() {
  return uiText[state.lang] || uiText.en;
}

function getOptionLabel(fieldKey, optionValue, t) {
  if (fieldKey === "level") return t.optionLabels.level[optionValue] || optionValue;
  if (fieldKey === "category") return t.optionLabels.category[optionValue] || optionValue;
  if (fieldKey === "gender") return t.optionLabels.gender[optionValue] || optionValue;
  if (fieldKey === "minority" || fieldKey === "disability") return t.optionLabels.yesNo[optionValue] || optionValue;
  if (fieldKey === "state" && optionValue === "Other") return t.optionLabels.state.Other;
  return optionValue;
}

function translateConfidence(confidence, t) {
  if (confidence === "High") return t.confidenceValues.high;
  if (confidence === "Medium") return t.confidenceValues.medium;
  if (confidence === "Low") return t.confidenceValues.possibleMatch;
  return t.confidenceValues.notEligible;
}

function getDeadlineBadge(deadline, t) {
  const daysLeft = getDaysUntilDeadline(deadline);
  if (daysLeft === null) {
    return `${t.deadline}: ${deadline}`;
  }
  if (daysLeft < 30) {
    return `<span class="badge badge-danger">${t.deadline}: ${deadline} (${daysLeft} ${t.daysLeft})</span>`;
  }
  if (daysLeft < 90) {
    return `<span class="badge badge-warning">${t.deadline}: ${deadline} (${daysLeft} ${t.daysLeft})</span>`;
  }
  return `<span class="badge badge-safe">${t.deadline}: ${deadline} (${daysLeft} ${t.daysLeft})</span>`;
}

function getDaysUntilDeadline(deadline) {
  // Supports: "31 Oct", "31 October", "Oct 31", "October 31"
  const months = {
    jan: 0, january: 0,
    feb: 1, february: 1,
    mar: 2, march: 2,
    apr: 3, april: 3,
    may: 4,
    jun: 5, june: 5,
    jul: 6, july: 6,
    aug: 7, august: 7,
    sep: 8, september: 8,
    oct: 9, october: 9,
    nov: 10, november: 10,
    dec: 11, december: 11
  };

  const parts = deadline.trim().split(/\s+/);
  if (parts.length !== 2) return null;

  let day, month;

  // Try "31 Oct" format (number first)
  if (!isNaN(parts[0])) {
    day = Number(parts[0]);
    month = months[parts[1].toLowerCase()];
  }
  // Try "Oct 31" format (month name first)
  else if (!isNaN(parts[1])) {
    day = Number(parts[1]);
    month = months[parts[0].toLowerCase()];
  }

  if (!day || month === undefined) return null;

  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, month, day);
  if (target < now) target = new Date(currentYear + 1, month, day);
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}


// Returns localized name, docs, and steps for a scheme.
// Falls back gracefully to English if no translation exists for current language.
function getSchemeLocale(scheme) {
  const lang = state.lang;
  if (lang === "en" || !scheme.translations || !scheme.translations[lang]) {
    return { name: scheme.name, docs: scheme.docs, steps: scheme.steps };
  }
  const tr = scheme.translations[lang];
  return {
    name: tr.name || scheme.name,
    docs: tr.docs || scheme.docs,
    steps: tr.steps || scheme.steps
  };
}
