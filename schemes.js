export const schemes = [
  {
    id: "nsp-pms-sc",
    name: "NSP Pre-Matric Scholarship for SC Students",
    source: "https://scholarships.gov.in/",
    amountMin: 8000,
    amountMax: 14000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["SC"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
    disabilityEligible: true,
    minorityOnly: false,
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Previous Marksheet", "Bank Passbook"],
    steps: [
      "Create account on National Scholarship Portal.",
      "Complete One Time Registration and eKYC.",
      "Fill scholarship application and upload documents.",
      "Submit before deadline and track verification status."
    ]
  },
  {
    id: "nsp-post-matric-obc",
    name: "NSP Post-Matric Scholarship for OBC Students",
    source: "https://scholarships.gov.in/",
    amountMin: 12000,
    amountMax: 25000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["OBC"],
    states: ["all"],
    maxIncome: 150000,
    minMarks: 50,
    gender: "any",
    disabilityEligible: true,
    minorityOnly: false,
    docs: ["Aadhaar", "OBC Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on NSP with student details.",
      "Select Post-Matric OBC scholarship and fill form.",
      "Upload caste, income and admission documents.",
      "Submit and complete institute verification."
    ]
  },
  {
    id: "aiyas-minority",
    name: "AIYAS Minority Scholarship Support",
    source: "https://www.minorityaffairs.gov.in/",
    amountMin: 15000,
    amountMax: 30000,
    deadline: "15 Nov",
    level: ["school", "ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 300000,
    minMarks: 50,
    gender: "any",
    disabilityEligible: true,
    minorityOnly: true,
    docs: ["Aadhaar", "Minority Community Declaration", "Income Certificate", "Marksheet", "Bank Passbook"],
    steps: [
      "Confirm minority eligibility in scheme guidelines.",
      "Register and fill online scholarship form.",
      "Upload income and education records.",
      "Submit and preserve acknowledgment receipt."
    ]
  },
  {
    id: "up-scholarship",
    name: "Uttar Pradesh State Scholarship",
    source: "https://scholarship.up.gov.in/",
    amountMin: 10000,
    amountMax: 22000,
    deadline: "20 Dec",
    level: ["school", "ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["UP"],
    maxIncome: 250000,
    minMarks: 45,
    gender: "any",
    disabilityEligible: true,
    minorityOnly: false,
    docs: ["Aadhaar", "Domicile Certificate", "Income Certificate", "Fee Details", "Marksheet"],
    steps: [
      "Create profile on UP Scholarship Portal.",
      "Fill profile, institute details and academic details.",
      "Upload required documents and verify bank details.",
      "Submit and verify status through dashboard."
    ]
  },
  {
    id: "pragati-girls-aicte",
    name: "AICTE Pragati Scholarship for Girls",
    source: "https://www.aicte-india.org/",
    amountMin: 50000,
    amountMax: 50000,
    deadline: "30 Sep",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 800000,
    minMarks: 60,
    gender: "female",
    disabilityEligible: true,
    minorityOnly: false,
    docs: ["Aadhaar", "Admission Letter", "Income Certificate", "Bank Details", "10+2 Marksheet"],
    steps: [
      "Check AICTE approved institute eligibility.",
      "Apply via NSP under AICTE Pragati scheme.",
      "Upload admission and income documents.",
      "Track approval through institute and NSP."
    ]
  },
  {
    id: "swd-disability",
    name: "Scholarship for Students with Disabilities",
    source: "https://www.disabilityaffairs.gov.in/",
    amountMin: 17000,
    amountMax: 40000,
    deadline: "31 Oct",
    level: ["school", "ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 600000,
    minMarks: 40,
    gender: "any",
    disabilityEligible: true,
    minorityOnly: false,
    requiresDisability: true,
    docs: ["Disability Certificate", "Aadhaar", "Income Certificate", "Academic Record", "Bank Passbook"],
    steps: [
      "Keep valid disability certificate ready.",
      "Register on official portal and fill scholarship form.",
      "Upload disability, income and education proof.",
      "Submit and monitor sanction status."
    ]
  }
];

