import { schemes } from "./schemes.js";
import { languageOptions, uiText } from "./i18n.js";

const state = {
  lang: "en"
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

  document.getElementById("findBtn").addEventListener("click", (e) => { e.preventDefault(); runEvaluation(); });
}

function renderLanguageOptions() {
  const select = document.getElementById("language");
  select.innerHTML = languageOptions
    .map((item) => `<option value="${item.code}">${item.label}</option>`)
    .join("");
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
  setText("languageHeading", t.languageHeading);
  setText("languageLabel", t.languageLabel);
  setText("quizHeading", t.quizHeading);
  setText("resultsHeading", t.resultsHeading);
  setText("estimatorHeading", t.estimatorHeading);
  setText("stepsHeading", t.stepsHeading);
  setText("findBtn", t.findBtn);

  for (const key of Object.keys(t.fields)) {
    setText(`label-${key}`, t.fields[key]);
  }
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function runEvaluation() {
  const user = getUserInput();
  const ranked = rankSchemes(user);
  renderResults(ranked);
  renderEstimator(ranked, user);
  renderSteps(ranked);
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
  if (!ranked.length) {
    root.innerHTML = `<p class="muted">${t.noMatches}</p>`;
    return;
  }
  root.innerHTML = ranked
    .map(
      ({ scheme, score, confidence, reasons }) => `
      <article class="result-card">
        <strong>${scheme.name}</strong>
        <p class="muted">${t.matchScore}: ${score} | ${t.confidence}: ${translateConfidence(confidence, t)}</p>
        <p>${t.funding}: INR ${scheme.amountMin.toLocaleString()} - ${scheme.amountMax.toLocaleString()} ${t.perYear}</p>
        <p>${t.deadline}: ${scheme.deadline}</p>
        <p>${t.source}: <a href="${scheme.source}" target="_blank" rel="noreferrer">${scheme.source}</a></p>
        <p class="muted">${reasons.join(", ")}</p>
      </article>
    `
    )
    .join("");
}

function renderEstimator(ranked, user) {
  const t = getText();
  const root = document.getElementById("estimator");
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
  if (!ranked.length) {
    root.innerHTML = `<p class="muted">${t.noMatches}</p>`;
    return;
  }

  const top = ranked[0].scheme;
  const docs = top.docs.map((doc) => `<li>${doc}</li>`).join("");
  const steps = top.steps.map((step) => `<li>${step}</li>`).join("");
  root.innerHTML = `
    <h3>${t.selectedScheme}: ${top.name}</h3>
    <p><strong>${t.requiredDocuments}</strong></p>
    <ul>${docs}</ul>
    <p><strong>${t.applicationSteps}</strong></p>
    <ol>${steps}</ol>
  `;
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
  if (confidence === "Low") return t.confidenceValues.low;
  return t.confidenceValues.notEligible;
}

