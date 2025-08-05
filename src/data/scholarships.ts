
export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  duration: string;
  level: string;
  category: string;
  deadline: string;
  eligibility: string;
  documents: string[];
  description: string;
  link: string;
  applicationFrequency: string;
  type: 'Need-based' | 'Merit-based' | 'Both';
  benefits: string;
  tags: string[];
}

export const scholarships: Scholarship[] = [
  // Government Scholarships - National
  {
    id: 'national-merit-scholarship',
    title: 'National Merit Scholarship',
    provider: 'Government of India',
    amount: '₹12,000/year',
    duration: 'Throughout course',
    level: 'Undergraduate',
    category: 'Merit-based',
    deadline: '2024-09-30',
    eligibility: 'Above 85% in 12th grade, Family income < ₹8 LPA',
    documents: ['Mark sheets', 'Income certificate', 'Caste certificate (if applicable)'],
    description: 'Merit-based scholarship for academically excellent students pursuing higher education',
    link: 'https://scholarships.gov.in',
    applicationFrequency: 'Every year - September (expected)',
    type: 'Merit-based',
    benefits: '₹12,000 annual stipend, book allowance',
    tags: ['government', 'merit', 'national', 'undergraduate']
  },
  {
    id: 'inspire-scholarship',
    title: 'INSPIRE Scholarship',
    provider: 'Department of Science & Technology',
    amount: '₹80,000/year',
    duration: '5 years',
    level: 'Undergraduate',
    category: 'STEM',
    deadline: '2024-10-15',
    eligibility: 'Top 1% in 12th Science, Pursuing BSc/BTech in Natural Sciences',
    documents: ['12th mark sheet', 'Admission proof', 'Bank details', 'Research proposal'],
    description: 'Scholarship for students pursuing careers in science and research',
    link: 'https://inspire-dst.gov.in',
    applicationFrequency: 'Every year - October (expected)',
    type: 'Merit-based',
    benefits: '₹80,000 annual scholarship, research internship opportunities',
    tags: ['government', 'science', 'research', 'stem']
  },
  {
    id: 'post-matric-scholarship',
    title: 'Post Matric Scholarship',
    provider: 'Ministry of Social Justice',
    amount: '₹2,000-15,000/year',
    duration: 'Course duration',
    level: 'All levels',
    category: 'SC/ST/OBC',
    deadline: '2024-11-30',
    eligibility: 'SC/ST/OBC students, Family income < ₹2.5 LPA',
    documents: ['Caste certificate', 'Income certificate', 'Fee receipt', 'Bank passbook'],
    description: 'Financial assistance for SC/ST/OBC students for higher education',
    link: 'https://scholarships.gov.in',
    applicationFrequency: 'Every year - November (expected)',
    type: 'Need-based',
    benefits: 'Tuition fee reimbursement, maintenance allowance',
    tags: ['government', 'social_welfare', 'sc_st_obc', 'need_based']
  },
  {
    id: 'kvpy-fellowship',
    title: 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
    provider: 'Indian Institute of Science',
    amount: '₹7,000/month + contingency',
    duration: 'PhD duration',
    level: 'Research',
    category: 'Research',
    deadline: '2024-08-31',
    eligibility: 'Students with interest in research, qualifying KVPY exam',
    documents: ['Academic transcripts', 'Research proposal', 'Recommendation letters'],
    description: 'Fellowship for students interested in research careers in basic sciences',
    link: 'https://kvpy.iisc.ernet.in',
    applicationFrequency: 'Every year - August (expected)',
    type: 'Merit-based',
    benefits: '₹7,000 monthly fellowship, contingency grant, admission to IISc/IISERs',
    tags: ['government', 'research', 'science', 'fellowship']
  },
  {
    id: 'central-sector-scholarship',
    title: 'Central Sector Scholarship',
    provider: 'Ministry of Education',
    amount: '₹20,000/year',
    duration: '3 years',
    level: 'Undergraduate',
    category: 'Merit-based',
    deadline: '2024-10-31',
    eligibility: 'Top 20% in 12th from recognized board, family income < ₹4.5 LPA',
    documents: ['12th certificate', 'Income certificate', 'Admission letter', 'Bank details'],
    description: 'Merit-cum-means scholarship for undergraduate students',
    link: 'https://scholarships.gov.in',
    applicationFrequency: 'Every year - October (expected)',
    type: 'Both',
    benefits: '₹20,000 annual scholarship for 3 years',
    tags: ['government', 'merit_cum_means', 'undergraduate']
  },

  // State Government Scholarships
  {
    id: 'swami-vivekananda-scholarship',
    title: 'Swami Vivekananda Scholarship',
    provider: 'West Bengal Government',
    amount: '₹1,000-5,000/month',
    duration: 'Course duration',
    level: 'All levels',
    category: 'State-specific',
    deadline: '2024-12-31',
    eligibility: 'West Bengal residents, Merit-based selection, family income criteria',
    documents: ['Domicile certificate', 'Mark sheets', 'Income proof', 'Caste certificate'],
    description: 'Merit scholarship for West Bengal students pursuing higher education',
    link: 'https://svmcm.wbhed.gov.in',
    applicationFrequency: 'Every year - December (expected)',
    type: 'Merit-based',
    benefits: 'Monthly stipend based on course level',
    tags: ['state_government', 'west_bengal', 'merit']
  },
  {
    id: 'karnataka-minorities-scholarship',
    title: 'Karnataka Minorities Scholarship',
    provider: 'Karnataka Government',
    amount: '₹8,000-25,000/year',
    duration: 'Course duration',
    level: 'Undergraduate/Postgraduate',
    category: 'Minorities',
    deadline: '2024-01-15',
    eligibility: 'Minority community students, Karnataka domicile, income < ₹6 LPA',
    documents: ['Minority certificate', 'Domicile certificate', 'Income certificate', 'Mark sheets'],
    description: 'Scholarships for minority community students in Karnataka',
    link: 'https://minorities.karnataka.gov.in',
    applicationFrequency: 'Every year - January (expected)',
    type: 'Need-based',
    benefits: 'Annual scholarship, book allowance, special coaching',
    tags: ['state_government', 'karnataka', 'minorities']
  },
  {
    id: 'rajasthan-mukhyamantri-scholarship',
    title: 'Rajasthan Mukhyamantri Scholarship',
    provider: 'Rajasthan Government',
    amount: '₹15,000-30,000/year',
    duration: 'Course duration',
    level: 'Undergraduate/Postgraduate',
    category: 'State Merit',
    deadline: '2024-09-15',
    eligibility: 'Rajasthan domicile, merit-based, family income < ₹5 LPA',
    documents: ['Domicile certificate', 'Merit certificate', 'Income certificate', 'Fee receipt'],
    description: 'Chief Minister scholarship for meritorious students',
    link: 'https://rajasthan.gov.in/scholarships',
    applicationFrequency: 'Every year - September (expected)',
    type: 'Merit-based',
    benefits: 'Annual scholarship, laptop, skill development',
    tags: ['state_government', 'rajasthan', 'chief_minister']
  },

  // Corporate Scholarships
  {
    id: 'aditya-birla-scholarship',
    title: 'Aditya Birla Scholarship',
    provider: 'Aditya Birla Group',
    amount: '₹175,000/year',
    duration: 'Course duration',
    level: 'Undergraduate/Postgraduate',
    category: 'Corporate',
    deadline: '2024-07-15',
    eligibility: 'Top IIT/IIM students, Leadership qualities, academic excellence',
    documents: ['Academic records', 'Essays', 'Recommendation letters', 'Leadership portfolio'],
    description: 'Premium scholarship for top engineering and management students',
    link: 'https://adityabirlascholarship.com',
    applicationFrequency: 'Every year - July (expected)',
    type: 'Merit-based',
    benefits: '₹175,000 annual scholarship, mentorship, internship opportunities',
    tags: ['corporate', 'premium', 'iit', 'iim', 'leadership']
  },
  {
    id: 'tata-scholarship',
    title: 'Tata Scholarship',
    provider: 'Tata Education and Development Trust',
    amount: '₹2,00,000/year',
    duration: '4 years',
    level: 'Undergraduate',
    category: 'International',
    deadline: '2024-03-31',
    eligibility: 'Indian students admitted to Cornell University, financial need',
    documents: ['Cornell admission letter', 'Financial documents', 'Academic transcripts', 'Essays'],
    description: 'Scholarship for Indian students studying at Cornell University',
    link: 'https://www.tata.com/scholarships',
    applicationFrequency: 'Every year - March (expected)',
    type: 'Need-based',
    benefits: 'Full tuition coverage, living expenses, travel allowance',
    tags: ['corporate', 'international', 'cornell', 'tata']
  },
  {
    id: 'reliance-foundation-scholarship',
    title: 'Reliance Foundation Scholarship',
    provider: 'Reliance Foundation',
    amount: '₹6,00,000 (total)',
    duration: '4 years',
    level: 'Undergraduate',
    category: 'Engineering',
    deadline: '2024-06-30',
    eligibility: 'JEE Advanced qualified, admitted to IIT, family income < ₹10 LPA',
    documents: ['JEE scorecard', 'IIT admission letter', 'Income certificate', 'Essays'],
    description: 'Scholarship for economically disadvantaged students in IITs',
    link: 'https://www.reliancefoundation.org',
    applicationFrequency: 'Every year - June (expected)',
    type: 'Need-based',
    benefits: '₹2,00,000 annual support, mentorship, career guidance',
    tags: ['corporate', 'iit', 'engineering', 'reliance']
  },
  {
    id: 'hdfc-scholarship',
    title: 'HDFC Bank Parivartan\'s ECS Scholarship',
    provider: 'HDFC Bank',
    amount: '₹75,000/year',
    duration: '3 years',
    level: 'Undergraduate',
    category: 'Rural Development',
    deadline: '2024-08-31',
    eligibility: 'Rural students, first-generation learners, family income < ₹3 LPA',
    documents: ['Rural certificate', 'Income certificate', 'Academic records', 'Essays'],
    description: 'Supporting rural students for quality higher education',
    link: 'https://www.hdfcbank.com/personal/borrow/education-loan/parivartan-scholarship',
    applicationFrequency: 'Every year - August (expected)',
    type: 'Need-based',
    benefits: '₹75,000 annual scholarship, skill development programs',
    tags: ['corporate', 'rural', 'first_generation', 'hdfc']
  },

  // International Scholarships
  {
    id: 'fulbright-nehru-fellowship',
    title: 'Fulbright-Nehru Master\'s Fellowship',
    provider: 'US-India Educational Foundation',
    amount: '$30,000/year',
    duration: '1-2 years',
    level: 'Postgraduate',
    category: 'International',
    deadline: '2024-05-15',
    eligibility: 'Indian citizens, bachelor\'s degree, strong academic record, leadership potential',
    documents: ['Academic transcripts', 'GRE/GMAT scores', 'Essays', 'Recommendation letters', 'Research proposal'],
    description: 'Fellowship for Master\'s study in the United States',
    link: 'https://www.usief.org.in',
    applicationFrequency: 'Every year - May (expected)',
    type: 'Merit-based',
    benefits: 'Full tuition, living allowance, health insurance, travel costs',
    tags: ['international', 'usa', 'fulbright', 'masters']
  },
  {
    id: 'chevening-scholarship',
    title: 'Chevening Scholarship',
    provider: 'UK Government',
    amount: 'Full funding',
    duration: '1 year',
    level: 'Postgraduate',
    category: 'International',
    deadline: '2024-11-07',
    eligibility: 'Indian citizens, bachelor\'s degree, 2+ years work experience, leadership potential',
    documents: ['Academic transcripts', 'Work experience letters', 'Essays', 'IELTS scores', 'References'],
    description: 'UK government scholarship for Master\'s study in the UK',
    link: 'https://www.chevening.org',
    applicationFrequency: 'Every year - November (expected)',
    type: 'Merit-based',
    benefits: 'Full tuition, living allowance, travel costs, visa fees',
    tags: ['international', 'uk', 'chevening', 'government']
  },
  {
    id: 'australia-awards',
    title: 'Australia Awards Scholarship',
    provider: 'Australian Government',
    amount: 'Full funding',
    duration: '1-4 years',
    level: 'Undergraduate/Postgraduate',
    category: 'International',
    deadline: '2024-04-30',
    eligibility: 'Indian citizens, academic merit, development impact potential',
    documents: ['Academic records', 'IELTS scores', 'Essays', 'Development proposal', 'Health certificate'],
    description: 'Australian government scholarship for study in Australia',
    link: 'https://www.australiaawards.gov.au',
    applicationFrequency: 'Every year - April (expected)',
    type: 'Merit-based',
    benefits: 'Full tuition, living allowance, health insurance, travel',
    tags: ['international', 'australia', 'government', 'development']
  },
  {
    id: 'daad-scholarship',
    title: 'DAAD Scholarship',
    provider: 'German Academic Exchange Service',
    amount: '€850/month',
    duration: '1-2 years',
    level: 'Postgraduate',
    category: 'International',
    deadline: '2024-10-31',
    eligibility: 'Bachelor\'s degree, academic excellence, German language (for some programs)',
    documents: ['Academic transcripts', 'Language certificate', 'Motivation letter', 'CV', 'References'],
    description: 'German government scholarship for Master\'s study in Germany',
    link: 'https://www.daad.de/en',
    applicationFrequency: 'Every year - October (expected)',
    type: 'Merit-based',
    benefits: 'Monthly stipend, health insurance, travel allowance',
    tags: ['international', 'germany', 'daad', 'language']
  },

  // Technical/Professional Scholarships
  {
    id: 'google-developer-scholarship',
    title: 'Google Developer Scholarship',
    provider: 'Google',
    amount: 'Free course + ₹50,000',
    duration: '6 months',
    level: 'Professional Development',
    category: 'Technology',
    deadline: '2024-12-15',
    eligibility: 'Basic programming knowledge, commitment to course completion',
    documents: ['Portfolio', 'Motivation letter', 'Basic coding assessment'],
    description: 'Scholarship for Google Career Certificate programs in tech',
    link: 'https://grow.google/certificates',
    applicationFrequency: 'Every year - December (expected)',
    type: 'Merit-based',
    benefits: 'Free course access, completion certificate, job placement assistance',
    tags: ['technology', 'google', 'professional', 'certificates']
  },
  {
    id: 'microsoft-scholarship',
    title: 'Microsoft Scholarship Program',
    provider: 'Microsoft',
    amount: '$12,000',
    duration: '1 year',
    level: 'Undergraduate',
    category: 'Technology',
    deadline: '2024-01-31',
    eligibility: 'Computer Science/related majors, underrepresented groups, academic merit',
    documents: ['Academic transcripts', 'Essays', 'Project portfolio', 'Recommendation letters'],
    description: 'Scholarship for underrepresented students in computer science',
    link: 'https://www.microsoft.com/en-us/diversity/programs/scholarships',
    applicationFrequency: 'Every year - January (expected)',
    type: 'Both',
    benefits: 'Financial support, mentorship, internship opportunities',
    tags: ['technology', 'microsoft', 'diversity', 'computer_science']
  },
  {
    id: 'adobe-scholarship',
    title: 'Adobe Design Circle Scholarship',
    provider: 'Adobe',
    amount: '$25,000',
    duration: '1 year',
    level: 'Undergraduate',
    category: 'Design',
    deadline: '2024-05-31',
    eligibility: 'Underrepresented students in design, portfolio submission, academic standing',
    documents: ['Design portfolio', 'Academic transcripts', 'Essays', 'Recommendation letters'],
    description: 'Scholarship for underrepresented students pursuing design education',
    link: 'https://www.adobe.com/corporate-responsibility/education/scholarships.html',
    applicationFrequency: 'Every year - May (expected)',
    type: 'Merit-based',
    benefits: 'Financial award, Creative Cloud subscription, mentorship',
    tags: ['design', 'adobe', 'creative', 'diversity']
  },

  // Women in STEM Scholarships
  {
    id: 'women-techmakers-scholarship',
    title: 'Women Techmakers Scholars Program',
    provider: 'Google',
    amount: '$1,000',
    duration: '1 year',
    level: 'Undergraduate/Graduate',
    category: 'Women in Tech',
    deadline: '2024-02-29',
    eligibility: 'Women in computer science/related fields, academic excellence, leadership',
    documents: ['Academic transcripts', 'Essays', 'Resume', 'Recommendation letters'],
    description: 'Supporting women pursuing computer science and technology',
    link: 'https://www.womentechmakers.com/scholars',
    applicationFrequency: 'Every year - February (expected)',
    type: 'Merit-based',
    benefits: 'Financial award, Google mentorship, community access',
    tags: ['women', 'technology', 'google', 'diversity']
  },
  {
    id: 'grace-hopper-scholarship',
    title: 'Grace Hopper Celebration Scholarship',
    provider: 'AnitaB.org',
    amount: '$5,000',
    duration: '1 time',
    level: 'All levels',
    category: 'Women in Tech',
    deadline: '2024-06-15',
    eligibility: 'Women in computing, financial need, conference attendance commitment',
    documents: ['Essays', 'Resume', 'Financial need statement', 'References'],
    description: 'Scholarship to attend Grace Hopper Celebration conference',
    link: 'https://ghc.anitab.org/scholarships',
    applicationFrequency: 'Every year - June (expected)',
    type: 'Need-based',
    benefits: 'Conference attendance, networking, travel support',
    tags: ['women', 'conference', 'networking', 'computing']
  },

  // Research Scholarships
  {
    id: 'summer-research-fellowship',
    title: 'Summer Research Fellowship',
    provider: 'Indian Academy of Sciences',
    amount: '₹12,000/month',
    duration: '2 months',
    level: 'Undergraduate',
    category: 'Research',
    deadline: '2024-11-15',
    eligibility: 'Undergraduate students, strong academic record, research interest',
    documents: ['Academic transcripts', 'Research proposal', 'Faculty recommendation', 'Project timeline'],
    description: 'Summer research experience in leading Indian institutions',
    link: 'https://www.ias.ac.in/Fellowships/Summer_Research_Fellowship/',
    applicationFrequency: 'Every year - November (expected)',
    type: 'Merit-based',
    benefits: 'Research stipend, mentorship, publication opportunities',
    tags: ['research', 'summer', 'undergraduate', 'sciences']
  },
  {
    id: 'jrf-scholarship',
    title: 'Junior Research Fellowship (JRF)',
    provider: 'Council of Scientific & Industrial Research',
    amount: '₹31,000/month',
    duration: '5 years',
    level: 'Postgraduate/Research',
    category: 'Research',
    deadline: '2024-06-30',
    eligibility: 'NET-JRF qualified, research aptitude, PhD enrollment',
    documents: ['NET certificate', 'Academic records', 'Research proposal', 'NOC from institution'],
    description: 'Research fellowship for PhD students in science and technology',
    link: 'https://csirhrdg.res.in',
    applicationFrequency: 'Every year - June (expected)',
    type: 'Merit-based',
    benefits: 'Monthly fellowship, research grant, conference funding',
    tags: ['research', 'phd', 'csir', 'fellowship']
  },

  // Entrepreneurship Scholarships
  {
    id: 'startup-india-scholarship',
    title: 'Startup India Seed Fund',
    provider: 'Department for Promotion of Industry',
    amount: '₹20,00,000',
    duration: '2 years',
    level: 'Entrepreneurs',
    category: 'Entrepreneurship',
    deadline: '2024-03-15',
    eligibility: 'Recognized startups, innovative business model, scalability potential',
    documents: ['Business plan', 'Pitch deck', 'Financial projections', 'Team profiles'],
    description: 'Seed funding for early-stage startups in India',
    link: 'https://www.startupindia.gov.in',
    applicationFrequency: 'Every year - March (expected)',
    type: 'Merit-based',
    benefits: 'Seed funding, mentorship, market access',
    tags: ['entrepreneurship', 'startup', 'innovation', 'government']
  },

  // Arts and Culture Scholarships
  {
    id: 'cultural-scholarship',
    title: 'Ministry of Culture Scholarship',
    provider: 'Ministry of Culture, Government of India',
    amount: '₹5,000/month',
    duration: '2 years',
    level: 'All levels',
    category: 'Arts & Culture',
    deadline: '2024-09-30',
    eligibility: 'Indian classical arts, demonstrated talent, guru recommendation',
    documents: ['Performance videos', 'Guru certificate', 'Academic records', 'Age proof'],
    description: 'Scholarship for students of Indian classical arts and culture',
    link: 'https://indiaculture.nic.in',
    applicationFrequency: 'Every year - September (expected)',
    type: 'Merit-based',
    benefits: 'Monthly stipend, performance opportunities, cultural exchange',
    tags: ['arts', 'culture', 'classical', 'government']
  },

  // Sports Scholarships
  {
    id: 'sports-authority-scholarship',
    title: 'Sports Authority of India Scholarship',
    provider: 'Sports Authority of India',
    amount: '₹25,000/month',
    duration: 'Performance based',
    level: 'All levels',
    category: 'Sports',
    deadline: '2024-07-31',
    eligibility: 'National/international level athletes, age criteria, performance standards',
    documents: ['Sports certificates', 'Performance records', 'Medical certificate', 'Coach recommendation'],
    description: 'Financial support for promising athletes in various sports',
    link: 'https://sai.gov.in',
    applicationFrequency: 'Every year - July (expected)',
    type: 'Merit-based',
    benefits: 'Monthly stipend, training support, equipment allowance',
    tags: ['sports', 'athletics', 'government', 'performance']
  }
];

export const getScholarshipsByCategory = (category: string) => {
  return scholarships.filter(scholarship => scholarship.category === category);
};

export const getScholarshipsByType = (type: string) => {
  return scholarships.filter(scholarship => scholarship.type === type);
};

export const getAllScholarshipCategories = () => {
  return Array.from(new Set(scholarships.map(scholarship => scholarship.category)));
};
