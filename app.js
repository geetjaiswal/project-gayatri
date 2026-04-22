import { schemes } from "./schemes.js";
import { uiText, languageOptions } from "./i18n.js";

const STORAGE_KEYS = {
  lang: "scholaraid_lang",
  profile: "scholaraid_profile",
  saved: "scholaraid_saved",
};

const STATE_OPTIONS = [
  "AP", "AR", "AS", "BR", "CG", "GA", "GJ", "HR", "HP", "JH", "KA", "KL",
  "MP", "MH", "MN", "ML", "MZ", "NL", "OD", "PB", "RJ", "SK", "TN", "TS",
  "TR", "UP", "UK", "WB", "AN", "CH", "DN", "DL", "JK", "LA", "LD", "PY",
];

const LEVEL_OPTIONS = ["class8below", "class9", "class10", "class11", "class12", "ug"];
const BOARD_OPTIONS = ["state", "cbse", "icse", "other"];
const CATEGORY_OPTIONS = ["GEN", "OBC", "SC", "ST", "EWS"];
const GENDER_OPTIONS = ["female", "male", "other"];
const YES_NO_OPTIONS = ["no", "yes"];
const SAFE_DAYS = 30;
const SOON_DAYS = 10;

const els = {
  body: document.body,
  screenQuiz: document.getElementById("screen-quiz"),
  screenDashboard: document.getElementById("screen-dashboard"),
  language: document.getElementById("language"),
  languageScreenReader: document.getElementById("languageScreenReader"),
  brandHomeLink: document.getElementById("brandHomeLink"),
  quizForm: document.getElementById("quizForm"),
  progressBar: document.getElementById("progressBar"),
  findBtn: document.getElementById("findBtn"),
  findBtnText: document.getElementById("findBtnText"),
  quizTrust: document.getElementById("quizTrust"),
  fieldName: document.getElementById("field-name"),
  fieldState: document.getElementById("field-state"),
  fieldLevel: document.getElementById("field-level"),
  fieldBoard: document.getElementById("field-board"),
  fieldMarks10: document.getElementById("field-marks10"),
  fieldMarks12: document.getElementById("field-marks12"),
  fieldCategory: document.getElementById("field-category"),
  fieldGender: document.getElementById("field-gender"),
  fieldMinority: document.getElementById("field-minority"),
  fieldIncome: document.getElementById("field-income"),
  fieldDisabilityNo: document.getElementById("field-disability-no"),
  fieldDisabilityYes: document.getElementById("field-disability-yes"),
  hintMarks10: document.getElementById("hint-marks10"),
  hintMarks12: document.getElementById("hint-marks12"),
  dashGreeting: document.getElementById("dashGreeting"),
  dashProfilePill: document.getElementById("dashProfilePill"),
  profileSummary: document.getElementById("profileSummary"),
  completenessValue: document.getElementById("completenessValue"),
  completenessFill: document.getElementById("completenessFill"),
  editQuizBtn: document.getElementById("editQuizBtn"),
  myFolderLink: document.getElementById("myFolderLink"),
  profileBoost: document.getElementById("profileBoost"),
  filterSelect: document.getElementById("filterSelect"),
  sortSelect: document.getElementById("sortSelect"),
  resultsSummaryBar: document.getElementById("resultsSummaryBar"),
  cardsRecommended: document.getElementById("cards-recommended"),
  cardsClosing: document.getElementById("cards-closing"),
  cardsAll: document.getElementById("cards-all"),
  cardsSaved: document.getElementById("cards-saved"),
  guideSchemeSelect: document.getElementById("guideSchemeSelect"),
  guideSteps: document.getElementById("guideSteps"),
  estimatorPanel: document.getElementById("estimatorPanel"),
  backToTop: document.getElementById("backToTop"),
  celebrationLayer: document.getElementById("celebrationLayer"),
  nspGuideModal: document.getElementById("nspGuideModal"),
  guideCloseBtn: document.getElementById("guideCloseBtn"),
  guidePrevBtn: document.getElementById("guidePrevBtn"),
  guideNextBtn: document.getElementById("guideNextBtn"),
  guideSchemeName: document.getElementById("guideSchemeName"),
  guideShotLabel: document.getElementById("guideShotLabel"),
  guideModalCaption: document.getElementById("guideModalCaption"),
  guideDots: document.getElementById("guideDots"),
  guidePortalBtn: document.getElementById("guidePortalBtn"),
};

let lang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
let profile = readStorage(STORAGE_KEYS.profile, getDefaultProfile());
let savedIds = new Set(readStorage(STORAGE_KEYS.saved, []));
let evaluatedSchemes = [];
let modalSchemeId = "";
let modalSlideIndex = 0;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
