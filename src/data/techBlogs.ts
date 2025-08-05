
export interface TechTool {
  id: string;
  name: string;
  description: string;
  category: string;
  launchYear: number;
  keyFeatures: string[];
  useCase: string;
  link: string;
  tags: string[];
  isPaid: boolean;
  rating: number;
}

export const techTools: TechTool[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    description: "OpenAI's latest multimodal AI model with enhanced reasoning capabilities",
    category: "AI Assistant",
    launchYear: 2024,
    keyFeatures: ["Multimodal input/output", "Advanced reasoning", "Code generation", "Image analysis"],
    useCase: "Content creation, coding assistance, research, and complex problem solving",
    link: "https://openai.com/gpt-4",
    tags: ["AI", "Text", "Coding", "Multimodal"],
    isPaid: true,
    rating: 4.8
  },
  {
    id: "claude-3",
    name: "Claude 3",
    description: "Anthropic's constitutional AI with strong reasoning and safety features",
    category: "AI Assistant",
    launchYear: 2024,
    keyFeatures: ["Constitutional AI", "Long context window", "Code analysis", "Document processing"],
    useCase: "Research assistance, content analysis, programming help, and document review",
    link: "https://claude.ai",
    tags: ["AI", "Text", "Research", "Safety"],
    isPaid: true,
    rating: 4.7
  },
  {
    id: "sora",
    name: "Sora",
    description: "OpenAI's text-to-video AI model creating realistic video content",
    category: "Video Generation",
    launchYear: 2024,
    keyFeatures: ["Text-to-video", "High quality output", "Multiple styles", "Long-form videos"],
    useCase: "Video content creation, marketing materials, educational content, and storytelling",
    link: "https://openai.com/sora",
    tags: ["AI", "Video", "Creative", "Content"],
    isPaid: true,
    rating: 4.9
  },
  {
    id: "runway-ml",
    name: "Runway ML",
    description: "AI-powered creative toolkit for video editing and generation",
    category: "Creative AI",
    launchYear: 2023,
    keyFeatures: ["Video editing", "AI effects", "Green screen", "Motion tracking"],
    useCase: "Video production, content creation, film making, and creative projects",
    link: "https://runwayml.com",
    tags: ["AI", "Video", "Creative", "Editing"],
    isPaid: true,
    rating: 4.6
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    description: "AI-powered search engine with real-time information and citations",
    category: "Search & Research",
    launchYear: 2024,
    keyFeatures: ["Real-time search", "Source citations", "Follow-up questions", "Multiple sources"],
    useCase: "Research, fact-checking, current events, and academic work",
    link: "https://perplexity.ai",
    tags: ["AI", "Search", "Research", "Information"],
    isPaid: false,
    rating: 4.5
  },
  {
    id: "galileo-ai",
    name: "Galileo AI",
    description: "AI-powered UI/UX design tool for creating interfaces instantly",
    category: "Design",
    launchYear: 2024,
    keyFeatures: ["UI generation", "Design systems", "Responsive layouts", "Component libraries"],
    useCase: "UI/UX design, prototyping, design systems, and frontend development",
    link: "https://usegalileo.ai",
    tags: ["AI", "Design", "UI", "UX"],
    isPaid: true,
    rating: 4.4
  },
  {
    id: "midjourney-v6",
    name: "Midjourney V6",
    description: "Latest version of the popular AI image generation platform",
    category: "Image Generation",
    launchYear: 2024,
    keyFeatures: ["Photorealistic images", "Style consistency", "Text in images", "Advanced prompting"],
    useCase: "Digital art, marketing visuals, concept art, and creative projects",
    link: "https://midjourney.com",
    tags: ["AI", "Image", "Art", "Creative"],
    isPaid: true,
    rating: 4.8
  },
  {
    id: "cursor-ai",
    name: "Cursor AI",
    description: "AI-powered code editor built for pair programming with AI",
    category: "Development",
    launchYear: 2024,
    keyFeatures: ["AI code completion", "Code explanation", "Bug fixes", "Refactoring"],
    useCase: "Software development, code review, learning to code, and debugging",
    link: "https://cursor.sh",
    tags: ["AI", "Coding", "Development", "IDE"],
    isPaid: true,
    rating: 4.7
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    description: "AI voice synthesis platform for realistic voice generation",
    category: "Audio Generation",
    launchYear: 2023,
    keyFeatures: ["Voice cloning", "Multiple languages", "Emotion control", "Real-time synthesis"],
    useCase: "Voiceovers, podcasts, audiobooks, and accessibility applications",
    link: "https://elevenlabs.io",
    tags: ["AI", "Audio", "Voice", "Speech"],
    isPaid: true,
    rating: 4.6
  },
  {
    id: "replit-agent",
    name: "Replit Agent",
    description: "AI coding agent that can build complete applications",
    category: "Development",
    launchYear: 2024,
    keyFeatures: ["Full-stack development", "Database setup", "Deployment", "Code generation"],
    useCase: "Rapid prototyping, learning programming, and building MVPs",
    link: "https://replit.com/agent",
    tags: ["AI", "Coding", "Development", "Full-stack"],
    isPaid: true,
    rating: 4.5
  },
  {
    id: "github-copilot-x",
    name: "GitHub Copilot X",
    description: "Enhanced AI pair programmer with chat and terminal integration",
    category: "Development",
    launchYear: 2024,
    keyFeatures: ["Code suggestions", "Chat interface", "Pull request summaries", "Terminal commands"],
    useCase: "Software development, code documentation, and development workflow optimization",
    link: "https://github.com/features/copilot",
    tags: ["AI", "Coding", "GitHub", "Development"],
    isPaid: true,
    rating: 4.6
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    description: "AI writing assistant integrated into Notion workspace",
    category: "Productivity",
    launchYear: 2023,
    keyFeatures: ["Content generation", "Summarization", "Translation", "Task automation"],
    useCase: "Note-taking, content creation, project management, and team collaboration",
    link: "https://notion.so/product/ai",
    tags: ["AI", "Productivity", "Writing", "Workspace"],
    isPaid: true,
    rating: 4.3
  },
  {
    id: "adobe-firefly",
    name: "Adobe Firefly",
    description: "Adobe's generative AI for creative workflows",
    category: "Creative AI",
    launchYear: 2023,
    keyFeatures: ["Text to image", "Generative fill", "Text effects", "Vector generation"],
    useCase: "Graphic design, photo editing, digital art, and creative projects",
    link: "https://firefly.adobe.com",
    tags: ["AI", "Design", "Creative", "Adobe"],
    isPaid: true,
    rating: 4.4
  },
  {
    id: "stable-diffusion-xl",
    name: "Stable Diffusion XL",
    description: "Open-source AI image generation model with enhanced quality",
    category: "Image Generation",
    launchYear: 2023,
    keyFeatures: ["Open source", "High resolution", "Fine-tuning", "Local deployment"],
    useCase: "AI art generation, research, custom model training, and creative projects",
    link: "https://stability.ai/stable-diffusion",
    tags: ["AI", "Image", "Open Source", "Art"],
    isPaid: false,
    rating: 4.5
  },
  {
    id: "chatgpt-plugins",
    name: "ChatGPT Plugins",
    description: "Extended functionality for ChatGPT with third-party integrations",
    category: "AI Assistant",
    launchYear: 2023,
    keyFeatures: ["Web browsing", "Code execution", "API integrations", "Real-time data"],
    useCase: "Enhanced AI assistance, real-time information, and specialized tasks",
    link: "https://openai.com/blog/chatgpt-plugins",
    tags: ["AI", "Plugins", "Integration", "ChatGPT"],
    isPaid: true,
    rating: 4.4
  },
  {
    id: "anthropic-claude-instant",
    name: "Claude Instant",
    description: "Faster, more affordable version of Claude for quick tasks",
    category: "AI Assistant",
    launchYear: 2023,
    keyFeatures: ["Fast responses", "Cost-effective", "Good reasoning", "API access"],
    useCase: "Quick questions, content assistance, and high-volume applications",
    link: "https://console.anthropic.com",
    tags: ["AI", "Fast", "Affordable", "API"],
    isPaid: true,
    rating: 4.2
  },
  {
    id: "hugging-face-spaces",
    name: "Hugging Face Spaces",
    description: "Platform for sharing and deploying ML demos and applications",
    category: "ML Platform",
    launchYear: 2023,
    keyFeatures: ["Model hosting", "Demo creation", "Community sharing", "Easy deployment"],
    useCase: "ML model demos, research sharing, and AI application prototyping",
    link: "https://huggingface.co/spaces",
    tags: ["ML", "Platform", "Community", "Deployment"],
    isPaid: false,
    rating: 4.6
  },
  {
    id: "replika-ai",
    name: "Replika AI",
    description: "AI companion for meaningful conversations and personal growth",
    category: "AI Companion",
    launchYear: 2023,
    keyFeatures: ["Personalized conversations", "Emotional support", "Learning companion", "Daily check-ins"],
    useCase: "Mental health support, companionship, and personal development",
    link: "https://replika.ai",
    tags: ["AI", "Companion", "Mental Health", "Personal"],
    isPaid: true,
    rating: 4.1
  },
  {
    id: "jasper-ai",
    name: "Jasper AI",
    description: "AI writing assistant for marketing and business content",
    category: "Content Creation",
    launchYear: 2023,
    keyFeatures: ["Marketing copy", "Brand voice", "Templates", "Team collaboration"],
    useCase: "Marketing content, blog writing, social media, and business communications",
    link: "https://jasper.ai",
    tags: ["AI", "Marketing", "Writing", "Business"],
    isPaid: true,
    rating: 4.3
  },
  {
    id: "copy-ai",
    name: "Copy.ai",
    description: "AI-powered copywriting tool for marketing and sales",
    category: "Content Creation",
    launchYear: 2023,
    keyFeatures: ["Sales copy", "Email templates", "Social media posts", "Product descriptions"],
    useCase: "Digital marketing, e-commerce, sales outreach, and content marketing",
    link: "https://copy.ai",
    tags: ["AI", "Copywriting", "Marketing", "Sales"],
    isPaid: true,
    rating: 4.2
  }
];

export const blogPosts = [
  {
    id: "ai-job-market-2024",
    title: "How AI is Reshaping the Job Market in 2024",
    excerpt: "Analysis of which jobs are being replaced by AI and which new opportunities are emerging",
    content: "The AI revolution is not just coming—it's here. As we navigate through 2024, the impact of artificial intelligence on the job market has become more pronounced than ever...",
    author: "Tech Insights Team",
    publishDate: "2024-12-15",
    tags: ["AI", "Jobs", "Future", "Analysis"],
    readTime: "8 min read"
  },
  {
    id: "government-jobs-ai-era",
    title: "Government Jobs in the AI Era: What's Changing?",
    excerpt: "How AI is transforming government recruitment and what skills candidates need",
    content: "Government sector jobs have traditionally been considered stable and secure. However, the advent of AI is bringing significant changes...",
    author: "Career Guidance Team",
    publishDate: "2024-12-10",
    tags: ["Government", "AI", "Jobs", "Skills"],
    readTime: "6 min read"
  },
  {
    id: "top-ai-tools-students",
    title: "Top 20 AI Tools Every Student Should Know in 2024",
    excerpt: "Essential AI tools for studying, research, and academic success",
    content: "As artificial intelligence becomes increasingly integrated into our daily lives, students who leverage these tools effectively...",
    author: "Education Tech Team",
    publishDate: "2024-12-05",
    tags: ["AI", "Education", "Students", "Tools"],
    readTime: "10 min read"
  }
];
