
export interface PrivateJob {
  job_id: string;
  job_title: string;
  company_type: string;
  category: string;
  subcategory: string;
  rank: number;
  skills_required: string[];
  experience_level: string;
  salary_range: string;
  job_description: string;
  responsibilities: string[];
  qualifications: {
    education: string;
    experience: string;
    certifications?: string[];
  };
  application_process: {
    where_to_apply: string[];
    hiring_companies: string[];
    application_tips: string[];
    application_type: 'Free' | 'Paid' | 'Both';
    job_type: 'Intern' | 'Full-time' | 'Both';
  };
  career_growth: {
    progression_path: string[];
    skills_to_develop: string[];
  };
  market_demand: {
    demand_level: "High" | "Medium" | "Low";
    growth_prospects: string;
    industry_trends: string[];
  };
  tags: string[];
}

export const privateJobs: PrivateJob[] = [
  // Software & Tech Jobs
  {
    job_id: "software_developer",
    job_title: "Software Developer",
    company_type: "IT/Tech",
    category: "Software & Tech",
    subcategory: "Development",
    rank: 1,
    skills_required: ["JavaScript", "React", "Node.js", "Python", "Git", "Problem Solving"],
    experience_level: "0-3 years",
    salary_range: "₹3,00,000 - ₹25,00,000",
    job_description: "Develop, test, and maintain software applications using modern programming languages and frameworks. Work in agile teams to deliver high-quality software solutions.",
    responsibilities: [
      "Write clean, efficient, and maintainable code",
      "Collaborate with cross-functional teams on product development",
      "Debug and troubleshoot software issues",
      "Participate in code reviews and technical discussions",
      "Stay updated with latest technologies and best practices"
    ],
    qualifications: {
      education: "B.Tech/B.E. in Computer Science or related field",
      experience: "0-3 years of programming experience",
      certifications: ["AWS Certified Developer", "Google Cloud Professional", "Microsoft Azure Developer"]
    },
    application_process: {
      where_to_apply: ["Company websites", "LinkedIn", "Naukri.com", "AngelList", "GitHub Jobs"],
      hiring_companies: ["TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", "Accenture", "Flipkart", "Amazon", "Google", "Microsoft"],
      application_tips: [
        "Build a strong GitHub portfolio with diverse projects",
        "Practice coding problems on LeetCode/HackerRank daily",
        "Create 3-5 impressive projects showcasing different skills",
        "Prepare for technical interviews and system design"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Developer", "Software Developer", "Senior Developer", "Tech Lead", "Architect", "Engineering Manager"],
      skills_to_develop: ["System Design", "Cloud Technologies", "Leadership", "Project Management", "Advanced Algorithms"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Excellent growth with 15-20% annual increase in opportunities",
      industry_trends: ["AI/ML Integration", "Cloud Native Development", "DevOps Culture", "Microservices Architecture"]
    },
    tags: ["programming", "development", "tech", "software", "coding", "react", "python"]
  },
  {
    job_id: "data_scientist",
    job_title: "Data Scientist",
    company_type: "Tech/Analytics",
    category: "Software & Tech",
    subcategory: "Data Science",
    rank: 2,
    skills_required: ["Python", "R", "SQL", "Machine Learning", "Statistics", "Data Visualization", "Pandas", "NumPy"],
    experience_level: "1-5 years",
    salary_range: "₹6,00,000 - ₹35,00,000",
    job_description: "Analyze complex datasets to extract meaningful insights and build predictive models that drive business decisions. Work with big data technologies and advanced analytics.",
    responsibilities: [
      "Collect, clean, and preprocess large datasets",
      "Build and deploy machine learning models",
      "Create compelling data visualizations and dashboards",
      "Collaborate with business stakeholders to define requirements",
      "Present findings and recommendations to management"
    ],
    qualifications: {
      education: "B.Tech/M.Tech in Computer Science, Statistics, Mathematics, or related field",
      experience: "1-5 years in data analysis or related field",
      certifications: ["Google Data Analytics Professional", "IBM Data Science Professional", "Microsoft Azure Data Scientist Associate"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Glassdoor", "Analytics Vidhya Jobs", "Kaggle Jobs", "Indeed"],
      hiring_companies: ["Flipkart", "Ola", "Paytm", "Zomato", "BYJU'S", "Deloitte", "PwC", "EY", "Fractal Analytics", "Mu Sigma"],
      application_tips: [
        "Build a comprehensive portfolio with real-world projects",
        "Participate actively in Kaggle competitions",
        "Learn cloud platforms (AWS, GCP, Azure) for data science",
        "Develop domain expertise in specific industries"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Data Scientist", "Data Scientist", "Senior Data Scientist", "Lead Data Scientist", "Chief Data Officer"],
      skills_to_develop: ["Deep Learning", "MLOps", "Cloud Computing", "Business Strategy", "Advanced Statistics"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Very high demand with 25-30% growth in opportunities",
      industry_trends: ["AutoML", "Real-time Analytics", "Edge AI", "Responsible AI", "Data Privacy"]
    },
    tags: ["data_science", "machine_learning", "analytics", "python", "statistics", "ai", "ml"]
  },
  {
    job_id: "frontend_developer",
    job_title: "Frontend Developer",
    company_type: "Tech/Web",
    category: "Software & Tech",
    subcategory: "Frontend Development",
    rank: 3,
    skills_required: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "TypeScript", "Responsive Design"],
    experience_level: "0-4 years",
    salary_range: "₹3,50,000 - ₹20,00,000",
    job_description: "Create engaging and responsive user interfaces using modern frontend technologies. Collaborate with designers and backend developers to deliver exceptional user experiences.",
    responsibilities: [
      "Develop responsive web applications using modern frameworks",
      "Implement pixel-perfect designs from mockups",
      "Optimize applications for maximum speed and scalability",
      "Collaborate with UX/UI designers and backend developers",
      "Ensure cross-browser compatibility and accessibility"
    ],
    qualifications: {
      education: "Any degree with strong portfolio",
      experience: "0-4 years in frontend development",
      certifications: ["React Developer Certification", "Google Mobile Web Specialist", "Frontend Masters Certificate"]
    },
    application_process: {
      where_to_apply: ["AngelList", "LinkedIn", "Stack Overflow Jobs", "Frontend Developer Jobs", "Company websites"],
      hiring_companies: ["Swiggy", "Razorpay", "PhonePe", "Freshworks", "Zoho", "InMobi", "ShareChat", "Dream11"],
      application_tips: [
        "Create an impressive portfolio website",
        "Contribute to open-source projects",
        "Stay updated with latest frontend trends",
        "Practice building responsive layouts"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Frontend Developer", "Frontend Developer", "Senior Frontend Developer", "Frontend Architect", "Full Stack Developer"],
      skills_to_develop: ["Advanced JavaScript", "State Management", "Performance Optimization", "Testing", "Backend Integration"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth with increasing digitalization",
      industry_trends: ["JAMstack", "Progressive Web Apps", "Component Libraries", "Micro Frontends"]
    },
    tags: ["frontend", "react", "javascript", "css", "html", "web_development", "ui"]
  },
  {
    job_id: "backend_developer",
    job_title: "Backend Developer",
    company_type: "Tech/Web",
    category: "Software & Tech",
    subcategory: "Backend Development",
    rank: 4,
    skills_required: ["Python", "Java", "Node.js", "SQL", "REST APIs", "Cloud Services", "Docker"],
    experience_level: "1-5 years",
    salary_range: "₹4,00,000 - ₹28,00,000",
    job_description: "Design and implement server-side logic, databases, and APIs. Ensure high performance and responsiveness to frontend requests while maintaining data security.",
    responsibilities: [
      "Develop server-side applications and APIs",
      "Design and optimize database schemas",
      "Implement security and data protection measures",
      "Integrate with third-party services and APIs",
      "Monitor and improve application performance"
    ],
    qualifications: {
      education: "B.Tech in Computer Science or related field",
      experience: "1-5 years in backend development",
      certifications: ["AWS Solutions Architect", "Oracle Database Certification", "MongoDB Developer"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "AngelList", "Stack Overflow Jobs"],
      hiring_companies: ["Paytm", "PhonePe", "Razorpay", "Ola", "Uber", "Netflix", "Airbnb", "Spotify"],
      application_tips: [
        "Build scalable backend projects",
        "Learn cloud platforms and deployment",
        "Understand database design principles",
        "Practice system design problems"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Backend Developer", "Backend Developer", "Senior Backend Developer", "Backend Architect", "Engineering Manager"],
      skills_to_develop: ["Microservices", "DevOps", "System Design", "Database Optimization", "Security"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Consistent high demand across industries",
      industry_trends: ["Serverless Computing", "API-First Development", "Cloud Native", "Event-Driven Architecture"]
    },
    tags: ["backend", "api", "database", "server", "python", "java", "nodejs", "cloud"]
  },
  {
    job_id: "devops_engineer",
    job_title: "DevOps Engineer",
    company_type: "Tech/Infrastructure",
    category: "Software & Tech",
    subcategory: "DevOps",
    rank: 5,
    skills_required: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Linux", "Python", "Git"],
    experience_level: "2-6 years",
    salary_range: "₹6,00,000 - ₹35,00,000",
    job_description: "Bridge the gap between development and operations teams by automating deployment pipelines, managing infrastructure, and ensuring system reliability.",
    responsibilities: [
      "Design and implement CI/CD pipelines",
      "Manage cloud infrastructure and services",
      "Monitor system performance and reliability",
      "Automate deployment and configuration processes",
      "Implement security best practices"
    ],
    qualifications: {
      education: "B.Tech in Computer Science or related field",
      experience: "2-6 years in DevOps or system administration",
      certifications: ["AWS DevOps Engineer", "Docker Certified Associate", "Kubernetes Administrator"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "AngelList", "Indeed", "DevOps Jobs", "Cloud careers"],
      hiring_companies: ["Amazon", "Microsoft", "Google", "Netflix", "Spotify", "Atlassian", "HashiCorp"],
      application_tips: [
        "Get hands-on with cloud platforms",
        "Automate everything in your projects",
        "Learn infrastructure as code",
        "Understand monitoring and logging"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Junior DevOps Engineer", "DevOps Engineer", "Senior DevOps Engineer", "DevOps Architect", "SRE Manager"],
      skills_to_develop: ["Site Reliability Engineering", "Advanced Monitoring", "Security", "Cost Optimization"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Extremely high demand as companies adopt cloud",
      industry_trends: ["GitOps", "Platform Engineering", "Observability", "FinOps"]
    },
    tags: ["devops", "aws", "docker", "kubernetes", "ci_cd", "infrastructure", "automation"]
  },

  // Design & Creative Jobs
  {
    job_id: "ui_ux_designer",
    job_title: "UI/UX Designer",
    company_type: "Design/Tech",
    category: "Design & Creative",
    subcategory: "User Experience",
    rank: 6,
    skills_required: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping", "Design Thinking", "Wireframing"],
    experience_level: "1-5 years",
    salary_range: "₹4,00,000 - ₹25,00,000",
    job_description: "Design intuitive and engaging user interfaces and experiences for digital products. Conduct user research and create design systems that enhance user satisfaction.",
    responsibilities: [
      "Create wireframes, prototypes, and high-fidelity mockups",
      "Conduct user research and usability testing",
      "Collaborate with product managers and developers",
      "Design responsive interfaces for web and mobile",
      "Maintain and evolve design systems"
    ],
    qualifications: {
      education: "Bachelor's in Design, HCI, Psychology, or related field",
      experience: "1-5 years in UI/UX design",
      certifications: ["Google UX Design Certificate", "Adobe Certified Expert", "HFI Certification"]
    },
    application_process: {
      where_to_apply: ["Dribbble", "Behance", "AngelList", "LinkedIn", "Design Jobs Board"],
      hiring_companies: ["Zomato", "Swiggy", "PhonePe", "Razorpay", "Freshworks", "Zoho", "InMobi", "Paytm", "CRED"],
      application_tips: [
        "Build a compelling design portfolio",
        "Show your design process, not just final designs",
        "Learn basic front-end development skills",
        "Stay updated with design trends and tools"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Designer", "UI/UX Designer", "Senior Designer", "Design Lead", "Design Director"],
      skills_to_develop: ["Design Strategy", "Team Leadership", "Business Acumen", "Advanced Prototyping"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth as digital products expand",
      industry_trends: ["Voice UI", "AR/VR Design", "Inclusive Design", "Design Systems", "No-Code Design"]
    },
    tags: ["design", "ui", "ux", "figma", "user_experience", "prototyping", "research"]
  },
  {
    job_id: "graphic_designer",
    job_title: "Graphic Designer",
    company_type: "Creative/Marketing",
    category: "Design & Creative",
    subcategory: "Visual Design",
    rank: 7,
    skills_required: ["Adobe Photoshop", "Illustrator", "InDesign", "Branding", "Typography", "Color Theory"],
    experience_level: "0-4 years",
    salary_range: "₹2,50,000 - ₹15,00,000",
    job_description: "Create visual concepts and designs for digital and print media. Develop brand identities, marketing materials, and visual content across various platforms.",
    responsibilities: [
      "Design marketing collateral and brand materials",
      "Create digital assets for social media and web",
      "Develop visual brand guidelines",
      "Collaborate with marketing and content teams",
      "Manage multiple design projects simultaneously"
    ],
    qualifications: {
      education: "Bachelor's in Graphic Design, Fine Arts, or related field",
      experience: "0-4 years in graphic design",
      certifications: ["Adobe Certified Expert", "Google Ads Creative Certification"]
    },
    application_process: {
      where_to_apply: ["Behance", "Dribbble", "99designs", "LinkedIn", "Creative agencies"],
      hiring_companies: ["Ogilvy", "Wunderman Thompson", "Dentsu", "Havas", "Leo Burnett", "Publicis", "DDB Mudra"],
      application_tips: [
        "Create a diverse portfolio showcasing different styles",
        "Understand branding and marketing principles",
        "Stay updated with design trends",
        "Learn motion graphics and video editing"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Junior Graphic Designer", "Graphic Designer", "Senior Designer", "Art Director", "Creative Director"],
      skills_to_develop: ["Motion Graphics", "3D Design", "Brand Strategy", "Creative Direction"]
    },
    market_demand: {
      demand_level: "Medium",
      growth_prospects: "Steady growth with digital marketing expansion",
      industry_trends: ["Motion Graphics", "3D Design", "AR Filters", "Interactive Design"]
    },
    tags: ["graphic_design", "adobe", "branding", "visual_design", "creative", "marketing"]
  },

  // Marketing & Sales Jobs
  {
    job_id: "digital_marketing_specialist",
    job_title: "Digital Marketing Specialist",
    company_type: "Marketing/E-commerce",
    category: "Marketing & Sales",
    subcategory: "Digital Marketing",
    rank: 8,
    skills_required: ["Google Ads", "Facebook Ads", "SEO", "Content Marketing", "Analytics", "Social Media"],
    experience_level: "1-4 years",
    salary_range: "₹3,00,000 - ₹18,00,000",
    job_description: "Plan and execute digital marketing campaigns across various channels. Analyze performance metrics and optimize campaigns to achieve business objectives.",
    responsibilities: [
      "Manage paid advertising campaigns on Google and social media",
      "Optimize website content for search engines",
      "Create and execute content marketing strategies",
      "Analyze campaign performance and ROI",
      "Stay updated with digital marketing trends"
    ],
    qualifications: {
      education: "Bachelor's in Marketing, Business, or related field",
      experience: "1-4 years in digital marketing",
      certifications: ["Google Ads Certification", "Facebook Blueprint", "HubSpot Content Marketing"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "Marketing jobs portals", "Company websites"],
      hiring_companies: ["Myntra", "BigBasket", "Urban Company", "Lenskart", "Nykaa", "PolicyBazaar", "BookMyShow"],
      application_tips: [
        "Get certified in major advertising platforms",
        "Build a portfolio of successful campaigns",
        "Understand data analytics and reporting",
        "Stay updated with marketing tools and trends"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Digital Marketing Executive", "Digital Marketing Specialist", "Senior Marketing Manager", "Marketing Director"],
      skills_to_develop: ["Marketing Automation", "Growth Hacking", "Data Science", "Strategy"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth with increasing digital adoption",
      industry_trends: ["AI in Marketing", "Personalization", "Video Marketing", "Influencer Marketing"]
    },
    tags: ["digital_marketing", "google_ads", "seo", "social_media", "analytics", "marketing"]
  },
  {
    job_id: "content_writer",
    job_title: "Content Writer",
    company_type: "Marketing/Media",
    category: "Marketing & Sales",
    subcategory: "Content Creation",
    rank: 9,
    skills_required: ["Writing", "SEO", "Research", "Content Strategy", "WordPress", "Social Media"],
    experience_level: "0-3 years",
    salary_range: "₹2,00,000 - ₹12,00,000",
    job_description: "Create engaging and informative content for websites, blogs, social media, and marketing materials. Research topics and optimize content for search engines.",
    responsibilities: [
      "Write blog posts, articles, and web content",
      "Create social media content and captions",
      "Research industry topics and trends",
      "Optimize content for SEO",
      "Collaborate with marketing and design teams"
    ],
    qualifications: {
      education: "Bachelor's in English, Journalism, Marketing, or related field",
      experience: "0-3 years in content writing",
      certifications: ["Google Analytics", "HubSpot Content Marketing", "SEO Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Indeed", "Contently", "Upwork", "Content writing job boards"],
      hiring_companies: ["Zomato", "Swiggy", "BYJU'S", "Unacademy", "Vedantu", "Media companies", "Digital agencies"],
      application_tips: [
        "Build a strong portfolio with diverse writing samples",
        "Understand SEO and content optimization",
        "Develop expertise in specific niches",
        "Learn content management systems"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Content Writer", "Senior Content Writer", "Content Manager", "Content Strategist", "Editorial Director"],
      skills_to_develop: ["Content Strategy", "Video Scripting", "Technical Writing", "Content Marketing"]
    },
    market_demand: {
      demand_level: "Medium",
      growth_prospects: "Steady growth with content marketing expansion",
      industry_trends: ["Video Content", "Interactive Content", "AI-Assisted Writing", "Voice Content"]
    },
    tags: ["content_writing", "seo", "blogging", "copywriting", "marketing", "research"]
  },

  // Finance & Consulting Jobs
  {
    job_id: "financial_analyst",
    job_title: "Financial Analyst",
    company_type: "Finance/Banking",
    category: "Finance & Consulting",
    subcategory: "Financial Analysis",
    rank: 10,
    skills_required: ["Excel", "Financial Modeling", "SQL", "Python", "Statistics", "Financial Reporting"],
    experience_level: "0-3 years",
    salary_range: "₹4,00,000 - ₹20,00,000",
    job_description: "Analyze financial data, create models, and provide insights to support business decisions. Prepare reports and presentations for management and stakeholders.",
    responsibilities: [
      "Analyze financial statements and performance metrics",
      "Create financial models and forecasts",
      "Prepare investment analysis and recommendations",
      "Monitor market trends and competitor analysis",
      "Present findings to senior management"
    ],
    qualifications: {
      education: "Bachelor's in Finance, Economics, Accounting, or related field",
      experience: "0-3 years in finance or analytics",
      certifications: ["CFA Level 1", "FRM", "Excel Expert Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "MonsterIndia", "Bank websites", "Investment firm websites"],
      hiring_companies: ["HDFC Bank", "ICICI Bank", "Kotak Mahindra", "Axis Bank", "Goldman Sachs", "JPMorgan", "Morgan Stanley"],
      application_tips: [
        "Master advanced Excel and financial modeling",
        "Understand financial statements thoroughly",
        "Learn programming languages like Python or R",
        "Stay updated with market trends and news"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Financial Analyst", "Senior Financial Analyst", "Finance Manager", "Finance Director", "CFO"],
      skills_to_develop: ["Advanced Analytics", "Risk Management", "Strategic Planning", "Leadership"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong demand in growing financial sector",
      industry_trends: ["Fintech Integration", "ESG Analysis", "AI in Finance", "Cryptocurrency"]
    },
    tags: ["finance", "analyst", "excel", "modeling", "banking", "investment", "data_analysis"]
  },
  {
    job_id: "management_consultant",
    job_title: "Management Consultant",
    company_type: "Consulting",
    category: "Finance & Consulting",
    subcategory: "Strategy Consulting",
    rank: 11,
    skills_required: ["Problem Solving", "Analytics", "Communication", "Excel", "PowerPoint", "Strategy"],
    experience_level: "0-2 years",
    salary_range: "₹8,00,000 - ₹35,00,000",
    job_description: "Advise organizations on business strategy, operations, and management issues. Analyze complex business problems and provide actionable recommendations.",
    responsibilities: [
      "Analyze client business problems and opportunities",
      "Develop strategic recommendations and solutions",
      "Create compelling presentations for client leadership",
      "Conduct market research and competitive analysis",
      "Implement solutions and track progress"
    ],
    qualifications: {
      education: "MBA from top-tier institutes or Bachelor's with exceptional academics",
      experience: "0-2 years, fresh graduates preferred",
      certifications: ["PMP", "Six Sigma", "Strategy certifications"]
    },
    application_process: {
      where_to_apply: ["Company websites", "Campus placements", "LinkedIn", "Consulting job portals"],
      hiring_companies: ["McKinsey & Company", "BCG", "Bain & Company", "Deloitte", "PwC", "EY", "KPMG", "Accenture"],
      application_tips: [
        "Master case study solving techniques",
        "Develop strong analytical and presentation skills",
        "Practice business case studies daily",
        "Build leadership and teamwork experiences"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Analyst", "Associate", "Senior Associate", "Principal", "Partner"],
      skills_to_develop: ["Industry Expertise", "Client Management", "Business Development", "Leadership"]
    },
    market_demand: {
      demand_level: "Medium",
      growth_prospects: "Selective but high-value opportunities",
      industry_trends: ["Digital Transformation", "Sustainability Consulting", "Data Analytics", "Change Management"]
    },
    tags: ["consulting", "strategy", "mba", "problem_solving", "analytics", "business"]
  },

  // Product Management Jobs
  {
    job_id: "product_manager",
    job_title: "Product Manager",
    company_type: "Tech/Product",
    category: "Product & Strategy",
    subcategory: "Product Management",
    rank: 12,
    skills_required: ["Product Strategy", "Analytics", "User Research", "Agile", "Communication", "Technical Understanding"],
    experience_level: "2-6 years",
    salary_range: "₹8,00,000 - ₹45,00,000",
    job_description: "Define product vision, strategy, and roadmap. Work with engineering, design, and business teams to deliver products that meet user needs and business objectives.",
    responsibilities: [
      "Define product strategy and roadmap",
      "Gather and prioritize product requirements",
      "Work closely with engineering and design teams",
      "Analyze user feedback and market trends",
      "Launch products and measure success metrics"
    ],
    qualifications: {
      education: "Bachelor's in Engineering, MBA preferred",
      experience: "2-6 years in product, consulting, or technical roles",
      certifications: ["Certified Scrum Product Owner", "Google Product Management", "Product Management Certificate"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "AngelList", "Product jobs boards", "Company websites"],
      hiring_companies: ["Google", "Microsoft", "Amazon", "Flipkart", "Ola", "Zomato", "PhonePe", "Razorpay", "CRED"],
      application_tips: [
        "Build products or contribute to product decisions",
        "Understand user psychology and behavior",
        "Learn data analysis and interpretation",
        "Develop strong communication skills"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Associate PM", "Product Manager", "Senior PM", "Group PM", "VP Product", "CPO"],
      skills_to_develop: ["Strategic Thinking", "Leadership", "Data Science", "Industry Expertise"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Excellent growth as product-led companies expand",
      industry_trends: ["AI Product Integration", "Data-Driven Products", "Platform Strategy", "User Experience Focus"]
    },
    tags: ["product_management", "strategy", "analytics", "agile", "user_research", "tech"]
  },

  // Sales Jobs
  {
    job_id: "sales_executive",
    job_title: "Sales Executive",
    company_type: "Sales/B2B",
    category: "Sales & Business Development",
    subcategory: "Sales",
    rank: 13,
    skills_required: ["Communication", "Negotiation", "CRM", "Lead Generation", "Relationship Building"],
    experience_level: "0-3 years",
    salary_range: "₹3,00,000 - ₹15,00,000",
    job_description: "Generate leads, build relationships with prospects, and close sales deals. Meet sales targets and contribute to business growth through effective sales strategies.",
    responsibilities: [
      "Identify and qualify potential customers",
      "Present products and services to prospects",
      "Negotiate contracts and close deals",
      "Maintain relationships with existing clients",
      "Achieve monthly and quarterly sales targets"
    ],
    qualifications: {
      education: "Bachelor's degree in any field",
      experience: "0-3 years in sales or customer-facing roles",
      certifications: ["Salesforce Certification", "HubSpot Sales Software", "Google Ads Sales Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "Company websites", "Job fairs"],
      hiring_companies: ["BYJU'S", "Unacademy", "Vedantu", "Lenskart", "Urban Company", "OYO", "PolicyBazaar"],
      application_tips: [
        "Develop excellent communication skills",
        "Learn about the company's products/services",
        "Practice common sales scenarios",
        "Show results from any sales experience"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Sales Executive", "Senior Sales Executive", "Sales Manager", "Sales Director", "VP Sales"],
      skills_to_develop: ["Strategic Selling", "Account Management", "Team Leadership", "Business Development"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Consistent demand across all industries",
      industry_trends: ["Social Selling", "Sales Automation", "Account-Based Marketing", "Customer Success"]
    },
    tags: ["sales", "b2b", "communication", "negotiation", "crm", "business_development"]
  },

  // HR Jobs
  {
    job_id: "hr_generalist",
    job_title: "HR Generalist",
    company_type: "HR/People Operations",
    category: "Human Resources",
    subcategory: "General HR",
    rank: 14,
    skills_required: ["HR Processes", "Recruitment", "Employee Relations", "HRIS", "Communication", "Legal Compliance"],
    experience_level: "1-4 years",
    salary_range: "₹3,50,000 - ₹18,00,000",
    job_description: "Manage various HR functions including recruitment, employee relations, performance management, and compliance. Support employees throughout their lifecycle in the organization.",
    responsibilities: [
      "Manage end-to-end recruitment processes",
      "Handle employee onboarding and offboarding",
      "Maintain HR policies and ensure compliance",
      "Manage employee relations and resolve conflicts",
      "Support performance management processes"
    ],
    qualifications: {
      education: "Bachelor's in HR, Psychology, Business Administration",
      experience: "1-4 years in HR or related field",
      certifications: ["SHRM-CP", "PHR", "CHRP", "HR Analytics Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "HR job portals", "Company websites"],
      hiring_companies: ["TCS", "Infosys", "Wipro", "Accenture", "Deloitte", "Amazon", "Google", "Microsoft"],
      application_tips: [
        "Understand employment laws and regulations",
        "Develop strong interpersonal skills",
        "Learn HR technology and systems",
        "Gain experience in different HR functions"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["HR Executive", "HR Generalist", "HR Manager", "HR Director", "CHRO"],
      skills_to_develop: ["Strategic HR", "People Analytics", "Change Management", "Leadership Development"]
    },
    market_demand: {
      demand_level: "Medium",
      growth_prospects: "Steady growth with focus on employee experience",
      industry_trends: ["People Analytics", "Employee Experience", "Remote Work Management", "Diversity & Inclusion"]
    },
    tags: ["hr", "recruitment", "employee_relations", "compliance", "people_operations"]
  },

  // Operations Jobs
  {
    job_id: "operations_manager",
    job_title: "Operations Manager",
    company_type: "Operations/Supply Chain",
    category: "Operations & Supply Chain",
    subcategory: "Operations Management",
    rank: 15,
    skills_required: ["Process Improvement", "Analytics", "Leadership", "Project Management", "Excel", "Supply Chain"],
    experience_level: "3-7 years",
    salary_range: "₹6,00,000 - ₹25,00,000",
    job_description: "Oversee daily operations, optimize processes, and ensure efficient workflow. Manage teams and resources to achieve operational excellence and business objectives.",
    responsibilities: [
      "Manage daily operations and workflow",
      "Optimize processes for efficiency and cost reduction",
      "Lead and develop operations teams",
      "Monitor KPIs and implement improvements",
      "Coordinate with various departments"
    ],
    qualifications: {
      education: "Bachelor's in Engineering, Business, or related field",
      experience: "3-7 years in operations or management roles",
      certifications: ["Six Sigma Green Belt", "PMP", "Lean Manufacturing", "Supply Chain Management"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "Company websites", "Operations job boards"],
      hiring_companies: ["Amazon", "Flipkart", "Zomato", "Swiggy", "BigBasket", "Delhivery", "Blue Dart"],
      application_tips: [
        "Demonstrate process improvement achievements",
        "Learn data analysis and visualization",
        "Understand supply chain and logistics",
        "Develop leadership and team management skills"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Operations Executive", "Operations Manager", "Senior Operations Manager", "Operations Director", "COO"],
      skills_to_develop: ["Strategic Planning", "Advanced Analytics", "Digital Transformation", "Change Management"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth with e-commerce and logistics expansion",
      industry_trends: ["Automation", "AI in Operations", "Sustainability", "Digital Supply Chain"]
    },
    tags: ["operations", "process_improvement", "supply_chain", "analytics", "management", "logistics"]
  },

  // Cybersecurity Jobs
  {
    job_id: "cybersecurity_analyst",
    job_title: "Cybersecurity Analyst",
    company_type: "Security/IT",
    category: "Cybersecurity",
    subcategory: "Security Analysis",
    rank: 16,
    skills_required: ["Network Security", "Incident Response", "Risk Assessment", "SIEM", "Penetration Testing", "Compliance"],
    experience_level: "1-4 years",
    salary_range: "₹4,50,000 - ₹22,00,000",
    job_description: "Monitor and protect organization's computer networks and systems. Detect security breaches, investigate incidents, and implement security measures.",
    responsibilities: [
      "Monitor security alerts and investigate incidents",
      "Conduct vulnerability assessments and penetration testing",
      "Implement security policies and procedures",
      "Respond to security breaches and incidents",
      "Maintain security tools and systems"
    ],
    qualifications: {
      education: "Bachelor's in Computer Science, Cybersecurity, or related field",
      experience: "1-4 years in IT security or related field",
      certifications: ["CompTIA Security+", "CEH", "CISSP", "CISA", "SANS Certifications"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "CyberSeek", "InfoSec Jobs", "Company websites", "Security job boards"],
      hiring_companies: ["IBM", "Accenture", "Deloitte", "PwC", "TCS", "Wipro", "HCL", "Tech Mahindra"],
      application_tips: [
        "Get industry-recognized security certifications",
        "Set up a home lab for hands-on practice",
        "Understand compliance frameworks",
        "Stay updated with latest security threats"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Security Analyst", "Senior Security Analyst", "Security Manager", "Security Architect", "CISO"],
      skills_to_develop: ["Advanced Threat Detection", "Security Architecture", "Risk Management", "Leadership"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Extremely high demand with increasing cyber threats",
      industry_trends: ["Zero Trust Security", "Cloud Security", "AI in Security", "DevSecOps"]
    },
    tags: ["cybersecurity", "security_analyst", "network_security", "incident_response", "compliance"]
  },

  // Quality Assurance Jobs
  {
    job_id: "qa_engineer",
    job_title: "QA Engineer",
    company_type: "Tech/Software",
    category: "Quality Assurance",
    subcategory: "Software Testing",
    rank: 17,
    skills_required: ["Manual Testing", "Automation Testing", "Selenium", "API Testing", "Bug Tracking", "Test Planning"],
    experience_level: "0-4 years",
    salary_range: "₹3,00,000 - ₹18,00,000",
    job_description: "Ensure software quality by designing and executing test plans, identifying defects, and working with development teams to resolve issues.",
    responsibilities: [
      "Design and execute test cases and test plans",
      "Identify, document, and track software defects",
      "Perform manual and automated testing",
      "Collaborate with development teams",
      "Participate in requirement analysis and design reviews"
    ],
    qualifications: {
      education: "Bachelor's in Computer Science, Engineering, or related field",
      experience: "0-4 years in software testing",
      certifications: ["ISTQB Foundation", "Selenium WebDriver", "Agile Testing Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "QA job boards", "Company websites"],
      hiring_companies: ["TCS", "Infosys", "Wipro", "HCL", "Accenture", "Cognizant", "Capgemini"],
      application_tips: [
        "Learn both manual and automation testing",
        "Understand different testing methodologies",
        "Practice with testing tools and frameworks",
        "Develop attention to detail and analytical skills"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["QA Tester", "QA Engineer", "Senior QA Engineer", "QA Lead", "QA Manager"],
      skills_to_develop: ["Test Automation", "Performance Testing", "Security Testing", "Leadership"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong demand with software development growth",
      industry_trends: ["Test Automation", "AI in Testing", "Continuous Testing", "Shift-Left Testing"]
    },
    tags: ["qa", "testing", "selenium", "automation", "manual_testing", "quality_assurance"]
  },

  // Business Analyst Jobs
  {
    job_id: "business_analyst",
    job_title: "Business Analyst",
    company_type: "Consulting/Tech",
    category: "Business Analysis",
    subcategory: "Requirements Analysis",
    rank: 18,
    skills_required: ["Requirements Gathering", "Process Mapping", "SQL", "Excel", "Documentation", "Stakeholder Management"],
    experience_level: "1-5 years",
    salary_range: "₹4,00,000 - ₹20,00,000",
    job_description: "Bridge the gap between business needs and technical solutions. Analyze business processes, gather requirements, and recommend improvements.",
    responsibilities: [
      "Gather and document business requirements",
      "Analyze current business processes and workflows",
      "Create functional specifications and user stories",
      "Facilitate meetings between business and technical teams",
      "Support UAT and implementation activities"
    ],
    qualifications: {
      education: "Bachelor's in Business, Engineering, or related field",
      experience: "1-5 years in business analysis or related field",
      certifications: ["CBAP", "PMI-PBA", "Agile Analysis Certification", "Six Sigma"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Naukri.com", "Indeed", "BA job boards", "Consulting companies"],
      hiring_companies: ["TCS", "Infosys", "Accenture", "Deloitte", "PwC", "Capgemini", "IBM"],
      application_tips: [
        "Develop strong analytical and documentation skills",
        "Learn business process modeling tools",
        "Understand both business and technology domains",
        "Practice stakeholder communication"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Business Analyst", "Senior Business Analyst", "Lead Business Analyst", "Product Manager", "Program Manager"],
      skills_to_develop: ["Domain Expertise", "Advanced Analytics", "Project Management", "Strategy"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth with digital transformation initiatives",
      industry_trends: ["Data Analytics", "Process Automation", "Agile Methodologies", "Digital Transformation"]
    },
    tags: ["business_analyst", "requirements", "process_mapping", "documentation", "stakeholder_management"]
  },

  // Cloud Engineer Jobs
  {
    job_id: "cloud_engineer",
    job_title: "Cloud Engineer",
    company_type: "Cloud/Infrastructure",
    category: "Cloud Computing",
    subcategory: "Cloud Infrastructure",
    rank: 19,
    skills_required: ["AWS", "Azure", "GCP", "Terraform", "Docker", "Kubernetes", "Python", "Linux"],
    experience_level: "2-6 years",
    salary_range: "₹5,00,000 - ₹30,00,000",
    job_description: "Design, implement, and manage cloud infrastructure solutions. Ensure scalability, security, and cost-effectiveness of cloud deployments.",
    responsibilities: [
      "Design and implement cloud architecture solutions",
      "Manage cloud infrastructure and services",
      "Optimize cloud costs and performance",
      "Implement security best practices",
      "Automate deployment and management processes"
    ],
    qualifications: {
      education: "Bachelor's in Computer Science, Engineering, or related field",
      experience: "2-6 years in cloud computing or infrastructure",
      certifications: ["AWS Solutions Architect", "Azure Solutions Architect", "Google Cloud Professional"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "Cloud job boards", "Company websites", "AWS/Azure job portals"],
      hiring_companies: ["Amazon", "Microsoft", "Google", "IBM", "Accenture", "Deloitte", "TCS", "Infosys"],
      application_tips: [
        "Get cloud platform certifications",
        "Build hands-on experience with cloud services",
        "Learn infrastructure as code tools",
        "Understand cloud security and compliance"
      ],
      application_type: "Free",
      job_type: "Full-time"
    },
    career_growth: {
      progression_path: ["Cloud Engineer", "Senior Cloud Engineer", "Cloud Architect", "Principal Cloud Architect", "Cloud Director"],
      skills_to_develop: ["Multi-Cloud Expertise", "Security", "Cost Optimization", "Enterprise Architecture"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Extremely high demand with cloud adoption",
      industry_trends: ["Multi-Cloud", "Serverless Computing", "Edge Computing", "Cloud Native"]
    },
    tags: ["cloud", "aws", "azure", "gcp", "terraform", "kubernetes", "infrastructure"]
  },

  // Mobile Development Jobs
  {
    job_id: "mobile_developer",
    job_title: "Mobile App Developer",
    company_type: "Mobile/Tech",
    category: "Mobile Development",
    subcategory: "App Development",
    rank: 20,
    skills_required: ["React Native", "Flutter", "iOS", "Android", "JavaScript", "API Integration", "Mobile UI/UX"],
    experience_level: "1-5 years",
    salary_range: "₹4,00,000 - ₹25,00,000",
    job_description: "Develop mobile applications for iOS and Android platforms. Create user-friendly, high-performance mobile apps that provide excellent user experience.",
    responsibilities: [
      "Develop native and cross-platform mobile applications",
      "Integrate mobile apps with backend services",
      "Optimize app performance and user experience",
      "Publish apps to App Store and Google Play",
      "Debug and fix mobile app issues"
    ],
    qualifications: {
      education: "Bachelor's in Computer Science or related field",
      experience: "1-5 years in mobile app development",
      certifications: ["Google Associate Android Developer", "Apple iOS Developer", "React Native Certification"]
    },
    application_process: {
      where_to_apply: ["LinkedIn", "AngelList", "Mobile dev job boards", "App development companies"],
      hiring_companies: ["Paytm", "PhonePe", "Razorpay", "Ola", "Uber", "Zomato", "Swiggy", "CRED"],
      application_tips: [
        "Build and publish apps to app stores",
        "Learn both native and cross-platform development",
        "Understand mobile app architecture patterns",
        "Focus on user experience and performance"
      ],
      application_type: "Free",
      job_type: "Both"
    },
    career_growth: {
      progression_path: ["Mobile Developer", "Senior Mobile Developer", "Mobile Architect", "Mobile Development Lead", "Head of Mobile"],
      skills_to_develop: ["Advanced Architectures", "Team Leadership", "Product Strategy", "Cross-Platform Expertise"]
    },
    market_demand: {
      demand_level: "High",
      growth_prospects: "Strong growth with mobile-first approach",
      industry_trends: ["Flutter", "Progressive Web Apps", "5G Applications", "AR/VR Mobile Apps"]
    },
    tags: ["mobile", "react_native", "flutter", "ios", "android", "app_development"]
  }
];

export const getJobsByCategory = (category: string) => {
  return privateJobs.filter(job => job.category === category);
};

export const getAllJobCategories = () => {
  return Array.from(new Set(privateJobs.map(job => job.category)));
};
