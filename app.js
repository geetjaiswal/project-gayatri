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
  bindEvents();
  applyLanguage();
  runEvaluation();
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
  renderQuizForm();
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
  const docs = selected.scheme.docs.map((doc) => `<li>${doc}</li>`).join("");
  const steps = selected.scheme.steps.map((step) => `<li>${step}</li>`).join("");
  root.innerHTML = `
    <h3>${t.selectedScheme}: ${selected.scheme.name}</h3>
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
  const [dayRaw, monthRaw] = deadline.split(" ");
  const day = Number(dayRaw);
  const months = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
  };
  const month = months[monthRaw];
  if (!day || month === undefined) return null;

  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, month, day);
  if (target < now) target = new Date(currentYear + 1, month, day);
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}


