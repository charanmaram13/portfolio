export interface Project {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  status: 'Completed' | 'In Progress' | 'Prototype' | 'Hackathon Project';
  githubUrl?: string;
  liveUrl?: string;
  modelOrIntegration?: string;
  accentColor: string;
  category: 'AI / Machine Learning' | 'Web Applications' | 'Environmental AI' | 'FinTech';
}

export interface Hackathon {
  id: string;
  title: string;
  project: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  highlight?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  collaboration?: string;
  period: string;
  score?: string;
  location: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: 'Core Mastery' | 'Advanced' | 'Intermediate' | 'Active Focus';
    isHighlight?: boolean;
    description: string;
    iconName?: string;
  }[];
}

export const PORTFOLIO_DATA = {
  brand: {
    name: "CHARAN.AI",
    owner: "Charan Maram",
    tagline: "I Don't Just Write Code. I Build Possibilities.",
    roles: [
      "Creative Innovator",
      "Full Stack Developer",
      "AI Enthusiast",
      "Future Entrepreneur"
    ],
    personality: [
      "Curious learner",
      "Creative thinker",
      "Problem solver",
      "Driven to build impactful products & scalable startups"
    ],
    goals: [
      "Software Developer Opportunities",
      "AI/ML Research & Engineering Opportunities",
      "Startup Collaborations & Tech Networking"
    ],
    location: "Hyderabad, Telangana, India",
    hometown: "Vinukonda, Andhra Pradesh, India",
    email: "charanmaram1311@gmail.com",
    resumeUrl: "/resume/Charan_Maram_Resume.pdf",
    socials: {
      github: "https://github.com/charanmaram13",
      linkedin: "https://www.linkedin.com/in/charan-maram/",
      leetcode: "https://leetcode.com/u/aDIu5IwPzC/",
      email: "mailto:charanmaram1311@gmail.com"
    }
  },

  nova: {
    name: "NOVA",
    role: "Digital Representative & AI Assistant to Charan Maram",
    voice: "Futuristic Cybernetic Voice",
    introSpeech: "Hey there! Welcome to CHARAN.AI. I'm NOVA, Charan's AI assistant. Let me introduce you to Charan Maram — a creative innovator, developer and AI enthusiast currently pursuing B.Tech in Computer Science and Engineering with a specialization in AI and Machine Learning. He's passionate about artificial intelligence, solving real-world problems and transforming creative ideas into technology-driven products. Want to explore what he's building? Let's get started!",
    quickQuestions: [
      "Who is Charan Maram?",
      "Tell me about his AI projects",
      "What are his strongest skills?",
      "Tell me about his education",
      "How can I contact Charan?"
    ]
  },

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (AI & ML)",
      institution: "NIAT Hyderabad",
      collaboration: "In collaboration with Chaitanya (Deemed to be University)",
      period: "2024 – 2028",
      location: "Hyderabad, Telangana",
      details: [
        "Specializing in Artificial Intelligence and Machine Learning",
        "Deep focus on DSA, Advanced Problem Solving, Machine Learning models and Full Stack Engineering"
      ]
    },
    {
      degree: "Intermediate Education (Class 11 & 12)",
      institution: "Narayana Junior College",
      period: "2022 – 2024",
      score: "958 / 1000",
      location: "Vijayawada, Andhra Pradesh",
      details: [
        "Scored 958/1000 with exceptional performance in Mathematics, Physics and Chemistry",
        "Rigorous analytical grounding and competitive entrance preparation"
      ]
    },
    {
      degree: "Secondary School Education (Class 10)",
      institution: "Narayana Group of Schools",
      period: "2021 – 2022",
      score: "548 / 600",
      location: "Guntur, Andhra Pradesh",
      details: [
        "Scored 548/600 with outstanding academic distinction across STEM subjects"
      ]
    }
  ] as EducationItem[],

  skills: [
    {
      category: "Programming Languages",
      description: "Core languages for systems, algorithms, AI & full-stack development",
      skills: [
        {
          name: "C++",
          level: "Core Mastery",
          isHighlight: true,
          description: "Primary language for Data Structures, Algorithms & Competitive Programming. Deep expertise in STL, memory, and high-performance logic."
        },
        {
          name: "Python",
          level: "Core Mastery",
          isHighlight: true,
          description: "Primary language for AI, Machine Learning, data processing, backend automation, and Gemini/Gemma model workflows."
        },
        {
          name: "JavaScript",
          level: "Advanced",
          isHighlight: false,
          description: "Modern ES6+, asynchronous scripting, full-stack application development, and interactive web architecture."
        },
        {
          name: "C",
          level: "Intermediate",
          isHighlight: false,
          description: "Foundational systems programming, memory architectures, pointers, and low-level computational principles."
        }
      ]
    },
    {
      category: "Frontend Development",
      description: "Futuristic, reactive user interfaces and modern responsive design systems",
      skills: [
        {
          name: "React.js",
          level: "Advanced",
          isHighlight: true,
          description: "Component architecture, hooks, state management, SPA design, and reactive cyber-interfaces."
        },
        {
          name: "HTML5 & Modern CSS",
          level: "Advanced",
          isHighlight: false,
          description: "Semantic web architecture, glassmorphism, responsive grid/flexbox layouts, and futuristic styling."
        }
      ]
    },
    {
      category: "Backend & Systems",
      description: "Scalable server architectures, RESTful routing, and event-driven backends",
      skills: [
        {
          name: "Node.js",
          level: "Advanced",
          isHighlight: true,
          description: "Asynchronous runtime, non-blocking I/O architectures, microservices, and server-side logic."
        },
        {
          name: "Express.js",
          level: "Advanced",
          isHighlight: false,
          description: "RESTful API engineering, middleware pipelines, authentication, and secure request validation."
        }
      ]
    },
    {
      category: "Databases & Storage",
      description: "Structured relational models and scalable NoSQL schema design",
      skills: [
        {
          name: "SQL",
          level: "Advanced",
          isHighlight: false,
          description: "Relational modeling, complex joins, data integrity, normalization, and ACID compliant query optimization."
        },
        {
          name: "MongoDB",
          level: "Advanced",
          isHighlight: false,
          description: "Document-oriented database design, aggregation pipelines, schema validation, and flexible indexing."
        }
      ]
    },
    {
      category: "Engineering Tools & Workflows",
      description: "Developer tooling, version control, and API ecosystems",
      skills: [
        {
          name: "Git & GitHub",
          level: "Advanced",
          isHighlight: true,
          description: "Distributed version control, collaborative workflows, CI branching, and open-source hygiene."
        },
        {
          name: "REST APIs",
          level: "Advanced",
          isHighlight: false,
          description: "Contract-first API design, JSON payloads, external web-service integrations, and rate limiting."
        }
      ]
    },
    {
      category: "Active Focus & Specialized Interests",
      description: "Cutting-edge domains currently being explored and deepened",
      skills: [
        {
          name: "Machine Learning",
          level: "Active Focus",
          isHighlight: true,
          description: "Supervised and unsupervised learning, mathematical foundations, model evaluation and deployment."
        },
        {
          name: "Deep Learning",
          level: "Active Focus",
          isHighlight: true,
          description: "Neural network architectures, tensor operations, computer vision, and foundation model fine-tuning."
        },
        {
          name: "Competitive Programming",
          level: "Active Focus",
          isHighlight: true,
          description: "Advanced algorithms, LeetCode problem solving, complexity optimization, and mathematical challenges."
        },
        {
          name: "Data Structures & Algorithms",
          level: "Active Focus",
          isHighlight: true,
          description: "Trees, graphs, dynamic programming, heaps, and algorithmic efficiency in C++."
        }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "concept-quiz-ai",
      title: "ConceptQuiz AI",
      tagline: "AI-Powered Adaptive Quiz Generation Platform powered by Gemma 4",
      category: "AI / Machine Learning",
      status: "In Progress",
      problem: "Traditional education platforms deliver static, one-size-fits-all quizzes that fail to evaluate conceptual understanding or adapt to an individual learner's weaknesses in real time.",
      solution: "Engineered an intelligent quiz engine leveraging Google's Gemma 4 model that generates conceptual, high-order reasoning questions on the fly and dynamically adjusts challenge based on response patterns.",
      features: [
        "Gemma 4 powered concept-based question generation",
        "Adaptive real-time difficulty adjustment engine",
        "In-depth concept explanation and diagnostic breakdown",
        "Interactive analytics on learner misconceptions and topic mastery"
      ],
      technologies: ["Google Gemma 4", "Python", "React.js", "Node.js", "REST APIs"],
      modelOrIntegration: "Google Gemma 4 Model Integration",
      githubUrl: "https://github.com/charanmaram13/conceptquiz-ai",
      liveUrl: "https://conceptquiz-ai.vercel.app",
      accentColor: "#00f0ff"
    },
    {
      id: "digital-wellbeing-analyzer",
      title: "Digital Wellbeing Analyzer",
      tagline: "AI-Based Screen-Time Pattern Analyzer & Habit Risk Detector",
      category: "AI / Machine Learning",
      status: "Prototype",
      problem: "Modern digital overload causes unnoticed productivity losses, high context-switching fatigue, and behavioral burnout due to passive app consumption.",
      solution: "Created an intelligent analytics platform that ingests daily and weekly digital usage logs, extracts fine-grained app categories, identifies unhealthy behavioral loops, and calculates burn-out risk indicators.",
      features: [
        "Comprehensive daily and weekly screen-time telemetry",
        "Granular app and category usage pattern distribution",
        "AI habit risk classification and contextual fatigue warnings",
        "Personalized actionable digital health recommendations"
      ],
      technologies: ["Python", "Machine Learning", "React.js", "Chart.js / Data Viz", "REST APIs"],
      modelOrIntegration: "Behavioral Habit Classifier & Risk Engine",
      githubUrl: "https://github.com/charanmaram13/digital-wellbeing-analyzer",
      liveUrl: "https://digital-wellbeing-analyzer.vercel.app",
      accentColor: "#0070f3"
    },
    {
      id: "aquamind",
      title: "AquaMind",
      tagline: "Rural Water Body Monitoring using Satellite Imagery & Sentinel API",
      category: "Environmental AI",
      status: "Hackathon Project",
      problem: "Rural water bodies, lakes, and vital reservoirs in agricultural regions experience rapid desiccation, contamination, or illegal encroachment without timely alerts reaching local administrators.",
      solution: "Formulated AquaMind to automate continuous water body health surveillance by processing multispectral Sentinel satellite imagery, computing NDWI (Normalized Difference Water Index), and monitoring reservoir fluctuations.",
      features: [
        "Multispectral satellite imagery acquisition via Sentinel API",
        "Automated water surface area extraction & NDWI calculation",
        "Temporal health tracking and seasonal depletion alerts",
        "Rural environmental analytics dashboard for community impact"
      ],
      technologies: ["Sentinel API", "Python", "Satellite Imagery Processing", "React.js", "Node.js"],
      modelOrIntegration: "Copernicus Sentinel Satellite Integration & NDWI Pipeline",
      accentColor: "#00f59b"
    },
    {
      id: "vibhav-fashions",
      title: "Vibhav Fashions",
      tagline: "Full-Stack Fashion E-Commerce Platform for Men & Kids",
      category: "Web Applications",
      status: "Prototype",
      problem: "Local specialized fashion retail brands require responsive, modern digital storefronts with seamless inventory visibility, cart management, and fluid customer buying journeys.",
      solution: "Architected a full-stack e-commerce web platform engineered with React and MongoDB, featuring high-speed product catalog browsing, categorized collections for men and kids, and cart checkout architecture.",
      features: [
        "Dynamic product catalog with filtering, sorting, and image galleries",
        "Curated collections for men's fashion and kids' apparel",
        "Reactive cart state management and checkout workflow",
        "Robust MongoDB data layer for inventory and order management"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      modelOrIntegration: "Full-Stack MERN Architecture",
      githubUrl: "https://github.com/charanmaram13/vibhav-fashions",
      liveUrl: "https://vaibhav-woad.vercel.app",
      accentColor: "#ff007a"
    },
    {
      id: "rupee-radar",
      title: "Rupee Radar",
      tagline: "AI-Powered Personal Finance & Transaction Intelligence System",
      category: "FinTech",
      status: "In Progress",
      problem: "Individuals face difficulty tracking fragmented expenditures across UPI, bank statements, recurring EMIs, and SIP investments, making holistic wealth planning stressful.",
      solution: "Engineered Rupee Radar, an intelligent financial cockpit that provides automated expense classification, monthly budget enforcement, EMI tracking, SIP portfolio monitoring, and bank statement transaction ingestion.",
      features: [
        "Smart expense categorization and monthly budget alerts",
        "Dedicated EMI calendar and upcoming payment alerts",
        "SIP and recurring mutual fund investment performance tracking",
        "Bank statement parser for automated transaction extraction and analysis"
      ],
      technologies: ["Node.js", "Express.js", "React.js", "SQL", "Document Parsing", "Tailwind CSS"],
      modelOrIntegration: "Automated Statement Parser & Financial Forecasting Engine",
      accentColor: "#ffd700"
    },
    {
      id: "sls-jewellers",
      title: "SLS Jewellers",
      tagline: "Full-stack jewellery e-commerce platform with product browsing, shopping cart, and WhatsApp-based product sharing for customers.",
      category: "Web Applications",
      status: "Completed",
      problem: "Traditional jewellery retail stores need an accessible, modern digital storefront where customers can browse high-value designs, manage carts, and initiate real-time product inquiries directly with the store.",
      solution: "Engineered a full-stack jewellery e-commerce platform featuring high-resolution product showcases, categorized collections, intuitive cart workflows, and direct WhatsApp sharing integration for instant customer inquiries.",
      features: [
        "Full-stack jewellery product catalogue with category filtering",
        "Interactive shopping cart and order management workflow",
        "Direct WhatsApp product sharing for personalized inquiries",
        "Responsive customer shopping experience across mobile and desktop"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      modelOrIntegration: "Full-Stack E-Commerce & WhatsApp Integration",
      githubUrl: "https://github.com/charanmaram13/SLSJEWELLERS",
      liveUrl: "https://slsjewellers.vercel.app",
      accentColor: "#eab308"
    }
  ] as Project[],

  hackathons: [
    {
      id: "build-for-telangana",
      title: "Build for Telangana Hackathon",
      project: "AquaMind — Rural Water Body Monitoring",
      role: "Lead Developer & Concept Architect",
      period: "2025 – 2026",
      description: "Engineered an AI & satellite-powered environmental platform to address rural water scarcity and track reservoir health across Telangana state using Sentinel multispectral data.",
      tags: ["Sentinel API", "Satellite Data", "Environmental AI", "Python", "Full Stack"],
      highlight: "Tackled critical regional ecological challenge with real-world satellite integration"
    },
    {
      id: "srujana-2026",
      title: "Srujana 2026",
      project: "Rupee Radar — AI Personal Finance",
      role: "Full-Stack & Systems Developer",
      period: "2026",
      description: "Presented an innovative fintech platform enabling Indian consumers to track bank statements, manage EMIs, and forecast SIP wealth goals with automated document parsing.",
      tags: ["FinTech", "Document Intelligence", "Full Stack", "Data Analytics"],
      highlight: "Highlighted smart consumer financial resilience and automated statement analytics"
    },
    {
      id: "hack-with-hyderabad",
      title: "Hack With Hyderabad 3.0",
      project: "Innovative Software Engineering Track",
      role: "Core Developer",
      period: "2025",
      description: "Collaborated in an intensive hackathon environment in Hyderabad, conceptualizing and rapid-prototyping high-impact web and AI-driven solutions.",
      tags: ["Rapid Prototyping", "Full Stack", "AI Integration", "Collaborative Dev"],
      highlight: "Fast-paced team collaboration, rapid development, and architecture validation"
    }
  ] as Hackathon[],

  interests: [
    {
      title: "Artificial Intelligence",
      icon: "Cpu",
      description: "Passionate about autonomous agents, neural architectures, and utilizing AI to amplify human productivity and scientific discovery."
    },
    {
      title: "Generative AI",
      icon: "Sparkles",
      description: "Experimenting with LLMs, diffusion systems, prompt engineering, and embedding generative capabilities into practical applications."
    },
    {
      title: "Startups & Entrepreneurship",
      icon: "Rocket",
      description: "Obsessed with creating early-stage ventures from first principles, finding product-market fit, and designing scalable tech business models."
    },
    {
      title: "Business & Product Innovation",
      icon: "TrendingUp",
      description: "Understanding user psychology, market dynamics, and operational efficiency to convert raw technology into products people love."
    },
    {
      title: "Creative Problem-Solving",
      icon: "Lightbulb",
      description: "Breaking down complex ambiguities into clean, modular, and elegant engineering architectures."
    },
    {
      title: "Building Real-World Impact",
      icon: "Globe",
      description: "Committed to technology that addresses genuine human needs — from rural ecology (AquaMind) to accessible education (ConceptQuiz AI)."
    }
  ],

  codingProfiles: {
    github: {
      username: "charanmaram13",
      url: "https://github.com/charanmaram13",
      highlights: "Active repositories, full-stack architectures & open-source exploration"
    },
    linkedin: {
      username: "charan-maram",
      url: "https://www.linkedin.com/in/charan-maram/",
      highlights: "Professional network, engineering updates & student tech leadership"
    },
    leetcode: {
      username: "aDIu5IwPzC",
      url: "https://leetcode.com/u/aDIu5IwPzC/",
      highlights: "Algorithmic problem solving, Data Structures & C++ competitive programming"
    }
  }
};

