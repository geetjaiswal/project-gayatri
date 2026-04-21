export const schemes = [

  // ─── CENTRAL / NATIONAL SCHEMES ───────────────────────────────────────────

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
      "Submit before deadline and track verification status on the portal."
    ],
    translations: {
      hi: {
        name: "एससी छात्रों के लिए एनएसपी प्री-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "पिछली मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर खाता बनाएं।",
        "वन टाइम रजिस्ट्रेशन और आधार से ई-केवाईसी पूरा करें।",
        "छात्रवृत्ति आवेदन भरें और सभी दस्तावेज़ अपलोड करें।",
        "समय सीमा से पहले जमा करें और पोर्टल पर सत्यापन स्थिति ट्रैक करें।"
        ]
      }
    },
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
      "Submit and note down your application reference number."
    ],
    translations: {
      hi: {
        name: "एसटी छात्रों के लिए एनएसपी प्री-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जनजाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "पिछली मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
        "ओटीआर और ई-केवाईसी सत्यापन पूरा करें।",
        "प्री-मैट्रिक एसटी योजना चुनें और आवेदन फॉर्म भरें।",
        "जनजाति प्रमाण पत्र, आय प्रमाण और मार्कशीट अपलोड करें।",
        "जमा करें और अपना आवेदन संदर्भ नंबर नोट करें।"
        ]
      }
    },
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
      "Submit and ensure your institute completes verification on their end."
    ],
    translations: {
      hi: {
        name: "एससी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद",
        "बैंक पासबुक"
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर लॉगिन या पंजीकरण करें।",
        "पोस्ट-मैट्रिक एससी छात्रवृत्ति चुनें और फॉर्म पूरा करें।",
        "जाति, आय और कॉलेज प्रवेश दस्तावेज़ अपलोड करें।",
        "जमा करें और सुनिश्चित करें कि आपका संस्थान अपनी ओर से सत्यापन पूरा करे।"
        ]
      }
    },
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
    docs: ["Aadhaar", "OBC Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on NSP with student details.",
      "Select Post-Matric OBC scholarship and fill form.",
      "Upload caste, income and admission documents.",
      "Submit and complete institute verification."
    ],
    translations: {
      hi: {
        name: "ओबीसी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "ओबीसी प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद"
        ],
        steps: [
          "छात्र विवरण के साथ एनएसपी पर पंजीकरण करें।",
        "पोस्ट-मैट्रिक ओबीसी छात्रवृत्ति चुनें और फॉर्म भरें।",
        "जाति, आय और प्रवेश दस्तावेज़ अपलोड करें।",
        "जमा करें और संस्थान सत्यापन पूरा करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Tribe Certificate", "Income Certificate", "Admission Proof", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Register on National Scholarship Portal.",
      "Select Post-Matric ST scheme and fill the application.",
      "Upload all required documents including tribe certificate.",
      "Submit and track institute verification status."
    ],
    translations: {
      hi: {
        name: "एसटी छात्रों के लिए एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जनजाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद",
        "बैंक पासबुक"
        ],
        steps: [
          "राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
        "पोस्ट-मैट्रिक एसटी योजना चुनें और आवेदन भरें।",
        "जनजाति प्रमाण पत्र सहित सभी आवश्यक दस्तावेज़ अपलोड करें।",
        "जमा करें और संस्थान सत्यापन स्थिति ट्रैक करें।"
        ]
      }
    },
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
      "Submit and preserve the acknowledgment receipt for follow-up."
    ],
    translations: {
      hi: {
        name: "प्री-मैट्रिक अल्पसंख्यक छात्रवृत्ति (अल्पसंख्यक कार्य मंत्रालय)",
        docs: [
          "आधार",
        "अल्पसंख्यक समुदाय स्व-घोषणा पत्र",
        "आय प्रमाण पत्र",
        "मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय से हैं (मुस्लिम, ईसाई, सिख, बौद्ध, जैन, पारसी)।",
        "एनएसपी पर पंजीकरण करें और अल्पसंख्यक मामलों की छात्रवृत्ति चुनें।",
        "व्यक्तिगत, शैक्षणिक और बैंक विवरण ध्यान से भरें।",
        "आय और शिक्षा संबंधी दस्तावेज़ अपलोड करें।",
        "जमा करें और फॉलो-अप के लिए पावती रसीद सुरक्षित रखें।"
        ]
      }
    },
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
      "Submit form and track status on NSP dashboard."
    ],
    translations: {
      hi: {
        name: "पोस्ट-मैट्रिक अल्पसंख्यक छात्रवृत्ति (अल्पसंख्यक कार्य मंत्रालय)",
        docs: [
          "आधार",
        "अल्पसंख्यक समुदाय घोषणा पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश पत्र",
        "शुल्क रसीद",
        "बैंक पासबुक"
        ],
        steps: [
          "अल्पसंख्यक समुदाय की पात्रता की पुष्टि करें।",
        "एनएसपी पर पंजीकरण करें और पोस्ट-मैट्रिक अल्पसंख्यक योजना चुनें।",
        "आय, प्रवेश और समुदाय घोषणा दस्तावेज़ अपलोड करें।",
        "फॉर्म जमा करें और एनएसपी डैशबोर्ड पर स्थिति ट्रैक करें।"
        ]
      }
    },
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
      "Upload all required documents and submit before deadline."
    ],
    translations: {
      hi: {
        name: "अल्पसंख्यक छात्रों के लिए मेरिट-कम-मीन्स छात्रवृत्ति",
        docs: [
          "आधार",
        "अल्पसंख्यक घोषणा पत्र",
        "आय प्रमाण पत्र",
        "10+2 मार्कशीट",
        "प्रवेश पत्र",
        "बैंक पासबुक"
        ],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय से हैं।",
        "मेरिट-कम-मीन्स अल्पसंख्यक छात्रवृत्ति के तहत एनएसपी पर आवेदन करें।",
        "योग्यता परीक्षा में 50% से अधिक अंक सुनिश्चित करें।",
        "सभी आवश्यक दस्तावेज़ अपलोड करें और समय सीमा से पहले जमा करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "AICTE Institute Admission Letter", "Income Certificate", "Bank Details", "10+2 Marksheet"],
    steps: [
      "Confirm your college is AICTE-approved (check aicte-india.org).",
      "Apply via NSP under the AICTE Pragati scheme.",
      "Upload admission letter, income certificate and marksheet.",
      "Track approval through your institute and NSP portal."
    ],
    translations: {
      hi: {
        name: "एआईसीटीई प्रगति छात्रवृत्ति (लड़कियों के लिए)",
        docs: [
          "आधार",
        "एआईसीटीई संस्थान प्रवेश पत्र",
        "आय प्रमाण पत्र",
        "बैंक विवरण",
        "10+2 मार्कशीट"
        ],
        steps: [
          "पुष्टि करें कि आपका कॉलेज एआईसीटीई-अनुमोदित है (aicte-india.org देखें)।",
        "एआईसीटीई प्रगति योजना के तहत एनएसपी पर आवेदन करें।",
        "प्रवेश पत्र, आय प्रमाण पत्र और मार्कशीट अपलोड करें।",
        "अपने संस्थान और एनएसपी पोर्टल के माध्यम से अनुमोदन ट्रैक करें।"
        ]
      }
    },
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
    requiresDisability: true,
    docs: ["Disability Certificate (40%+ disability)", "Aadhaar", "AICTE Institute Admission Letter", "Income Certificate", "10+2 Marksheet"],
    steps: [
      "Confirm your institution is AICTE-approved.",
      "Ensure disability certificate shows 40% or more disability.",
      "Apply on NSP under AICTE Saksham scheme.",
      "Upload disability certificate, income proof and admission documents.",
      "Track your application on NSP after submission."
    ],
    translations: {
      hi: {
        name: "एआईसीटीई सक्षम छात्रवृत्ति (दिव्यांग छात्रों के लिए)",
        docs: [
          "दिव्यांग प्रमाण पत्र (40%+ विकलांगता)",
        "आधार",
        "एआईसीटीई संस्थान प्रवेश पत्र",
        "आय प्रमाण पत्र",
        "10+2 मार्कशीट"
        ],
        steps: [
          "पुष्टि करें कि आपका संस्थान एआईसीटीई-अनुमोदित है।",
        "सुनिश्चित करें कि दिव्यांग प्रमाण पत्र में 40% या अधिक विकलांगता दर्ज हो।",
        "एआईसीटीई सक्षम योजना के तहत एनएसपी पर आवेदन करें।",
        "दिव्यांग प्रमाण पत्र, आय प्रमाण और प्रवेश दस्तावेज़ अपलोड करें।",
        "जमा करने के बाद एनएसपी पर आवेदन ट्रैक करें।"
        ]
      }
    },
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
    requiresDisability: true,
    docs: ["Disability Certificate", "Aadhaar", "Income Certificate", "Academic Record", "Bank Passbook"],
    steps: [
      "Keep valid disability certificate issued by a government authority ready.",
      "Register on the DEPwD scholarship portal.",
      "Fill the scholarship form and upload disability, income and education proof.",
      "Submit and monitor sanction status on the portal."
    ],
    translations: {
      hi: {
        name: "दिव्यांग छात्रों के लिए छात्रवृत्ति (DEPwD)",
        docs: [
          "दिव्यांग प्रमाण पत्र",
        "आधार",
        "आय प्रमाण पत्र",
        "शैक्षणिक रिकॉर्ड",
        "बैंक पासबुक"
        ],
        steps: [
          "सरकारी प्राधिकरण द्वारा जारी वैध दिव्यांग प्रमाण पत्र तैयार रखें।",
        "DEPwD छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
        "छात्रवृत्ति फॉर्म भरें और दिव्यांगता, आय और शिक्षा प्रमाण अपलोड करें।",
        "जमा करें और पोर्टल पर स्वीकृति स्थिति की निगरानी करें।"
        ]
      }
    },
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
    states: ["AR","AS","MN","ML","MZ","NL","SK","TR"],
    maxIncome: 450000,
    minMarks: 60,
    gender: "any",
    minorityOnly: false,
    docs: ["Aadhaar", "Domicile Certificate (North East state)", "Income Certificate", "Admission Letter", "10+2 Marksheet", "Bank Passbook"],
    steps: [
      "Confirm you are domiciled in a North Eastern state.",
      "Apply on NSP under Ishan Uday scheme.",
      "Upload domicile, income and academic documents.",
      "Submit and ensure institute verification is completed."
    ],
    translations: {
      hi: {
        name: "उत्तर पूर्व छात्रों के लिए ईशान उदय विशेष छात्रवृत्ति",
        docs: [
          "आधार",
        "अधिवास प्रमाण पत्र (उत्तर पूर्व राज्य)",
        "आय प्रमाण पत्र",
        "प्रवेश पत्र",
        "10+2 मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "पुष्टि करें कि आप किसी उत्तर पूर्वी राज्य के अधिवासी हैं।",
        "ईशान उदय योजना के तहत एनएसपी पर आवेदन करें।",
        "अधिवास, आय और शैक्षणिक दस्तावेज़ अपलोड करें।",
        "जमा करें और संस्थान सत्यापन पूरा होना सुनिश्चित करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "EWS Certificate (issued by Tahsildar)", "Income Certificate", "Admission Proof", "12th Marksheet", "Bank Passbook"],
    steps: [
      "Obtain a valid EWS certificate from your Tahsildar or SDM office.",
      "Register on NSP and apply under Central Sector EWS scheme.",
      "Upload EWS certificate, income proof and academic documents.",
      "Submit before deadline and track verification on NSP."
    ],
    translations: {
      hi: {
        name: "ईडब्ल्यूएस छात्रों के लिए केंद्रीय क्षेत्र योजना",
        docs: [
          "आधार",
        "ईडब्ल्यूएस प्रमाण पत्र (तहसीलदार द्वारा जारी)",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "12वीं मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "अपने तहसीलदार या एसडीएम कार्यालय से वैध ईडब्ल्यूएस प्रमाण पत्र प्राप्त करें।",
        "एनएसपी पर पंजीकरण करें और केंद्रीय क्षेत्र ईडब्ल्यूएस योजना के तहत आवेदन करें।",
        "ईडब्ल्यूएस प्रमाण पत्र, आय प्रमाण और शैक्षणिक दस्तावेज़ अपलोड करें।",
        "समय सीमा से पहले जमा करें और एनएसपी पर सत्यापन ट्रैक करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Class 12 Marksheet (top 1% in board)", "Admission Letter (science course)", "Bank Passbook", "College Bonafide Certificate"],
    steps: [
      "Confirm you scored in the top 1% of your state board or scored 90%+ in Class 12.",
      "Confirm you are enrolled in a natural/basic science UG program.",
      "Register on online-inspire.gov.in and fill application.",
      "Upload marksheet, admission letter and bank details.",
      "Submit and await DST verification and approval."
    ],
    translations: {
      hi: {
        name: "उच्च शिक्षा के लिए इंस्पायर छात्रवृत्ति (डीएसटी)",
        docs: [
          "आधार",
        "12वीं मार्कशीट (बोर्ड में शीर्ष 1%)",
        "प्रवेश पत्र (विज्ञान पाठ्यक्रम)",
        "बैंक पासबुक",
        "कॉलेज बोनाफाइड प्रमाण पत्र"
        ],
        steps: [
          "पुष्टि करें कि आपने राज्य बोर्ड में शीर्ष 1% स्कोर किया या 12वीं में 90%+ अंक प्राप्त किए।",
        "पुष्टि करें कि आप प्राकृतिक/मूल विज्ञान के स्नातक कार्यक्रम में नामांकित हैं।",
        "online-inspire.gov.in पर पंजीकरण करें और आवेदन भरें।",
        "मार्कशीट, प्रवेश पत्र और बैंक विवरण अपलोड करें।",
        "जमा करें और डीएसटी सत्यापन और अनुमोदन की प्रतीक्षा करें।"
        ]
      }
    },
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
      "Submit before deadline and keep acknowledgment for follow-up."
    ],
    translations: {
      hi: {
        name: "अल्पसंख्यक लड़कियों के लिए बेगम हजरत महल राष्ट्रीय छात्रवृत्ति",
        docs: [
          "आधार",
        "अल्पसंख्यक समुदाय प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "पिछली कक्षा की मार्कशीट",
        "बैंक पासबुक",
        "स्कूल बोनाफाइड प्रमाण पत्र"
        ],
        steps: [
          "पुष्टि करें कि आप अधिसूचित अल्पसंख्यक समुदाय की छात्रा हैं।",
        "मौलाना आज़ाद एजुकेशन फाउंडेशन पोर्टल या एनएसपी के माध्यम से आवेदन करें।",
        "अल्पसंख्यक प्रमाण पत्र, आय प्रमाण और शैक्षणिक रिकॉर्ड अपलोड करें।",
        "समय सीमा से पहले जमा करें और फॉलो-अप के लिए पावती सुरक्षित रखें।"
        ]
      }
    },
  },

  // ─── STATE SCHEMES ─────────────────────────────────────────────────────────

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
    docs: ["Aadhaar", "UP Domicile Certificate", "Income Certificate", "Fee Details", "Marksheet", "Bank Passbook"],
    steps: [
      "Create profile on UP Scholarship Portal (scholarship.up.gov.in).",
      "Fill profile, institute details and academic details carefully.",
      "Upload all required documents and verify bank details.",
      "Submit and track status through the portal dashboard."
    ],
    translations: {
      hi: {
        name: "उत्तर प्रदेश राज्य छात्रवृत्ति (प्री और पोस्ट मैट्रिक)",
        docs: [
          "आधार",
        "यूपी अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "शुल्क विवरण",
        "मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "यूपी छात्रवृत्ति पोर्टल (scholarship.up.gov.in) पर प्रोफ़ाइल बनाएं।",
        "प्रोफ़ाइल, संस्थान विवरण और शैक्षणिक विवरण ध्यानपूर्वक भरें।",
        "सभी आवश्यक दस्तावेज़ अपलोड करें और बैंक विवरण सत्यापित करें।",
        "जमा करें और पोर्टल डैशबोर्ड के माध्यम से स्थिति ट्रैक करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Maharashtra Domicile", "Income Certificate (below 1 lakh)", "Admission Proof", "Marksheet"],
    steps: [
      "Register on MahaEschol portal (mahaeschol.maharashtra.gov.in).",
      "Select EBC/NBC scheme and fill application form.",
      "Upload income certificate showing income below ₹1 lakh.",
      "Submit and track through the state portal."
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र ईबीसी/एनबीसी छात्रवृत्ति",
        docs: [
          "आधार",
        "महाराष्ट्र अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र (1 लाख से कम)",
        "प्रवेश प्रमाण",
        "मार्कशीट"
        ],
        steps: [
          "महाईस्कोल पोर्टल (mahaeschol.maharashtra.gov.in) पर पंजीकरण करें।",
        "ईबीसी/एनबीसी योजना चुनें और आवेदन फॉर्म भरें।",
        "₹1 लाख से कम आय दर्शाने वाला आय प्रमाण पत्र अपलोड करें।",
        "जमा करें और राज्य पोर्टल के माध्यम से ट्रैक करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Caste Certificate", "Caste Validity Certificate", "Income Certificate", "Admission Letter", "Fee Receipt"],
    steps: [
      "Register on MahaEschol portal.",
      "Select the OBC/SBC/VJNT Post-Matric scheme.",
      "Upload caste certificate and caste validity certificate.",
      "Fill in admission and fee details and submit."
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र ओबीसी/एसबीसी/वीजेएनटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "जाति वैधता प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश पत्र",
        "शुल्क रसीद"
        ],
        steps: [
          "महाईस्कोल पोर्टल पर पंजीकरण करें।",
        "ओबीसी/एसबीसी/वीजेएनटी पोस्ट-मैट्रिक योजना चुनें।",
        "जाति प्रमाण पत्र और जाति वैधता प्रमाण पत्र अपलोड करें।",
        "प्रवेश और शुल्क विवरण भरें और जमा करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Caste Certificate", "Income Certificate", "Admission Letter", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Register on MahaEschol portal.",
      "Select SC/ST post-matric scholarship.",
      "Upload caste, income and admission documents.",
      "Submit and track through MahaEschol dashboard."
    ],
    translations: {
      hi: {
        name: "महाराष्ट्र एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश पत्र",
        "शुल्क रसीद",
        "बैंक पासबुक"
        ],
        steps: [
          "महाईस्कोल पोर्टल पर पंजीकरण करें।",
        "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
        "जाति, आय और प्रवेश दस्तावेज़ अपलोड करें।",
        "जमा करें और महाईस्कोल डैशबोर्ड के माध्यम से ट्रैक करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Delhi Domicile Certificate", "Caste Certificate", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Apply through NSP or Delhi government scholarship portal.",
      "Select the SC/ST/OBC post-matric category.",
      "Upload domicile, caste and income documents.",
      "Submit and follow up with your institution for verification."
    ],
    translations: {
      hi: {
        name: "दिल्ली एससी/एसटी/ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "दिल्ली अधिवास प्रमाण पत्र",
        "जाति प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद"
        ],
        steps: [
          "एनएसपी या दिल्ली सरकार छात्रवृत्ति पोर्टल पर आवेदन करें।",
        "एससी/एसटी/ओबीसी पोस्ट-मैट्रिक श्रेणी चुनें।",
        "अधिवास, जाति और आय दस्तावेज़ अपलोड करें।",
        "जमा करें और सत्यापन के लिए अपने संस्थान से संपर्क करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Community Certificate", "Income Certificate", "Admission Letter", "Fee Receipt", "Bank Passbook"],
    steps: [
      "Visit the Adi Dravidar Welfare portal or apply through NSP.",
      "Select the post-matric SC/ST scholarship.",
      "Upload community certificate, income and admission documents.",
      "Submit and monitor approval status through the portal."
    ],
    translations: {
      hi: {
        name: "तमिलनाडु एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "समुदाय प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश पत्र",
        "शुल्क रसीद",
        "बैंक पासबुक"
        ],
        steps: [
          "आदि द्रविड़ कल्याण पोर्टल पर जाएं या एनएसपी के माध्यम से आवेदन करें।",
        "पोस्ट-मैट्रिक एससी/एसटी छात्रवृत्ति चुनें।",
        "समुदाय प्रमाण पत्र, आय और प्रवेश दस्तावेज़ अपलोड करें।",
        "जमा करें और पोर्टल के माध्यम से अनुमोदन स्थिति की निगरानी करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Caste Certificate", "Karnataka Domicile", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on the Karnataka Social Welfare portal (sw.kar.nic.in).",
      "Select the post-matric scholarship for SC/ST.",
      "Upload caste, income and domicile documents.",
      "Submit and verify through your institution."
    ],
    translations: {
      hi: {
        name: "कर्नाटक एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "कर्नाटक अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद"
        ],
        steps: [
          "कर्नाटक समाज कल्याण पोर्टल (sw.kar.nic.in) पर पंजीकरण करें।",
        "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
        "जाति, आय और अधिवास दस्तावेज़ अपलोड करें।",
        "जमा करें और अपने संस्थान के माध्यम से सत्यापन करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "Caste Certificate", "Gujarat Domicile", "Income Certificate", "Admission Proof", "Bank Passbook"],
    steps: [
      "Register on eSamajKalyan portal (esamajkalyan.gujarat.gov.in).",
      "Select the SC/ST post-matric scholarship scheme.",
      "Upload caste, income and domicile documents.",
      "Submit and track status on the portal dashboard."
    ],
    translations: {
      hi: {
        name: "गुजरात एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "जाति प्रमाण पत्र",
        "गुजरात अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "बैंक पासबुक"
        ],
        steps: [
          "ई-समाजकल्याण पोर्टल (esamajkalyan.gujarat.gov.in) पर पंजीकरण करें।",
        "एससी/एसटी पोस्ट-मैट्रिक छात्रवृत्ति योजना चुनें।",
        "जाति, आय और अधिवास दस्तावेज़ अपलोड करें।",
        "जमा करें और पोर्टल डैशबोर्ड पर स्थिति ट्रैक करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "OBC Certificate", "Gujarat Domicile", "Income Certificate", "Admission Proof", "Fee Receipt"],
    steps: [
      "Register on eSamajKalyan portal.",
      "Select OBC post-matric scholarship.",
      "Upload OBC certificate, income and admission proof.",
      "Submit application and complete institute verification."
    ],
    translations: {
      hi: {
        name: "गुजरात ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति",
        docs: [
          "आधार",
        "ओबीसी प्रमाण पत्र",
        "गुजरात अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "शुल्क रसीद"
        ],
        steps: [
          "ई-समाजकल्याण पोर्टल पर पंजीकरण करें।",
        "ओबीसी पोस्ट-मैट्रिक छात्रवृत्ति चुनें।",
        "ओबीसी प्रमाण पत्र, आय और प्रवेश प्रमाण अपलोड करें।",
        "आवेदन जमा करें और संस्थान सत्यापन पूरा करें।"
        ]
      }
    },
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
    docs: ["Aadhaar", "West Bengal Domicile Certificate", "Income Certificate", "Admission Proof", "Class 12 Marksheet", "Bank Passbook"],
    steps: [
      "Visit svmcm.wbhed.gov.in and register with your details.",
      "Select the correct course category during application.",
      "Upload domicile, income and academic documents.",
      "Submit and track status through the WB scholarship portal."
    ],
    translations: {
      hi: {
        name: "स्वामी विवेकानंद मेरिट-कम-मीन्स छात्रवृत्ति (पश्चिम बंगाल)",
        docs: [
          "आधार",
        "पश्चिम बंगाल अधिवास प्रमाण पत्र",
        "आय प्रमाण पत्र",
        "प्रवेश प्रमाण",
        "12वीं मार्कशीट",
        "बैंक पासबुक"
        ],
        steps: [
          "svmcm.wbhed.gov.in पर जाएं और अपने विवरण के साथ पंजीकरण करें।",
        "आवेदन के दौरान सही पाठ्यक्रम श्रेणी चुनें।",
        "अधिवास, आय और शैक्षणिक दस्तावेज़ अपलोड करें।",
        "जमा करें और WB छात्रवृत्ति पोर्टल के माध्यम से स्थिति ट्रैक करें।"
        ]
      }
    },
  }

];
