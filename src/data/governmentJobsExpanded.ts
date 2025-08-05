
export interface GovernmentJobExpanded {
  id: string;
  title: string;
  conducting_body: string;
  department: string;
  category: string;
  eligibility: {
    education: string;
    age_limit: string;
    other_requirements?: string[];
  };
  exam_pattern: {
    stages: string[];
    exam_mode: string;
    duration: string;
  };
  syllabus_overview: string[];
  application_process: {
    application_link: string;
    application_fee: string;
    how_to_apply: string[];
  };
  salary_range: string;
  total_posts: string;
  location: string;
  notification_schedule: string;
  description: string;
  selection_workflow: string[];
  tags: string[];
  rank: string;
  featured?: boolean;
}

export const governmentJobsExpanded: GovernmentJobExpanded[] = [
  // UPSC Jobs
  {
    id: "ias_upsc",
    title: "Indian Administrative Service (IAS)",
    conducting_body: "UPSC",
    department: "Department of Personnel & Training",
    category: "Civil Services",
    eligibility: {
      education: "Bachelor's degree from recognized university",
      age_limit: "21-32 years (relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "Physical and mental fitness"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Personality Test (Interview)"],
      exam_mode: "Offline (OMR + Descriptive)",
      duration: "Prelims: 4 hours, Mains: 3 hours per paper"
    },
    syllabus_overview: [
      "General Studies (History, Geography, Polity, Economics)",
      "Current Affairs and General Knowledge",
      "Optional Subject (Any one from prescribed list)",
      "Essay Writing and Comprehension",
      "Ethics, Integrity and Aptitude"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹100 (General), Nil (SC/ST/PH/Women)",
      how_to_apply: [
        "Visit official UPSC website",
        "Register with basic details",
        "Fill application form completely",
        "Upload required documents",
        "Pay application fee online",
        "Submit and take printout"
      ]
    },
    salary_range: "₹56,100 - ₹2,50,000",
    total_posts: "180-200",
    location: "All India Service",
    notification_schedule: "Notification releases every year in February (expected)",
    description: "The Indian Administrative Service is the premier civil service of India. IAS officers serve as district collectors, secretaries, and hold key administrative positions in central and state governments.",
    selection_workflow: [
      "Online application submission",
      "Preliminary examination (objective type)",
      "Main examination (descriptive type)",
      "Document verification",
      "Personality test/Interview",
      "Final merit list and allocation",
      "Training at LBSNAA, Mussoorie"
    ],
    tags: ["upsc", "civil_services", "administration", "all_india_service", "prestigious"],
    rank: "National",
    featured: true
  },
  {
    id: "ips_upsc",
    title: "Indian Police Service (IPS)",
    conducting_body: "UPSC",
    department: "Ministry of Home Affairs",
    category: "Civil Services",
    eligibility: {
      education: "Bachelor's degree from recognized university",
      age_limit: "21-32 years (relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "Physical standards as prescribed", "Medical fitness"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Personality Test (Interview)"],
      exam_mode: "Offline (OMR + Descriptive)",
      duration: "Prelims: 4 hours, Mains: 3 hours per paper"
    },
    syllabus_overview: [
      "General Studies (Polity, History, Geography, Economics)",
      "Current Affairs and General Knowledge",
      "Optional Subject (Any one from prescribed list)",
      "Essay Writing and English Comprehension",
      "Ethics, Integrity and Aptitude"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹100 (General), Nil (SC/ST/PH/Women)",
      how_to_apply: [
        "Apply through UPSC Civil Services Examination",
        "Same application process as IAS",
        "Indicate service preference in application",
        "Clear physical standards test if selected"
      ]
    },
    salary_range: "₹56,100 - ₹2,25,000",
    total_posts: "150-180",
    location: "All India Service",
    notification_schedule: "Notification releases every year in February (expected)",
    description: "The Indian Police Service is responsible for maintaining law and order, preventing crime, and ensuring internal security. IPS officers serve as police commissioners, superintendents, and senior police officials.",
    selection_workflow: [
      "Same as IAS till Interview stage",
      "Physical Standards Test (PST)",
      "Physical Efficiency Test (PET)",
      "Medical examination",
      "Final merit list and allocation",
      "Training at National Police Academy, Hyderabad"
    ],
    tags: ["upsc", "police", "law_enforcement", "all_india_service", "security"],
    rank: "National",
    featured: true
  },
  {
    id: "ifs_upsc",
    title: "Indian Foreign Service (IFS)",
    conducting_body: "UPSC",
    department: "Ministry of External Affairs",
    category: "Civil Services",
    eligibility: {
      education: "Bachelor's degree from recognized university",
      age_limit: "21-32 years (relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "No criminal record", "Language proficiency"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Personality Test (Interview)"],
      exam_mode: "Offline (OMR + Descriptive)",
      duration: "Prelims: 4 hours, Mains: 3 hours per paper"
    },
    syllabus_overview: [
      "International Relations and Foreign Policy",
      "General Studies (History, Geography, Polity, Economics)",
      "Current Affairs with global perspective",
      "Optional Subject",
      "Essay Writing and Language Skills"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹100 (General), Nil (SC/ST/PH/Women)",
      how_to_apply: [
        "Apply through UPSC Civil Services Examination",
        "Same process as other civil services",
        "Indicate IFS as service preference",
        "Prepare for foreign language test if selected"
      ]
    },
    salary_range: "₹56,100 - ₹2,50,000",
    total_posts: "25-35",
    location: "All India Service (International postings)",
    notification_schedule: "Notification releases every year in February (expected)",
    description: "The Indian Foreign Service represents India's interests abroad through diplomatic missions. IFS officers serve as ambassadors, high commissioners, and diplomatic staff in Indian embassies worldwide.",
    selection_workflow: [
      "Same as other civil services till Interview",
      "Foreign language test (if applicable)",
      "Medical examination",
      "Security clearance",
      "Final merit list and allocation",
      "Training at Foreign Service Institute, New Delhi"
    ],
    tags: ["upsc", "foreign_service", "diplomacy", "international", "prestigious"],
    rank: "National",
    featured: true
  },

  // SSC Jobs
  {
    id: "ssc_cgl",
    title: "Combined Graduate Level (CGL)",
    conducting_body: "SSC",
    department: "Staff Selection Commission",
    category: "Central Government",
    eligibility: {
      education: "Bachelor's degree from recognized university",
      age_limit: "18-32 years (varies by post, relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "Computer proficiency"]
    },
    exam_pattern: {
      stages: ["Tier-I (Preliminary)", "Tier-II (Mains)", "Tier-III (Descriptive)", "Tier-IV (Skill Test)"],
      exam_mode: "Computer Based Test (CBT)",
      duration: "Tier-I: 60 minutes, Tier-II: 2 hours per session"
    },
    syllabus_overview: [
      "General Intelligence & Reasoning",
      "General Awareness",
      "Quantitative Aptitude",
      "English Comprehension",
      "Statistics (for specific posts)",
      "General Studies (Finance & Economics)"
    ],
    application_process: {
      application_link: "https://ssc.nic.in",
      application_fee: "₹100 (General/OBC), Nil (SC/ST/PH/Ex-servicemen/Women)",
      how_to_apply: [
        "Visit SSC official website",
        "Register as new user",
        "Fill application form with personal details",
        "Upload photograph and signature",
        "Pay application fee online",
        "Submit and download admit card"
      ]
    },
    salary_range: "₹25,500 - ₹81,100",
    total_posts: "7,000-8,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in September (expected)",
    description: "SSC CGL is one of the most popular central government job examinations. It recruits candidates for various Group B and Group C posts in ministries and departments of Government of India.",
    selection_workflow: [
      "Online application submission",
      "Tier-I Computer Based Test",
      "Tier-II Computer Based Test",
      "Tier-III Descriptive Paper (if applicable)",
      "Tier-IV Skill Test/Computer Proficiency Test",
      "Document verification",
      "Final merit list and posting"
    ],
    tags: ["ssc", "central_government", "graduate_level", "computer_based_test"],
    rank: "National"
  },
  {
    id: "ssc_chsl",
    title: "Combined Higher Secondary Level (CHSL)",
    conducting_body: "SSC",
    department: "Staff Selection Commission",
    category: "Central Government",
    eligibility: {
      education: "12th pass from recognized board",
      age_limit: "18-27 years (relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "Basic computer knowledge"]
    },
    exam_pattern: {
      stages: ["Tier-I (Preliminary)", "Tier-II (Descriptive)", "Tier-III (Skill Test)"],
      exam_mode: "Computer Based Test + Descriptive",
      duration: "Tier-I: 60 minutes, Tier-II: 60 minutes"
    },
    syllabus_overview: [
      "General Intelligence",
      "English Language",
      "Quantitative Aptitude",
      "General Awareness",
      "Essay Writing and Letter Writing",
      "Typing Test/Data Entry Test"
    ],
    application_process: {
      application_link: "https://ssc.nic.in",
      application_fee: "₹100 (General/OBC), Nil (SC/ST/PH/Ex-servicemen/Women)",
      how_to_apply: [
        "Register on SSC website",
        "Fill application form",
        "Upload required documents",
        "Pay application fee",
        "Submit application",
        "Download admit card when available"
      ]
    },
    salary_range: "₹19,900 - ₹63,200",
    total_posts: "4,000-5,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in November (expected)",
    description: "SSC CHSL recruits candidates for clerical and data entry positions in central government offices. Popular posts include Lower Division Clerk, Data Entry Operator, and Postal Assistant.",
    selection_workflow: [
      "Online application",
      "Tier-I CBT examination",
      "Tier-II Descriptive examination",
      "Tier-III Skill Test (Typing/Data Entry)",
      "Document verification",
      "Medical examination (if required)",
      "Final selection and posting"
    ],
    tags: ["ssc", "12th_pass", "clerical", "data_entry", "typing_test"],
    rank: "National"
  },
  {
    id: "ssc_mts",
    title: "Multi Tasking Staff (MTS)",
    conducting_body: "SSC",
    department: "Staff Selection Commission",
    category: "Central Government",
    eligibility: {
      education: "10th pass from recognized board",
      age_limit: "18-25 years (relaxation for reserved categories)",
      other_requirements: ["Indian citizenship", "Physical fitness"]
    },
    exam_pattern: {
      stages: ["Paper-I (CBT)", "Paper-II (Descriptive)"],
      exam_mode: "Computer Based Test + Descriptive",
      duration: "Paper-I: 90 minutes, Paper-II: 30 minutes"
    },
    syllabus_overview: [
      "General Intelligence & Reasoning",
      "Numerical Aptitude",
      "General English",
      "General Awareness",
      "Short Essay/Letter Writing"
    ],
    application_process: {
      application_link: "https://ssc.nic.in",
      application_fee: "₹100 (General/OBC), Nil (SC/ST/PH/Ex-servicemen/Women)",
      how_to_apply: [
        "Apply online through SSC website",
        "Fill personal and educational details",
        "Upload photograph and signature",
        "Pay application fee online",
        "Submit and print application"
      ]
    },
    salary_range: "₹18,000 - ₹56,900",
    total_posts: "8,000-10,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in April (expected)",
    description: "SSC MTS recruits for Multi Tasking Staff positions in various central government offices. These are Group C posts involving general maintenance, housekeeping, and support services.",
    selection_workflow: [
      "Online application submission",
      "Paper-I Computer Based Test",
      "Paper-II Descriptive Test",
      "Document verification",
      "Medical examination",
      "Final merit list",
      "Posting and joining"
    ],
    tags: ["ssc", "10th_pass", "multi_tasking", "group_c", "support_staff"],
    rank: "National"
  },

  // Banking Jobs
  {
    id: "sbi_po",
    title: "State Bank of India - Probationary Officer",
    conducting_body: "SBI",
    department: "State Bank of India",
    category: "Banking",
    eligibility: {
      education: "Bachelor's degree with minimum 55% marks",
      age_limit: "21-30 years (relaxation for reserved categories)",
      other_requirements: ["Computer literacy", "Local language proficiency preferred"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Group Exercise & Interview"],
      exam_mode: "Computer Based Test + Interview",
      duration: "Prelims: 1 hour, Mains: 3 hours"
    },
    syllabus_overview: [
      "English Language",
      "Quantitative Aptitude",
      "Reasoning Ability",
      "General/Economy/Banking Awareness",
      "Computer Aptitude",
      "Data Analysis & Interpretation"
    ],
    application_process: {
      application_link: "https://sbi.co.in/careers",
      application_fee: "₹750 (General/OBC), ₹125 (SC/ST/PwD)",
      how_to_apply: [
        "Visit SBI careers portal",
        "Register with email and mobile",
        "Fill application form",
        "Upload photograph and signature",
        "Pay application fee",
        "Submit application"
      ]
    },
    salary_range: "₹27,620 - ₹92,020",
    total_posts: "2,000-3,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in March (expected)",
    description: "SBI PO is one of the most prestigious banking jobs in India. Probationary Officers undergo training and are posted as Assistant Managers in SBI branches across the country.",
    selection_workflow: [
      "Online application",
      "Preliminary examination",
      "Main examination",
      "Group Exercise & Interview",
      "Medical examination",
      "Document verification",
      "Final selection and training"
    ],
    tags: ["banking", "sbi", "probationary_officer", "assistant_manager", "prestigious"],
    rank: "National",
    featured: true
  },
  {
    id: "ibps_po",
    title: "IBPS - Probationary Officer",
    conducting_body: "IBPS",
    department: "Institute of Banking Personnel Selection",
    category: "Banking",
    eligibility: {
      education: "Bachelor's degree in any discipline",
      age_limit: "20-30 years (relaxation for reserved categories)",
      other_requirements: ["Computer literacy certificate", "Proficiency in local language"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Interview"],
      exam_mode: "Computer Based Test + Interview",
      duration: "Prelims: 1 hour, Mains: 3 hours"
    },
    syllabus_overview: [
      "English Language",
      "Quantitative Aptitude", 
      "Reasoning Ability",
      "General/Economy/Banking Awareness",
      "Computer Aptitude"
    ],
    application_process: {
      application_link: "https://ibps.in",
      application_fee: "₹850 (General/OBC), ₹175 (SC/ST/PwD)",
      how_to_apply: [
        "Register on IBPS website",
        "Fill online application form",
        "Upload required documents",
        "Pay application fee online",
        "Submit and print application"
      ]
    },
    salary_range: "₹23,700 - ₹42,020",
    total_posts: "4,000-5,000",
    location: "Pan India (Multiple Banks)",
    notification_schedule: "Notification releases every year in August (expected)",
    description: "IBPS PO exam is conducted for recruitment in various public sector banks. Selected candidates are appointed as Probationary Officers in participating banks like PNB, BOB, Canara Bank, etc.",
    selection_workflow: [
      "Online application submission",
      "Preliminary examination",
      "Main examination", 
      "Interview/Personality test",
      "Provisional allotment",
      "Document verification",
      "Final posting in allotted bank"
    ],
    tags: ["banking", "ibps", "probationary_officer", "public_sector_banks"],
    rank: "National"
  },
  {
    id: "rbi_grade_b",
    title: "RBI Grade B Officer",
    conducting_body: "RBI",
    department: "Reserve Bank of India",
    category: "Banking",
    eligibility: {
      education: "Bachelor's degree with minimum 50% marks",
      age_limit: "21-30 years (relaxation for reserved categories)",
      other_requirements: ["Economics/Finance background preferred", "Computer proficiency"]
    },
    exam_pattern: {
      stages: ["Phase-I (Preliminary)", "Phase-II (Main)", "Interview"],
      exam_mode: "Computer Based Test + Interview",
      duration: "Phase-I: 2 hours, Phase-II: 3 hours per paper"
    },
    syllabus_overview: [
      "General Awareness",
      "English Language",
      "Quantitative Aptitude",
      "Reasoning",
      "Economic and Social Issues",
      "Finance and Management"
    ],
    application_process: {
      application_link: "https://rbi.org.in",
      application_fee: "₹850 (General/OBC), ₹100 (SC/ST/PwD)",
      how_to_apply: [
        "Visit RBI official website",
        "Click on opportunities section",
        "Register for Grade B recruitment",
        "Fill application form completely",
        "Upload documents",
        "Pay fee and submit"
      ]
    },
    salary_range: "₹35,150 - ₹62,205",
    total_posts: "200-300",
    location: "Pan India",
    notification_schedule: "Notification releases every year in May (expected)",
    description: "RBI Grade B Officer is one of the most prestigious banking positions. Officers work in central banking operations, regulation, supervision, and monetary policy formulation.",
    selection_workflow: [
      "Online application",
      "Phase-I Preliminary exam",
      "Phase-II Main examination",
      "Interview and document verification",
      "Medical examination",
      "Final merit list",
      "Training and posting"
    ],
    tags: ["rbi", "central_bank", "grade_b_officer", "monetary_policy", "prestigious"],
    rank: "National",
    featured: true
  },

  // Railway Jobs
  {
    id: "railway_ntpc",
    title: "Railway NTPC (Non-Technical Popular Categories)",
    conducting_body: "Railway Recruitment Board",
    department: "Ministry of Railways",
    category: "Railways",
    eligibility: {
      education: "12th pass to Graduate (varies by post)",
      age_limit: "18-36 years (varies by post and category)",
      other_requirements: ["Medical fitness", "Vision standards as prescribed"]
    },
    exam_pattern: {
      stages: ["CBT Stage-I", "CBT Stage-II", "Typing Test/CBAT/Document Verification"],
      exam_mode: "Computer Based Test",
      duration: "Stage-I: 90 minutes, Stage-II: 90 minutes"
    },
    syllabus_overview: [
      "General Awareness",
      "Mathematics",
      "General Intelligence & Reasoning",
      "General Science",
      "Current Affairs"
    ],
    application_process: {
      application_link: "https://rrbcdg.gov.in",
      application_fee: "₹500 (General/OBC), ₹250 (SC/ST)",
      how_to_apply: [
        "Visit RRB official website",
        "Register with basic details",
        "Fill application form",
        "Upload photograph and signature",
        "Pay application fee",
        "Submit and download receipt"
      ]
    },
    salary_range: "₹19,900 - ₹35,400",
    total_posts: "35,000-40,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in January (expected)",
    description: "Railway NTPC recruits for various non-technical posts like Station Master, Commercial Clerk, Traffic Assistant, Goods Guard, Senior Commercial Clerk, etc. in Indian Railways.",
    selection_workflow: [
      "Online application submission",
      "CBT Stage-I examination",
      "CBT Stage-II examination",
      "Typing Test (for specific posts)",
      "Document verification",
      "Medical examination",
      "Final merit list and posting"
    ],
    tags: ["railways", "ntpc", "non_technical", "station_master", "commercial_clerk"],
    rank: "National"
  },
  {
    id: "railway_group_d",
    title: "Railway Group D",
    conducting_body: "Railway Recruitment Board",
    department: "Ministry of Railways",
    category: "Railways",
    eligibility: {
      education: "10th pass or ITI",
      age_limit: "18-33 years (relaxation for reserved categories)",
      other_requirements: ["Physical fitness", "Medical standards as prescribed"]
    },
    exam_pattern: {
      stages: ["CBT", "Physical Efficiency Test (PET)", "Document Verification"],
      exam_mode: "Computer Based Test + Physical Test",
      duration: "CBT: 90 minutes"
    },
    syllabus_overview: [
      "Mathematics",
      "General Intelligence & Reasoning",
      "General Science",
      "General Awareness on Current Affairs"
    ],
    application_process: {
      application_link: "https://rrbcdg.gov.in",
      application_fee: "₹500 (General/OBC), ₹250 (SC/ST)",
      how_to_apply: [
        "Register on RRB website",
        "Fill personal and educational details",
        "Upload required documents",
        "Pay application fee",
        "Submit application form"
      ]
    },
    salary_range: "₹18,000 - ₹56,900",
    total_posts: "100,000+",
    location: "Pan India",
    notification_schedule: "Notification releases every year in February (expected)",
    description: "Railway Group D recruits for various posts like Track Maintainer, Helper, Assistant Pointsman, Level-I posts in various departments of Indian Railways.",
    selection_workflow: [
      "Online application",
      "Computer Based Test (CBT)",
      "Physical Efficiency Test (PET)",
      "Document verification",
      "Medical examination",
      "Final merit list",
      "Training and posting"
    ],
    tags: ["railways", "group_d", "10th_pass", "track_maintainer", "helper"],
    rank: "National"
  },
  {
    id: "railway_je",
    title: "Railway Junior Engineer (JE)",
    conducting_body: "Railway Recruitment Board",
    department: "Ministry of Railways",
    category: "Railways",
    eligibility: {
      education: "Diploma in Engineering or B.Tech",
      age_limit: "18-36 years (relaxation for reserved categories)",
      other_requirements: ["Engineering background", "Technical knowledge"]
    },
    exam_pattern: {
      stages: ["CBT-I", "CBT-II", "Document Verification"],
      exam_mode: "Computer Based Test",
      duration: "CBT-I: 90 minutes, CBT-II: 90 minutes"
    },
    syllabus_overview: [
      "General Awareness",
      "Physics and Chemistry",
      "Basics of Computers",
      "Environment & Pollution Control",
      "Technical subjects based on engineering discipline"
    ],
    application_process: {
      application_link: "https://rrbcdg.gov.in",
      application_fee: "₹500 (General/OBC), ₹250 (SC/ST)",
      how_to_apply: [
        "Apply through RRB official portal",
        "Select appropriate engineering discipline",
        "Fill all required details",
        "Upload certificates",
        "Pay fee and submit"
      ]
    },
    salary_range: "₹25,500 - ₹81,100",
    total_posts: "12,000-15,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in December (expected)",
    description: "Railway JE posts are for engineering graduates/diploma holders. They work in maintenance, design, and operation of railway infrastructure, rolling stock, and systems.",
    selection_workflow: [
      "Online application",
      "CBT-I (First Stage CBT)",
      "CBT-II (Second Stage CBT)",
      "Document verification",
      "Medical examination",
      "Final merit list",
      "Training and posting"
    ],
    tags: ["railways", "junior_engineer", "engineering", "technical", "diploma"],
    rank: "National"
  },

  // Defence Jobs
  {
    id: "nda_exam",
    title: "National Defence Academy (NDA)",
    conducting_body: "UPSC",
    department: "Ministry of Defence",
    category: "Defence",
    eligibility: {
      education: "12th pass (Science for Navy/Air Force, any stream for Army)",
      age_limit: "16.5-19.5 years",
      other_requirements: ["Unmarried male candidates", "Physical and medical fitness"]
    },
    exam_pattern: {
      stages: ["Written Exam", "SSB Interview", "Medical Examination"],
      exam_mode: "Offline (OMR) + Interview",
      duration: "Mathematics: 2.5 hours, GAT: 2.5 hours"
    },
    syllabus_overview: [
      "Mathematics (Algebra, Trigonometry, Calculus, Statistics)",
      "General Ability Test (English, Physics, Chemistry, Biology)",
      "General Knowledge",
      "History, Geography, Current Events"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹100 (No fee for SC/ST)",
      how_to_apply: [
        "Apply through UPSC website",
        "Fill online application form",
        "Upload photograph and signature",
        "Pay application fee",
        "Submit before deadline"
      ]
    },
    salary_range: "₹56,100 - ₹1,77,500 (as Lieutenant)",
    total_posts: "400-450",
    location: "Pune (Training), All India (Posting)",
    notification_schedule: "Notification releases twice a year - January and July (expected)",
    description: "NDA is the joint services academy where cadets are trained for Army, Navy, and Air Force. After graduation, officers are commissioned in their respective services.",
    selection_workflow: [
      "Online application",
      "Written examination (Math + GAT)",
      "SSB Interview (5 days)",
      "Medical examination",
      "Merit list preparation",
      "Final selection",
      "Training at NDA Pune (3 years)"
    ],
    tags: ["defence", "nda", "army", "navy", "air_force", "officer", "12th_pass"],
    rank: "National",
    featured: true
  },
  {
    id: "cds_exam",
    title: "Combined Defence Services (CDS)",
    conducting_body: "UPSC",
    department: "Ministry of Defence",
    category: "Defence",
    eligibility: {
      education: "Bachelor's degree",
      age_limit: "19-25 years (varies by service)",
      other_requirements: ["Unmarried (for IMA/INA), Physical fitness standards"]
    },
    exam_pattern: {
      stages: ["Written Exam", "SSB Interview", "Medical Examination"],
      exam_mode: "Offline (OMR) + Interview",
      duration: "2 hours per paper"
    },
    syllabus_overview: [
      "English (Grammar, Vocabulary, Comprehension)",
      "General Knowledge (History, Geography, Current Affairs)",
      "Elementary Mathematics (for IMA/INA only)"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹200 (No fee for women/SC/ST)",
      how_to_apply: [
        "Register on UPSC portal",
        "Choose service preference",
        "Fill application completely",
        "Upload required documents",
        "Pay fee and submit"
      ]
    },
    salary_range: "₹56,100 - ₹1,50,000 (as Lieutenant)",
    total_posts: "300-400",
    location: "Pan India",
    notification_schedule: "Notification releases twice a year - February and September (expected)",
    description: "CDS exam is for recruiting officers in Indian Military Academy (Army), Indian Naval Academy (Navy), and Air Force Academy (Air Force) for graduate candidates.",
    selection_workflow: [
      "Online application submission",
      "Written examination",
      "Services Selection Board (SSB) Interview",
      "Medical examination",
      "Final merit list",
      "Training at respective academies",
      "Commission as officers"
    ],
    tags: ["defence", "cds", "officer", "ima", "ina", "afa", "graduate"],
    rank: "National"
  },
  {
    id: "capf_exam",
    title: "Central Armed Police Forces (CAPF)",
    conducting_body: "UPSC",
    department: "Ministry of Home Affairs",
    category: "Defence",
    eligibility: {
      education: "Bachelor's degree",
      age_limit: "20-25 years",
      other_requirements: ["Physical standards", "Medical fitness", "Character verification"]
    },
    exam_pattern: {
      stages: ["Written Exam", "Physical Standards Test", "Medical Standards Test", "Interview"],
      exam_mode: "Offline (OMR) + Physical Tests",
      duration: "2 hours per paper"
    },
    syllabus_overview: [
      "General Ability and Intelligence",
      "General Studies, Essay",
      "Comprehension and Precis Writing",
      "Current Affairs",
      "Indian History and Culture"
    ],
    application_process: {
      application_link: "https://upsc.gov.in",
      application_fee: "₹200 (No fee for women/SC/ST)",
      how_to_apply: [
        "Apply through UPSC CAPF notification",
        "Select force preference",
        "Fill personal details",
        "Upload documents",
        "Pay fee and submit"
      ]
    },
    salary_range: "₹56,100 - ₹1,32,050",
    total_posts: "300-400",
    location: "Pan India",
    notification_schedule: "Notification releases every year in August (expected)",
    description: "CAPF exam recruits Assistant Commandants in BSF, CRPF, CISF, ITBP, and SSB. Officers are responsible for border security, internal security, and specialized operations.",
    selection_workflow: [
      "Written examination",
      "Physical Standards Test (PST)",
      "Physical Efficiency Test (PET)",
      "Medical Standards Test",
      "Interview/Personality Test",
      "Final merit list",
      "Training and posting"
    ],
    tags: ["defence", "capf", "bsf", "crpf", "cisf", "itbp", "ssb", "paramilitary"],
    rank: "National"
  },

  // State Government Jobs
  {
    id: "state_psc_civil_services",
    title: "State Civil Services",
    conducting_body: "State Public Service Commission",
    department: "State Government",
    category: "State Services",
    eligibility: {
      education: "Bachelor's degree from recognized university",
      age_limit: "21-35 years (varies by state)",
      other_requirements: ["State domicile", "Local language proficiency"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Interview"],
      exam_mode: "Offline (OMR + Descriptive)",
      duration: "Varies by state"
    },
    syllabus_overview: [
      "General Studies (State specific)",
      "Current Affairs (National and State)",
      "State History and Culture",
      "Indian Constitution and Polity",
      "Optional Subject",
      "Essay Writing"
    ],
    application_process: {
      application_link: "State PSC Website",
      application_fee: "₹150-300 (varies by state)",
      how_to_apply: [
        "Visit respective state PSC website",
        "Register with basic details",
        "Fill application form",
        "Upload documents",
        "Pay fee online",
        "Submit application"
      ]
    },
    salary_range: "₹25,000 - ₹1,50,000",
    total_posts: "500-2,000 (varies by state)",
    location: "Respective State",
    notification_schedule: "Notification releases every year in March (expected)",
    description: "State Civil Services recruit officers for various administrative positions in state government. Officers serve as district magistrates, collectors, and senior administrative officials at state level.",
    selection_workflow: [
      "Online application",
      "Preliminary examination",
      "Main examination",
      "Document verification",
      "Personal interview",
      "Final merit list",
      "Training and posting"
    ],
    tags: ["state_government", "civil_services", "administrative", "state_psc"],
    rank: "State"
  },
  {
    id: "state_police_si",
    title: "State Police Sub Inspector",
    conducting_body: "State Police Recruitment Board",
    department: "State Police Department",
    category: "Police",
    eligibility: {
      education: "Bachelor's degree",
      age_limit: "21-28 years (varies by state)",
      other_requirements: ["Physical standards", "Local language", "Character verification"]
    },
    exam_pattern: {
      stages: ["Written Exam", "Physical Tests", "Medical Exam", "Document Verification"],
      exam_mode: "Offline/Online + Physical Tests",
      duration: "2-3 hours"
    },
    syllabus_overview: [
      "General Knowledge",
      "Current Affairs",
      "Reasoning and Mental Ability",
      "Numerical Ability",
      "State Geography and History",
      "Indian Constitution and Criminal Law"
    ],
    application_process: {
      application_link: "State Police Website",
      application_fee: "₹200-500 (varies by state)",
      how_to_apply: [
        "Visit state police recruitment website",
        "Register for SI recruitment",
        "Fill application form",
        "Upload photograph and documents",
        "Pay application fee",
        "Submit before deadline"
      ]
    },
    salary_range: "₹25,000 - ₹80,000",
    total_posts: "1,000-5,000 (varies by state)",
    location: "Respective State",
    notification_schedule: "Notification releases every year in June (expected)",
    description: "State Police Sub Inspector is a gazetted officer responsible for maintaining law and order, crime investigation, and police station management at local level.",
    selection_workflow: [
      "Online application",
      "Written examination",
      "Physical Standards Test",
      "Physical Efficiency Test",
      "Medical examination",
      "Document verification",
      "Training and posting"
    ],
    tags: ["state_police", "sub_inspector", "law_enforcement", "investigation"],
    rank: "State"
  },

  // Judiciary Jobs
  {
    id: "judicial_services",
    title: "State Judicial Services",
    conducting_body: "State Public Service Commission / High Court",
    department: "State Judiciary",
    category: "Judicial",
    eligibility: {
      education: "LLB degree from recognized university",
      age_limit: "21-35 years (varies by state)",
      other_requirements: ["Enrolled as advocate", "Clean criminal record"]
    },
    exam_pattern: {
      stages: ["Preliminary Exam", "Main Exam", "Interview/Viva Voce"],
      exam_mode: "Offline (Descriptive)",
      duration: "3 hours per paper"
    },
    syllabus_overview: [
      "Constitutional Law",
      "Criminal Law and Procedure",
      "Civil Law and Procedure",
      "Evidence Act",
      "Contract Act",
      "Tort Law",
      "Family Law",
      "Labour Law"
    ],
    application_process: {
      application_link: "State High Court / PSC Website",
      application_fee: "₹500-1000 (varies by state)",
      how_to_apply: [
        "Check High Court website for notification",
        "Fill online application form",
        "Upload LLB certificate and bar enrollment",
        "Pay application fee",
        "Submit before deadline"
      ]
    },
    salary_range: "₹51,550 - ₹1,63,100",
    total_posts: "100-500 (varies by state)",
    location: "Respective State",
    notification_schedule: "Notification releases every year in October (expected)",
    description: "State Judicial Services recruit Civil Judges (Junior Division) and Judicial Magistrates. Officers preside over civil and criminal courts and are part of the state judiciary.",
    selection_workflow: [
      "Online application",
      "Preliminary examination (objective)",
      "Main examination (subjective)",
      "Document verification",
      "Personal interview/Viva Voce",
      "Final merit list",
      "Training and posting as Judge"
    ],
    tags: ["judiciary", "civil_judge", "judicial_magistrate", "law", "llb"],
    rank: "State"
  },

  // Teaching Jobs
  {
    id: "ugc_net_jrf",
    title: "UGC NET/JRF",
    conducting_body: "National Testing Agency (NTA)",
    department: "University Grants Commission",
    category: "Education",
    eligibility: {
      education: "Master's degree with 55% marks (50% for reserved)",
      age_limit: "No age limit for NET, 30 years for JRF",
      other_requirements: ["Subject-wise eligibility criteria"]
    },
    exam_pattern: {
      stages: ["Single Paper CBT"],
      exam_mode: "Computer Based Test",
      duration: "3 hours"
    },
    syllabus_overview: [
      "Teaching Aptitude",
      "Research Aptitude", 
      "Reading Comprehension",
      "Communication",
      "Mathematical Reasoning and Aptitude",
      "Logical Reasoning",
      "Data Interpretation",
      "Information and Communication Technology",
      "People, Development and Environment",
      "Higher Education System",
      "Subject-specific questions"
    ],
    application_process: {
      application_link: "https://ugcnet.nta.nic.in",
      application_fee: "₹1000 (General), ₹500 (OBC-NCL), ₹250 (SC/ST/PwD/Third Gender)",
      how_to_apply: [
        "Visit NTA UGC NET website",
        "Register with personal details",
        "Fill application form",
        "Select subject and exam center",
        "Upload documents and photo",
        "Pay application fee",
        "Submit and print acknowledgment"
      ]
    },
    salary_range: "₹35,000 - ₹1,31,400 (Assistant Professor)",
    total_posts: "Varies (Qualification for teaching)",
    location: "Pan India",
    notification_schedule: "Notification releases twice a year - March and September (expected)",
    description: "UGC NET qualifies candidates for Assistant Professor positions in universities and colleges, and JRF provides research fellowships for pursuing PhD.",
    selection_workflow: [
      "Online application",
      "Computer Based Test",
      "Result declaration",
      "Certificate generation",
      "Eligibility for Assistant Professor posts",
      "JRF fellowship (for qualified candidates)"
    ],
    tags: ["education", "ugc_net", "assistant_professor", "jrf", "research", "teaching"],
    rank: "National"
  },
  {
    id: "kvs_tgt_pgt",
    title: "Kendriya Vidyalaya Sangathan (KVS) TGT/PGT",
    conducting_body: "Kendriya Vidyalaya Sangathan",
    department: "Ministry of Education",
    category: "Education",
    eligibility: {
      education: "B.Ed with graduation in relevant subject (TGT), Post-graduation with B.Ed (PGT)",
      age_limit: "18-35 years (relaxation for reserved categories)",
      other_requirements: ["CTET qualified", "Subject-specific requirements"]
    },
    exam_pattern: {
      stages: ["Written Exam", "Interview"],
      exam_mode: "Computer Based Test + Interview",
      duration: "2.5 hours"
    },
    syllabus_overview: [
      "Subject-specific content",
      "Child Development and Pedagogy",
      "Educational Psychology",
      "Inclusive Education",
      "Learning and Teaching",
      "Assessment and Evaluation",
      "Current Affairs in Education"
    ],
    application_process: {
      application_link: "https://kvsangathan.nic.in",
      application_fee: "₹1000 (General/OBC), ₹500 (SC/ST/PwD)",
      how_to_apply: [
        "Visit KVS official website",
        "Register for recruitment",
        "Fill application form",
        "Upload certificates",
        "Pay application fee",
        "Submit application"
      ]
    },
    salary_range: "₹35,400 - ₹1,12,400 (TGT), ₹47,600 - ₹1,51,100 (PGT)",
    total_posts: "8,000-12,000",
    location: "Pan India",
    notification_schedule: "Notification releases every year in December (expected)",
    description: "KVS recruits Trained Graduate Teachers (TGT) and Post Graduate Teachers (PGT) for Kendriya Vidyalayas across India. These are central government teaching positions.",
    selection_workflow: [
      "Online application",
      "Computer Based Test",
      "Interview/Demo teaching",
      "Document verification",
      "Medical examination",
      "Final merit list",
      "Posting and joining"
    ],
    tags: ["education", "kvs", "tgt", "pgt", "teaching", "kendriya_vidyalaya"],
    rank: "National"
  },

  // Specialized Technical Jobs
  {
    id: "isro_scientist",
    title: "ISRO Scientist/Engineer",
    conducting_body: "Indian Space Research Organisation",
    department: "Department of Space",
    category: "Technical",
    eligibility: {
      education: "B.E/B.Tech in relevant engineering discipline",
      age_limit: "35 years (relaxation for reserved categories)",
      other_requirements: ["First class in qualifying degree", "GATE score may be required"]
    },
    exam_pattern: {
      stages: ["Written Test", "Interview"],
      exam_mode: "Offline + Interview",
      duration: "1.5 hours"
    },
    syllabus_overview: [
      "Engineering Mathematics",
      "Core Engineering subjects based on discipline",
      "Space Science and Technology",
      "General Awareness",
      "Reasoning and Aptitude"
    ],
    application_process: {
      application_link: "https://isro.gov.in",
      application_fee: "No fee",
      how_to_apply: [
        "Visit ISRO careers section",
        "Check for recruitment notifications",
        "Apply online for relevant posts",
        "Upload required documents",
        "Submit application before deadline"
      ]
    },
    salary_range: "₹56,100 - ₹1,77,500",
    total_posts: "300-500",
    location: "ISRO Centers across India",
    notification_schedule: "Notification releases every year in April (expected)",
    description: "ISRO recruits scientists and engineers for space research, satellite development, launch vehicle technology, and space applications. One of the most prestigious technical jobs in India.",
    selection_workflow: [
      "Online application",
      "Written examination",
      "Technical interview",
      "Document verification",
      "Medical examination",
      "Final selection",
      "Posting at ISRO centers"
    ],
    tags: ["isro", "scientist", "engineer", "space", "research", "technical", "prestigious"],
    rank: "National",
    featured: true
  },
  {
    id: "drdo_scientist",
    title: "DRDO Scientist",
    conducting_body: "Defence Research and Development Organisation",
    department: "Ministry of Defence",
    category: "Technical",
    eligibility: {
      education: "B.E/B.Tech/M.Sc in relevant discipline",
      age_limit: "28 years (relaxation for reserved categories)",
      other_requirements: ["GATE score", "First class in qualifying degree"]
    },
    exam_pattern: {
      stages: ["GATE Score + Interview"],
      exam_mode: "Interview based on GATE score",
      duration: "45 minutes to 1 hour"
    },
    syllabus_overview: [
      "GATE syllabus for respective engineering discipline",
      "Defence Technology",
      "Research Methodology", 
      "Current Affairs in Science & Technology"
    ],
    application_process: {
      application_link: "https://drdo.gov.in",
      application_fee: "No fee",
      how_to_apply: [
        "Check DRDO website for recruitment",
        "Apply online with GATE score",
        "Fill application form",
        "Upload educational certificates",
        "Submit application"
      ]
    },
    salary_range: "₹56,100 - ₹1,77,500",
    total_posts: "200-400",
    location: "DRDO Labs across India",
    notification_schedule: "Notification releases every year in May (expected)",
    description: "DRDO scientists work on cutting-edge defence research and development projects including missiles, radar systems, electronic warfare, and advanced materials.",
    selection_workflow: [
      "GATE qualification",
      "Online application",
      "Technical interview",
      "Document verification",
      "Medical examination",
      "Security clearance",
      "Final selection and posting"
    ],
    tags: ["drdo", "scientist", "defence", "research", "gate", "technical"],
    rank: "National",
    featured: true
  }
];

export const getJobsByCategory = (category: string) => {
  return governmentJobsExpanded.filter(job => job.category === category);
};

export const getJobsByRank = (rank: string) => {
  return governmentJobsExpanded.filter(job => job.rank === rank);
};

export const getAllCategories = () => {
  return Array.from(new Set(governmentJobsExpanded.map(job => job.category)));
};
