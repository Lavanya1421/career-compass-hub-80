
export interface TechTool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  link: string;
  isPremium?: boolean;
  tags: string[];
  useCase: string;
  skillRequired?: string;
  helpDescription: string;
}

export const techTools: TechTool[] = [
  // AI & Machine Learning Tools
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Advanced conversational AI for coding, writing, and problem-solving',
    category: 'AI & ML',
    icon: '🤖',
    link: 'https://chat.openai.com',
    tags: ['AI', 'Coding', 'Writing', 'Problem Solving'],
    useCase: 'Code assistance, content creation, learning support',
    helpDescription: 'Helps students debug code, explain concepts, write essays, and solve complex problems through natural conversation'
  },
  {
    id: 'claude',
    name: 'Claude AI',
    description: 'Anthropic\'s AI assistant for complex reasoning and analysis',
    category: 'AI & ML',
    icon: '🧠',
    link: 'https://claude.ai',
    tags: ['AI', 'Analysis', 'Research', 'Writing'],
    useCase: 'Research assistance, document analysis, academic writing',
    helpDescription: 'Excellent for analyzing research papers, writing academic content, and handling complex reasoning tasks'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Google\'s multimodal AI for text, code, and image analysis',
    category: 'AI & ML',
    icon: '✨',
    link: 'https://gemini.google.com',
    tags: ['AI', 'Multimodal', 'Google', 'Vision'],
    useCase: 'Image analysis, code generation, multimodal tasks',
    helpDescription: 'Processes images, documents, and code simultaneously, perfect for visual learning and complex projects'
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    description: 'AI-powered code completion and programming assistant',
    category: 'AI & ML',
    icon: '👨‍💻',
    link: 'https://github.com/features/copilot',
    isPremium: true,
    tags: ['AI', 'Coding', 'GitHub', 'Autocomplete'],
    useCase: 'Code completion, bug fixing, learning programming patterns',
    skillRequired: 'Basic programming knowledge',
    helpDescription: 'Accelerates coding by suggesting entire functions, helping learn best practices, and reducing debugging time'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'AI-powered image generation for creative projects',
    category: 'AI & ML',
    icon: '🎨',
    link: 'https://midjourney.com',
    isPremium: true,
    tags: ['AI', 'Image', 'Creative', 'Art'],
    useCase: 'Design mockups, presentations, creative projects',
    helpDescription: 'Creates professional-quality images for presentations, portfolios, and creative assignments'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    description: 'AI-powered search engine with real-time information',
    category: 'AI & ML',
    icon: '🔍',
    link: 'https://perplexity.ai',
    tags: ['AI', 'Search', 'Research', 'Real-time'],
    useCase: 'Research, fact-checking, current events',
    helpDescription: 'Provides accurate, up-to-date information with sources, perfect for research and fact-checking'
  },
  {
    id: 'replicate',
    name: 'Replicate',
    description: 'Run AI models in the cloud with simple API',
    category: 'AI & ML',
    icon: '🔄',
    link: 'https://replicate.com',
    tags: ['AI', 'API', 'Models', 'Cloud'],
    useCase: 'AI model experimentation, prototyping',
    skillRequired: 'Basic API knowledge',
    helpDescription: 'Access hundreds of AI models without setup, perfect for experimenting with different AI capabilities'
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    description: 'Open-source AI model hub and community',
    category: 'AI & ML',
    icon: '🤗',
    link: 'https://huggingface.co',
    tags: ['AI', 'Open Source', 'Models', 'Community'],
    useCase: 'ML model exploration, fine-tuning, datasets',
    skillRequired: 'Python, ML basics',
    helpDescription: 'Vast collection of pre-trained models and datasets for learning and building AI applications'
  },

  // Development Tools
  {
    id: 'vscode',
    name: 'VS Code',
    description: 'Microsoft\'s powerful code editor with extensive extensions',
    category: 'Development',
    icon: '⚡',
    link: 'https://code.visualstudio.com',
    tags: ['Editor', 'Microsoft', 'Extensions', 'IDE'],
    useCase: 'Code editing, debugging, version control',
    helpDescription: 'Feature-rich editor that supports all programming languages with debugging, Git integration, and extensions'
  },
  {
    id: 'replit',
    name: 'Replit',
    description: 'Online IDE for collaborative coding in 50+ languages',
    category: 'Development',
    icon: '🔧',
    link: 'https://replit.com',
    tags: ['IDE', 'Collaboration', 'Online', 'Multi-language'],
    useCase: 'Quick prototyping, learning, collaborative coding',
    helpDescription: 'Code and run programs directly in browser, perfect for learning and sharing projects instantly'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    description: 'Frontend deployment platform for modern web applications',
    category: 'Development',
    icon: '🚀',
    link: 'https://vercel.com',
    tags: ['Deployment', 'Frontend', 'Hosting', 'JAMstack'],
    useCase: 'Website deployment, portfolio hosting',
    skillRequired: 'Basic web development',
    helpDescription: 'Deploy websites instantly from Git repos, perfect for showcasing projects and portfolios'
  },
  {
    id: 'netlify',
    name: 'Netlify',
    description: 'Platform for deploying and hosting static websites',
    category: 'Development',
    icon: '🌐',
    link: 'https://netlify.com',
    tags: ['Hosting', 'Static', 'JAMstack', 'CDN'],
    useCase: 'Static site hosting, form handling, serverless functions',
    helpDescription: 'Easy deployment for static sites with built-in forms and serverless functions for dynamic features'
  },
  {
    id: 'docker',
    name: 'Docker',
    description: 'Containerization platform for application deployment',
    category: 'Development',
    icon: '🐳',
    link: 'https://docker.com',
    tags: ['Containers', 'DevOps', 'Deployment', 'Infrastructure'],
    useCase: 'Environment consistency, deployment, microservices',
    skillRequired: 'System administration basics',
    helpDescription: 'Ensures your applications run the same way everywhere, essential for professional development workflows'
  },
  {
    id: 'postman',
    name: 'Postman',
    description: 'API development and testing platform',
    category: 'Development',
    icon: '📮',
    link: 'https://postman.com',
    tags: ['API', 'Testing', 'Development', 'REST'],
    useCase: 'API testing, documentation, collaboration',
    skillRequired: 'Basic API concepts',
    helpDescription: 'Test and document APIs efficiently, essential for backend development and API integration'
  },
  {
    id: 'insomnia',
    name: 'Insomnia',
    description: 'Simple and powerful REST API client',
    category: 'Development',
    icon: '😴',
    link: 'https://insomnia.rest',
    tags: ['API', 'REST', 'GraphQL', 'Testing'],
    useCase: 'API testing, GraphQL queries, request organization',
    skillRequired: 'Basic API knowledge',
    helpDescription: 'Lightweight API client perfect for testing REST and GraphQL APIs during development'
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Git repository hosting and collaboration platform',
    category: 'Development',
    icon: '🐙',
    link: 'https://github.com',
    tags: ['Git', 'Collaboration', 'Open Source', 'Version Control'],
    useCase: 'Code hosting, version control, collaboration',
    skillRequired: 'Basic Git knowledge',
    helpDescription: 'Essential for code sharing, collaboration, and building a professional developer portfolio'
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    description: 'Complete DevOps platform for software development',
    category: 'Development',
    icon: '🦊',
    link: 'https://gitlab.com',
    tags: ['Git', 'DevOps', 'CI/CD', 'Collaboration'],
    useCase: 'Source control, CI/CD, project management',
    skillRequired: 'Git, DevOps concepts',
    helpDescription: 'All-in-one platform for the entire software development lifecycle with built-in CI/CD'
  },

  // Design & UI/UX
  {
    id: 'figma',
    name: 'Figma',
    description: 'Collaborative design tool for UI/UX and prototyping',
    category: 'Design',
    icon: '🎯',
    link: 'https://figma.com',
    tags: ['UI/UX', 'Design', 'Collaboration', 'Prototyping'],
    useCase: 'UI design, wireframing, design systems',
    helpDescription: 'Industry-standard tool for creating user interfaces, prototypes, and design systems collaboratively'
  },
  {
    id: 'canva',
    name: 'Canva',
    description: 'Easy-to-use graphic design platform for all skill levels',
    category: 'Design',
    icon: '🎨',
    link: 'https://canva.com',
    tags: ['Graphics', 'Templates', 'Easy', 'Social Media'],
    useCase: 'Social media graphics, presentations, posters',
    helpDescription: 'Create professional designs without design experience using templates and drag-and-drop interface'
  },
  {
    id: 'framer',
    name: 'Framer',
    description: 'Interactive design and prototyping tool',
    category: 'Design',
    icon: '🖼️',
    link: 'https://framer.com',
    tags: ['Prototyping', 'Interactive', 'Animation', 'Web'],
    useCase: 'Interactive prototypes, animations, micro-interactions',
    skillRequired: 'Design fundamentals',
    helpDescription: 'Create high-fidelity interactive prototypes that feel like real applications'
  },
  {
    id: 'adobe-xd',
    name: 'Adobe XD',
    description: 'Vector-based design tool for web and mobile apps',
    category: 'Design',
    icon: '🎭',
    link: 'https://adobe.com/products/xd',
    tags: ['Adobe', 'Vector', 'Mobile', 'Prototyping'],
    useCase: 'UI/UX design, wireframing, prototyping',
    skillRequired: 'Design basics',
    helpDescription: 'Professional design tool for creating user interfaces and experiences for digital products'
  },
  {
    id: 'unsplash',
    name: 'Unsplash',
    description: 'High-quality free stock photography platform',
    category: 'Design',
    icon: '📸',
    link: 'https://unsplash.com',
    tags: ['Photos', 'Stock', 'Free', 'High Quality'],
    useCase: 'Website images, presentations, design projects',
    helpDescription: 'Access millions of high-quality free photos for any project without licensing concerns'
  },
  {
    id: 'pexels',
    name: 'Pexels',
    description: 'Free stock photos and videos for creative projects',
    category: 'Design',
    icon: '📷',
    link: 'https://pexels.com',
    tags: ['Photos', 'Videos', 'Free', 'Stock'],
    useCase: 'Visual content for projects, presentations',
    helpDescription: 'Diverse collection of free photos and videos perfect for any creative or professional project'
  },

  // Learning Platforms
  {
    id: 'coursera',
    name: 'Coursera',
    description: 'Online courses from universities and tech companies',
    category: 'Learning',
    icon: '🎓',
    link: 'https://coursera.org',
    tags: ['Courses', 'Certificates', 'Universities', 'Professional'],
    useCase: 'Structured learning, professional certificates, degrees',
    helpDescription: 'University-level courses and professional certificates from top institutions and companies'
  },
  {
    id: 'udemy',
    name: 'Udemy',
    description: 'Online learning platform with courses on every topic',
    category: 'Learning',
    icon: '📚',
    link: 'https://udemy.com',
    tags: ['Courses', 'Skills', 'Practical', 'Affordable'],
    useCase: 'Skill development, practical tutorials, career advancement',
    helpDescription: 'Practical, hands-on courses covering technical skills, business, and creative topics'
  },
  {
    id: 'freecodecamp',
    name: 'freeCodeCamp',
    description: 'Free coding bootcamp with interactive lessons',
    category: 'Learning',
    icon: '🔥',
    link: 'https://freecodecamp.org',
    tags: ['Free', 'Coding', 'Bootcamp', 'Certificates'],
    useCase: 'Learning programming from scratch, building projects',
    helpDescription: 'Comprehensive free coding curriculum with hands-on projects and professional certificates'
  },
  {
    id: 'codecademy',
    name: 'Codecademy',
    description: 'Interactive platform for learning programming skills',
    category: 'Learning',
    icon: '💻',
    link: 'https://codecademy.com',
    tags: ['Programming', 'Interactive', 'Skills', 'Beginner-friendly'],
    useCase: 'Interactive coding practice, career paths',
    helpDescription: 'Learn programming through interactive exercises and real-world projects with instant feedback'
  },
  {
    id: 'pluralsight',
    name: 'Pluralsight',
    description: 'Technology skills platform for developers and IT professionals',
    category: 'Learning',
    icon: '🛠️',
    link: 'https://pluralsight.com',
    isPremium: true,
    tags: ['Technology', 'Professional', 'Skills Assessment', 'Career Paths'],
    useCase: 'Advanced technical skills, professional development',
    skillRequired: 'Basic technical knowledge',
    helpDescription: 'In-depth technical training with skill assessments and learning paths for IT professionals'
  },
  {
    id: 'edx',
    name: 'edX',
    description: 'University-level courses from Harvard, MIT, and other top institutions',
    category: 'Learning',
    icon: '🏛️',
    link: 'https://edx.org',
    tags: ['University', 'Academic', 'Free', 'Verified Certificates'],
    useCase: 'Academic courses, professional education, skill enhancement',
    helpDescription: 'High-quality university courses available for free, with optional verified certificates'
  },
  {
    id: 'linkedin-learning',
    name: 'LinkedIn Learning',
    description: 'Professional development courses integrated with LinkedIn',
    category: 'Learning',
    icon: '💼',
    link: 'https://linkedin.com/learning',
    isPremium: true,
    tags: ['Professional', 'Business', 'Technology', 'Career'],
    useCase: 'Professional skills, career development, business training',
    helpDescription: 'Professional development courses that integrate with your LinkedIn profile for career advancement'
  },
  {
    id: 'khan-academy',
    name: 'Khan Academy',
    description: 'Free world-class education for anyone, anywhere',
    category: 'Learning',
    icon: '🌟',
    link: 'https://khanacademy.org',
    tags: ['Free', 'Academic', 'K-12', 'Math', 'Science'],
    useCase: 'Academic fundamentals, test prep, math and science',
    helpDescription: 'Free, comprehensive education covering math, science, and academic fundamentals with personalized learning'
  },

  // Data & Analytics
  {
    id: 'tableau',
    name: 'Tableau',
    description: 'Powerful data visualization and business intelligence tool',
    category: 'Data & Analytics',
    icon: '📊',
    link: 'https://tableau.com',
    isPremium: true,
    tags: ['Visualization', 'BI', 'Analytics', 'Enterprise'],
    useCase: 'Data visualization, business intelligence, reporting',
    skillRequired: 'Data analysis basics',
    helpDescription: 'Create interactive dashboards and visualizations to analyze and present data insights professionally'
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    description: 'Microsoft\'s business analytics and visualization platform',
    category: 'Data & Analytics',
    icon: '📈',
    link: 'https://powerbi.microsoft.com',
    tags: ['Microsoft', 'Analytics', 'Business', 'Visualization'],
    useCase: 'Business analytics, data modeling, interactive reports',
    skillRequired: 'Basic data concepts',
    helpDescription: 'Transform raw data into meaningful insights with interactive visualizations and business intelligence'
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Web analytics service to track website performance',
    category: 'Data & Analytics',
    icon: '🔍',
    link: 'https://analytics.google.com',
    tags: ['Web', 'Tracking', 'Google', 'SEO'],
    useCase: 'Website analytics, user behavior tracking, SEO insights',
    skillRequired: 'Basic web concepts',
    helpDescription: 'Understand website visitor behavior, traffic sources, and performance metrics for optimization'
  },
  {
    id: 'jupyter',
    name: 'Jupyter Notebook',
    description: 'Interactive computing environment for data science',
    category: 'Data & Analytics',
    icon: '📓',
    link: 'https://jupyter.org',
    tags: ['Python', 'Data Science', 'Interactive', 'Research'],
    useCase: 'Data analysis, machine learning, research documentation',
    skillRequired: 'Python programming',
    helpDescription: 'Interactive environment for data analysis, visualization, and machine learning with live code execution'
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    description: 'Platform for data science competitions and datasets',
    category: 'Data & Analytics',
    icon: '🏆',
    link: 'https://kaggle.com',
    tags: ['Competition', 'Datasets', 'ML', 'Community'],
    useCase: 'Data science competitions, learning from community, datasets',
    skillRequired: 'Data science basics',
    helpDescription: 'Participate in data science competitions, access datasets, and learn from the global DS community'
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    description: 'Free Jupyter notebook environment with GPU support',
    category: 'Data & Analytics',
    icon: '🔗',
    link: 'https://colab.research.google.com',
    tags: ['Python', 'ML', 'Free', 'GPU', 'Jupyter'],
    useCase: 'Machine learning experimentation, data analysis, research',
    skillRequired: 'Python basics',
    helpDescription: 'Run Python code in the cloud with free GPU access, perfect for machine learning and data analysis'
  },

  // Productivity & Automation
  {
    id: 'notion',
    name: 'Notion',
    description: 'All-in-one workspace for notes, docs, and project management',
    category: 'Productivity',
    icon: '📝',
    link: 'https://notion.so',
    tags: ['Notes', 'Workspace', 'Organization', 'Collaboration'],
    useCase: 'Note-taking, project management, knowledge base',
    helpDescription: 'Organize your entire academic and professional life in one flexible, powerful workspace'
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    description: 'Powerful knowledge base that works on local Markdown files',
    category: 'Productivity',
    icon: '🔮',
    link: 'https://obsidian.md',
    tags: ['Notes', 'Knowledge Management', 'Markdown', 'Local'],
    useCase: 'Research notes, knowledge graphs, academic writing',
    helpDescription: 'Create interconnected notes and visualize knowledge relationships for better learning and research'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Automation platform connecting apps and services',
    category: 'Productivity',
    icon: '⚡',
    link: 'https://zapier.com',
    tags: ['Automation', 'Integration', 'Workflow', 'No-code'],
    useCase: 'Workflow automation, app integration, repetitive task elimination',
    helpDescription: 'Automate repetitive tasks by connecting different apps and services without coding'
  },
  {
    id: 'grammarly',
    name: 'Grammarly',
    description: 'AI-powered writing assistant for grammar and style',
    category: 'Productivity',
    icon: '✍️',
    link: 'https://grammarly.com',
    tags: ['Writing', 'Grammar', 'AI', 'Proofreading'],
    useCase: 'Writing improvement, grammar checking, style enhancement',
    helpDescription: 'Improve your writing with AI-powered grammar, style, and tone suggestions for any document'
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Team communication and collaboration platform',
    category: 'Productivity',
    icon: '💬',
    link: 'https://slack.com',
    tags: ['Communication', 'Team', 'Collaboration', 'Channels'],
    useCase: 'Team communication, project coordination, file sharing',
    helpDescription: 'Organize team communication in channels, share files, and integrate with other work tools'
  },
  {
    id: 'discord',
    name: 'Discord',
    description: 'Voice, video, and text communication for communities',
    category: 'Productivity',
    icon: '🎮',
    link: 'https://discord.com',
    tags: ['Communication', 'Community', 'Voice Chat', 'Screen Sharing'],
    useCase: 'Study groups, community building, voice communication',
    helpDescription: 'Create study groups, join learning communities, and collaborate with voice and video chat'
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Kanban-style project management and organization tool',
    category: 'Productivity',
    icon: '📋',
    link: 'https://trello.com',
    tags: ['Project Management', 'Kanban', 'Organization', 'Visual'],
    useCase: 'Project tracking, task organization, team collaboration',
    helpDescription: 'Organize projects visually using boards, lists, and cards for clear task management'
  },
  {
    id: 'asana',
    name: 'Asana',
    description: 'Work management platform for teams and projects',
    category: 'Productivity',
    icon: '✅',
    link: 'https://asana.com',
    tags: ['Project Management', 'Teams', 'Tasks', 'Timeline'],
    useCase: 'Project planning, task assignment, progress tracking',
    helpDescription: 'Manage projects and tasks with timeline views, team collaboration, and progress tracking'
  },

  // Cloud & Infrastructure
  {
    id: 'aws',
    name: 'Amazon Web Services',
    description: 'Comprehensive cloud computing platform and services',
    category: 'Cloud',
    icon: '☁️',
    link: 'https://aws.amazon.com',
    tags: ['Cloud', 'Infrastructure', 'Scalable', 'Enterprise'],
    useCase: 'Cloud hosting, databases, serverless computing',
    skillRequired: 'Basic cloud concepts',
    helpDescription: 'Learn cloud computing with the world\'s most comprehensive cloud platform and services'
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud Platform',
    description: 'Google\'s suite of cloud computing services',
    category: 'Cloud',
    icon: '🌤️',
    link: 'https://cloud.google.com',
    tags: ['Cloud', 'Google', 'Services', 'AI/ML'],
    useCase: 'Cloud computing, AI/ML services, data analytics',
    skillRequired: 'Basic cloud knowledge',
    helpDescription: 'Access Google\'s infrastructure and AI services for building and scaling applications'
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    description: 'Microsoft\'s cloud computing platform and services',
    category: 'Cloud',
    icon: '🔵',
    link: 'https://azure.microsoft.com',
    tags: ['Cloud', 'Microsoft', 'Enterprise', 'Hybrid'],
    useCase: 'Enterprise cloud solutions, hybrid computing, DevOps',
    skillRequired: 'Cloud fundamentals',
    helpDescription: 'Microsoft\'s cloud platform offering integrated services for computing, analytics, and networking'
  },
  {
    id: 'firebase',
    name: 'Firebase',
    description: 'Google\'s mobile and web app development platform',
    category: 'Cloud',
    icon: '🔥',
    link: 'https://firebase.google.com',
    tags: ['Backend', 'Mobile', 'Real-time', 'NoSQL'],
    useCase: 'Backend services, real-time databases, authentication',
    skillRequired: 'Basic web/mobile development',
    helpDescription: 'Build web and mobile apps quickly with backend services, real-time database, and authentication'
  },
  {
    id: 'supabase',
    name: 'Supabase',
    description: 'Open-source Firebase alternative with PostgreSQL',
    category: 'Cloud',
    icon: '⚡',
    link: 'https://supabase.com',
    tags: ['Backend', 'PostgreSQL', 'Open Source', 'Real-time'],
    useCase: 'Backend as a service, PostgreSQL database, authentication',
    skillRequired: 'Basic database concepts',
    helpDescription: 'Open-source backend platform with PostgreSQL database, authentication, and real-time subscriptions'
  },

  // AI Learning Resources
  {
    id: 'theres-an-ai-for-that',
    name: 'There\'s An AI For That',
    description: 'Comprehensive database of AI tools and applications',
    category: 'AI Resources',
    icon: '🤖',
    link: 'https://theresanaiforthat.com',
    tags: ['AI Discovery', 'Tools', 'Database', 'Categories'],
    useCase: 'Discovering AI tools for specific tasks and workflows',
    helpDescription: 'Find the perfect AI tool for any task with this comprehensive, searchable database'
  },
  {
    id: 'ai-tools-directory',
    name: 'AI Tools Directory',
    description: 'Curated collection of the best AI tools and resources',
    category: 'AI Resources',  
    icon: '📁',
    link: 'https://aitoolsdirectory.com',
    tags: ['AI Tools', 'Directory', 'Curated', 'Reviews'],
    useCase: 'Finding and comparing AI tools with reviews and ratings',
    helpDescription: 'Discover, compare, and choose the best AI tools with detailed reviews and user ratings'
  },
  {
    id: 'awesome-ai-tools',
    name: 'Awesome AI Tools (GitHub)',
    description: 'Open-source curated list of AI tools and resources',
    category: 'AI Resources',
    icon: '⭐',
    link: 'https://github.com/mahseema/awesome-ai-tools',
    tags: ['GitHub', 'Open Source', 'Curated', 'Community'],
    useCase: 'Finding open-source AI tools and learning resources',
    helpDescription: 'Community-maintained list of AI tools, tutorials, and resources on GitHub'
  },
  {
    id: 'paperswithcode',
    name: 'Papers With Code',
    description: 'Machine Learning papers with code implementations',
    category: 'AI Resources',
    icon: '📄',
    link: 'https://paperswithcode.com',
    tags: ['Research', 'ML Papers', 'Code', 'Academic'],
    useCase: 'Learning from cutting-edge ML research with implementations',
    skillRequired: 'ML fundamentals, Python',
    helpDescription: 'Stay updated with latest ML research and learn from code implementations of academic papers'
  },
  {
    id: 'fast-ai',
    name: 'Fast.ai',
    description: 'Practical deep learning course and community',
    category: 'AI Resources',
    icon: '🚀',
    link: 'https://fast.ai',
    tags: ['Deep Learning', 'Practical', 'Course', 'Community'],
    useCase: 'Learning practical deep learning and AI applications',
    skillRequired: 'Basic Python, high school math',
    helpDescription: 'Learn practical deep learning through hands-on coding and real-world applications'
  }
];

export const getToolsByCategory = (category: string) => {
  return techTools.filter(tool => tool.category === category);
};

export const getAllCategories = () => {
  return Array.from(new Set(techTools.map(tool => tool.category)));
};
