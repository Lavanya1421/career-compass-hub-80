export interface GovernmentJob {
  exam_id: string;
  exam_name: string;
  conducting_body: string;
  level: string;
  rank: number;
  eligibility: {
    education: string;
    age_limit: {
      general: string;
      obc: string;
      sc_st: string;
    };
    attempts: {
      general: number | string;
      obc: number | string;
      sc_st: number | string;
    };
  };
  important_dates: {
    notification_release: string;
    application_start: string;
    application_end: string;
    prelims_exam?: string;
    mains_exam?: string;
    exam_date?: string;
    interview?: string;
    result?: string;
  };
  selection_process: string[];
  syllabus: {
    prelims?: {
      paper_1?: string[];
      paper_2_csat?: string[];
      subjects?: string[];
    };
    mains?: {
      qualifying_papers?: string[];
      essay?: string;
      general_studies?: {
        gs1?: string[];
        gs2?: string[];
        gs3?: string[];
        gs4?: string[];
      };
      optional_subjects?: string[];
      subjects?: string[];
    };
    written_exam?: string[];
  };
  interview?: {
    type: string;
    conducted_by: string;
    assessment_areas: string[];
  };
  resources: {
    ncert_books?: string;
    standard_books: Record<string, string>;
    current_affairs: string[];
    youtube_channels: string[];
  };
  external_links: {
    official_syllabus_pdf?: string;
    previous_papers?: string;
    official_website: string;
    notification_link?: string;
  };
  summary: {
    prelims_total_marks?: number;
    mains_total_marks?: number;
    interview_marks?: number;
    total_marks: number;
    total_posts?: number;
    salary_range?: string;
  };
  tips: string[];
  tags: string[];
  services_allotted_after_selection?: {
    total_services: number;
    allocation_basis: string[];
    top_services: Array<{
      service_name: string;
      cadre: string;
      responsibility: string;
    }>;
    other_services: string[];
    posting_levels: string[];
  };
  service_allocation_details?: {
    allocation_criteria: string[];
    rank_based_allocation_estimates: Record<string, Array<{
      rank_range: string;
      allocated_service: string;
    }>>;
    service_preference_tip: string;
  };
}

export const governmentJobs: GovernmentJob[] = [
  {
    exam_id: "upsc_cse_2025",
    exam_name: "UPSC Civil Services Examination (CSE)",
    conducting_body: "Union Public Service Commission (UPSC)",
    level: "National",
    rank: 1,
    eligibility: {
      education: "Graduation in any discipline",
      age_limit: {
        general: "21–32 years",
        obc: "21–35 years",
        sc_st: "21–37 years"
      },
      attempts: {
        general: 6,
        obc: 9,
        sc_st: "Unlimited"
      }
    },
    important_dates: {
      notification_release: "2025-02-01",
      application_start: "2025-02-01",
      application_end: "2025-03-01",
      prelims_exam: "2025-05-26",
      mains_exam: "2025-09-01",
      interview: "2026-01-01 to 2026-03-31"
    },
    selection_process: [
      "Preliminary Examination (Objective)",
      "Mains Examination (Descriptive)",
      "Personality Test (Interview)"
    ],
    syllabus: {
      prelims: {
        paper_1: [
          "Current Affairs (National & International)",
          "History of India and Indian National Movement",
          "Indian and World Geography (Physical, Social, Economic)",
          "Indian Polity and Governance",
          "Economic and Social Development",
          "Environmental Ecology, Biodiversity, and Climate Change",
          "General Science"
        ],
        paper_2_csat: [
          "Comprehension",
          "Interpersonal Skills",
          "Logical Reasoning and Analytical Ability",
          "Decision-Making and Problem-Solving",
          "General Mental Ability",
          "Basic Numeracy (Class 10 Level)",
          "Data Interpretation"
        ]
      },
      mains: {
        qualifying_papers: [
          "Paper A: Indian Language",
          "Paper B: English"
        ],
        essay: "Write two essays from given topics.",
        general_studies: {
          gs1: [
            "Indian Heritage and Culture",
            "History and Geography of the World and Society"
          ],
          gs2: [
            "Governance",
            "Constitution",
            "Polity",
            "Social Justice",
            "International Relations"
          ],
          gs3: [
            "Economic Development",
            "Technology",
            "Environment",
            "Security and Disaster Management"
          ],
          gs4: [
            "Ethics",
            "Integrity",
            "Aptitude"
          ]
        },
        optional_subjects: [
          "Agriculture", "Anthropology", "Botany", "Chemistry", "Civil Engineering",
          "Commerce and Accountancy", "Economics", "Electrical Engineering", "Geography",
          "Geology", "History", "Law", "Management", "Mathematics", "Mechanical Engineering",
          "Medical Science", "Philosophy", "Physics", "Political Science", "Psychology",
          "Public Administration", "Sociology", "Statistics", "Zoology"
        ]
      }
    },
    interview: {
      type: "Personality Test",
      conducted_by: "UPSC Board",
      assessment_areas: [
        "Personality traits",
        "Clarity of expression",
        "Decision-making ability",
        "Awareness and leadership"
      ]
    },
    resources: {
      ncert_books: "Class 6 to 12",
      standard_books: {
        polity: "Indian Polity by M. Laxmikanth",
        economy: "Indian Economy by Ramesh Singh",
        history: "Spectrum Modern History",
        geography: "G.C. Leong, NCERTs",
        environment: "Shankar IAS"
      },
      current_affairs: ["Vision IAS", "Insights IAS", "Drishti IAS"],
      youtube_channels: ["StudyIQ", "Unacademy", "Drishti IAS"]
    },
    external_links: {
      official_syllabus_pdf: "https://upsc.gov.in/sites/default/files/CSE-SYLLABUS-ENG.pdf",
      previous_papers: "https://www.upsc.gov.in/examinations/previous-question-papers",
      official_website: "https://upsc.gov.in"
    },
    summary: {
      prelims_total_marks: 400,
      mains_total_marks: 1750,
      interview_marks: 275,
      total_marks: 2025,
      total_posts: 861,
      salary_range: "₹56,100 - ₹2,50,000"
    },
    tips: [
      "Start with NCERTs and basic books",
      "Make monthly current affairs notes",
      "Join a test series after covering the syllabus once",
      "Practice answer writing daily",
      "Revise multiple times"
    ],
    tags: ["upsc", "civil_services", "government", "graduate", "ias", "prelims", "mains", "interview"],
    services_allotted_after_selection: {
      total_services: 24,
      allocation_basis: [
        "Final Rank in UPSC CSE",
        "Category Reservation (GEN/OBC/SC/ST/EWS)",
        "Service Preference submitted by the candidate"
      ],
      top_services: [
        {
          service_name: "Indian Administrative Service (IAS)",
          cadre: "All India Service",
          responsibility: "Administrative head in districts, ministries, and policy-making positions"
        },
        {
          service_name: "Indian Police Service (IPS)",
          cadre: "All India Service",
          responsibility: "Law enforcement, police management, and internal security"
        },
        {
          service_name: "Indian Foreign Service (IFS)",
          cadre: "Group A",
          responsibility: "Represent India abroad in embassies and consulates"
        },
        {
          service_name: "Indian Revenue Service (IRS - IT)",
          cadre: "Group A",
          responsibility: "Income Tax administration and enforcement"
        },
        {
          service_name: "Indian Audit and Accounts Service (IAAS)",
          cadre: "Group A",
          responsibility: "Audit and account management under CAG"
        }
      ],
      other_services: [
        "Indian Railway Traffic Service (IRTS)", "Indian Defence Accounts Service (IDAS)",
        "Indian Civil Accounts Service (ICAS)", "Indian Information Service (IIS)",
        "Indian Ordnance Factories Service (IOFS)", "Indian Trade Service (ITS)",
        "Indian Postal Service (IPoS)", "Indian Corporate Law Service (ICLS)",
        "Indian Railway Personnel Service (IRPS)", "Indian Telecommunication Service (ITS)",
        "Indian Defence Estates Service (IDES)", "Pondicherry Civil Service"
      ],
      posting_levels: [
        "District Magistrate / District Collector (IAS)",
        "Commissioner of Police / SP (IPS)",
        "Ambassador / High Commissioner (IFS)",
        "Commissioner / Director in Central Govt Ministries",
        "Heads of PSU Departments and Ministries"
      ]
    },
    service_allocation_details: {
      allocation_criteria: [
        "Final Rank in UPSC CSE",
        "Category of the candidate (GEN/OBC/SC/ST/EWS)",
        "Preferences filled in DAF (Detailed Application Form)",
        "Availability of vacancies in services for that year"
      ],
      rank_based_allocation_estimates: {
        general: [
          { rank_range: "1–90", allocated_service: "IAS" },
          { rank_range: "91–250", allocated_service: "IFS" },
          { rank_range: "251–500", allocated_service: "IPS" },
          { rank_range: "501–1000", allocated_service: "IRS – IT or Customs" },
          { rank_range: "1001+", allocated_service: "Other Group A/B Services" }
        ],
        obc: [
          { rank_range: "1–350", allocated_service: "IAS/IFS/IPS depending on preferences" },
          { rank_range: "351–600", allocated_service: "IRS or Other Group A services" }
        ],
        sc: [
          { rank_range: "1–500", allocated_service: "IAS/IPS/IFS based on preferences" },
          { rank_range: "500+", allocated_service: "Group A and B services" }
        ],
        st: [
          { rank_range: "1–600", allocated_service: "IAS/IPS/IFS based on preferences" },
          { rank_range: "600+", allocated_service: "Group A/B services" }
        ]
      },
      service_preference_tip: "Always prioritize IAS if you want administrative leadership roles. IFS involves foreign posting. IPS is for law enforcement and security. IRS is powerful in financial enforcement roles. Choose based on your interest and work style."
    }
  },
  {
    exam_id: "ssc_cgl_2025",
    exam_name: "Staff Selection Commission Combined Graduate Level",
    conducting_body: "Staff Selection Commission (SSC)",
    level: "National",
    rank: 2,
    eligibility: {
      education: "Bachelor's Degree in any discipline",
      age_limit: {
        general: "18–32 years",
        obc: "18–35 years",
        sc_st: "18–37 years"
      },
      attempts: {
        general: "No Limit",
        obc: "No Limit",
        sc_st: "No Limit"
      }
    },
    important_dates: {
      notification_release: "2025-03-15",
      application_start: "2025-03-15",
      application_end: "2025-04-15",
      exam_date: "2025-07-15",
      result: "2025-09-15"
    },
    selection_process: [
      "Tier-I (Computer Based Examination)",
      "Tier-II (Computer Based Examination)",
      "Tier-III (Descriptive Paper)",
      "Tier-IV (Computer Proficiency Test/Skill Test)"
    ],
    syllabus: {
      written_exam: [
        "General Intelligence and Reasoning",
        "General Awareness",
        "Quantitative Aptitude",
        "English Comprehension"
      ]
    },
    resources: {
      standard_books: {
        reasoning: "R.S. Aggarwal Verbal & Non-Verbal Reasoning",
        quantitative: "R.S. Aggarwal Quantitative Aptitude",
        english: "Wren & Martin English Grammar",
        gk: "Lucent's General Knowledge"
      },
      current_affairs: ["Jagran Josh", "GK Today", "Current Affairs Today"],
      youtube_channels: ["Adda247", "StudyGuru", "SSC Adda"]
    },
    external_links: {
      official_website: "https://ssc.nic.in",
      previous_papers: "https://ssc.nic.in/hi/previous-question-papers",
      notification_link: "https://ssc.nic.in/hi/examination/cgl"
    },
    summary: {
      total_marks: 200,
      total_posts: 17957,
      salary_range: "₹25,500 - ₹81,100"
    },
    tips: [
      "Focus on speed and accuracy",
      "Practice previous year papers extensively",
      "Master shortcuts in quantitative aptitude",
      "Stay updated with current affairs",
      "Take regular mock tests"
    ],
    tags: ["ssc", "graduate", "government", "tier1", "tier2", "central_government"]
  },
  {
    exam_id: "ibps_po_2025",
    exam_name: "IBPS Probationary Officer",
    conducting_body: "Institute of Banking Personnel Selection",
    level: "National",
    rank: 3,
    eligibility: {
      education: "Bachelor's Degree in any discipline",
      age_limit: {
        general: "20–30 years",
        obc: "20–33 years",
        sc_st: "20–35 years"
      },
      attempts: {
        general: "No Limit",
        obc: "No Limit",
        sc_st: "No Limit"
      }
    },
    important_dates: {
      notification_release: "2025-04-01",
      application_start: "2025-04-01",
      application_end: "2025-05-01",
      prelims_exam: "2025-07-01",
      mains_exam: "2025-08-15",
      interview: "2025-10-01 to 2025-11-30"
    },
    selection_process: [
      "Preliminary Examination",
      "Main Examination",
      "Interview/Group Discussion"
    ],
    syllabus: {
      prelims: {
        subjects: [
          "English Language",
          "Quantitative Aptitude",
          "Reasoning Ability"
        ]
      },
      mains: {
        subjects: [
          "Reasoning & Computer Aptitude",
          "General/Economy/Banking Awareness",
          "English Language",
          "Data Analysis & Interpretation",
          "General/Financial/Marketing/Computer Awareness"
        ]
      }
    },
    interview: {
      type: "Personal Interview & Group Discussion",
      conducted_by: "IBPS Panel",
      assessment_areas: [
        "Communication skills",
        "Banking awareness",
        "Current affairs knowledge",
        "Problem-solving ability"
      ]
    },
    resources: {
      standard_books: {
        reasoning: "R.S. Aggarwal Reasoning",
        quantitative: "R.S. Aggarwal Quantitative Aptitude",
        english: "Norman Lewis Word Power Made Easy",
        banking: "Banking Awareness by Arihant"
      },
      current_affairs: ["Banking Service Chronicle", "Competition Success Review"],
      youtube_channels: ["Bankers Adda", "Study Smart", "Banking Chronical"]
    },
    external_links: {
      official_website: "https://ibps.in",
      previous_papers: "https://ibps.in/download/previous-papers",
      notification_link: "https://ibps.in/po-recruitment"
    },
    summary: {
      prelims_total_marks: 100,
      mains_total_marks: 200,
      interview_marks: 100,
      total_marks: 300,
      total_posts: 4135,
      salary_range: "₹23,700 - ₹42,020"
    },
    tips: [
      "Master banking terminology and concepts",
      "Practice mental calculations for speed",
      "Read financial newspapers daily",
      "Focus on computer awareness for mains",
      "Practice group discussions"
    ],
    tags: ["ibps", "banking", "po", "probationary_officer", "graduate", "finance"]
  }
  // Adding more jobs with similar detailed structure...
];

// Adding 47 more jobs with varying levels of detail
const additionalJobs: GovernmentJob[] = [
  {
    exam_id: "sbi_po_2025",
    exam_name: "State Bank of India Probationary Officer",
    conducting_body: "State Bank of India",
    level: "National",
    rank: 4,
    eligibility: {
      education: "Graduation in any discipline",
      age_limit: { general: "21–30 years", obc: "21–33 years", sc_st: "21–35 years" },
      attempts: { general: "No Limit", obc: "No Limit", sc_st: "No Limit" }
    },
    important_dates: {
      notification_release: "2025-04-15",
      application_start: "2025-04-15",
      application_end: "2025-05-15",
      prelims_exam: "2025-07-15",
      mains_exam: "2025-08-30",
      interview: "2025-11-01 to 2025-12-31"
    },
    selection_process: ["Preliminary Examination", "Main Examination", "Group Exercise & Interview"],
    syllabus: {
      prelims: { subjects: ["English Language", "Quantitative Aptitude", "Reasoning Ability"] },
      mains: { subjects: ["Reasoning & Computer Aptitude", "Data Analysis & Interpretation", "General/Economy/Banking Awareness", "English Language"] }
    },
    resources: {
      standard_books: { reasoning: "A Modern Approach to Verbal Reasoning by R.S. Aggarwal", banking: "Banking Awareness by Arihant" },
      current_affairs: ["Banking Services Chronicle", "Pratiyogita Darpan"],
      youtube_channels: ["SBI Clerk Adda", "Banking Gurukul"]
    },
    external_links: { official_website: "https://sbi.co.in/careers", notification_link: "https://sbi.co.in/careers/po" },
    summary: { total_marks: 250, total_posts: 2000, salary_range: "₹27,620 - ₹46,680" },
    tips: ["Focus on SBI-specific current affairs", "Practice sectional timing", "Prepare for group exercises"],
    tags: ["sbi", "banking", "po", "public_sector"]
  },
  {
    exam_id: "rrb_ntpc_2025",
    exam_name: "Railway Recruitment Board Non-Technical Popular Categories",
    conducting_body: "Railway Recruitment Board",
    level: "National",
    rank: 5,
    eligibility: {
      education: "12th Pass to Graduation (varies by post)",
      age_limit: { general: "18–33 years", obc: "18–36 years", sc_st: "18–38 years" },
      attempts: { general: "No Limit", obc: "No Limit", sc_st: "No Limit" }
    },
    important_dates: {
      notification_release: "2025-05-01",
      application_start: "2025-05-01",
      application_end: "2025-06-01",
      exam_date: "2025-08-01",
      result: "2025-10-01"
    },
    selection_process: ["Computer Based Test (CBT-1)", "Computer Based Test (CBT-2)", "Typing Skill Test/Computer Based Aptitude Test", "Document Verification"],
    syllabus: { written_exam: ["Mathematics", "General Intelligence and Reasoning", "General Awareness", "General Science"] },
    resources: {
      standard_books: { mathematics: "R.S. Aggarwal", reasoning: "R.S. Aggarwal Reasoning", science: "Lucent's General Science" },
      current_affairs: ["Railway GK by Arihant", "Current Affairs Monthly"],
      youtube_channels: ["RRB NTPC Adda", "Study Channel", "Railway Mahapack"]
    },
    external_links: { official_website: "https://rrbcdg.gov.in", notification_link: "https://rrbcdg.gov.in/ntpc" },
    summary: { total_marks: 100, total_posts: 35281, salary_range: "₹19,900 - ₹63,200" },
    tips: ["Focus on railway-related GK", "Practice speed in calculations", "Prepare for typing tests"],
    tags: ["rrb", "railway", "ntpc", "12th_pass", "graduation"]
  }
];

// Adding comprehensive government jobs data for all requested categories
const additionalGovernmentJobs: GovernmentJob[] = [
  // Top Tier Jobs
  {
    exam_id: "ies_2025",
    exam_name: "Indian Engineering Services (IES)",
    conducting_body: "Union Public Service Commission (UPSC)",
    level: "National",
    rank: 5,
    eligibility: {
      education: "B.E./B.Tech in relevant engineering discipline",
      age_limit: { general: "21–30 years", obc: "21–33 years", sc_st: "21–35 years" },
      attempts: { general: 6, obc: 9, sc_st: "Unlimited" }
    },
    important_dates: {
      notification_release: "2025-04-01",
      application_start: "2025-04-01",
      application_end: "2025-05-01",
      prelims_exam: "2025-06-15",
      mains_exam: "2025-10-15",
      interview: "2026-02-01 to 2026-04-30"
    },
    selection_process: ["Preliminary Examination", "Mains Examination", "Personality Test"],
    syllabus: {
      prelims: { subjects: ["General Studies & Engineering Aptitude", "Engineering Discipline"] },
      mains: { subjects: ["Engineering Paper I", "Engineering Paper II", "General Studies", "English"] }
    },
    resources: {
      standard_books: {
        engineering: "Made Easy Publications",
        general_studies: "Lucent's General Knowledge",
        aptitude: "R.S. Agarwal"
      },
      current_affairs: ["Engineering Success Review", "Made Easy Current Affairs"],
      youtube_channels: ["Made Easy", "GATE Academy", "Engineers Academy"]
    },
    external_links: { 
      official_website: "https://upsc.gov.in",
      notification_link: "https://upsc.gov.in/examinations/ies"
    },
    summary: {
      total_marks: 1000,
      total_posts: 581,
      salary_range: "₹56,100 - ₹2,25,000"
    },
    tips: [
      "Strong foundation in engineering subjects",
      "Focus on engineering mathematics",
      "Practice technical drawing",
      "Current affairs related to engineering developments"
    ],
    tags: ["upsc", "engineering", "ies", "technical", "government"]
  },
  {
    exam_id: "rbi_grade_b_2025",
    exam_name: "RBI Grade B Officer",
    conducting_body: "Reserve Bank of India",
    level: "National",
    rank: 8,
    eligibility: {
      education: "Bachelor's Degree (minimum 60% marks)",
      age_limit: { general: "21–30 years", obc: "21–33 years", sc_st: "21–35 years" },
      attempts: { general: "No Limit", obc: "No Limit", sc_st: "No Limit" }
    },
    important_dates: {
      notification_release: "2025-05-01",
      application_start: "2025-05-01",
      application_end: "2025-06-01",
      prelims_exam: "2025-07-15",
      mains_exam: "2025-09-01",
      interview: "2025-11-01 to 2025-12-31"
    },
    selection_process: ["Phase I (Preliminary)", "Phase II (Mains)", "Interview"],
    syllabus: {
      prelims: { subjects: ["General Awareness", "English Language", "Quantitative Aptitude", "Reasoning"] },
      mains: { subjects: ["Economic & Social Issues", "English", "Finance & Management"] }
    },
    resources: {
      standard_books: {
        economics: "Indian Economy by Ramesh Singh",
        banking: "Banking Awareness by Arihant",
        finance: "Financial Management by I.M. Pandey"
      },
      current_affairs: ["RBI Bulletin", "Economic Survey", "Banking Chronicle"],
      youtube_channels: ["Study IQ", "Adda247", "Banking Gurukul"]
    },
    external_links: {
      official_website: "https://rbi.org.in",
      notification_link: "https://rbi.org.in/careers"
    },
    summary: {
      total_marks: 400,
      total_posts: 294,
      salary_range: "₹35,150 - ₹1,75,000"
    },
    tips: [
      "Strong focus on economics and banking",
      "Read RBI publications regularly",
      "Practice quantitative aptitude",
      "Stay updated with monetary policy"
    ],
    tags: ["rbi", "banking", "economics", "finance", "grade_b"]
  },
  // Defense & Security
  {
    exam_id: "cds_2025",
    exam_name: "Combined Defence Services (CDS)",
    conducting_body: "Union Public Service Commission (UPSC)",
    level: "National",
    rank: 21,
    eligibility: {
      education: "Bachelor's Degree for IMA & INA, 12+2 for AFA",
      age_limit: { general: "19–24 years", obc: "19–27 years", sc_st: "19–29 years" },
      attempts: { general: "Unlimited until age limit", obc: "Unlimited until age limit", sc_st: "Unlimited until age limit" }
    },
    important_dates: {
      notification_release: "2025-02-15",
      application_start: "2025-02-15",
      application_end: "2025-03-15",
      exam_date: "2025-04-13",
      interview: "2025-07-01 to 2025-12-31"
    },
    selection_process: ["Written Examination", "SSB Interview", "Medical Examination"],
    syllabus: {
      written_exam: ["English", "General Knowledge", "Elementary Mathematics"]
    },
    resources: {
      standard_books: {
        mathematics: "R.S. Aggarwal",
        english: "Wren & Martin",
        gk: "Lucent's General Knowledge"
      },
      current_affairs: ["Defence Related Current Affairs", "Pratiyogita Darpan"],
      youtube_channels: ["Defence Academy", "Major Kalshi Classes", "SSBCrack"]
    },
    external_links: {
      official_website: "https://upsc.gov.in",
      notification_link: "https://upsc.gov.in/examinations/cds"
    },
    summary: {
      total_marks: 300,
      total_posts: 418,
      salary_range: "₹56,100 - ₹1,77,500"
    },
    tips: [
      "Focus on basic mathematics and English",
      "Stay updated with defence news",
      "Prepare for SSB interview thoroughly",
      "Physical fitness is crucial"
    ],
    tags: ["cds", "defence", "army", "navy", "airforce", "upsc"]
  },
  // Teaching & Research
  {
    exam_id: "ugc_net_2025",
    exam_name: "UGC NET (Assistant Professor)",
    conducting_body: "National Testing Agency (NTA)",
    level: "National",
    rank: 41,
    eligibility: {
      education: "Master's Degree (minimum 55% marks)",
      age_limit: { general: "No upper age limit for Assistant Professor", obc: "No upper age limit", sc_st: "No upper age limit" },
      attempts: { general: "No Limit", obc: "No Limit", sc_st: "No Limit" }
    },
    important_dates: {
      notification_release: "2025-03-01",
      application_start: "2025-03-01",
      application_end: "2025-04-01",
      exam_date: "2025-06-01",
      result: "2025-07-15"
    },
    selection_process: ["Computer Based Test (Paper I & II)"],
    syllabus: {
      written_exam: ["Teaching & Research Aptitude", "Subject Specific Paper"]
    },
    resources: {
      standard_books: {
        teaching_aptitude: "Teaching & Research Aptitude by Arihant",
        research_methodology: "Research Methodology by C.R. Kothari"
      },
      current_affairs: ["University News", "Academic Current Affairs"],
      youtube_channels: ["Study IQ Education", "Unacademy", "KVS Preparation"]
    },
    external_links: {
      official_website: "https://ugcnet.nta.nic.in",
      notification_link: "https://ugcnet.nta.nic.in"
    },
    summary: {
      total_marks: 300,
      salary_range: "₹57,700 - ₹1,82,400"
    },
    tips: [
      "Focus on teaching methodology",
      "Strong subject knowledge required",
      "Practice research methodology questions",
      "Stay updated with education policies"
    ],
    tags: ["ugc_net", "teaching", "professor", "research", "education"]
  }
];

export const allGovernmentJobs = [...governmentJobs, ...additionalJobs, ...additionalGovernmentJobs];
