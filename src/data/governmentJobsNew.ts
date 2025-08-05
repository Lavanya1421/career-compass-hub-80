
export interface GovernmentJobNew {
  id: string;
  title: string;
  department: string;
  rank: 'National' | 'State';
  location: string;
  category: string;
  eligibility: string;
  age_limit: string;
  application_dates: {
    start: string;
    end: string;
  };
  exam_dates: string;
  salary_range: string;
  total_posts: string;
  tags: string[];
  description: string;
  link: string;
  featured?: boolean;
}

export const governmentJobsNew: GovernmentJobNew[] = [
  {
    id: "ssc-cgl-2024",
    title: "SSC CGL (Combined Graduate Level)",
    department: "Staff Selection Commission",
    rank: "National",
    location: "PAN India",
    category: "Central Government",
    eligibility: "Bachelor's Degree from recognized university",
    age_limit: "18-32 years (varies by post)",
    application_dates: {
      start: "2024-06-24",
      end: "2024-07-24"
    },
    exam_dates: "September 2024 (Tier-I)",
    salary_range: "₹25,500-₹81,100",
    total_posts: "17,727",
    tags: ["ssc", "graduate", "central_govt", "competitive"],
    description: "Step-by-Step Guide: 1) Visit SSC official website and register with email/mobile. 2) Fill application form with personal, educational details. 3) Upload photograph and signature as per specifications. 4) Pay application fee online (₹100 for general, free for SC/ST/Women). 5) Submit and save application receipt. EXAM PATTERN: Tier-I (Objective), Tier-II (Objective), Tier-III (Descriptive), Tier-IV (Skill Test/Computer Proficiency). PREPARATION: Focus on Quantitative Aptitude, English, General Intelligence, General Awareness. Use SSC previous year papers and mock tests.",
    link: "#",
    featured: true
  },
  {
    id: "ssc-chsl-2024",
    title: "SSC CHSL (Combined Higher Secondary Level)",
    department: "Staff Selection Commission",
    rank: "National",
    location: "PAN India",
    category: "Central Government",
    eligibility: "12th Pass from recognized board",
    age_limit: "18-27 years",
    application_dates: {
      start: "2024-05-27",
      end: "2024-06-25"
    },
    exam_dates: "July-August 2024",
    salary_range: "₹19,900-₹63,200",
    total_posts: "3,712",
    tags: ["ssc", "12th_pass", "central_govt", "data_entry"],
    description: "Step-by-Step Guide: 1) Register on SSC portal with valid email ID. 2) Complete application with education certificates ready. 3) Upload recent photograph and signature in JPG format. 4) Pay fee online and save receipt. 5) Download admit card before exam. EXAM STRUCTURE: Tier-I (Computer Based Test), Tier-II (Descriptive Paper), Tier-III (Skill Test - Typing/Data Entry). POSTS INCLUDE: Lower Divisional Clerk, Junior Secretariat Assistant, Postal Assistant, Data Entry Operator. PREPARATION: English Language, General Intelligence, Quantitative Aptitude, General Awareness.",
    link: "#"
  },
  {
    id: "indian-navy-aa-ssr",
    title: "Indian Navy AA & SSR",
    department: "Indian Navy",
    rank: "National",
    location: "PAN India",
    category: "Defence",
    eligibility: "10+2 with Physics, Chemistry, Maths (AA) / 10+2 with minimum 60% (SSR)",
    age_limit: "17-20 years",
    application_dates: {
      start: "2024-07-15",
      end: "2024-08-15"
    },
    exam_dates: "September 2024",
    salary_range: "₹26,900-₹69,100",
    total_posts: "2,800",
    tags: ["defence", "navy", "12th_pass", "technical"],
    description: "Step-by-Step Guide: 1) Visit joinindiannavy.gov.in and create account. 2) Fill online application with educational documents. 3) Upload passport size photo and signature. 4) No application fee required. 5) Download admit card and report for exam. SELECTION PROCESS: Phase-I (Online Test), Phase-II (Physical Fitness Test, Medical Examination, Documentation). AA ROLE: Artificial Intelligence, Aerospace Engineering, Radar operations. SSR ROLE: Sonar operations, Communication systems, Electronic warfare. TRAINING: 16 weeks at INS Chilka followed by professional training.",
    link: "#",
    featured: true
  },
  {
    id: "iaf-agniveer",
    title: "Indian Air Force Agniveer",
    department: "Indian Air Force",
    rank: "National",
    location: "PAN India",
    category: "Defence",
    eligibility: "10+2 with Physics, Maths (Group X) / 10th Pass (Group Y)",
    age_limit: "17.5-21 years",
    application_dates: {
      start: "2024-06-01",
      end: "2024-06-30"
    },
    exam_dates: "August 2024",
    salary_range: "₹30,000-₹40,000 (during training)",
    total_posts: "3,000",
    tags: ["defence", "airforce", "12th_pass", "technical"],
    description: "Step-by-Step Guide: 1) Register on careerairforce.nic.in with email/mobile. 2) Complete application with valid documents. 3) Upload photograph, signature, and educational certificates. 4) No application fee. 5) Appear for Phase-I online test. SELECTION: Phase-I (Online Test), Phase-II (Physical Fitness, Medical, Adaptability Test). Group X: Technical trades requiring 12th with PCM. Group Y: Non-technical trades requiring 10th pass. SERVICE TENURE: 4 years including training. POST-SERVICE: Skill certificates, higher education opportunities, job assistance.",
    link: "#"
  },
  {
    id: "rrb-ntpc-2024",
    title: "Railway RRB NTPC (Non-Technical Popular Categories)",
    department: "Railway Recruitment Board",
    rank: "National",
    location: "PAN India",
    category: "Railways",
    eligibility: "Graduate for most posts, 12th for some posts",
    age_limit: "18-30 years (varies by category)",
    application_dates: {
      start: "2024-09-14",
      end: "2024-10-13"
    },
    exam_dates: "December 2024 - January 2025",
    salary_range: "₹19,900-₹35,400",
    total_posts: "11,558",
    tags: ["railway", "graduate", "ntpc", "government"],
    description: "Step-by-Step Guide: 1) Visit RRB official website of your zone. 2) Register with email and mobile number. 3) Fill application with educational qualifications. 4) Upload photograph and signature in prescribed format. 5) Pay application fee (₹500 for general, ₹250 for SC/ST). EXAM PATTERN: CBT-I (Screening), CBT-II (Main exam), Skill Test/Computer Based Aptitude Test, Document Verification, Medical Examination. POSTS: Station Master, Traffic Assistant, Goods Guard, Senior Clerk, Account Clerk. PREPARATION: General Awareness, Mathematics, General Intelligence & Reasoning.",
    link: "#",
    featured: true
  },
  {
    id: "rrb-alp-2024",
    title: "Railway RRB ALP (Assistant Loco Pilot)",
    department: "Railway Recruitment Board",
    rank: "National",
    location: "PAN India",
    category: "Railways",
    eligibility: "ITI + 10th Pass OR 10+2 with Physics & Mathematics",
    age_limit: "18-28 years",
    application_dates: {
      start: "2024-03-16",
      end: "2024-04-15"
    },
    exam_dates: "August 2024",
    salary_range: "₹19,900-₹63,200",
    total_posts: "5,696",
    tags: ["railway", "technical", "iti", "loco_pilot"],
    description: "Step-by-Step Guide: 1) Apply through RRB official website of preferred zone. 2) Register using Aadhaar card details. 3) Fill form with ITI/technical qualification details. 4) Upload documents and pay fee online. 5) Download application and admit card. SELECTION: CBT-I (Mathematics, General Intelligence, General Science, General Awareness), CBT-II (Advanced level), Computer Based Aptitude Test, Document Verification, Medical Fitness. TRAINING: Training period at Railway Training Centers. CAREER GROWTH: ALP to Loco Pilot to Senior Loco Pilot.",
    link: "#"
  },
  {
    id: "fci-ag3-2024",
    title: "FCI Assistant Grade III",
    department: "Food Corporation of India",
    rank: "National",
    location: "PAN India",
    category: "PSU",
    eligibility: "Bachelor's Degree in any discipline",
    age_limit: "18-27 years",
    application_dates: {
      start: "2024-02-01",
      end: "2024-02-29"
    },
    exam_dates: "April 2024",
    salary_range: "₹22,000-₹87,000",
    total_posts: "4,368",
    tags: ["fci", "graduate", "psu", "assistant"],
    description: "Step-by-Step Guide: 1) Visit FCI official website and register. 2) Fill online application with personal and educational details. 3) Upload recent photograph, signature, and certificates. 4) Pay application fee (₹500 for General/OBC, ₹250 for SC/ST). 5) Submit application and save receipt. EXAM PATTERN: Phase-I (Objective Test), Phase-II (Objective Test + Descriptive Test). SYLLABUS: English Language, Quantitative Aptitude, General Intelligence, General Awareness, Food & Agriculture. JOB PROFILE: Administrative work, food grain procurement, storage management, quality control.",
    link: "#"
  },
  {
    id: "isro-scientist-2024",
    title: "ISRO Scientist/Engineer",
    department: "Indian Space Research Organisation",
    rank: "National",
    location: "Bangalore, Thiruvananthapuram, Ahmedabad, others",
    category: "PSU",
    eligibility: "BE/B.Tech in relevant engineering discipline",
    age_limit: "18-35 years",
    application_dates: {
      start: "2024-03-29",
      end: "2024-04-18"
    },
    exam_dates: "June 2024",
    salary_range: "₹56,100-₹1,77,500",
    total_posts: "55",
    tags: ["isro", "engineer", "space", "scientist", "technical"],
    description: "Step-by-Step Guide: 1) Register on ISRO careers portal. 2) Fill application with engineering degree details and GATE score. 3) Upload academic transcripts, GATE scorecard, and certificates. 4) Pay application fee online. 5) Appear for written test and interview. SELECTION: Written Test (objective + subjective) OR GATE score + Interview. DISCIPLINES: Electronics, Computer Science, Mechanical, Electrical, Instrumentation. WORK PROFILE: Satellite design, launch vehicle development, space applications, research projects. CAREER GROWTH: Scientist/Engineer 'SC' to higher scientific positions.",
    link: "#",
    featured: true
  },
  {
    id: "drdo-scientist-b-2024",
    title: "DRDO Scientist 'B'",
    department: "Defence Research and Development Organisation",
    rank: "National",
    location: "Delhi, Bangalore, Hyderabad, Pune, others",
    category: "Defence",
    eligibility: "BE/B.Tech with minimum 65% marks",
    age_limit: "18-28 years",
    application_dates: {
      start: "2024-08-23",
      end: "2024-09-12"
    },
    exam_dates: "November 2024",
    salary_range: "₹56,100-₹1,77,500",
    total_posts: "351",
    tags: ["drdo", "scientist", "defence", "research", "engineer"],
    description: "Step-by-Step Guide: 1) Apply through DRDO official website. 2) Register with academic credentials and GATE score. 3) Upload degree certificates, GATE scorecard, and photograph. 4) Pay application fee (₹100 for General/OBC, free for SC/ST/Women). 5) Attend Tier-I and Tier-II examinations. SELECTION: Tier-I (General Aptitude + Engineering subjects), Tier-II (Advanced level). SPECIALIZATIONS: Electronics, Computer Science, Mechanical, Aeronautical, Chemical Engineering. WORK: Defence technology development, missile systems, radar systems, electronic warfare. GROWTH: Scientist 'B' to Outstanding Scientist.",
    link: "#"
  },
  {
    id: "lic-aao-2024",
    title: "LIC AAO (Assistant Administrative Officer)",
    department: "Life Insurance Corporation of India",
    rank: "National",
    location: "PAN India",
    category: "Insurance",
    eligibility: "Bachelor's Degree with minimum 60% marks",
    age_limit: "21-30 years",
    application_dates: {
      start: "2024-03-04",
      end: "2024-03-24"
    },
    exam_dates: "May 2024",
    salary_range: "₹32,795-₹62,315",
    total_posts: "300",
    tags: ["lic", "insurance", "aao", "graduate", "officer"],
    description: "Step-by-Step Guide: 1) Visit LIC India official website careers section. 2) Register with personal details and email ID. 3) Fill application form with educational qualifications. 4) Upload photograph, signature, and relevant documents. 5) Pay fee online (₹700 for General/OBC, ₹85 for SC/ST/PWD). SELECTION: Preliminary Exam (Objective), Main Exam (Objective + Descriptive), Interview. SUBJECTS: Reasoning Ability, Quantitative Aptitude, English Language, General Knowledge, Insurance Awareness. JOB PROFILE: Policy servicing, claim settlement, customer relations, administrative work. PROBATION: 2 years probation period.",
    link: "#"
  },
  {
    id: "gate-psu-2024",
    title: "GATE-based PSU Recruitments",
    department: "Various PSUs (ONGC, IOCL, NTPC, etc.)",
    rank: "National",
    location: "PAN India",
    category: "PSU",
    eligibility: "BE/B.Tech with valid GATE score",
    age_limit: "18-30 years (varies by PSU)",
    application_dates: {
      start: "2024-04-01",
      end: "2024-05-31"
    },
    exam_dates: "GATE score based (February 2024)",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "2,000+",
    tags: ["gate", "psu", "engineer", "technical", "energy"],
    description: "Step-by-Step Guide: 1) Ensure valid GATE score in relevant discipline. 2) Apply to individual PSU websites during their notification period. 3) Submit GATE scorecard, academic transcripts, and certificates. 4) Pay application fees as per each PSU requirement. 5) Attend PSU-specific selection process. PARTICIPATING PSUs: ONGC, IOCL, BPCL, HPCL, NTPC, PGCIL, NHPC, Coal India. SELECTION: GATE score + Interview OR GATE score + GD + Interview. DISCIPLINES: Mechanical, Electrical, Chemical, Civil, Instrumentation, Petroleum Engineering. BENEFITS: High salary, job security, growth opportunities, employee benefits.",
    link: "#"
  },
  {
    id: "appsc-group1-2024",
    title: "APPSC Group 1 Services",
    department: "Andhra Pradesh Public Service Commission",
    rank: "State",
    location: "Andhra Pradesh",
    category: "State Civil Services",
    eligibility: "Bachelor's Degree from recognized university",
    age_limit: "21-42 years",
    application_dates: {
      start: "2024-03-11",
      end: "2024-04-08"
    },
    exam_dates: "June 2024 (Preliminary)",
    salary_range: "₹36,000-₹1,15,000",
    total_posts: "165",
    tags: ["appsc", "group1", "state_govt", "civil_services", "graduate"],
    description: "Step-by-Step Guide: 1) Register on APPSC official website with email and mobile. 2) Fill detailed application with educational and personal information. 3) Upload photograph, signature, and caste certificate if applicable. 4) Pay fee online (₹250 for General, ₹150 for BC, Free for SC/ST). 5) Download hall ticket before exam. EXAM PATTERN: Preliminary (General Studies), Main (6 papers), Interview (Personality Test). SERVICES: Collector, Joint Collector, Tahsildar, Assistant Collector, RDO, MRO. SYLLABUS: Current Affairs, Indian History, Geography, Economy, Polity, Science & Technology. CAREER: District administration, revenue services, policy implementation.",
    link: "#"
  },
  {
    id: "mpsc-2024",
    title: "MPSC State Services",
    department: "Maharashtra Public Service Commission",
    rank: "State",
    location: "Maharashtra",
    category: "State Civil Services",
    eligibility: "Bachelor's Degree with Maharashtra domicile",
    age_limit: "19-38 years",
    application_dates: {
      start: "2024-07-16",
      end: "2024-08-05"
    },
    exam_dates: "October 2024 (Preliminary)",
    salary_range: "₹56,100-₹1,77,500",
    total_posts: "186",
    tags: ["mpsc", "maharashtra", "state_services", "civil_services"],
    description: "Step-by-Step Guide: 1) Apply through MPSC online portal mpsc.gov.in. 2) Register with personal details and create login credentials. 3) Fill application form with educational qualifications and preferences. 4) Upload recent photograph, signature, and domicile certificate. 5) Pay application fee online and save payment receipt. EXAM STRUCTURE: Preliminary (General Studies), Main (6 papers including Marathi), Interview. SERVICES: Deputy Collector, Tahsildar, Block Development Officer, Assistant Collector. PREPARATION: Focus on Maharashtra-specific current affairs, Marathi language, Indian polity, geography, history. LANGUAGE: Knowledge of Marathi language mandatory.",
    link: "#"
  },
  {
    id: "tnpsc-group1-2024",
    title: "TNPSC Group 1 Services",
    department: "Tamil Nadu Public Service Commission",
    rank: "State",
    location: "Tamil Nadu",
    category: "State Civil Services",
    eligibility: "Bachelor's Degree with Tamil Nadu domicile",
    age_limit: "21-32 years",
    application_dates: {
      start: "2024-02-09",
      end: "2024-03-11"
    },
    exam_dates: "June 2024 (Preliminary)",
    salary_range: "₹56,100-₹1,77,500",
    total_posts: "77",
    tags: ["tnpsc", "tamilnadu", "group1", "state_services"],
    description: "Step-by-Step Guide: 1) Visit TNPSC official website and create candidate profile. 2) Fill online application with educational and personal details. 3) Upload photograph, signature, and community certificate. 4) Pay application fee through online mode (₹150 for General, Free for SC/ST). 5) Submit application and save receipt. SELECTION: Preliminary (General Studies), Main (4 papers + Essay + General Tamil), Interview (Personality Test). POSTS: District Collector, Sub-Collector, Assistant Collector, Deputy Superintendent of Police. SUBJECTS: General Studies, Tamil literature, Current affairs, Indian history, Tamil Nadu state affairs. CAREER: Administrative positions in Tamil Nadu state government.",
    link: "#"
  },
  {
    id: "tspsc-group1-2024",
    title: "TSPSC Group 1 Services",
    department: "Telangana State Public Service Commission",
    rank: "State",
    location: "Telangana",
    category: "State Civil Services",
    eligibility: "Bachelor's Degree with Telangana local candidate status",
    age_limit: "21-44 years",
    application_dates: {
      start: "2024-05-28",
      end: "2024-06-22"
    },
    exam_dates: "August 2024 (Preliminary)",
    salary_range: "₹56,100-₹1,32,900",
    total_posts: "503",
    tags: ["tspsc", "telangana", "group1", "state_govt"],
    description: "Step-by-Step Guide: 1) Register on TSPSC portal tspsc.gov.in with email ID. 2) Complete application with academic credentials and local status proof. 3) Upload documents including photograph, signature, and certificates. 4) Pay online fee (₹200 for General/BC, Free for SC/ST). 5) Download hall ticket and appear for exam. EXAM PATTERN: Preliminary (General Studies + General Abilities), Main (4 papers), Interview. SERVICES: Collector, Additional Collector, Joint Collector, Deputy Collector, Tahsildar. SYLLABUS: Telangana history & culture, Indian polity, economy, geography, current affairs. LOCAL STATUS: Must have studied in Telangana for required years as per GO rules.",
    link: "#"
  },
  {
    id: "bank-po-2024",
    title: "Bank PO (Probationary Officer) - Various Banks",
    department: "Public Sector Banks",
    rank: "National",
    location: "PAN India",
    category: "Banking",
    eligibility: "Graduate in any discipline with minimum 60%",
    age_limit: "20-30 years",
    application_dates: {
      start: "2024-02-14",
      end: "2024-03-06"
    },
    exam_dates: "April-May 2024",
    salary_range: "₹23,700-₹42,020",
    total_posts: "4,100",
    tags: ["banking", "po", "graduate", "probationary_officer"],
    description: "Step-by-Step Guide: 1) Apply through individual bank websites or IBPS portal. 2) Register with email ID and mobile number. 3) Fill application with educational and work experience details. 4) Upload photograph, signature, and graduation certificate. 5) Pay application fee (₹850 for General/OBC, ₹175 for SC/ST/PWD). BANKS: SBI, Bank of Baroda, Canara Bank, Union Bank, Indian Bank, etc. SELECTION: Preliminary Exam, Main Exam, Group Discussion & Interview. SUBJECTS: English Language, Quantitative Aptitude, Reasoning, General Awareness, Computer Knowledge. PROBATION: 2 years training period with stipend and confirmation as officer.",
    link: "#"
  },
  {
    id: "bank-clerk-2024",
    title: "Bank Clerk - Various Public Sector Banks",
    department: "Public Sector Banks",
    rank: "National",
    location: "PAN India",
    category: "Banking",
    eligibility: "Graduate in any discipline",
    age_limit: "20-28 years",
    application_dates: {
      start: "2024-07-01",
      end: "2024-07-21"
    },
    exam_dates: "August-September 2024",
    salary_range: "₹11,765-₹31,540",
    total_posts: "13,735",
    tags: ["banking", "clerk", "graduate", "clerical"],
    description: "Step-by-Step Guide: 1) Check notifications on individual bank websites. 2) Register online with valid email and mobile number. 3) Fill application form with personal and educational details. 4) Upload recent photograph, signature, and graduation certificate. 5) Pay fee online (₹750 for General/OBC, ₹175 for SC/ST/PWD). PARTICIPATING BANKS: Punjab National Bank, Bank of India, Central Bank, Indian Overseas Bank, UCO Bank. EXAM PATTERN: Preliminary (English, Numerical Ability, Reasoning), Main (same subjects with higher difficulty). JOB PROFILE: Customer service, cash handling, account opening, data entry, document verification.",
    link: "#"
  },
  {
    id: "sbi-clerk-2024",
    title: "SBI Clerk (Junior Associate)",
    department: "State Bank of India",
    rank: "National",
    location: "PAN India",
    category: "Banking",
    eligibility: "Graduate in any discipline",
    age_limit: "20-28 years",
    application_dates: {
      start: "2024-04-11",
      end: "2024-05-01"
    },
    exam_dates: "June-July 2024",
    salary_range: "₹17,900-₹63,200",
    total_posts: "8,773",
    tags: ["sbi", "clerk", "banking", "junior_associate"],
    description: "Step-by-Step Guide: 1) Visit SBI official careers page sbi.co.in/careers. 2) Click on 'Apply Online' for Clerk recruitment. 3) Register with email, mobile, and create password. 4) Fill detailed application with academic records. 5) Upload photograph, signature, and pay fee (₹750 for General/OBC, ₹125 for SC/ST/PWD). SELECTION: Preliminary Exam (English Language, Numerical Ability, Reasoning Ability), Main Exam (same subjects with sectional timing), Language Proficiency Test (for certain states). PREPARATION: Focus on speed and accuracy, practice mock tests, current affairs related to banking and finance.",
    link: "#"
  },
  {
    id: "uppcl-ae-2024",
    title: "UPPCL Assistant Engineer",
    department: "Uttar Pradesh Power Corporation Limited",
    rank: "State",
    location: "Uttar Pradesh",
    category: "Power/Energy",
    eligibility: "BE/B.Tech in Electrical/Mechanical/Civil Engineering",
    age_limit: "21-40 years",
    application_dates: {
      start: "2024-03-01",
      end: "2024-03-30"
    },
    exam_dates: "May 2024",
    salary_range: "₹35,400-₹1,12,400",
    total_posts: "186",
    tags: ["uppcl", "assistant_engineer", "electrical", "state_psu"],
    description: "Step-by-Step Guide: 1) Apply through UPPCL official website uppcl.org. 2) Register with engineering degree and GATE score details. 3) Fill application with educational qualifications and experience. 4) Upload engineering degree, GATE scorecard, and certificates. 5) Pay application fee online as per category. ELIGIBILITY: BE/B.Tech with minimum 60% marks OR valid GATE score. SELECTION: Computer Based Test (Technical + General Studies) OR GATE score + Interview. SUBJECTS: Electrical/Mechanical/Civil Engineering topics, General Hindi, General Studies. JOB PROFILE: Power generation, transmission, distribution, maintenance, project execution.",
    link: "#"
  },
  {
    id: "bel-project-engineer-2024",
    title: "BEL Project Engineer",
    department: "Bharat Electronics Limited",
    rank: "National",
    location: "Bangalore, Ghaziabad, Chennai, Pune",
    category: "PSU",
    eligibility: "BE/B.Tech in Electronics/Electrical/Computer/Mechanical with minimum 65%",
    age_limit: "18-30 years",
    application_dates: {
      start: "2024-01-26",
      end: "2024-02-25"
    },
    exam_dates: "April 2024",
    salary_range: "₹24,900-₹50,500",
    total_posts: "141",
    tags: ["bel", "project_engineer", "electronics", "defence_psu"],
    description: "Step-by-Step Guide: 1) Visit BEL careers portal bel-india.in. 2) Register with engineering credentials and GATE score. 3) Apply for specific discipline (Electronics/Computer/Mechanical). 4) Upload degree certificate, GATE scorecard, and experience letters. 5) Pay application fee and submit. SELECTION: GATE score + Technical Interview + HR Interview. DISCIPLINES: Electronics & Communication, Computer Science, Electrical, Mechanical Engineering. WORK: Defence electronics, radar systems, communication equipment, avionics systems. CONTRACT: Initial 3-year contract with possibility of absorption. PROJECTS: Electronic warfare systems, naval systems, homeland security solutions.",
    link: "#"
  },
  {
    id: "coal-india-mt-2024",
    title: "Coal India Management Trainee",
    department: "Coal India Limited",
    rank: "National",
    location: "Kolkata, Ranchi, Nagpur, Bilaspur",
    category: "PSU",
    eligibility: "BE/B.Tech/B.Sc with minimum 60% through GATE",
    age_limit: "18-30 years",
    application_dates: {
      start: "2024-05-06",
      end: "2024-05-27"
    },
    exam_dates: "GATE 2024 Score",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "472",
    tags: ["coal_india", "management_trainee", "gate", "mining"],
    description: "Step-by-Step Guide: 1) Apply through Coal India website coalindia.in. 2) Register with valid GATE score in relevant discipline. 3) Submit application with engineering degree and GATE scorecard. 4) Upload academic transcripts and experience certificates. 5) Attend interview process at designated centers. DISCIPLINES: Mining, Mechanical, Electrical, Electronics, Civil, Computer Science. SELECTION: GATE score + Interview (Technical + HR). TRAINING: 1-year Management Trainee program at various Coal India subsidiaries. CAREER: MT to Assistant Manager to Deputy General Manager. WORK LOCATIONS: Odisha, Jharkhand, Chhattisgarh, West Bengal mining areas.",
    link: "#"
  },
  {
    id: "ntpc-engineer-2024",
    title: "NTPC Engineer",
    department: "National Thermal Power Corporation",
    rank: "National",
    location: "PAN India",
    category: "Power/Energy",
    eligibility: "BE/B.Tech with minimum 65% and valid GATE score",
    age_limit: "27 years (32 for experienced)",
    application_dates: {
      start: "2024-03-04",
      end: "2024-04-03"
    },
    exam_dates: "GATE 2024 Based",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "280",
    tags: ["ntpc", "engineer", "power", "gate_based"],
    description: "Step-by-Step Guide: 1) Visit NTPC careers portal ntpccareers.net. 2) Register with GATE score and engineering degree details. 3) Choose discipline: Mechanical, Electrical, Electronics, Civil, Computer Science. 4) Upload GATE scorecard, degree certificate, experience letters. 5) Pay application fee and attend selection process. SELECTION: GATE score shortlisting + Group Discussion + Personal Interview. STREAMS: Mechanical (Thermal), Electrical (Power Systems), Electronics (Instrumentation), Civil (Construction). POSTINGS: Power plants across India - thermal, hydro, renewable energy projects. TRAINING: Comprehensive training program with stipend during training period.",
    link: "#"
  },
  {
    id: "iocl-engineer-2024",
    title: "IOCL Engineer/Officer",
    department: "Indian Oil Corporation Limited",
    rank: "National",
    location: "PAN India",
    category: "PSU",
    eligibility: "BE/B.Tech/B.Sc with minimum 60% through GATE",
    age_limit: "26 years",
    application_dates: {
      start: "2024-06-24",
      end: "2024-07-14"
    },
    exam_dates: "GATE 2024 Based",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "343",
    tags: ["iocl", "engineer", "petroleum", "chemical"],
    description: "Step-by-Step Guide: 1) Apply through IOCL website iocl.com in careers section. 2) Register with GATE score in Chemical/Mechanical/Electrical/Electronics Engineering. 3) Fill application with educational background and experience. 4) Upload GATE scorecard, degree certificates, and recent photograph. 5) Appear for Group Discussion and Personal Interview. DISCIPLINES: Chemical Engineering (Refinery operations), Mechanical (Equipment maintenance), Electrical (Power systems), Electronics (Instrumentation). SELECTION: GATE score + GD + PI. WORK PROFILE: Refinery operations, petrochemical production, marketing operations, R&D activities. LOCATIONS: Refineries at Guwahati, Barauni, Koyali, Mathura, Haldia, Chennai, Panipat.",
    link: "#"
  },
  {
    id: "ongc-engineer-2024",
    title: "ONGC Graduate Trainee",
    department: "Oil and Natural Gas Corporation",
    rank: "National",
    location: "PAN India (including offshore)",
    category: "PSU",
    eligibility: "BE/B.Tech with minimum 65% and valid GATE score",
    age_limit: "30 years",
    application_dates: {
      start: "2024-09-12",
      end: "2024-10-02"
    },
    exam_dates: "GATE 2024 Score + Interview",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "309",
    tags: ["ongc", "graduate_trainee", "petroleum", "offshore"],
    description: "Step-by-Step Guide: 1) Register on ONGC careers portal ongcindia.com. 2) Apply with valid GATE score in Petroleum/Chemical/Mechanical/Electrical/Geo-sciences. 3) Submit application with degree certificates and GATE scorecard. 4) Upload academic records and experience certificates if any. 5) Attend Group Task, Group Discussion, and Personal Interview. DISCIPLINES: Petroleum Engineering, Chemical Engineering, Mechanical, Electrical, Electronics, Geo-sciences, Instrumentation. SELECTION: GATE score + GT + GD + PI. TRAINING: 1-year rigorous training program. WORK: Exploration, drilling, production, refining operations. POSTINGS: Onshore and offshore locations across India including Mumbai High, Krishna Godavari Basin.",
    link: "#"
  },
  {
    id: "bpcl-engineer-2024",
    title: "BPCL Engineer Officer",
    department: "Bharat Petroleum Corporation Limited",
    rank: "National",
    location: "Mumbai, Kochi, Bina, Numaligarh",
    category: "PSU",
    eligibility: "BE/B.Tech with minimum 60% and GATE score",
    age_limit: "27 years",
    application_dates: {
      start: "2024-04-08",
      end: "2024-04-28"
    },
    exam_dates: "GATE 2024 + Interview",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "131",
    tags: ["bpcl", "engineer", "refinery", "petroleum"],
    description: "Step-by-Step Guide: 1) Visit BPCL careers website bharatpetroleum.in. 2) Register for Graduate Engineer recruitment with GATE qualification. 3) Select discipline: Chemical, Mechanical, Electrical, Electronics, Instrumentation. 4) Upload GATE scorecard, engineering degree, and academic records. 5) Attend psychometric test, group discussion, and personal interview. SELECTION PROCESS: GATE score shortlisting + Psychometric Test + GD + Technical Interview + HR Interview. WORK AREAS: Refinery operations, petrochemical production, quality control, maintenance, project management. TRAINING: Comprehensive 52-week training program. LOCATIONS: Refineries at Mumbai, Kochi, Bina (MP), Numaligarh (Assam), LPG bottling plants, retail outlets.",
    link: "#"
  },
  {
    id: "hpcl-engineer-2024",
    title: "HPCL Engineer",
    department: "Hindustan Petroleum Corporation Limited",
    rank: "National",
    location: "Mumbai, Visakhapatnam, Rajasthan",
    category: "PSU",
    eligibility: "BE/B.Tech with 60% marks and valid GATE score",
    age_limit: "28 years",
    application_dates: {
      start: "2024-02-26",
      end: "2024-03-18"
    },
    exam_dates: "GATE 2024 Based Selection",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "142",
    tags: ["hpcl", "engineer", "refinery", "gate"],
    description: "Step-by-Step Guide: 1) Apply through HPCL website hindustanpetroleum.com/careers. 2) Register with GATE score in Chemical/Mechanical/Electrical/Electronics/Instrumentation. 3) Complete online application with educational qualifications. 4) Upload GATE scorecard, degree certificate, photograph, and signature. 5) Participate in Group Discussion and Personal Interview. DISCIPLINES: Chemical Engineering (Process operations), Mechanical (Rotating equipment), Electrical (Electrical systems), Electronics & Instrumentation (Process control). SELECTION: GATE score + GD + PI (70% GATE + 30% GD/PI). WORK: Refinery operations, petrochemical manufacturing, marketing, safety and environment. FACILITIES: Medical benefits, housing, LTC, performance bonus, pension scheme.",
    link: "#"
  },
  {
    id: "sail-mt-2024",
    title: "SAIL Management Trainee",
    department: "Steel Authority of India Limited",
    rank: "National",
    location: "Durgapur, Bhilai, Rourkela, Bokaro, IISCO",
    category: "PSU",
    eligibility: "BE/B.Tech with minimum 65% through GATE",
    age_limit: "30 years",
    application_dates: {
      start: "2024-01-29",
      end: "2024-02-28"
    },
    exam_dates: "GATE 2024 + Interview",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "269",
    tags: ["sail", "management_trainee", "steel", "metallurgy"],
    description: "Step-by-Step Guide: 1) Visit SAIL careers portal sailcareers.com. 2) Register with GATE score in Metallurgy/Mechanical/Electrical/Electronics/Chemical/Civil Engineering. 3) Fill application with engineering degree and GATE scorecard details. 4) Upload academic certificates, GATE scorecard, and experience letters. 5) Attend Group Discussion and Technical + HR Interview. STREAMS: Metallurgical & Materials Engineering, Mechanical Engineering, Electrical Engineering, Electronics & Instrumentation, Chemical Engineering, Civil Engineering. SELECTION: GATE score (85%) + Interview (15%). TRAINING: 15-month Management Trainee program across various SAIL plants. CAREER PATH: MT to Assistant Manager to General Manager level positions.",
    link: "#"
  },
  {
    id: "nhpc-engineer-2024",
    title: "NHPC Engineer",
    department: "National Hydroelectric Power Corporation",
    rank: "National",
    location: "PAN India (Hydro power project locations)",
    category: "Power/Energy",
    eligibility: "BE/B.Tech with 60% marks and GATE score",
    age_limit: "30 years",
    application_dates: {
      start: "2024-03-25",
      end: "2024-04-24"
    },
    exam_dates: "GATE 2024 + Interview",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "173",
    tags: ["nhpc", "engineer", "hydro_power", "renewable"],
    description: "Step-by-Step Guide: 1) Apply through NHPC website nhpcindia.com/careers. 2) Register with GATE qualification in Civil/Mechanical/Electrical Engineering. 3) Submit application with engineering degree and GATE scorecard. 4) Upload academic transcripts, GATE score, and relevant certificates. 5) Attend technical interview and HR interview. DISCIPLINES: Civil Engineering (Dam construction), Mechanical Engineering (Turbines & equipment), Electrical Engineering (Power generation & transmission). SELECTION: GATE score + Interview (Technical + HR). WORK PROFILE: Hydroelectric power project development, dam construction, power generation, grid connectivity. LOCATIONS: Himachal Pradesh, Uttarakhand, J&K, Northeast states, and other hydro-rich regions. GROWTH: Engineer to Executive Engineer to Chief Engineer levels.",
    link: "#"
  },
  {
    id: "pgcil-engineer-2024",
    title: "PGCIL Trainee Officer",
    department: "Power Grid Corporation of India Limited",
    rank: "National",
    location: "PAN India",
    category: "Power/Energy",
    eligibility: "BE/B.Tech in Electrical/Electronics/Civil with GATE score",
    age_limit: "30 years",
    application_dates: {
      start: "2024-07-08",
      end: "2024-07-28"
    },
    exam_dates: "GATE 2024 Based",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "126",
    tags: ["pgcil", "trainee_officer", "power_transmission", "electrical"],
    description: "Step-by-Step Guide: 1) Visit PGCIL careers powergridindia.com. 2) Apply with GATE score in Electrical/Electronics/Civil Engineering. 3) Fill online application with academic details and work experience. 4) Upload GATE scorecard, degree certificates, and experience letters. 5) Participate in Group Discussion and Personal Interview rounds. DISCIPLINES: Electrical Engineering (Power Systems), Electronics & Communication (SCADA/Communication), Civil Engineering (Transmission line construction). SELECTION: GATE score + GD + PI in ratio 70:15:15. WORK: Power transmission, substation operation & maintenance, grid management, HVDC systems. TRAINING: 1-year comprehensive training program. NETWORK: India's largest power transmission utility with 165,000+ circuit km transmission lines.",
    link: "#"
  },
  {
    id: "gail-engineer-2024",
    title: "GAIL Engineer",
    department: "Gas Authority of India Limited",
    rank: "National",
    location: "PAN India",
    category: "PSU",
    eligibility: "BE/B.Tech with 65% marks through GATE",
    age_limit: "30 years",
    application_dates: {
      start: "2024-08-05",
      end: "2024-08-25"
    },
    exam_dates: "GATE 2024 + Interview",
    salary_range: "₹50,000-₹1,60,000",
    total_posts: "91",
    tags: ["gail", "engineer", "natural_gas", "pipeline"],
    description: "Step-by-Step Guide: 1) Register on GAIL careers portal gailonline.com. 2) Apply with GATE score in Chemical/Mechanical/Electrical/Electronics/Instrumentation Engineering. 3) Complete application with degree details and GATE scorecard. 4) Submit relevant documents and academic certificates. 5) Attend Group Discussion followed by Technical and HR Interview. DISCIPLINES: Chemical Engineering (Gas processing), Mechanical Engineering (Pipeline & compressor), Electrical (Power systems), Electronics & Instrumentation (Process control). SELECTION: GATE score (85%) + Interview (15%). WORK AREAS: Natural gas transmission, petrochemical production, city gas distribution, renewable energy. INFRASTRUCTURE: 12,700+ km gas pipeline network across India. BENEFITS: Attractive salary, medical facilities, housing, educational assistance for children.",
    link: "#"
  }
];
