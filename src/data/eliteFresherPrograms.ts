
export interface EliteFresherProgram {
  id: string;
  title: string;
  company: string;
  description: string;
  eligibility: string[];
  roles: string[];
  salary: string;
  selectionProcess: string[];
  syllabus: string[];
  registrationStatus: 'open' | 'closed' | 'upcoming';
  registrationLink?: string;
  pastTrends: {
    selections: string;
    dates: string;
    trends: string[];
  };
  futurePredictions: string[];
  resources: {
    title: string;
    link: string;
    type: 'pdf' | 'video' | 'website';
  }[];
  tags: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: string;
}

export const eliteFresherPrograms: EliteFresherProgram[] = [
  {
    id: 'hcl-elite-cadre',
    title: 'HCL Elite Cadre Program',
    company: 'HCL Technologies',
    description: 'Premium hiring program for top engineering graduates with accelerated career growth',
    eligibility: [
      'B.Tech/B.E. - 2024/2025 pass-outs',
      'CGPA: 7.0+ (No backlogs)',
      'All branches eligible',
      'Age limit: 25 years'
    ],
    roles: ['Software Engineer', 'System Engineer', 'Technical Consultant'],
    salary: '₹8-12 LPA + Performance Bonus',
    selectionProcess: [
      'Online Assessment (Coding + Aptitude)',
      'Technical Interview (2 rounds)',
      'HR Interview',
      'Final Selection'
    ],
    syllabus: [
      'Data Structures & Algorithms',
      'Programming (Java/Python/C++)',
      'Database Management',
      'System Design Basics',
      'Aptitude & Logical Reasoning'
    ],
    registrationStatus: 'open',
    registrationLink: 'https://hcl.com/careers',
    pastTrends: {
      selections: '2,500+ selected in 2023',
      dates: 'Usually opens in Aug-Sept',
      trends: ['Increased focus on cloud technologies', 'Higher emphasis on problem-solving']
    },
    futurePredictions: [
      'AI/ML skills will be highly valued',
      'Cloud computing expertise preferred',
      'Expected 15% increase in hiring for 2024'
    ],
    resources: [
      { title: 'HCL Preparation Guide', link: '#', type: 'pdf' },
      { title: 'Coding Interview Prep', link: '#', type: 'video' },
      { title: 'Official Website', link: 'https://hcl.com', type: 'website' }
    ],
    tags: ['Elite Program', 'High Package', 'MNC', 'Software'],
    difficulty: 'Hard',
    duration: '6 months'
  },
  {
    id: 'infosys-hackwithinfy',
    title: 'Infosys HackWithInfy',
    company: 'Infosys',
    description: 'National level programming contest for engineering students',
    eligibility: [
      'B.Tech/B.E./M.Tech - Final year',
      'All branches welcome',
      'Strong programming skills required'
    ],
    roles: ['Software Engineer', 'Systems Engineer', 'Technology Analyst'],
    salary: '₹7-10 LPA',
    selectionProcess: [
      'Registration & Profile Creation',
      'Coding Challenge (Multiple rounds)',
      'Final Hackathon',
      'Interview Process'
    ],
    syllabus: [
      'Competitive Programming',
      'Data Structures & Algorithms',
      'Problem Solving',
      'Programming Languages',
      'Software Development'
    ],
    registrationStatus: 'upcoming',
    pastTrends: {
      selections: '1,800+ selected in 2023',
      dates: 'Annual event in Oct-Nov',
      trends: ['Focus on innovative solutions', 'Team collaboration valued']
    },
    futurePredictions: [
      'Emphasis on AI/ML projects',
      'Sustainability-focused challenges',
      'Remote-first development skills'
    ],
    resources: [
      { title: 'HackWithInfy Guide', link: '#', type: 'pdf' },
      { title: 'Past Problem Sets', link: '#', type: 'pdf' }
    ],
    tags: ['Contest', 'Programming', 'Innovation', 'MNC'],
    difficulty: 'Medium',
    duration: '3 months'
  },
  {
    id: 'tcs-digital',
    title: 'TCS Digital Hiring',
    company: 'Tata Consultancy Services',
    description: 'Digital transformation focused hiring for next-gen technologies',
    eligibility: [
      'B.Tech/B.E. - 2024/2025',
      'CGPA: 6.5+ throughout academics',
      'CS/IT/ECE preferred',
      'No active backlogs'
    ],
    roles: ['Digital Software Engineer', 'Full Stack Developer', 'Cloud Engineer'],
    salary: '₹7-9 LPA',
    selectionProcess: [
      'Online Assessment',
      'Coding Round',
      'Technical Interview',
      'HR Interview'
    ],
    syllabus: [
      'Programming Fundamentals',
      'Web Technologies',
      'Cloud Computing',
      'Database Systems',
      'Aptitude'
    ],
    registrationStatus: 'open',
    registrationLink: 'https://tcs.com/careers',
    pastTrends: {
      selections: '5,000+ hired annually',
      dates: 'Multiple drives throughout year',
      trends: ['Digital-first approach', 'Agile methodology focus']
    },
    futurePredictions: [
      'Quantum computing skills emerging',
      'Increased automation testing',
      'DevOps expertise crucial'
    ],
    resources: [
      { title: 'TCS Digital Prep', link: '#', type: 'pdf' },
      { title: 'Mock Tests', link: '#', type: 'website' }
    ],
    tags: ['Digital', 'Full Stack', 'Cloud', 'Enterprise'],
    difficulty: 'Medium',
    duration: '4 months'
  },
  {
    id: 'wipro-turbo',
    title: 'Wipro Turbo Program',
    company: 'Wipro',
    description: 'Accelerated career track for high-potential graduates',
    eligibility: [
      'B.Tech/B.E./MCA - 2024/2025',
      'CGPA: 7.0+',
      'All engineering branches',
      'Strong analytical skills'
    ],
    roles: ['Project Engineer', 'Senior Software Engineer', 'Technology Consultant'],
    salary: '₹6-8 LPA + Variable Pay',
    selectionProcess: [
      'Online Test (Technical + Aptitude)',
      'Technical Interview',
      'Managerial Round',
      'HR Discussion'
    ],
    syllabus: [
      'Core Programming',
      'System Design',
      'Software Engineering',
      'Communication Skills',
      'Domain Knowledge'
    ],
    registrationStatus: 'closed',
    pastTrends: {
      selections: '3,200+ selected in 2023',
      dates: 'Usually in Sept-Oct',
      trends: ['Client-facing roles increased', 'Domain expertise valued']
    },
    futurePredictions: [
      'Hybrid work model skills',
      'Customer experience focus',
      'Sustainability projects growth'
    ],
    resources: [
      { title: 'Wipro Preparation Kit', link: '#', type: 'pdf' },
      { title: 'Interview Experiences', link: '#', type: 'website' }
    ],
    tags: ['Consulting', 'Client Facing', 'Growth Track'],
    difficulty: 'Medium',
    duration: '5 months'
  },
  {
    id: 'tech-mahindra-super-coder',
    title: 'Tech Mahindra Super Coder',
    company: 'Tech Mahindra',
    description: 'Elite coding competition for exceptional programmers',
    eligibility: [
      'Final year B.Tech/B.E.',
      'Strong coding background',
      'CS/IT/ECE preferred',
      'Problem-solving aptitude'
    ],
    roles: ['Software Developer', 'Technical Lead', 'Solutions Architect'],
    salary: '₹8-12 LPA',
    selectionProcess: [
      'Online Registration',
      'Coding Contest (Multiple Levels)',
      'Technical Assessment',
      'Final Interview'
    ],
    syllabus: [
      'Advanced Algorithms',
      'Competitive Programming',
      'Software Architecture',
      'Technology Trends',
      'Innovation Thinking'
    ],
    registrationStatus: 'upcoming',
    pastTrends: {
      selections: '1,000+ coders selected',
      dates: 'Annual event in Nov-Dec',
      trends: ['AI/ML challenges increasing', 'Open source contributions valued']
    },
    futurePredictions: [
      'Blockchain development skills',
      'IoT programming expertise',
      'Edge computing knowledge'
    ],
    resources: [
      { title: 'Super Coder Handbook', link: '#', type: 'pdf' },
      { title: 'Coding Challenges', link: '#', type: 'website' }
    ],
    tags: ['Coding Contest', 'Elite', 'Innovation'],
    difficulty: 'Hard',
    duration: '2 months'
  },
  {
    id: 'lt-build-india',
    title: 'L&T Build India Scholarship',
    company: 'Larsen & Toubro',
    description: 'Scholarship program with guaranteed job placement',
    eligibility: [
      'B.Tech - Civil/Mechanical/Electrical',
      'CGPA: 7.5+',
      'Financial need criteria',
      'Leadership potential'
    ],
    roles: ['Graduate Engineer Trainee', 'Project Engineer', 'Site Engineer'],
    salary: '₹6-8 LPA + Scholarship Benefits',
    selectionProcess: [
      'Application Screening',
      'Written Test',
      'Group Discussion',
      'Personal Interview'
    ],
    syllabus: [
      'Core Engineering Subjects',
      'Project Management',
      'Leadership Skills',
      'Technical Aptitude',
      'Current Affairs'
    ],
    registrationStatus: 'open',
    registrationLink: 'https://lntecc.com/careers',
    pastTrends: {
      selections: '500+ scholars annually',
      dates: 'Applications open in July',
      trends: ['Sustainability focus', 'Smart city projects']
    },
    futurePredictions: [
      'Green construction expertise',
      'Digital project management',
      'Renewable energy focus'
    ],
    resources: [
      { title: 'Scholarship Guide', link: '#', type: 'pdf' },
      { title: 'Engineering Basics', link: '#', type: 'video' }
    ],
    tags: ['Scholarship', 'Engineering', 'Infrastructure'],
    difficulty: 'Medium',
    duration: '6 months'
  },
  {
    id: 'google-summer-of-code',
    title: 'Google Summer of Code',
    company: 'Google',
    description: 'Global program for students to contribute to open source',
    eligibility: [
      'University students (18+ years)',
      'All disciplines welcome',
      'Programming experience required',
      'Open source enthusiasm'
    ],
    roles: ['Open Source Contributor', 'Software Developer', 'Research Assistant'],
    salary: '$3,000-6,000 (₹2.5-5 LPA equivalent)',
    selectionProcess: [
      'Project Proposal Submission',
      'Organization Selection',
      'Mentor Assignment',
      'Project Execution'
    ],
    syllabus: [
      'Open Source Development',
      'Version Control (Git)',
      'Project Management',
      'Technical Writing',
      'Community Collaboration'
    ],
    registrationStatus: 'upcoming',
    pastTrends: {
      selections: '15,000+ students globally',
      dates: 'Applications in March-April',
      trends: ['AI/ML projects growing', 'Web technologies popular']
    },
    futurePredictions: [
      'Quantum computing projects',
      'Sustainability tech focus',
      'Accessibility improvements'
    ],
    resources: [
      { title: 'GSoC Student Guide', link: '#', type: 'pdf' },
      { title: 'Project Ideas', link: '#', type: 'website' }
    ],
    tags: ['Global', 'Open Source', 'Prestigious', 'Research'],
    difficulty: 'Hard',
    duration: '3 months'
  },
  {
    id: 'microsoft-engage',
    title: 'Microsoft Engage Program',
    company: 'Microsoft',
    description: 'Mentorship program for student developers',
    eligibility: [
      'B.Tech/B.E. - 2nd/3rd year',
      'Strong programming skills',
      'CS/IT background preferred',
      'Innovation mindset'
    ],
    roles: ['Software Engineer Intern', 'Product Developer', 'Technical Consultant'],
    salary: '₹50,000-80,000/month (Internship)',
    selectionProcess: [
      'Online Application',
      'Coding Assessment',
      'Project Building Phase',
      'Final Presentation'
    ],
    syllabus: [
      'Modern Programming',
      'Cloud Technologies',
      'Product Development',
      'User Experience',
      'Presentation Skills'
    ],
    registrationStatus: 'closed',
    pastTrends: {
      selections: '300+ interns selected',
      dates: 'Usually in May-June',
      trends: ['Cloud-first development', 'AI integration focus']
    },
    futurePredictions: [
      'Mixed reality development',
      'Responsible AI practices',
      'Cross-platform solutions'
    ],
    resources: [
      { title: 'Engage Preparation', link: '#', type: 'pdf' },
      { title: 'Microsoft Learn', link: '#', type: 'website' }
    ],
    tags: ['Internship', 'Mentorship', 'Cloud', 'Product'],
    difficulty: 'Hard',
    duration: '2 months'
  },
  {
    id: 'amazon-wow',
    title: 'Amazon WOW Program',
    company: 'Amazon',
    description: 'Workshop on Emerging Technologies for students',
    eligibility: [
      'B.Tech/B.E. - All years',
      'Interest in emerging tech',
      'Problem-solving skills',
      'Team collaboration ability'
    ],
    roles: ['Software Development Engineer', 'Cloud Engineer', 'Data Scientist'],
    salary: '₹12-25 LPA',
    selectionProcess: [
      'Workshop Participation',
      'Technical Challenge',
      'Coding Assessment',
      'Behavioral Interview'
    ],
    syllabus: [
      'Cloud Computing (AWS)',
      'Machine Learning',
      'System Design',
      'Leadership Principles',
      'Customer Obsession'
    ],
    registrationStatus: 'upcoming',
    pastTrends: {
      selections: '200+ participants to full-time',
      dates: 'Multiple workshops yearly',
      trends: ['ML/AI focus', 'Customer-centric solutions']
    },
    futurePredictions: [
      'Alexa skill development',
      'Serverless architectures',
      'Environmental sustainability'
    ],
    resources: [
      { title: 'AWS Learning Path', link: '#', type: 'website' },
      { title: 'Amazon Interview Prep', link: '#', type: 'video' }
    ],
    tags: ['Workshop', 'Cloud', 'High Package', 'Global'],
    difficulty: 'Hard',
    duration: '4 months'
  },
  {
    id: 'ey-nextgen',
    title: 'EY NextGen Program',
    company: 'Ernst & Young',
    description: 'Future-ready professionals program for consulting roles',
    eligibility: [
      'B.Tech/B.E./MBA - Final year',
      'CGPA: 7.0+',
      'Strong communication skills',
      'Business acumen'
    ],
    roles: ['Technology Consultant', 'Business Analyst', 'Digital Transformation Lead'],
    salary: '₹8-12 LPA',
    selectionProcess: [
      'Online Assessment',
      'Case Study Round',
      'Group Discussion',
      'Partner Interview'
    ],
    syllabus: [
      'Business Analytics',
      'Digital Technologies',
      'Consulting Methodologies',
      'Financial Acumen',
      'Communication Skills'
    ],
    registrationStatus: 'open',
    registrationLink: 'https://ey.com/careers',
    pastTrends: {
      selections: '800+ consultants hired',
      dates: 'Campus drives in Sept-Nov',
      trends: ['Digital transformation focus', 'Client advisory roles']
    },
    futurePredictions: [
      'ESG consulting growth',
      'Data analytics expertise',
      'Change management skills'
    ],
    resources: [
      { title: 'Consulting Case Studies', link: '#', type: 'pdf' },
      { title: 'EY Insights', link: '#', type: 'website' }
    ],
    tags: ['Consulting', 'Business', 'Analytics', 'Global'],
    difficulty: 'Medium',
    duration: '3 months'
  }
  // Adding more programs to reach 25-30...
];
