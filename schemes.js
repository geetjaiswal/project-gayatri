export const schemes = [

  // ─── CENTRAL / NATIONAL SCHEMES ─────────────────────────────────────────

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
    minorityOnly: false,
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Previous Marksheet", "Bank Passbook"],
    steps: [
      "Create account on National Scholarship Portal (scholarships.gov.in).",
      "Complete One Time Registration and eKYC with Aadhaar.",
      "Fill scholarship application and upload all documents.",
      "Submit before deadline and track verification status on the portal.",
    ],
    translations: {
      hi: {
        name: "एससी छात्रों के लिए एनएसपी प्री-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u093f\u091b\u0932\u0940 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर खाता बनाएं।",
          "वन टाइम रजिस्ट्रेशन और आधार से ई-केवाईसी पूरा करें।",
          "छात्रवृत्ति आवेदन भरें और सभी दस्तावेज़ अपलोड करें।",
          "समय सीमा से पहले जमा करें और पोर्टल पर सत्यापन स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "nsp-pms-st",
    name: "NSP Pre-Matric Scholarship for ST Students",
    source: "https://scholarships.gov.in/",
    amountMin: 8000,
    amountMax: 14000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["ST"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
    minorityOnly: false,
    docs: ["Aadhaar", "Tribe Certificate", "Income Certificate", "Previous Marksheet", "Bank Passbook"],
    steps: [
      "Register on National Scholarship Portal.",
      "Complete OTR and eKYC verification.",
      "Select Pre-Matric ST scheme and fill the application form.",
      "Upload tribe certificate, income proof and marksheet.",
      "Submit and note down your application reference number.",
    ],
    translations: {
      hi: {
        name: "एसटी छात्रों के लिए एनएसपी प्री-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u0928\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u093f\u091b\u0932\u0940 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
          "ओटीआर और ई-केवाईसी सत्यापन पूरा करें।",
          "प्री-मैट्रिक एसटी योजना चुनें और आवेदन फॉर्म भरें।",
          "जनजाति प्रमाण पत्र, आय प्रमाण और मार्कशीट अपलोड करें।",
          "जमा करें और अपना आवेदन संदर्भ नंबर नोट करें।",
        ]
      }
    }
  },

  {
    id: "nsp-post-matric-sc",
    name: "NSP Post-Matric Scholarship for SC Students",
    source: "https://scholarships.gov.in/",
    amountMin: 12000,
    amountMax: 28000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["SC"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
    minorityOnly: false,
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Admission Proof", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Register or log in on National Scholarship Portal.",
      "Select Post-Matric SC scholarship and complete the form.",
      "Upload caste, income and college admission documents.",
      "Submit and ensure your institute completes verification on their end.",
    ],
    translations: {
      hi: {
        name: "एससी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
      }
    }
  }
];
