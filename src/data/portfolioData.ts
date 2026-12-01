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
  category: string;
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
    level: string;
    isHighlight?: boolean;
    description: string;
  }[];
}

export const PORTFOLIO_DATA = {
  brand: {
    name: "CHARAN MARAM",
    headline: "I build useful things with code.",
    subheadline: "Full Stack Developer · AI/ML Enthusiast · Creative Problem Solver",
    bio: "Computer Science student specializing in AI & Machine Learning with a deep passion for building reliable software, exploring generative models, and crafting products that solve genuine human problems.",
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

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (AI & ML)",
      institution: "NIAT Hyderabad",
      collaboration: "In collaboration with Chaitanya (Deemed to be University)",
      period: "2024 – 2028",
      location: "Hyderabad, Telangana",
      details: [
        "Specializing in Artificial Intelligence and Machine Learning",
        "Focused coursework on Data Structures & Algorithms, Machine Learning fundamentals, and Full Stack Engineering"
      ]
    },
    {
      degree: "Intermediate Education (Class 11 & 12)",
      institution: "Narayana Junior College",
      period: "2022 – 2024",
      score: "958 / 1000",
      location: "Vijayawada, Andhra Pradesh",
      details: [
        "Secured 958/1000 with distinction in Mathematics, Physics, and Chemistry",
        "Strong analytical foundations in problem solving and competitive entrance preparation"
      ]
    },
    {
      degree: "Secondary School Certificate (Class 10)",
      institution: "Narayana Group of Schools",
      period: "2021 – 2022",
      score: "548 / 600",
      location: "Guntur, Andhra Pradesh",
      details: [
        "Scored 548/600 with high academic honors across science and mathematics"
      ]
    }
  ] as EducationItem[],

  skills: [
    {
      category: "Programming Languages",
      description: "Core languages used daily for systems, algorithms, and application backends",
      skills: [
        {
          name: "C++",
          level: "Primary Strength",
          isHighlight: true,
          description: "Primary choice for Data Structures, Algorithms, and Competitive Programming. Deep practical grasp of the Standard Template Library (STL) and memory efficiency."
        },
        {
          name: "Python",
          level: "Primary Strength",
          isHighlight: true,
          description: "Used for Machine Learning workflows, data scripting, backend automation, and integrating foundational AI models."
        },
        {
          name: "JavaScript",
          level: "Proficient",
          isHighlight: false,
          description: "Modern ES6+ syntax, asynchronous programming, interactive browser interfaces, and Node.js runtimes."
        },
        {
          name: "C",
          level: "Working Knowledge",
          isHighlight: false,
          description: "Foundational understanding of pointers, system memory, and low-level computational structure."
        }
      ]
    },
    {
      category: "Frontend & Web",
      description: "Crafting responsive, clean interfaces with modern standards",
      skills: [
        {
          name: "React.js",
          level: "Proficient",
          isHighlight: true,
          description: "Functional component architecture, custom hooks, state management, and modern Single Page Application engineering."
        },
        {
          name: "HTML5 & CSS3 / Tailwind",
          level: "Proficient",
          isHighlight: false,
          description: "Semantic markup, utility-first styling with Tailwind CSS, responsive layouts, and accessible UI design."
        }
      ]
    },
    {
      category: "Backend & Systems",
      description: "Building scalable server endpoints and API integrations",
      skills: [
        {
          name: "Node.js",
          level: "Proficient",
          isHighlight: true,
          description: "Non-blocking event loop programming, REST services, and server-side business logic."
        },
        {
          name: "Express.js",
          level: "Proficient",
          isHighlight: false,
          description: "Routing architecture, middleware pipelines, error handling, and request validation."
        }
      ]
    },
    {
      category: "Databases & Storage",
      description: "Managing structured and unstructured application state",
      skills: [
        {
          name: "SQL",
          level: "Proficient",
          isHighlight: false,
          description: "Relational database schema modeling, queries, joins, and data normalization."
        },
        {
          name: "MongoDB",
          level: "Proficient",
          isHighlight: false,
          description: "Document storage, aggregation queries, and schema modeling with Mongoose."
        }
      ]
    },
    {
      category: "Tools & Focus Areas",
      description: "Development tools and active technical pursuits",
      skills: [
        {
          name: "Git & GitHub",
          level: "Proficient",
          isHighlight: true,
          description: "Version control, feature branching, pull requests, and collaborative code hygiene."
        },
        {
          name: "REST APIs",
          level: "Proficient",
          isHighlight: false,
          description: "Designing and consuming clean, predictable JSON-based HTTP application interfaces."
        },
        {
          name: "Machine Learning & Deep Learning",
          level: "Active Focus",
          isHighlight: true,
          description: "Studying supervised/unsupervised algorithms, neural networks, and model inference pipelines."
        },
        {
          name: "Competitive Programming & DSA",
          level: "Active Focus",
          isHighlight: true,
          description: "Daily problem-solving practice on LeetCode focusing on dynamic programming, trees, and graphs."
        }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "concept-quiz-ai",
      title: "ConceptQuiz AI",
      tagline: "Adaptive quiz generation platform powered by Google's Gemma model.",
      problem: "Traditional quizzes are often rigid and static, failing to identify whether a student genuinely grasps underlying concepts or has merely memorized answers.",
      solution: "Engineered an intelligent quiz engine that generates conceptual questions dynamically using Google's Gemma model, adapting real-time difficulty to match learner proficiency.",
      features: [
        "Concept-based question generation with Gemma integration",
        "Real-time difficulty adjustment based on student performance",
        "Clear conceptual breakdowns for incorrect choices",
        "Interactive analytics highlighting specific knowledge gaps"
      ],
      technologies: ["Google Gemma", "Python", "React.js", "Node.js", "REST APIs"],
      category: "AI / Machine Learning",
      status: "In Progress",
      githubUrl: "https://github.com/charanmaram13/conceptquiz-ai",
      liveUrl: "https://conceptquiz-ai.vercel.app"
    },
    {
      id: "digital-wellbeing-analyzer",
      title: "Digital Wellbeing Analyzer",
      tagline: "AI-based screen-time and habit pattern analyzer for healthier digital routines.",
      problem: "Screen-time fatigue and digital distraction frequently go unaddressed because users lack clear, category-aware insights into their daily device usage loops.",
      solution: "Created an analytics tool that processes daily and weekly digital usage logs, classifies app categories, and flags potential fatigue or burnout habits.",
      features: [
        "Daily and weekly screen-time breakdown and category visualization",
        "Habit pattern detection and context-switching fatigue indicators",
        "Personalized recommendations to encourage balanced focus",
        "Clean, interactive visualization dashboard"
      ],
      technologies: ["Python", "Machine Learning", "React.js", "Data Visualization", "REST APIs"],
      category: "AI / Machine Learning",
      status: "Prototype",
      githubUrl: "https://github.com/charanmaram13/digital-wellbeing-analyzer",
      liveUrl: "https://digital-wellbeing-analyzer.vercel.app"
    },
    {
      id: "aquamind",
      title: "AquaMind",
      tagline: "Rural water body monitoring using multispectral satellite imagery.",
      problem: "Village reservoirs and rural lakes can dry up or suffer undetected encroachment, while manual surveys are slow and infrequent across expansive geographies.",
      solution: "Conceptualized and built AquaMind to process satellite imagery via the Sentinel API, computing the Normalized Difference Water Index (NDWI) to track reservoir changes.",
      features: [
        "Multispectral satellite imagery retrieval via Sentinel API",
        "Automated surface water calculation using NDWI formulas",
        "Seasonal depletion tracking for rural environmental awareness",
        "Intuitive map dashboard built for regional monitoring"
      ],
      technologies: ["Sentinel API", "Python", "Satellite Data", "React.js", "Node.js"],
      category: "Environmental AI",
      status: "Hackathon Project"
    },
    {
      id: "vibhav-fashions",
      title: "Vibhav Fashions",
      tagline: "Full-stack apparel e-commerce platform with catalog browsing and checkout.",
      problem: "Regional apparel stores require a streamlined online storefront that allows customers to discover seasonal collections with fast search and simple checkout.",
      solution: "Built a full-stack e-commerce web application featuring high-resolution product showcases, categorized collections for men and kids, and persistent shopping cart states.",
      features: [
        "Responsive product catalog with filtering and category sorting",
        "Curated fashion collections for men and kids",
        "Shopping cart state management and checkout workflow",
        "MongoDB backend for product inventory and order handling"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      category: "Web Applications",
      status: "Prototype",
      githubUrl: "https://github.com/charanmaram13/vibhav-fashions",
      liveUrl: "https://vaibhav-woad.vercel.app"
    },
    {
      id: "rupee-radar",
      title: "Rupee Radar",
      tagline: "Personal finance and transaction intelligence system for Indian consumers.",
      problem: "Managing multiple UPI payments, credit commitments, EMI calendars, and monthly SIP contributions in separate apps makes personal budgeting unnecessarily complicated.",
      solution: "Developed Rupee Radar to aggregate financial tracking with automated expense classification, monthly budget boundaries, and statement transaction ingestion.",
      features: [
        "Automated expense categorization and monthly budget thresholds",
        "Dedicated EMI calendar with payment milestone reminders",
        "SIP investment monitoring and recurring expense alerts",
        "Statement parser to extract transactions and simplify bookkeeping"
      ],
      technologies: ["Node.js", "Express.js", "React.js", "SQL", "Document Parsing", "Tailwind CSS"],
      category: "FinTech",
      status: "In Progress",
      liveUrl: "https://rupeeradar.base44.app/"
    },
    {
      id: "sls-jewellers",
      title: "SLS Jewellers",
      tagline: "Full-stack jewellery e-commerce platform with product browsing, shopping cart, and WhatsApp-based product sharing for customers.",
      problem: "Jewellery retail requires a polished digital catalog where customers can inspect delicate designs, manage carts, and initiate immediate one-on-one inquiries directly with the boutique.",
      solution: "Engineered an end-to-end jewellery e-commerce web platform featuring categorized product showcases, dynamic cart workflows, and direct WhatsApp sharing integration for instant customer inquiries.",
      features: [
        "Curated jewellery product catalog with high-resolution imagery",
        "Interactive shopping cart and order management workflow",
        "Direct WhatsApp product sharing for personalized inquiries",
        "Mobile-first responsive design tailored for luxury shoppers"
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      category: "Web Applications",
      status: "Completed",
      githubUrl: "https://github.com/charanmaram13/SLSJEWELLERS",
      liveUrl: "https://slsjewellers.vercel.app"
    }
  ] as Project[],

  hackathons: [
    {
      id: "build-for-telangana",
      title: "Build for Telangana Hackathon",
      project: "AquaMind — Rural Water Body Monitoring",
      role: "Lead Developer",
      period: "2025 – 2026",
      description: "Built an environmental platform utilizing Copernicus Sentinel satellite data to monitor rural water reservoir health across Telangana state.",
      tags: ["Sentinel API", "Satellite Imagery", "Python", "Full Stack"],
      highlight: "Tackled regional water conservation using open satellite data pipelines"
    },
    {
      id: "srujana-2026",
      title: "Srujana 2026",
      project: "Rupee Radar — Personal Finance Tracker",
      role: "Full-Stack Developer",
      period: "2026",
      description: "Showcased a personal finance application helping users organize fragmented bank statements, track recurring EMIs, and forecast SIP investments.",
      tags: ["FinTech", "Document Parsing", "Node.js", "React.js"],
      highlight: "Designed for practical everyday financial planning"
    },
    {
      id: "hack-with-hyderabad",
      title: "Hack With Hyderabad 3.0",
      project: "Collaborative Engineering Track",
      role: "Team Developer",
      period: "2025",
      description: "Collaborated in an intensive hackathon environment, ideating and prototyping web solutions under rapid sprint deadlines.",
      tags: ["Rapid Prototyping", "Full Stack", "Team Collaboration"],
      highlight: "Rapid feature iteration and collaborative software design"
    }
  ] as Hackathon[],

  interests: [
    {
      title: "Artificial Intelligence",
      description: "Exploring foundation models, practical neural architectures, and how AI can automate complex reasoning tasks."
    },
    {
      title: "Startups & Product Building",
      description: "Fascinated by building early-stage software products from scratch, finding product-market fit, and creating tools that people genuinely use."
    },
    {
      title: "Algorithmic Problem Solving",
      description: "Practicing competitive programming in C++ to sharpen mathematical reasoning, data structure intuition, and runtime complexity analysis."
    },
    {
      title: "Clean Software Architecture",
      description: "Advocating for maintainable, modular codebases, predictable API contracts, and performant web applications."
    }
  ]
};
