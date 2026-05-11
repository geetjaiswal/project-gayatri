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
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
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
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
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
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    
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
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर लॉगिन या पंजीकरण करें।",
          "पोस्ट-मैट्रिक एससी छात्रवृत्ति चुनें और फॉर्म पूरा करें।",
          "जाति, आय और कॉलेज प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करें और सुनिश्चित करें कि आपका संस्थान अपनी ओर से सत्यापन पूरा करे।",
        ]
      }
    }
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
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "OBC Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on NSP with student details.",
      "Select Post-Matric OBC scholarship and fill form.",
      "Upload caste, income and admission documents.",
      "Submit and complete institute verification.",
    ],
    translations: {
      hi: {
        name: "ओबीसी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0913\u092c\u0940\u0938\u0940 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "छात्र विवरण के साथ एनएसपी पर पंजीकरण करें।",
          "पोस्ट-मैट्रिक ओबीसी छात्रवृत्ति चुनें और फॉर्म भरें।",
          "जाति, आय और प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करें और संस्थान सत्यापन पूरा करें।",
        ]
      }
    }
  },

  {
    id: "nsp-post-matric-st",
    name: "NSP Post-Matric Scholarship for ST Students",
    source: "https://scholarships.gov.in/",
    amountMin: 12000,
    amountMax: 28000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["ST"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
        docs: ["Aadhaar", "Tribe Certificate", "Income Certificate", "Admission Proof", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Register on National Scholarship Portal.",
      "Select Post-Matric ST scheme and fill the application.",
      "Upload all required documents including tribe certificate.",
      "Submit and track institute verification status.",
    ],
    translations: {
      hi: {
        name: "एसटी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u0928\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
          "पोस्ट-मैट्रिक एसटी योजना चुनें और आवेदन भरें।",
          "जनजाति प्रमाण पत्र सहित सभी आवश्यक दस्तावेज़ अपलोड करें।",
          "जमा करें और संस्थान सत्यापन स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "aiyas-minority",
    name: "Pre-Matric Minority Scholarship (Ministry of Minority Affairs)",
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
    minorityOnly: true,
    docs: ["Aadhaar", "Minority Community Self-Declaration", "Income Certificate", "Marksheet", "Bank Passbook"],
    steps: [
      "Confirm you belong to a notified minority community (Muslim, Christian, Sikh, Buddhist, Jain, Parsi).",
      "Register on NSP and select the Minority Affairs scholarship.",
      "Fill in personal, academic and bank details carefully.",
      "Upload income and education records.",
      "Submit and preserve the acknowledgment receipt for follow-up.",
    ],
    translations: {
      hi: {
        name: "प्री-मैट्रिक अल्पसंख्यक छात्रवृत्ति (अल्पसंख्यक कार्य मंत्रालय)",
        docs: ["\u0906\u0927\u093e\u0930", "\u0905\u0932\u094d\u092a\u0938\u0902\u0916\u094d\u092f\u0915 \u0938\u092e\u0941\u0926\u093e\u092f \u0938\u094d\u0935-\u0918\u094b\u0937\u0923\u093e \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय से हैं (मुस्लिम, ईसाई, सिख, बौद्ध, जैन, पारसी)।",
          "एनएसपी पर पंजीकरण करें और अल्पसंख्यक मामलों की छात्रवृत्ति चुनें।",
          "व्यक्तिगत, शैक्षणिक और बैंक विवरण ध्यान से भरें।",
          "आय और शिक्षा संबंधी दस्तावेज़ अपलोड करें।",
          "जमा करें और फॉलो-अप के लिए पावती रसीद सुरक्षित रखें।",
        ]
      }
    }
  },

  {
    id: "post-matric-minority",
    name: "Post-Matric Minority Scholarship (Ministry of Minority Affairs)",
    source: "https://scholarships.gov.in/",
    amountMin: 20000,
    amountMax: 35000,
    deadline: "15 Nov",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 200000,
    minMarks: 50,
    gender: "any",
    minorityOnly: true,
    docs: ["Aadhaar", "Minority Community Declaration", "Income Certificate", "Admission Letter", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Confirm minority community eligibility.",
      "Register on NSP and choose Post-Matric Minority scheme.",
      "Upload income, admission and community declaration documents.",
      "Submit form and track status on NSP dashboard.",
    ],
    translations: {
      hi: {
        name: "पोस्ट-मैट्रिक अल्पसंख्यक छात्रवृत्ति (अल्पसंख्यक कार्य मंत्रालय)",
        docs: ["\u0906\u0927\u093e\u0930", "\u0905\u0932\u094d\u092a\u0938\u0902\u0916\u094d\u092f\u0915 \u0938\u092e\u0941\u0926\u093e\u092f \u0918\u094b\u0937\u0923\u093e \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "अल्पसंख्यक समुदाय की पात्रता की पुष्टि करें।",
          "एनएसपी पर पंजीकरण करें और पोस्ट-मैट्रिक अल्पसंख्यक योजना चुनें।",
          "आय, प्रवेश और समुदाय घोषणा दस्तावेज़ अपलोड करें।",
          "फॉर्म जमा करें और एनएसपी डैशबोर्ड पर स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "merit-cum-means-minority",
    name: "Merit-cum-Means Scholarship for Minority Students",
    source: "https://scholarships.gov.in/",
    amountMin: 20000,
    amountMax: 50000,
    deadline: "30 Sep",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
    minorityOnly: true,
    docs: ["Aadhaar", "Minority Declaration", "Income Certificate", "10+2 Marksheet", "Admission Letter", "Bank Passbook"],
    steps: [
      "Verify you belong to a notified minority community.",
      "Apply on NSP under Merit-cum-Means Minority Scholarship.",
      "Ensure marks are above 50% in qualifying exam.",
      "Upload all required documents and submit before deadline.",
    ],
    translations: {
      hi: {
        name: "अल्पसंख्यक छात्रों के लिए मेरिट-कम-मीन्स छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0905\u0932\u094d\u092a\u0938\u0902\u0916\u094d\u092f\u0915 \u0918\u094b\u0937\u0923\u093e \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "10+2 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय से हैं।",
          "मेरिट-कम-मीन्स अल्पसंख्यक छात्रवृत्ति के तहत एनएसपी पर आवेदन करें।",
          "योग्यता परीक्षा में 50% से अधिक अंक सुनिश्चित करें।",
          "सभी आवश्यक दस्तावेज़ अपलोड करें और समय सीमा से पहले जमा करें।",
        ]
      }
    }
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
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "AICTE Institute Admission Letter", "Income Certificate", "Bank Details", "10+2 Marksheet"],
    steps: [
      "Confirm your college is AICTE-approved (check aicte-india.org).",
      "Apply via NSP under the AICTE Pragati scheme.",
      "Upload admission letter, income certificate and marksheet.",
      "Track approval through your institute and NSP portal.",
    ],
    translations: {
      hi: {
        name: "एआईसीटीई प्रगति छात्रवृत्ति (लड़कियों के लिए)",
        docs: ["\u0906\u0927\u093e\u0930", "\u090f\u0906\u0908\u0938\u0940\u091f\u0940\u0908 \u0938\u0902\u0938\u094d\u0925\u093e\u0928 \u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092c\u0948\u0902\u0915 \u0935\u093f\u0935\u0930\u0923", "10+2 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f"],
        steps: [
          "पुष्टि करें कि आपका कॉलेज एआईसीटीई-अनुमोदित है (aicte-india.org देखें)।",
          "एआईसीटीई प्रगति योजना के तहत एनएसपी पर आवेदन करें।",
          "प्रवेश पत्र, आय प्रमाण पत्र और मार्कशीट अपलोड करें।",
          "अपने संस्थान और एनएसपी पोर्टल के माध्यम से अनुमोदन ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "saksham-aicte",
    name: "AICTE Saksham Scholarship for Differently Abled Students",
    source: "https://www.aicte-india.org/",
    amountMin: 50000,
    amountMax: 50000,
    deadline: "30 Sep",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 800000,
    minMarks: 60,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    requiresDisability: true,
    docs: ["Disability Certificate (40%+ disability)", "Aadhaar", "AICTE Institute Admission Letter", "Income Certificate", "10+2 Marksheet"],
    steps: [
      "Confirm your institution is AICTE-approved.",
      "Ensure disability certificate shows 40% or more disability.",
      "Apply on NSP under AICTE Saksham scheme.",
      "Upload disability certificate, income proof and admission documents.",
      "Track your application on NSP after submission.",
    ],
    translations: {
      hi: {
        name: "एआईसीटीई सक्षम छात्रवृत्ति (दिव्यांग छात्रों के लिए)",
        docs: ["\u0926\u093f\u0935\u094d\u092f\u093e\u0902\u0917 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 (40%+ \u0935\u093f\u0915\u0932\u093e\u0902\u0917\u0924\u093e)", "\u0906\u0927\u093e\u0930", "\u090f\u0906\u0908\u0938\u0940\u091f\u0940\u0908 \u0938\u0902\u0938\u094d\u0925\u093e\u0928 \u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "10+2 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f"],
        steps: [
          "पुष्टि करें कि आपका संस्थान एआईसीटीई-अनुमोदित है।",
          "सुनिश्चित करें कि दिव्यांग प्रमाण पत्र में 40% या अधिक विकलांगता दर्ज हो।",
          "एआईसीटीई सक्षम योजना के तहत एनएसपी पर आवेदन करें।",
          "दिव्यांग प्रमाण पत्र, आय प्रमाण और प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करने के बाद एनएसपी पर आवेदन ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "swd-disability",
    name: "Scholarship for Students with Disabilities (DEPwD)",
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
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    requiresDisability: true,
    docs: ["Disability Certificate", "Aadhaar", "Income Certificate", "Academic Record", "Bank Passbook"],
    steps: [
      "Keep valid disability certificate issued by a government authority ready.",
      "Register on the DEPwD scholarship portal.",
      "Fill the scholarship form and upload disability, income and education proof.",
      "Submit and monitor sanction status on the portal.",
    ],
    translations: {
      hi: {
        name: "दिव्यांग छात्रों के लिए छात्रवृत्ति (DEPwD)",
        docs: ["\u0926\u093f\u0935\u094d\u092f\u093e\u0902\u0917 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u0927\u093e\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0936\u0948\u0915\u094d\u0937\u0923\u093f\u0915 \u0930\u093f\u0915\u0949\u0930\u094d\u0921", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "सरकारी प्राधिकरण द्वारा जारी वैध दिव्यांग प्रमाण पत्र तैयार रखें।",
          "DEPwD छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
          "छात्रवृत्ति फॉर्म भरें और दिव्यांगता, आय और शिक्षा प्रमाण अपलोड करें।",
          "जमा करें और पोर्टल पर स्वीकृति स्थिति की निगरानी करें।",
        ]
      }
    }
  },

  {
    id: "ishan-uday-northeast",
    name: "Ishan Uday Special Scholarship for North East Students",
    source: "https://scholarships.gov.in/",
    amountMin: 45000,
    amountMax: 54000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["AR", "AS", "MN", "ML", "MZ", "NL", "SK", "TR"],
    maxIncome: 450000,
    minMarks: 60,
    gender: "any",
    minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Domicile Certificate (North East state)", "Income Certificate", "Admission Letter", "10+2 Marksheet", "Bank Passbook"],
    steps: [
      "Confirm you are domiciled in a North Eastern state.",
      "Apply on NSP under Ishan Uday scheme.",
      "Upload domicile, income and academic documents.",
      "Submit and ensure institute verification is completed.",
    ],
    translations: {
      hi: {
        name: "उत्तर पूर्व छात्रों के लिए ईशान उदय विशेष छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 (\u0909\u0924\u094d\u0924\u0930 \u092a\u0942\u0930\u094d\u0935 \u0930\u093e\u091c\u094d\u092f)", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "10+2 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "पुष्टि करें कि आप किसी उत्तर पूर्वी राज्य के अधिवासी हैं।",
          "ईशान उदय योजना के तहत एनएसपी पर आवेदन करें।",
          "अधिवास, आय और शैक्षणिक दस्तावेज़ अपलोड करें।",
          "जमा करें और संस्थान सत्यापन पूरा होना सुनिश्चित करें।",
        ]
      }
    }
  },

  {
    id: "ews-central",
    name: "Central Sector Scheme for EWS Students",
    source: "https://scholarships.gov.in/",
    amountMin: 10000,
    amountMax: 20000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "EWS"],
    states: ["all"],
    maxIncome: 450000,
    minMarks: 80,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "EWS Certificate (issued by Tahsildar)", "Income Certificate", "Admission Proof", "12th Marksheet", "Bank Passbook"],
    steps: [
      "Obtain a valid EWS certificate from your Tahsildar or SDM office.",
      "Register on NSP and apply under Central Sector EWS scheme.",
      "Upload EWS certificate, income proof and academic documents.",
      "Submit before deadline and track verification on NSP.",
    ],
    translations: {
      hi: {
        name: "ईडब्ल्यूएस छात्रों के लिए केंद्रीय क्षेत्र योजना",
        docs: ["\u0906\u0927\u093e\u0930", "\u0908\u0921\u092c\u094d\u0932\u094d\u092f\u0942\u090f\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 (\u0924\u0939\u0938\u0940\u0932\u0926\u093e\u0930 \u0926\u094d\u0935\u093e\u0930\u093e \u091c\u093e\u0930\u0940)", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "12\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "अपने तहसीलदार या एसडीएम कार्यालय से वैध ईडब्ल्यूएस प्रमाण पत्र प्राप्त करें।",
          "एनएसपी पर पंजीकरण करें और केंद्रीय क्षेत्र ईडब्ल्यूएस योजना के तहत आवेदन करें।",
          "ईडब्ल्यूएस प्रमाण पत्र, आय प्रमाण और शैक्षणिक दस्तावेज़ अपलोड करें।",
          "समय सीमा से पहले जमा करें और एनएसपी पर सत्यापन ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "inspire-scholarship-dst",
    name: "INSPIRE Scholarship for Higher Education (DST)",
    source: "https://online-inspire.gov.in/",
    amountMin: 60000,
    amountMax: 80000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 9999999,
    minMarks: 80,
    gender: "any",
    minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Class 12 Marksheet (top 1% in board)", "Admission Letter (science course)", "Bank Passbook", "College Bonafide Certificate"],
    steps: [
      "Confirm you scored in the top 1% of your state board or scored 90%+ in Class 12.",
      "Confirm you are enrolled in a natural/basic science UG program.",
      "Register on online-inspire.gov.in and fill application.",
      "Upload marksheet, admission letter and bank details.",
      "Submit and await DST verification and approval.",
    ],
    translations: {
      hi: {
        name: "उच्च शिक्षा के लिए इंस्पायर छात्रवृत्ति (डीएसटी)",
        docs: ["\u0906\u0927\u093e\u0930", "12\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f (\u092c\u094b\u0930\u094d\u0921 \u092e\u0947\u0902 \u0936\u0940\u0930\u094d\u0937 1%)", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930 (\u0935\u093f\u091c\u094d\u091e\u093e\u0928 \u092a\u093e\u0920\u094d\u092f\u0915\u094d\u0930\u092e)", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915", "\u0915\u0949\u0932\u0947\u091c \u092c\u094b\u0928\u093e\u092b\u093e\u0907\u0921 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930"],
        steps: [
          "पुष्टि करें कि आपने राज्य बोर्ड में शीर्ष 1% स्कोर किया या 12वीं में 90%+ अंक प्राप्त किए।",
          "पुष्टि करें कि आप प्राकृतिक/मूल विज्ञान के स्नातक कार्यक्रम में नामांकित हैं।",
          "online-inspire.gov.in पर पंजीकरण करें और आवेदन भरें।",
          "मार्कशीट, प्रवेश पत्र और बैंक विवरण अपलोड करें।",
          "जमा करें और डीएसटी सत्यापन और अनुमोदन की प्रतीक्षा करें।",
        ]
      }
    }
  },

  {
    id: "bgms-minority-girls",
    name: "Begum Hazrat Mahal National Scholarship for Minority Girls",
    source: "https://www.minorityaffairs.gov.in/",
    amountMin: 5000,
    amountMax: 12000,
    deadline: "30 Sep",
    level: ["school"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 200000,
    minMarks: 50,
    gender: "female",
    minorityOnly: true,
    docs: ["Aadhaar", "Minority Community Certificate", "Income Certificate", "Previous Class Marksheet", "Bank Passbook", "School Bonafide Certificate"],
    steps: [
      "Confirm you are a girl student from a notified minority community.",
      "Apply through the Maulana Azad Education Foundation portal or NSP.",
      "Upload minority certificate, income proof and academic records.",
      "Submit before deadline and keep acknowledgment for follow-up.",
    ],
    translations: {
      hi: {
        name: "अल्पसंख्यक लड़कियों के लिए बेगम हजरत महल राष्ट्रीय छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0905\u0932\u094d\u092a\u0938\u0902\u0916\u094d\u092f\u0915 \u0938\u092e\u0941\u0926\u093e\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u093f\u091b\u0932\u0940 \u0915\u0915\u094d\u0937\u093e \u0915\u0940 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915", "\u0938\u094d\u0915\u0942\u0932 \u092c\u094b\u0928\u093e\u092b\u093e\u0907\u0921 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930"],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय की छात्रा हैं।",
          "मौलाना आज़ाद एजुकेशन फाउंडेशन पोर्टल या एनएसपी के माध्यम से आवेदन करें।",
          "अल्पसंख्यक प्रमाण पत्र, आय प्रमाण और शैक्षणिक रिकॉर्ड अपलोड करें।",
          "समय सीमा से पहले जमा करें और फॉलो-अप के लिए पावती सुरक्षित रखें।",
        ]
      }
    }
  },

  {
    id: "nmms-class8",
    name: "National Means-cum-Merit Scholarship (NMMS)",
    source: "https://scholarships.gov.in/",
    amountMin: 12000,
    amountMax: 12000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 150000,
    minMarks: 55,
    gender: "any",
 minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Income Certificate", "Class 7 Marksheet (55%+)", "School Bonafide Certificate", "Bank Passbook"],
    steps: [
      "Appear for the NMMS state-level exam conducted by your State Education Board.",
      "If selected, register on NSP with your NMMS roll number and selection letter.",
      "Upload income certificate and academic documents.",
      "Submit before deadline and track renewal annually while continuing in school.",
    ],
    translations: {
      hi: {
        name: "राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति (एनएमएमएस)",
        docs: ["\u0906\u0927\u093e\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "7\u0935\u0940\u0902 \u0915\u0940 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f (55%+)", "\u0938\u094d\u0915\u0942\u0932 \u092c\u094b\u0928\u093e\u092b\u093e\u0907\u0921 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "राज्य शिक्षा बोर्ड द्वारा आयोजित एनएमएमएस राज्य स्तरीय परीक्षा में भाग लें।",
          "चयनित होने पर एनएमएमएस रोल नंबर और चयन पत्र के साथ एनएसपी पर पंजीकरण करें।",
          "आय प्रमाण पत्र और शैक्षणिक दस्तावेज़ अपलोड करें।",
          "समय सीमा से पहले जमा करें और स्कूल जारी रहने तक प्रतिवर्ष नवीनीकरण ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "pm-yasasvi-obc",
    name: "PM YASASVI Scholarship for OBC/EBC/DNT Students",
    source: "https://scholarships.gov.in/",
    amountMin: 75000,
    amountMax: 125000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["OBC", "EWS"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 60,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "OBC/EBC/DNT Certificate", "Income Certificate", "Class 8 or 10 Marksheet", "Admission Proof in Class 9 or 11", "Bank Passbook"],
    steps: [
      "Appear for the PM YASASVI entrance test (YET) conducted by NTA.",
      "Register on NSP after result declaration using your YET score.",
      "Select PM YASASVI scheme and upload all required documents.",
      "Submit and track verification through your school and NSP.",
    ],
    translations: {
      hi: {
        name: "ओबीसी/ईबीसी/डीएनटी छात्रों के लिए पीएम यशस्वी छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0913\u092c\u0940\u0938\u0940/\u0908\u092c\u0940\u0938\u0940/\u0921\u0940\u090f\u0928\u091f\u0940 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "8\u0935\u0940\u0902 \u092f\u093e 10\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "9\u0935\u0940\u0902 \u092f\u093e 11\u0935\u0940\u0902 \u092e\u0947\u0902 \u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "एनटीए द्वारा आयोजित पीएम यशस्वी प्रवेश परीक्षा (YET) में भाग लें।",
          "परिणाम घोषणा के बाद अपने YET स्कोर का उपयोग करके एनएसपी पर पंजीकरण करें।",
          "पीएम यशस्वी योजना चुनें और सभी आवश्यक दस्तावेज़ अपलोड करें।",
          "जमा करें और अपने स्कूल और एनएसपी के माध्यम से सत्यापन ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "central-sector-merit",
    name: "Central Sector Scheme of Scholarships for College Students",
    source: "https://scholarships.gov.in/",
    amountMin: 10000,
    amountMax: 20000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 450000,
    minMarks: 80,
    gender: "any",
 minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Class 12 Marksheet (top 20% in board)", "College Admission Letter", "Income Certificate", "Bank Passbook"],
    steps: [
      "Confirm you scored in the top 20 percentile of students in Class 12 from your board.",
      "Register on NSP and select Central Sector Scholarship for College students.",
      "Upload Class 12 marksheet, admission letter and income documents.",
      "Submit and track through NSP — scholarship renews annually on passing.",
    ],
    translations: {
      hi: {
        name: "कॉलेज छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति योजना",
        docs: ["\u0906\u0927\u093e\u0930", "12\u0935\u0940\u0902 \u0915\u0940 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f (\u092c\u094b\u0930\u094d\u0921 \u092e\u0947\u0902 \u0936\u0940\u0930\u094d\u0937 20%)", "\u0915\u0949\u0932\u0947\u091c \u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "पुष्टि करें कि आपने बोर्ड में 12वीं कक्षा के शीर्ष 20 प्रतिशत में स्कोर किया।",
          "एनएसपी पर पंजीकरण करें और कॉलेज छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति चुनें।",
          "12वीं मार्कशीट, प्रवेश पत्र और आय दस्तावेज़ अपलोड करें।",
          "जमा करें और एनएसपी के माध्यम से ट्रैक करें — उत्तीर्ण होने पर प्रतिवर्ष नवीनीकरण होता है।",
        ]
      }
    }
  },

  {
    id: "nsp-premat-gen-poor",
    name: "NSP Pre-Matric Scholarship for Students of EWS/Low Income Families",
    source: "https://scholarships.gov.in/",
    amountMin: 5000,
    amountMax: 10000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["GEN", "EWS"],
    states: ["all"],
    maxIncome: 100000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "EWS Certificate or Income Certificate (below \u20b91L)", "Previous Class Marksheet", "School Bonafide", "Bank Passbook"],
    steps: [
      "Obtain an income certificate or EWS certificate from your local government office.",
      "Register on NSP and select the pre-matric scholarship for your category.",
      "Upload income proof, marksheet and school bonafide certificate.",
      "Submit and note your application ID for follow-up.",
    ],
    translations: {
      hi: {
        name: "ईडब्ल्यूएस/कम आय परिवारों के छात्रों के लिए एनएसपी प्री-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0908\u0921\u092c\u094d\u0932\u094d\u092f\u0942\u090f\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 \u092f\u093e \u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 (\u20b91L \u0938\u0947 \u0915\u092e)", "\u092a\u093f\u091b\u0932\u0940 \u0915\u0915\u094d\u0937\u093e \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u0938\u094d\u0915\u0942\u0932 \u092c\u094b\u0928\u093e\u092b\u093e\u0907\u0921", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "अपने स्थानीय सरकारी कार्यालय से आय प्रमाण पत्र या ईडब्ल्यूएस प्रमाण पत्र प्राप्त करें।",
          "एनएसपी पर पंजीकरण करें और अपनी श्रेणी के लिए प्री-मैट्रिक छात्रवृत्ति चुनें।",
          "आय प्रमाण, मार्कशीट और स्कूल बोनाफाइड प्रमाण पत्र अपलोड करें।",
          "जमा करें और फॉलो-अप के लिए अपना आवेदन आईडी नोट करें।",
        ]
      }
    }
  },

  {
    id: "dr-ambedkar-sc-st",
    name: "Dr. Ambedkar Post-Matric Scholarship for SC/ST (Class 11–12)",
    source: "https://scholarships.gov.in/",
    amountMin: 10000,
    amountMax: 20000,
    deadline: "30 Nov",
    level: ["school"],
    categories: ["SC", "ST"],
    states: ["all"],
    maxIncome: 250000,
    minMarks: 45,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Class 10 Marksheet", "School Admission Proof for Class 11/12", "Bank Passbook"],
    steps: [
      "Register on NSP and select the Dr. Ambedkar Post-Matric scholarship.",
      "Upload caste certificate, income certificate and Class 10 marksheet.",
      "Fill in school and admission details for Class 11 or 12.",
      "Submit before deadline and get institute verification done.",
    ],
    translations: {
      hi: {
        name: "डॉ. अंबेडकर एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति (कक्षा 11–12)",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "10\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "11\u0935\u0940\u0902/12\u0935\u0940\u0902 \u0915\u0947 \u0932\u093f\u090f \u0938\u094d\u0915\u0942\u0932 \u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "एनएसपी पर पंजीकरण करें और डॉ. अंबेडकर पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
          "जाति प्रमाण पत्र, आय प्रमाण पत्र और 10वीं मार्कशीट अपलोड करें।",
          "कक्षा 11 या 12 के लिए स्कूल और प्रवेश विवरण भरें।",
          "समय सीमा से पहले जमा करें और संस्थान सत्यापन करवाएं।",
        ]
      }
    }
  },

  {
    id: "girls-sc-cbse",
    name: "CBSE Single Girl Child Scholarship",
    source: "https://cbse.gov.in/",
    amountMin: 6000,
    amountMax: 6000,
    deadline: "31 Dec",
    level: ["school"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 9999999,
    minMarks: 60,
    gender: "female",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Class 10 CBSE Marksheet (60%+)", "Single Girl Child Affidavit from parents", "School Bonafide Certificate"],
    steps: [
      "Confirm you are the only child in your family and studying in a CBSE school.",
      "Get a notarised single-girl-child affidavit from your parents.",
      "Apply on the CBSE official website under scholarships section.",
      "Upload marksheet and affidavit and submit before deadline.",
    ],
    translations: {
      hi: {
        name: "सीबीएसई एकल बालिका छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "10\u0935\u0940\u0902 \u0938\u0940\u092c\u0940\u090f\u0938\u0908 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f (60%+)", "\u092e\u093e\u0924\u093e-\u092a\u093f\u0924\u093e \u0938\u0947 \u090f\u0915\u0932 \u092c\u093e\u0932\u093f\u0915\u093e \u0936\u092a\u0925 \u092a\u0924\u094d\u0930", "\u0938\u094d\u0915\u0942\u0932 \u092c\u094b\u0928\u093e\u092b\u093e\u0907\u0921 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930"],
        steps: [
          "पुष्टि करें कि आप परिवार की एकमात्र संतान हैं और सीबीएसई स्कूल में पढ़ रही हैं।",
          "माता-पिता से नोटरीकृत एकल-बालिका शपथ पत्र प्राप्त करें।",
          "छात्रवृत्ति अनुभाग के तहत सीबीएसई आधिकारिक वेबसाइट पर आवेदन करें।",
          "मार्कशीट और शपथ पत्र अपलोड करें और समय सीमा से पहले जमा करें।",
        ]
      }
    }
  },

  // ─── STATE SCHEMES ────────────────────────────────────────────────────────

  {
    id: "up-scholarship",
    name: "Uttar Pradesh State Scholarship (Pre and Post Matric)",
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
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "UP Domicile Certificate", "Income Certificate", "Fee Details", "Marksheet", "Bank Passbook"],
    steps: [
      "Create profile on UP Scholarship Portal (scholarship.up.gov.in).",
      "Fill profile, institute details and academic details carefully.",
      "Upload all required documents and verify bank details.",
      "Submit and track status through the portal dashboard.",
    ],
    translations: {
      hi: {
        name: "उत्तर प्रदेश राज्य छात्रवृत्ति (प्री और पोस्ट मैट्रिक)",
        docs: ["\u0906\u0927\u093e\u0930", "\u092f\u0942\u092a\u0940 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0936\u0941\u0932\u094d\u0915 \u0935\u093f\u0935\u0930\u0923", "\u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "यूपी छात्रवृत्ति पोर्टल (scholarship.up.gov.in) पर प्रोफ़ाइल बनाएं।",
          "प्रोफ़ाइल, संस्थान विवरण और शैक्षणिक विवरण ध्यानपूर्वक भरें।",
          "सभी आवश्यक दस्तावेज़ अपलोड करें और बैंक विवरण सत्यापित करें।",
          "जमा करें और पोर्टल डैशबोर्ड के माध्यम से स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "mh-ebc-scholarship",
    name: "Maharashtra EBC/NBC Scholarship",
    source: "https://mahaeschol.maharashtra.gov.in/",
    amountMin: 10000,
    amountMax: 20000,
    deadline: "31 Dec",
    level: ["school", "ug"],
    categories: ["GEN", "EWS"],
    states: ["MH"],
    maxIncome: 100000,
    minMarks: 50,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Maharashtra Domicile", "Income Certificate (below 1 lakh)", "Admission Proof", "Marksheet"],
    steps: [
      "Register on MahaEschol portal (mahaeschol.maharashtra.gov.in).",
      "Select EBC/NBC scheme and fill application form.",
      "Upload income certificate showing income below ₹1 lakh.",
      "Submit and track through the state portal.",
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र ईबीसी/एनबीसी छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u092e\u0939\u093e\u0930\u093e\u0937\u094d\u091f\u094d\u0930 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930 (1 \u0932\u093e\u0916 \u0938\u0947 \u0915\u092e)", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f"],
        steps: [
          "महाईस्कोल पोर्टल (mahaeschol.maharashtra.gov.in) पर पंजीकरण करें।",
          "ईबीसी/एनबीसी योजना चुनें और आवेदन फॉर्म भरें।",
          "₹1 लाख से कम आय दर्शाने वाला आय प्रमाण पत्र अपलोड करें।",
          "जमा करें और राज्य पोर्टल के माध्यम से ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "mh-obc-scholarship",
    name: "Maharashtra Post-Matric Scholarship for OBC/SBC/VJNT Students",
    source: "https://mahaeschol.maharashtra.gov.in/",
    amountMin: 12000,
    amountMax: 24000,
    deadline: "31 Dec",
    level: ["ug"],
    categories: ["OBC"],
    states: ["MH"],
    maxIncome: 800000,
    minMarks: 50,
    gender: "any",
 minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Caste Certificate", "Caste Validity Certificate", "Income Certificate", "Admission Letter", "Fee Receipt"],
    steps: [
      "Register on MahaEschol portal.",
      "Select the OBC/SBC/VJNT Post-Matric scheme.",
      "Upload caste certificate and caste validity certificate.",
      "Fill in admission and fee details and submit.",
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र ओबीसी/एसबीसी/वीजेएनटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u091c\u093e\u0924\u093f \u0935\u0948\u0927\u0924\u093e \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "महाईस्कोल पोर्टल पर पंजीकरण करें।",
          "ओबीसी/एसबीसी/वीजेएनटी पोस्ट-मैट्रिक योजना चुनें।",
          "जाति प्रमाण पत्र और जाति वैधता प्रमाण पत्र अपलोड करें।",
          "प्रवेश और शुल्क विवरण भरें और जमा करें।",
        ]
      }
    }
  },

  {
    id: "mh-sc-scholarship",
    name: "Maharashtra Post-Matric Scholarship for SC/ST Students",
    source: "https://mahaeschol.maharashtra.gov.in/",
    amountMin: 15000,
    amountMax: 30000,
    deadline: "31 Dec",
    level: ["ug"],
    categories: ["SC", "ST"],
    states: ["MH"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Admission Letter", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Register on MahaEschol portal.",
      "Select SC/ST post-matric scholarship.",
      "Upload caste, income and admission documents.",
      "Submit and track through MahaEschol dashboard.",
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "महाईस्कोल पोर्टल पर पंजीकरण करें।",
          "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
          "जाति, आय और प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करें और महाईस्कोल डैशबोर्ड के माध्यम से ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "dl-sc-obc-scholarship",
    name: "Delhi SC/ST/OBC Post-Matric Scholarship",
    source: "https://scholarships.gov.in/",
    amountMin: 10000,
    amountMax: 22000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["SC", "ST", "OBC"],
    states: ["DL"],
    maxIncome: 200000,
    minMarks: 50,
    gender: "any",
 minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Delhi Domicile Certificate", "Caste Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Apply through NSP or Delhi government scholarship portal.",
      "Select the SC/ST/OBC post-matric category.",
      "Upload domicile, caste and income documents.",
      "Submit and follow up with your institution for verification.",
    ],
    translations: {
      hi: {
        name: "दिल्ली एससी/एसटी/ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0926\u093f\u0932\u094d\u0932\u0940 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "एनएसपी या दिल्ली सरकार छात्रवृत्ति पोर्टल पर आवेदन करें।",
          "एससी/एसटी/ओबीसी पोस्ट-मैट्रिक श्रेणी चुनें।",
          "अधिवास, जाति और आय दस्तावेज़ अपलोड करें।",
          "जमा करें और सत्यापन के लिए अपने संस्थान से संपर्क करें।",
        ]
      }
    }
  },

  {
    id: "tn-sc-scholarship",
    name: "Tamil Nadu SC/ST Post-Matric Scholarship",
    source: "https://www.adi-dravidar.tn.gov.in/",
    amountMin: 12000,
    amountMax: 24000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["SC", "ST"],
    states: ["TN"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Community Certificate", "Income Certificate", "Admission Letter", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Visit the Adi Dravidar Welfare portal or apply through NSP.",
      "Select the post-matric SC/ST scholarship.",
      "Upload community certificate, income and admission documents.",
      "Submit and monitor approval status through the portal.",
    ],
    translations: {
      hi: {
        name: "तमिलनाडु एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0938\u092e\u0941\u0926\u093e\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u0924\u094d\u0930", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "आदि द्रविड़ कल्याण पोर्टल पर जाएं या एनएसपी के माध्यम से आवेदन करें।",
          "पोस्ट-मैट्रिक एससी/एसटी छात्रवृत्ति चुनें।",
          "समुदाय प्रमाण पत्र, आय और प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करें और पोर्टल के माध्यम से अनुमोदन स्थिति की निगरानी करें।",
        ]
      }
    }
  },

  {
    id: "ka-sc-scholarship",
    name: "Karnataka SC/ST Post-Matric Scholarship",
    source: "https://sw.kar.nic.in/",
    amountMin: 12000,
    amountMax: 25000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["SC", "ST"],
    states: ["KA"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Caste Certificate", "Karnataka Domicile", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on the Karnataka Social Welfare portal (sw.kar.nic.in).",
      "Select the post-matric scholarship for SC/ST.",
      "Upload caste, income and domicile documents.",
      "Submit and verify through your institution.",
    ],
    translations: {
      hi: {
        name: "कर्नाटक एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0915\u0930\u094d\u0928\u093e\u091f\u0915 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "कर्नाटक समाज कल्याण पोर्टल (sw.kar.nic.in) पर पंजीकरण करें।",
          "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
          "जाति, आय और अधिवास दस्तावेज़ अपलोड करें।",
          "जमा करें और अपने संस्थान के माध्यम से सत्यापन करें।",
        ]
      }
    }
  },

  {
    id: "gj-sc-scholarship",
    name: "Gujarat SC/ST Post-Matric Scholarship",
    source: "https://esamajkalyan.gujarat.gov.in/",
    amountMin: 10000,
    amountMax: 22000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["SC", "ST"],
    states: ["GJ"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Caste Certificate", "Gujarat Domicile", "Income Certificate", "Admission Proof", "Bank Passbook"],
    steps: [
      "Register on eSamajKalyan portal (esamajkalyan.gujarat.gov.in).",
      "Select the SC/ST post-matric scholarship scheme.",
      "Upload caste, income and domicile documents.",
      "Submit and track status on the portal dashboard.",
    ],
    translations: {
      hi: {
        name: "गुजरात एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0917\u0941\u091c\u0930\u093e\u0924 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "ई-समाजकल्याण पोर्टल (esamajkalyan.gujarat.gov.in) पर पंजीकरण करें।",
          "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति योजना चुनें।",
          "जाति, आय और अधिवास दस्तावेज़ अपलोड करें।",
          "जमा करें और पोर्टल डैशबोर्ड पर स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "gj-obc-scholarship",
    name: "Gujarat OBC Post-Matric Scholarship",
    source: "https://esamajkalyan.gujarat.gov.in/",
    amountMin: 8000,
    amountMax: 18000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["OBC"],
    states: ["GJ"],
    maxIncome: 150000,
    minMarks: 50,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "OBC Certificate", "Gujarat Domicile", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on eSamajKalyan portal.",
      "Select OBC post-matric scholarship.",
      "Upload OBC certificate, income and admission proof.",
      "Submit application and complete institute verification.",
    ],
    translations: {
      hi: {
        name: "गुजरात ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0913\u092c\u0940\u0938\u0940 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0917\u0941\u091c\u0930\u093e\u0924 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "ई-समाजकल्याण पोर्टल पर पंजीकरण करें।",
          "ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
          "ओबीसी प्रमाण पत्र, आय और प्रवेश प्रमाण अपलोड करें।",
          "आवेदन जमा करें और संस्थान सत्यापन पूरा करें।",
        ]
      }
    }
  },

  {
    id: "wb-svmcm",
    name: "Swami Vivekananda Merit-cum-Means Scholarship (West Bengal)",
    source: "https://svmcm.wbhed.gov.in/",
    amountMin: 12000,
    amountMax: 36000,
    deadline: "31 Dec",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["WB"],
    maxIncome: 250000,
    minMarks: 60,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "West Bengal Domicile Certificate", "Income Certificate", "Admission Proof", "Class 12 Marksheet", "Bank Passbook"],
    steps: [
      "Visit svmcm.wbhed.gov.in and register with your details.",
      "Select the correct course category during application.",
      "Upload domicile, income and academic documents.",
      "Submit and track status through the WB scholarship portal.",
    ],
    translations: {
      hi: {
        name: "स्वामी विवेकानंद मेरिट-कम-मीन्स छात्रवृत्ति (पश्चिम बंगाल)",
        docs: ["\u0906\u0927\u093e\u0930", "\u092a\u0936\u094d\u091a\u093f\u092e \u092c\u0902\u0917\u093e\u0932 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "12\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "svmcm.wbhed.gov.in पर जाएं और अपने विवरण के साथ पंजीकरण करें।",
          "आवेदन के दौरान सही पाठ्यक्रम श्रेणी चुनें।",
          "अधिवास, आय और शैक्षणिक दस्तावेज़ अपलोड करें।",
          "जमा करें और WB छात्रवृत्ति पोर्टल के माध्यम से स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "rj-cm-scholarship",
    name: "Rajasthan Mukhyamantri Ucch Shiksha Scholarship",
    source: "https://hte.rajasthan.gov.in/",
    amountMin: 5000,
    amountMax: 10000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["Other"],
    maxIncome: 250000,
    minMarks: 60,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Rajasthan Domicile Certificate", "Class 12 Marksheet (60%+)", "Income Certificate", "Admission Proof", "Bank Passbook"],
    steps: [
      "Visit hte.rajasthan.gov.in and register with your Aadhaar.",
      "Select the Mukhyamantri Ucch Shiksha Scholarship scheme.",
      "Upload domicile, marksheet and income documents.",
      "Submit and track through the Rajasthan higher education portal.",
    ],
    translations: {
      hi: {
        name: "राजस्थान मुख्यमंत्री उच्च शिक्षा छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0930\u093e\u091c\u0938\u094d\u0925\u093e\u0928 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "12\u0935\u0940\u0902 \u092e\u093e\u0930\u094d\u0915\u0936\u0940\u091f (60%+)", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "hte.rajasthan.gov.in पर जाएं और अपने आधार से पंजीकरण करें।",
          "मुख्यमंत्री उच्च शिक्षा छात्रवृत्ति योजना चुनें।",
          "अधिवास, मार्कशीट और आय दस्तावेज़ अपलोड करें।",
          "जमा करें और राजस्थान उच्च शिक्षा पोर्टल के माध्यम से ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "br-medhasoft",
    name: "Bihar Medhasoft Post-Matric Scholarship",
    source: "https://medhasoft.bih.nic.in/",
    amountMin: 8000,
    amountMax: 25000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["SC", "ST", "OBC", "EWS"],
    states: ["Other"],
    maxIncome: 250000,
    minMarks: 45,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Bihar Domicile Certificate", "Caste Certificate", "Income Certificate", "Admission Proof", "Bank Passbook"],
    steps: [
      "Register on medhasoft.bih.nic.in using your Aadhaar.",
      "Select your caste/category based post-matric scholarship.",
      "Upload caste, income and domicile documents.",
      "Submit and follow up with your college for institute verification.",
    ],
    translations: {
      hi: {
        name: "बिहार मेधासॉफ्ट पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u092c\u093f\u0939\u093e\u0930 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "अपने आधार का उपयोग करके medhasoft.bih.nic.in पर पंजीकरण करें।",
          "अपनी जाति/वर्ग आधारित पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
          "जाति, आय और अधिवास दस्तावेज़ अपलोड करें।",
          "जमा करें और संस्थान सत्यापन के लिए अपने कॉलेज से संपर्क करें।",
        ]
      }
    }
  },

  {
    id: "ka-vidyasiri",
    name: "Karnataka Vidyasiri Post-Matric Scholarship",
    source: "https://ssp.postmatric.karnataka.gov.in/",
    amountMin: 10000,
    amountMax: 22000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["SC", "ST", "OBC", "EWS"],
    states: ["KA"],
    maxIncome: 250000,
    minMarks: 50,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Karnataka Domicile", "Caste Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on the Karnataka SSP portal (ssp.postmatric.karnataka.gov.in).",
      "Select Vidyasiri scholarship under your caste category.",
      "Upload caste, income and admission documents.",
      "Submit and track status on the SSP portal dashboard.",
    ],
    translations: {
      hi: {
        name: "कर्नाटक विद्यासिरी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0915\u0930\u094d\u0928\u093e\u091f\u0915 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u091c\u093e\u0924\u093f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u0936\u0941\u0932\u094d\u0915 \u0930\u0938\u0940\u0926"],
        steps: [
          "कर्नाटक एसएसपी पोर्टल (ssp.postmatric.karnataka.gov.in) पर पंजीकरण करें।",
          "अपनी जाति श्रेणी के तहत विद्यासिरी छात्रवृत्ति चुनें।",
          "जाति, आय और प्रवेश दस्तावेज़ अपलोड करें।",
          "जमा करें और एसएसपी पोर्टल डैशबोर्ड पर स्थिति ट्रैक करें।",
        ]
      }
    }
  },

  {
    id: "tn-first-gen",
    name: "Tamil Nadu First Generation Graduate Scholarship",
    source: "https://www.tn.gov.in/",
    amountMin: 12000,
    amountMax: 24000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["TN"],
    maxIncome: 200000,
    minMarks: 55,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: ["Aadhaar", "Tamil Nadu Domicile", "Declaration that neither parent is a graduate", "Income Certificate", "Admission Proof", "Bank Passbook"],
    steps: [
      "Confirm neither of your parents holds a graduation degree.",
      "Apply through the Tamil Nadu state scholarship portal or your college.",
      "Upload domicile, income and first-generation declaration documents.",
      "Submit and track through the state higher education department.",
    ],
    translations: {
      hi: {
        name: "तमिलनाडु प्रथम पीढ़ी स्नातक छात्रवृत्ति",
        docs: ["\u0906\u0927\u093e\u0930", "\u0924\u092e\u093f\u0932\u0928\u093e\u0921\u0941 \u0905\u0927\u093f\u0935\u093e\u0938 \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u0918\u094b\u0937\u0923\u093e \u0915\u093f \u092e\u093e\u0924\u093e-\u092a\u093f\u0924\u093e \u092e\u0947\u0902 \u0938\u0947 \u0915\u094b\u0908 \u092d\u0940 \u0938\u094d\u0928\u093e\u0924\u0915 \u0928\u0939\u0940\u0902 \u0939\u0948", "\u0906\u092f \u092a\u094d\u0930\u092e\u093e\u0923 \u092a\u0924\u094d\u0930", "\u092a\u094d\u0930\u0935\u0947\u0936 \u092a\u094d\u0930\u092e\u093e\u0923", "\u092c\u0948\u0902\u0915 \u092a\u093e\u0938\u092c\u0941\u0915"],
        steps: [
          "पुष्टि करें कि आपके माता-पिता में से कोई भी स्नातक डिग्री धारक नहीं है।",
          "तमिलनाडु राज्य छात्रवृत्ति पोर्टल या अपने कॉलेज के माध्यम से आवेदन करें।",
          "अधिवास, आय और प्रथम पीढ़ी घोषणा दस्तावेज़ अपलोड करें।",
          "जमा करें और राज्य उच्च शिक्षा विभाग के माध्यम से ट्रैक करें।",
        ]
      }
  
  },


  id: "nsp-pms-obc-ebc-dnt",
    name: "Pre-Matric Scholarship for OBC, EBC and DNT Students",
    source: "https://scholarships.gov.in/",
    amountMin: 4500,
    amountMax: 7000,
    deadline: "31 Oct",
    level: ["school"],
    categories: ["OBC", "EWS"],
    states: ["all"],
    maxIncome: 270000,
    minMarks: 50,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: [
      "Aadhaar",
      "OBC / EBC / DNT Certificate issued by competent authority",
      "Income Certificate",
      "Previous Class Marksheet",
      "Bank Passbook (student's account)",
      "School Bonafide Certificate",
    ],
    steps: [
      "Register on National Scholarship Portal (scholarships.gov.in) and complete One Time Registration.",
      "Complete Aadhaar eKYC verification before applying.",
      "Select 'Pre-Matric Scholarship for OBC/EBC/DNT' under Ministry of Social Justice & Empowerment.",
      "Fill the application form with school and personal details.",
      "Upload OBC/EBC/DNT certificate, income certificate and previous marksheet.",
      "Submit before deadline and keep the acknowledgment receipt for follow-up.",
    ],
    translations: {
      hi: {
        name: "ओबीसी, ईबीसी और डीएनटी छात्रों के लिए प्री-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
          "सक्षम प्राधिकारी द्वारा जारी ओबीसी / ईबीसी / डीएनटी प्रमाण पत्र",
          "आय प्रमाण पत्र",
          "पिछली कक्षा की मार्कशीट",
          "बैंक पासबुक (छात्र का खाता)",
          "स्कूल बोनाफाइड प्रमाण पत्र",
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें और वन टाइम रजिस्ट्रेशन पूरा करें।",
          "आवेदन से पहले आधार ई-केवाईसी सत्यापन पूरा करें।",
          "सामाजिक न्याय एवं अधिकारिता मंत्रालय के तहत 'ओबीसी/ईबीसी/डीएनटी प्री-मैट्रिक छात्रवृत्ति' चुनें।",
          "स्कूल और व्यक्तिगत विवरण के साथ आवेदन फॉर्म भरें।",
          "ओबीसी/ईबीसी/डीएनटी प्रमाण पत्र, आय प्रमाण पत्र और मार्कशीट अपलोड करें।",
          "समय सीमा से पहले जमा करें और पावती रसीद सुरक्षित रखें।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Social Justice & Empowerment.
    // Post-Matric (Class 11 and above including UG/PG) for OBC students.
    // Income ceiling ₹1.5 lakh per MoSJ&E guidelines.
    id: "nsp-postmat-obc-msje",
    name: "Post-Matric Scholarship for OBC Students (MoSJ&E)",
    source: "https://scholarships.gov.in/",
    amountMin: 12000,
    amountMax: 25000,
    deadline: "30 Nov",
    level: ["school", "ug"],
    categories: ["OBC"],
    states: ["all"],
    maxIncome: 150000,
    minMarks: 50,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: [
      "Aadhaar",
      "OBC Certificate (Non-Creamy Layer)",
      "Income Certificate",
      "Admission Proof / Fee Receipt",
      "Previous Year Marksheet",
      "Bank Passbook",
    ],
    steps: [
      "Log in or register on National Scholarship Portal.",
      "Select 'Post-Matric Scholarship for OBC' under Ministry of Social Justice & Empowerment.",
      "Verify your OBC (Non-Creamy Layer) certificate is current and valid.",
      "Fill academic and personal details in the application form.",
      "Upload all required documents and submit.",
      "Your institute must complete online verification — follow up with your school or college.",
    ],
    translations: {
      hi: {
        name: "ओबीसी छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति (सामाजिक न्याय मंत्रालय)",
        docs: [
          "आधार",
          "ओबीसी प्रमाण पत्र (नॉन-क्रीमी लेयर)",
          "आय प्रमाण पत्र",
          "प्रवेश प्रमाण / शुल्क रसीद",
          "पिछले वर्ष की मार्कशीट",
          "बैंक पासबुक",
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर लॉगिन या पंजीकरण करें।",
          "सामाजिक न्याय एवं अधिकारिता मंत्रालय के तहत 'ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति' चुनें।",
          "पुष्टि करें कि आपका ओबीसी (नॉन-क्रीमी लेयर) प्रमाण पत्र वैध और अद्यतन है।",
          "आवेदन फॉर्म में शैक्षणिक और व्यक्तिगत विवरण भरें।",
          "सभी आवश्यक दस्तावेज़ अपलोड करें और जमा करें।",
          "आपके संस्थान को ऑनलाइन सत्यापन पूरा करना होगा — अपने स्कूल या कॉलेज से अनुरोध करें।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP under MoSJ&E.
    // Top Class Education Scheme for SC Students — covers full tuition + maintenance
    // at 266 notified premier institutions. UG/PG at notified institutes only.
    // minMarks set to 60 per scheme guidelines.
    id: "top-class-sc",
    name: "Top Class Education Scheme for SC Students",
    source: "https://scholarships.gov.in/",
    amountMin: 110000,
    amountMax: 200000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["SC"],
    states: ["all"],
    maxIncome: 600000,
    minMarks: 60,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: [
      "Aadhaar",
      "SC Certificate",
      "Income Certificate (all sources)",
      "Admission Letter from notified premier institution",
      "Fee Structure / Demand Letter from institute",
      "Previous Year Marksheet",
      "Bank Passbook",
    ],
    steps: [
      "Confirm your college is on the list of 266 notified premier institutions (check NSP or MoSJ&E website).",
      "Register on NSP and complete OTR and Aadhaar eKYC.",
      "Select 'Top Class Education Scheme for SC Students' and fill the application.",
      "Upload SC certificate, income proof and admission letter from your notified institution.",
      "Submit and ensure your institute verifies your application on the NSP portal.",
    ],
    translations: {
      hi: {
        name: "अनुसूचित जाति छात्रों के लिए टॉप क्लास शिक्षा योजना",
        docs: [
          "आधार",
          "अनुसूचित जाति प्रमाण पत्र",
          "आय प्रमाण पत्र (सभी स्रोत)",
          "अधिसूचित प्रमुख संस्थान से प्रवेश पत्र",
          "संस्थान से शुल्क संरचना / मांग पत्र",
          "पिछले वर्ष की मार्कशीट",
          "बैंक पासबुक",
        ],
        steps: [
          "पुष्टि करें कि आपका कॉलेज 266 अधिसूचित प्रमुख संस्थानों की सूची में है।",
          "एनएसपी पर पंजीकरण करें और ओटीआर व आधार ई-केवाईसी पूरा करें।",
          "'एससी छात्रों के लिए टॉप क्लास शिक्षा योजना' चुनें और आवेदन भरें।",
          "एससी प्रमाण पत्र, आय प्रमाण और प्रवेश पत्र अपलोड करें।",
          "जमा करें और अपने संस्थान से एनएसपी पर सत्यापन करवाएं।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Tribal Affairs.
    // National Fellowship for Higher Education of ST Students — 
    // M.Phil / PhD level. Covers JRF + SRF rates. Fresh application only.
    // Administered via UGC but listed and applied through NSP.
    id: "nfhe-st",
    name: "National Fellowship for Higher Education of ST Students",
    source: "https://scholarships.gov.in/",
    amountMin: 25000,
    amountMax: 28000,
    deadline: "31 Dec (tentative)",
    level: ["ug"],   // 'ug' used as proxy for post-graduation/research; app-level note below
    categories: ["ST"],
    states: ["all"],
    maxIncome: 9999999,   // No income bar for this fellowship
    minMarks: 55,
    gender: "any",
minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    note: "For M.Phil/PhD students only. 'ug' level used for matching — verify you are enrolled in a recognised M.Phil or PhD programme.",
    docs: [
      "Aadhaar",
      "ST Certificate",
      "NET/SLET Scorecard or M.Phil/PhD Enrolment Certificate",
      "Admission Letter from UGC-recognised university",
      "Supervisor's Certificate",
      "Bank Passbook",
    ],
    steps: [
      "Confirm you are enrolled in an M.Phil or PhD programme at a UGC-recognised university.",
      "Register on NSP and complete One Time Registration with Aadhaar eKYC.",
      "Select 'National Fellowship for Higher Education of ST Students' under Ministry of Tribal Affairs.",
      "Fill academic and research details in the application form.",
      "Upload ST certificate, enrolment letter, supervisor's certificate and bank details.",
      "Submit before deadline. Shortlisting is done by Ministry of Tribal Affairs.",
    ],
    translations: {
      hi: {
        name: "एसटी छात्रों के उच्च शिक्षा के लिए राष्ट्रीय फेलोशिप",
        docs: [
          "आधार",
          "अनुसूचित जनजाति प्रमाण पत्र",
          "नेट/एसएलईटी स्कोरकार्ड या एम.फिल/पीएचडी नामांकन प्रमाण पत्र",
          "यूजीसी-मान्यता प्राप्त विश्वविद्यालय से प्रवेश पत्र",
          "पर्यवेक्षक का प्रमाण पत्र",
          "बैंक पासबुक",
        ],
        steps: [
          "पुष्टि करें कि आप यूजीसी-मान्यता प्राप्त विश्वविद्यालय में एम.फिल या पीएचडी में नामांकित हैं।",
          "एनएसपी पर पंजीकरण करें और आधार ई-केवाईसी से ओटीआर पूरा करें।",
          "जनजातीय कार्य मंत्रालय के तहत 'एसटी छात्रों के लिए राष्ट्रीय फेलोशिप' चुनें।",
          "आवेदन फॉर्म में शैक्षणिक और शोध विवरण भरें।",
          "एसटी प्रमाण पत्र, नामांकन पत्र, पर्यवेक्षक प्रमाण पत्र और बैंक विवरण अपलोड करें।",
          "समय सीमा से पहले जमा करें। चयन जनजातीय कार्य मंत्रालय द्वारा किया जाता है।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Social Justice & Empowerment.
    // National Fellowship for SC Students — M.Phil/PhD only.
    // Rate: JRF ₹31,000/month + SRF ₹35,000/month (per UGC rates).
    // amountMin/Max shown as annual maintenance allowance equivalent for display.
    id: "nfsc-phd",
    name: "National Fellowship for Scheduled Caste Students (UGC)",
    source: "https://scholarships.gov.in/",
    amountMin: 25000,
    amountMax: 35000,
    deadline: "31 Dec (tentative)",
    level: ["ug"],   // PhD/M.Phil proxy
    categories: ["SC"],
    states: ["all"],
    maxIncome: 9999999,
    minMarks: 55,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    note: "For M.Phil/PhD students only. Monthly JRF/SRF stipend, not annual. Apply through NSP portal under MoSJ&E.",
    docs: [
      "Aadhaar",
      "SC Certificate",
      "PhD / M.Phil Admission or Enrolment Letter",
      "NET / GATE / M.Phil Qualification Certificate",
      "Supervisor's Certificate from Head of Department",
      "Bank Passbook",
    ],
    steps: [
      "Confirm you are enrolled in an M.Phil or PhD programme at a recognised university.",
      "Register on NSP and complete OTR with Aadhaar eKYC.",
      "Select 'National Fellowship for SC Students' under Ministry of Social Justice & Empowerment.",
      "Fill in your research programme details and upload all supporting documents.",
      "Submit before the deadline and track status on NSP.",
    ],
    translations: {
      hi: {
        name: "अनुसूचित जाति छात्रों के लिए राष्ट्रीय फेलोशिप (यूजीसी)",
        docs: [
          "आधार",
          "अनुसूचित जाति प्रमाण पत्र",
          "पीएचडी / एम.फिल प्रवेश या नामांकन पत्र",
          "नेट / गेट / एम.फिल योग्यता प्रमाण पत्र",
          "विभागाध्यक्ष से पर्यवेक्षक का प्रमाण पत्र",
          "बैंक पासबुक",
        ],
        steps: [
          "पुष्टि करें कि आप किसी मान्यता प्राप्त विश्वविद्यालय में एम.फिल या पीएचडी में नामांकित हैं।",
          "एनएसपी पर पंजीकरण करें और आधार ई-केवाईसी से ओटीआर पूरा करें।",
          "सामाजिक न्याय एवं अधिकारिता मंत्रालय के तहत 'एससी छात्रों के लिए राष्ट्रीय फेलोशिप' चुनें।",
          "अपने शोध कार्यक्रम का विवरण भरें और सभी दस्तावेज़ अपलोड करें।",
          "समय सीमा से पहले जमा करें और एनएसपी पर स्थिति ट्रैक करें।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Social Justice & Empowerment / NHFDC.
    // National Handicapped Finance and Development Corporation scholarship.
    // For students with 40%+ disability pursuing UG/PG/professional courses.
    // Separate from DEPwD scheme (swd-disability already in DB).
    // Income ceiling ₹3 lakh per annum per NHFDC guidelines.
    id: "nhfdc-scholarship",
    name: "NHFDC Scholarship Programme for Persons with Disabilities",
    source: "https://scholarships.gov.in/",
    amountMin: 15000,
    amountMax: 60000,
    deadline: "31 Oct",
    level: ["school", "ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 300000,
    minMarks: 40,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    requiresDisability: true,
    docs: [
      "Aadhaar",
      "Disability Certificate (40% or more, issued by government medical authority)",
      "Income Certificate",
      "Admission Proof / Fee Receipt",
      "Previous Year Marksheet",
      "Bank Passbook",
      "Passport-size photograph",
    ],
    steps: [
      "Ensure you have a valid disability certificate showing 40% or more disability.",
      "Register on NSP and complete One Time Registration with Aadhaar eKYC.",
      "Select 'NHFDC Scholarship Programme for Persons with Disabilities' on the portal.",
      "Fill in your disability details, academic information and bank account details.",
      "Upload disability certificate, income proof, admission letter and marksheet.",
      "Submit before deadline and track verification status on NSP dashboard.",
    ],
    translations: {
      hi: {
        name: "दिव्यांगजनों के लिए एनएचएफडीसी छात्रवृत्ति कार्यक्रम",
        docs: [
          "आधार",
          "दिव्यांग प्रमाण पत्र (40% या अधिक, सरकारी चिकित्सा प्राधिकरण द्वारा जारी)",
          "आय प्रमाण पत्र",
          "प्रवेश प्रमाण / शुल्क रसीद",
          "पिछले वर्ष की मार्कशीट",
          "बैंक पासबुक",
          "पासपोर्ट साइज फोटोग्राफ",
        ],
        steps: [
          "सुनिश्चित करें कि आपके पास 40% या अधिक दिव्यांगता दर्शाने वाला वैध प्रमाण पत्र है।",
          "एनएसपी पर पंजीकरण करें और आधार ई-केवाईसी से ओटीआर पूरा करें।",
          "पोर्टल पर 'दिव्यांगजनों के लिए एनएचएफडीसी छात्रवृत्ति कार्यक्रम' चुनें।",
          "दिव्यांगता विवरण, शैक्षणिक जानकारी और बैंक खाता विवरण भरें।",
          "दिव्यांग प्रमाण पत्र, आय प्रमाण, प्रवेश पत्र और मार्कशीट अपलोड करें।",
          "समय सीमा से पहले जमा करें और एनएसपी डैशबोर्ड पर सत्यापन स्थिति ट्रैक करें।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Prime Minister's Scholarship Scheme for RPF/RPSF.
    // For children/widows of RPF/RPSF personnel (Railway Protection Force).
    // Merit-based: minimum 60% in Class 12. Technical/Professional UG courses.
    // Administered by Ministry of Railways on NSP.
    id: "pmss-rpf-rpsf",
    name: "Prime Minister's Scholarship Scheme for RPF/RPSF",
    source: "https://scholarships.gov.in/",
    amountMin: 36000,
    amountMax: 48000,
    deadline: "30 Nov",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 9999999,   // No income bar — merit-based only
    minMarks: 60,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    note: "Only for children or widows of serving / ex-servicemen / deceased RPF or RPSF personnel. Professional/technical UG courses only.",
    docs: [
      "Aadhaar",
      "Service Certificate or PPO of RPF/RPSF parent / spouse",
      "Class 12 Marksheet (minimum 60%)",
      "Admission Proof in professional/technical UG course",
      "Bank Passbook",
      "Relationship certificate (if widow)",
    ],
    steps: [
      "Confirm your parent or spouse is/was an RPF or RPSF personnel.",
      "Ensure you are enrolled in a technical or professional UG degree (Engineering, Medical, MBA, MCA, etc.).",
      "Register on NSP and complete OTR and Aadhaar eKYC.",
      "Select 'PM Scholarship Scheme for RPF/RPSF' under Ministry of Railways.",
      "Upload service certificate, Class 12 marksheet and admission proof.",
      "Submit and track status on NSP. Scholarship is renewed annually on maintaining 50% marks.",
    ],
    translations: {
      hi: {
        name: "आरपीएफ/आरपीएसएफ के लिए प्रधानमंत्री छात्रवृत्ति योजना",
        docs: [
          "आधार",
          "आरपीएफ/आरपीएसएफ माता-पिता / जीवनसाथी का सेवा प्रमाण पत्र या पीपीओ",
          "12वीं की मार्कशीट (न्यूनतम 60%)",
          "व्यावसायिक/तकनीकी स्नातक पाठ्यक्रम में प्रवेश प्रमाण",
          "बैंक पासबुक",
          "संबंध प्रमाण पत्र (यदि विधवा हों)",
        ],
        steps: [
          "पुष्टि करें कि आपके माता-पिता या जीवनसाथी आरपीएफ या आरपीएसएफ कार्मिक हैं/थे।",
          "सुनिश्चित करें कि आप तकनीकी या व्यावसायिक स्नातक डिग्री में नामांकित हैं।",
          "एनएसपी पर पंजीकरण करें और आधार ई-केवाईसी से ओटीआर पूरा करें।",
          "रेल मंत्रालय के तहत 'आरपीएफ/आरपीएसएफ के लिए पीएम छात्रवृत्ति योजना' चुनें।",
          "सेवा प्रमाण पत्र, 12वीं मार्कशीट और प्रवेश प्रमाण अपलोड करें।",
          "जमा करें और एनएसपी पर स्थिति ट्रैक करें।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Minority Affairs.
    // Padho Pardesh — Interest Subsidy on Education Loan for Minority Students
    // studying abroad. Only subsidises loan interest; no direct cash scholarship.
    // Listed on NSP for application. Income ceiling ₹6 lakh.
    // NOTE: Scheme was under review 2022–2024; confirm active status on NSP before applying.
    id: "padho-pardesh",
    name: "Padho Pardesh — Interest Subsidy on Education Loan for Overseas Studies",
    source: "https://scholarships.gov.in/",
    amountMin: 0,        // Interest subsidy, not cash; amount varies by loan
    amountMax: 50000,    // Approximate annual interest subsidy benefit
    deadline: "31 Dec (tentative)",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 600000,
    minMarks: 50,
    gender: "any",
    minorityOnly: true,
    note: "This is an interest subsidy on education loans for overseas studies — not a direct scholarship. Confirm scheme is active on NSP before applying. Under review since 2022.",
    docs: [
      "Aadhaar",
      "Minority Community Certificate",
      "Income Certificate (family income below ₹6 lakh)",
      "Admission Letter from foreign university",
      "Education Loan Sanction Letter from scheduled bank",
      "Bank Passbook",
      "Visa (if already obtained)",
    ],
    steps: [
      "Obtain an education loan from a scheduled commercial bank for studies at a recognised foreign institution.",
      "Get a minority community certificate from a competent authority.",
      "Register on NSP and select 'Padho Pardesh' under Ministry of Minority Affairs.",
      "Upload minority certificate, income proof, loan sanction letter and admission letter.",
      "Submit application. The subsidy is credited directly to your bank account linked to the loan.",
      "Verify scheme is currently active on NSP portal before starting your application.",
    ],
    translations: {
      hi: {
        name: "पढ़ो परदेश — विदेश में पढ़ाई के लिए शिक्षा ऋण पर ब्याज सब्सिडी",
        docs: [
          "आधार",
          "अल्पसंख्यक समुदाय प्रमाण पत्र",
          "आय प्रमाण पत्र (पारिवारिक आय ₹6 लाख से कम)",
          "विदेशी विश्वविद्यालय से प्रवेश पत्र",
          "अनुसूचित बैंक से शिक्षा ऋण स्वीकृति पत्र",
          "बैंक पासबुक",
          "वीज़ा (यदि पहले से प्राप्त हो)",
        ],
        steps: [
          "मान्यता प्राप्त विदेशी संस्थान में पढ़ाई के लिए अनुसूचित वाणिज्यिक बैंक से शिक्षा ऋण लें।",
          "सक्षम प्राधिकारी से अल्पसंख्यक समुदाय प्रमाण पत्र प्राप्त करें।",
          "एनएसपी पर पंजीकरण करें और अल्पसंख्यक कार्य मंत्रालय के तहत 'पढ़ो परदेश' चुनें।",
          "अल्पसंख्यक प्रमाण पत्र, आय प्रमाण, ऋण स्वीकृति पत्र और प्रवेश पत्र अपलोड करें।",
          "आवेदन जमा करें। सब्सिडी आपके ऋण से जुड़े बैंक खाते में सीधे जमा होती है।",
          "आवेदन शुरू करने से पहले एनएसपी पर पुष्टि करें कि यह योजना वर्तमान में सक्रिय है।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Social Justice & Empowerment.
    // National Overseas Scholarship for SC/ST students — for study abroad at
    // Master's or PhD level. One of the highest-value scholarships on NSP.
    // Only 125 slots per year; very competitive.
    id: "national-overseas-sc-st",
    name: "National Overseas Scholarship for SC, ST, and Other Categories",
    source: "https://scholarships.gov.in/",
    amountMin: 900000,   // Approx ₹9 lakh annual (tuition + living) — varies by country
    amountMax: 2000000,
    deadline: "31 Jan (tentative)",
    level: ["ug"],       // PG/PhD proxy
    categories: ["SC", "ST"],
    states: ["all"],
    maxIncome: 600000,
    minMarks: 60,
    gender: "any",
   minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    note: "For Master's or PhD study abroad only. Age limit 35 years. Only 125 slots per year — very competitive. Fresh application each cycle.",
    docs: [
      "Aadhaar",
      "SC / ST Certificate",
      "Income Certificate (all family sources)",
      "Admission Letter from accredited foreign university",
      "Undergraduate Degree Certificate with Marksheets",
      "Age Proof (Birth Certificate or Class 10 Certificate)",
      "Bank Passbook",
      "Passport (mandatory)",
    ],
    steps: [
      "Confirm you have secured admission into a Master's or PhD programme at an accredited foreign university.",
      "Ensure you hold a valid passport and are below 35 years of age.",
      "Register on NSP and select 'National Overseas Scholarship' under Ministry of Social Justice & Empowerment.",
      "Fill in your academic record, admission details and proposed research area.",
      "Upload all required documents including passport, admission letter and income certificate.",
      "Submit before deadline. Shortlisting is highly competitive — only 125 awards are given per year.",
    ],
    translations: {
      hi: {
        name: "एससी, एसटी और अन्य श्रेणियों के लिए राष्ट्रीय विदेशी छात्रवृत्ति",
        docs: [
          "आधार",
          "एससी / एसटी प्रमाण पत्र",
          "आय प्रमाण पत्र (पारिवारिक सभी स्रोत)",
          "मान्यता प्राप्त विदेशी विश्वविद्यालय से प्रवेश पत्र",
          "स्नातक डिग्री प्रमाण पत्र और मार्कशीट",
          "आयु प्रमाण (जन्म प्रमाण पत्र या 10वीं प्रमाण पत्र)",
          "बैंक पासबुक",
          "पासपोर्ट (अनिवार्य)",
        ],
        steps: [
          "पुष्टि करें कि आपने किसी मान्यता प्राप्त विदेशी विश्वविद्यालय में मास्टर्स या पीएचडी में प्रवेश लिया है।",
          "सुनिश्चित करें कि आपके पास वैध पासपोर्ट है और आपकी आयु 35 वर्ष से कम है।",
          "एनएसपी पर पंजीकरण करें और सामाजिक न्याय मंत्रालय के तहत 'राष्ट्रीय विदेशी छात्रवृत्ति' चुनें।",
          "अपना शैक्षणिक रिकॉर्ड, प्रवेश विवरण और प्रस्तावित शोध क्षेत्र भरें।",
          "सभी आवश्यक दस्तावेज़ अपलोड करें जिसमें पासपोर्ट और प्रवेश पत्र शामिल हों।",
          "समय सीमा से पहले जमा करें। चयन अत्यधिक प्रतिस्पर्धी है — केवल 125 पुरस्कार दिए जाते हैं।",
        ],
      },
    },
  },
 
  {
    // Verified: Active on NSP. Ministry of Education / DoHE.
    // Scholarship for College and University Students (formerly known as
    // Merit Scholarship for College Students). For UG students from low-income
    // families who passed Class 12 with distinction. Fresh application.
    // Income ceiling ₹2 lakh; minimum 80% or top 20 percentile in Class 12.
    // Different from central-sector-merit (which targets top 20 percentile broadly).
    id: "scholarship-college-univ",
    name: "Scholarship for Top Class Students — College and University Level",
    source: "https://scholarships.gov.in/",
    amountMin: 10000,
    amountMax: 20000,
    deadline: "31 Oct",
    level: ["ug"],
    categories: ["GEN", "OBC", "SC", "ST", "EWS"],
    states: ["all"],
    maxIncome: 200000,
    minMarks: 80,
    gender: "any",
  minorityOnly: false,
  singleGirlChild: false,
  firstGeneration: false,
  orphan: false,
  parentOccupation: [],
  sportsQuota: [],
    docs: [
      "Aadhaar",
      "Class 12 Marksheet (minimum 80% or top 20 percentile board letter)",
      "Income Certificate",
      "College Admission Proof",
      "Bank Passbook",
      "Bonafide Certificate from college",
    ],
    steps: [
      "Confirm you scored at least 80% or are in the top 20 percentile of your Class 12 board.",
      "Register on NSP and complete OTR with Aadhaar eKYC.",
      "Select 'Scholarship for College and University Students' under Ministry of Education.",
      "Fill in your Class 12 board result, college admission and income details.",
      "Upload marksheet, income certificate and college bonafide certificate.",
      "Submit and track via NSP. Scholarship renewed annually on passing.",
    ],
    translations: {
      hi: {
        name: "कॉलेज और विश्वविद्यालय स्तर के मेधावी छात्रों के लिए छात्रवृत्ति",
        docs: [
          "आधार",
          "12वीं की मार्कशीट (न्यूनतम 80% या बोर्ड का शीर्ष 20 प्रतिशत पत्र)",
          "आय प्रमाण पत्र",
          "कॉलेज प्रवेश प्रमाण",
          "बैंक पासबुक",
          "कॉलेज से बोनाफाइड प्रमाण पत्र",
        ],
        steps: [
          "पुष्टि करें कि आपने 12वीं में कम से कम 80% या अपने बोर्ड के शीर्ष 20 प्रतिशत में स्कोर किया है।",
          "एनएसपी पर पंजीकरण करें और आधार ई-केवाईसी से ओटीआर पूरा करें।",
          "शिक्षा मंत्रालय के तहत 'कॉलेज और विश्वविद्यालय छात्रों के लिए छात्रवृत्ति' चुनें।",
          "12वीं बोर्ड परिणाम, कॉलेज प्रवेश और आय विवरण भरें।",
          "मार्कशीट, आय प्रमाण पत्र और कॉलेज बोनाफाइड प्रमाण पत्र अपलोड करें।",
          "जमा करें और एनएसपी पर ट्रैक करें। उत्तीर्ण होने पर प्रतिवर्ष नवीनीकरण होता है।",
        ],
      },
    },
  },
 
 
];
 
