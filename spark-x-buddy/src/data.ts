/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Badge, SkillNode, Mission, StudentProject, BlogPost, School } from "./types";

export const LEVEL_DEFAULTS = [
  {
    level: 1,
    title: "Level 1 — Connect",
    path: "/programs/level-1",
    price: "₹500",
    duration: "4 Weeks",
    sessions: "8 Sessions",
    xpReward: "500 XP",
    badge: "AI Explorer",
    format: "Online Live",
    classGrade: "Class 6–8",
    projectsCount: "2 Mini Projects",
    description: "Discover AI. Learn AI basics, key concepts of prompt engineering, and explore AI-powered tools."
  },
  {
    level: 2,
    title: "Level 2 — Build",
    path: "/programs/level-2",
    price: "₹1,000",
    duration: "8 Weeks",
    sessions: "16 Sessions",
    xpReward: "1,500 XP",
    badge: "AI Builder",
    format: "Online Live",
    classGrade: "Class 8–10",
    projectsCount: "5 Projects",
    description: "Same structure as Level 1 with curriculum for Python foundation, automation scripts, and deeper AI integration."
  },
  {
    level: 3,
    title: "Level 3 — Grow",
    path: "/programs/level-3",
    price: "₹10,000",
    duration: "16 Weeks",
    sessions: "32 Sessions",
    xpReward: "5,000 XP",
    badge: "AI Innovator",
    format: "Live + Mentorship",
    classGrade: "Class 10–12",
    projectsCount: "10+ Projects",
    description: "Advanced model training, neural networks introduction, multi-agent frameworks, entrepreneurship and incubation support."
  }
];

export const SKILL_TREE_NODES: SkillNode[] = [
  {
    id: "prompt-1",
    name: "Prompt Engineering Essentials",
    icon: "SquareTerminal",
    xpRequired: 100,
    level: 1,
    prerequisites: [],
    description: "Learn how to formulate single-turn and multi-turn text prompts to generate highly targeted responses.",
    learnedConcept: "Zero-shot vs. Few-shot reasoning patterns",
    relatedProjectName: "Smart Study Assistant"
  },
  {
    id: "ai-tools",
    name: "AI Media Generator Mastery",
    icon: "Sparkles",
    xpRequired: 200,
    level: 1,
    prerequisites: ["prompt-1"],
    description: "Gain hands-on skills in generating text, custom music loops, and high-fidelity vector imagery and illustrations.",
    learnedConcept: "Visual aspect ratio modeling and seed manipulation",
    relatedProjectName: "Sci-Fi Comic Creator"
  },
  {
    id: "python-base",
    name: "Python Foundations for AI",
    icon: "FileCode2",
    xpRequired: 400,
    level: 2,
    prerequisites: ["ai-tools"],
    description: "Build robust logic with variables, functions, conditional branches, and library loading.",
    learnedConcept: "Data casting, simple arrays and standard IO streams",
    relatedProjectName: "Task Automation Script"
  },
  {
    id: "api-integrate",
    name: "API Calls and LLM Orchestration",
    icon: "Network",
    xpRequired: 800,
    level: 2,
    prerequisites: ["python-base"],
    description: "Write code that securely integrates external models using standard JSON-based API calling routines.",
    learnedConcept: "Bearer authentication and dynamic payload mapping",
    relatedProjectName: "Real-time AI Travel Planner"
  },
  {
    id: "neural-nets",
    name: "Neural Network Fundamentals",
    icon: "Cpu",
    xpRequired: 1600,
    level: 3,
    prerequisites: ["api-integrate"],
    description: "Dive deep into backpropagation, activation layers, weight matrices, and model weights tuning.",
    learnedConcept: "Sigmoid and ReLU formulas, bias minimization",
    relatedProjectName: "Signature Fraud Visualizer"
  },
  {
    id: "agent-collab",
    name: "Multi-Agent Systems & RAG",
    icon: "Layers",
    xpRequired: 3000,
    level: 3,
    prerequisites: ["neural-nets"],
    description: "Assemble team networks of specialty AI agents communicating to solve multi-step open-ended research assignments.",
    learnedConcept: "Vector database queries and prompt contexts",
    relatedProjectName: "Venture Builder Assistant"
  }
];

export const ACHIEVEMENT_BADGES: Badge[] = [
  {
    id: "first-mission",
    name: "First Mission",
    description: "Successfully complete your very first AI daily skill task.",
    triggerCondition: "Complete first AI Mission",
    visualStyle: "border-amber-400 bg-gradient-to-tr from-amber-950 to-navy text-amber-300",
    icon: "Rocket",
    xpValue: 75
  },
  {
    id: "speed-coder",
    name: "Speed Coder",
    description: "Complete an active module quiz inside your very first sitting.",
    triggerCondition: "Complete module in 1 sitting",
    visualStyle: "border-sky-400 bg-gradient-to-tr from-sky-950 to-navy text-sky-300",
    icon: "Zap",
    xpValue: 75
  },
  {
    id: "project-pro",
    name: "Project Pro",
    description: "Build, publish and showcase 3 student projects live on the public gallery.",
    triggerCondition: "Submit 3 public projects",
    visualStyle: "border-cyan-400 bg-gradient-to-tr from-cyan-950 to-navy text-cyan-300",
    icon: "Briefcase",
    xpValue: 100
  },
  {
    id: "streak-master",
    name: "Streak Master",
    description: "Maintain a consecutive 7-day login streak to prove persistent training.",
    triggerCondition: "7-day consecutive login",
    visualStyle: "border-orange-500 bg-gradient-to-tr from-orange-950/50 to-navy text-orange-400",
    icon: "Flame",
    xpValue: 75
  },
  {
    id: "ai-explorer",
    name: "AI Explorer",
    description: "Conclude Level 1 program and obtain the foundational knowledge certificate.",
    triggerCondition: "Complete Level 1",
    visualStyle: "border-yellow-400 bg-gradient-to-tr from-yellow-950/40 to-navy text-yellow-300",
    icon: "Compass",
    xpValue: 500
  },
  {
    id: "ai-builder",
    name: "AI Builder",
    description: "Conclude Level 2 program demonstrating Python foundation and basic pipeline scripts.",
    triggerCondition: "Complete Level 2",
    visualStyle: "border-slate-300 bg-gradient-to-tr from-slate-900 to-navy text-slate-100",
    icon: "Wrench",
    xpValue: 1500
  },
  {
    id: "ai-innovator",
    name: "AI Innovator",
    description: "Conclude Level 3 program showing advanced RAG modeling and core project capstones.",
    triggerCondition: "Complete Level 3",
    visualStyle: "border-indigo-400 bg-gradient-to-tr from-indigo-950 to-navy text-indigo-300",
    icon: "Cpu",
    xpValue: 5000
  }
];

export const MISSIONS_LIST: Mission[] = [
  {
    id: "m-1",
    title: "AI Terminology Quiz Challenge",
    description: "Quick 5-minute task: 'Write a prompt that compresses a scientific paper into 3 bullet points.'",
    xpReward: 25,
    type: "daily",
    dueAt: "Today, 11:59 PM",
    status: "available"
  },
  {
    id: "m-2",
    title: "Image Seed Manipulation",
    description: "Bigger project-style challenge: Generate an image of a cybernetic tiger, then tweak the seed to invert light contrast.",
    xpReward: 100,
    type: "weekly",
    dueAt: "Sunday, 6:00 PM",
    status: "available"
  },
  {
    id: "m-3",
    title: "L1 Gateway: Boss Mission",
    description: "Unlock Certificate: Explain the difference between Temperature and Top_p in chat sessions.",
    xpReward: 150,
    type: "boss",
    dueAt: "Self-paced",
    status: "available"
  }
];

export const ARCHIVED_STUDENT_PROJECTS: StudentProject[] = [
  {
    id: "p-001",
    title: "Smart Study Assistant",
    description: "An AI-powered tutoring chat helper with optimized memory buffers constructed by Class 7 student Rahul.",
    demoUrl: "https://r-assistant-demo.sparkxbuddy.com",
    thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60",
    studentName: "Rahul Sharma",
    schoolName: "Delhi Public School, RK Puram",
    level: 1,
    techTags: ["Gemini API", "HTML5", "CSS Grid"],
    category: "Education",
    likes: 142,
    views: 450
  },
  {
    id: "p-002",
    title: "Sci-Fi Comic Creator",
    description: "Uses generative imagery and template prompts to formulate comic slides containing space colonization storylines.",
    demoUrl: "https://scifi-comics.sparkxbuddy.com",
    thumbnailUrl: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=500&auto=format&fit=crop&q=60",
    studentName: "Ananya Iyer",
    schoolName: "The Orchid School, Pune",
    level: 1,
    techTags: ["Image Gen", "React State"],
    category: "Creative Arts",
    likes: 198,
    views: 710
  },
  {
    id: "p-003",
    title: "Home Utility Automation Scheduler",
    description: "A Python pipeline checking weather telemetry to program automated house irrigation relays dynamically.",
    demoUrl: "https://python-sched.sparkxbuddy.com",
    thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60",
    studentName: "Arnav Goel",
    schoolName: "Modern School, Barakhamba Road",
    level: 2,
    techTags: ["Python Scripting", "IoT APIs"],
    category: "Automation",
    likes: 230,
    views: 890
  },
  {
    id: "p-04",
    title: "EcoSmart Green Building ML Engine",
    description: "Introduces core weight optimizations to track thermodynamic vents automatically, cutting power use by 22%.",
    demoUrl: "https://ecosmart.sparkxbuddy.com",
    thumbnailUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&auto=format&fit=crop&q=60",
    studentName: "Meera Nair",
    schoolName: "NPS International, Bangalore",
    level: 3,
    techTags: ["PyTorch Core", "Data Science", "React Dashboard"],
    category: "Sustainability",
    likes: 412,
    views: 1250
  }
];

export const BLOG_ARTICLES: BlogPost[] = [
  {
    id: "b-1",
    title: "Demystifying AI and Prompts: A Beginner Student Guide",
    slug: "demystifying-ai-prompts",
    category: "AI for Students",
    summary: "An exciting tour of LLMs, explaining how they work in human language and why clear parameters avoid confusing AI compilers.",
    content: "When interacting with Large Language Models, think of them as highly intelligent assistants that have read everything but have no context of your immediate homework goals. Using structured prompts is the key! Zero-shot is asking straight out, while Few-shot is giving 2 examples first, so that visual formatting remains perfect.",
    author: "Pratibha Joshi (Curriculum Director)",
    date: "May 25, 2026",
    readTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "b-2",
    title: "NEP 2020 Compliance and Coding Futures",
    slug: "nep-2020-school-compliance",
    category: "Future Skills",
    summary: "How Spark X Buddy curriculum seamlessly updates middle school labs with the latest visual AI, neural loops, and logical automation frameworks.",
    content: "The National Education Policy (NEP) 2020 mandates experiential learning and interactive AI subjects. Spark X Buddy equips school computer labs by introducing gamified classrooms, XP multipliers, real student portfolios, and comprehensive instructor-led tracking systems.",
    author: "Dr. K. Raghavan (EdTech Advisor)",
    date: "May 10, 2026",
    readTime: "7 min read",
    coverImage: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "b-3",
    title: "Is Generative AI Clean for Schoolchildren?",
    slug: "is-generative-ai-clean",
    category: "Parent Guides",
    summary: "Unpacking safety filters, sandboxed APIs, and COPPA aligned guidelines that prioritize safe AI coaching without toxic exposure.",
    content: "Many parents ask: Is it safe for 12-year-olds to collaborate with digital models? Yes! Our sandboxed system blocks non-curriculum requests, filters answers for kids-friendly display, ensures no personal datasets are harvested, and maintains 100% human instructor moderation.",
    author: "Samir Sen (Safety Architect)",
    date: "April 28, 2026",
    readTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&auto=format&fit=crop&q=60"
  }
];

export const PUBLIC_FAQS = [
  {
    q: "Who is this program for?",
    a: "Our curriculum is structured for students in Class 6 to 12. We group them into appropriate levels (Level 1: Class 6–8, Level 2: Class 8–10, and Level 3: Class 10–12) to match their mathematical maturity and logical skills."
  },
  {
    q: "Do students need prior programming expertise?",
    a: "None whatsoever for Level 1! We teach visual prompt design and high-level workflows. Level 2 slowly introduces Python coding from syntax basics, and Level 3 focuses on neural network logical loops."
  },
  {
    q: "Is standard parent tracking included?",
    a: "Yes! Every enrollment grants parents their own login to the Parent Dashboard. They view weekly progress charts, badges earned by their child, and can download certified PDF reports."
  },
  {
    q: "How does the gamification system keep kids motivated?",
    a: "Students earn Experience Points (XP) for everything they do: viewing live sessions (+50 XP), passing quizzes (+30 XP), submitting projects (+100 XP), and logging in consecutively. Earning 501+ XP unlocks special titles like 'Code Explorer'."
  },
  {
    q: "How are school integrations structured?",
    a: "We partner with schools to provide batch licensing, instructor dashboards, bulk student progress visualizations, and custom teacher tools to implement interactive NEP 2020 AI classes efficiently."
  }
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: "Aranya Ray", school: "Bombay Scottish, Mumbai", xp: 5820, badge: "AI Innovator", streak: 15 },
  { rank: 2, name: "Meera Nair", school: "NPS International, Bangalore", xp: 4790, badge: "AI Builder", streak: 9 },
  { rank: 3, name: "Suresh Pillai", school: "The Orchid School, Pune", xp: 3200, badge: "AI Builder", streak: 12 },
  { rank: 4, name: "Ananya Iyer", school: "The Orchid School, Pune", xp: 2650, badge: "AI Builder", streak: 7 },
  { rank: 5, name: "Rahul Sharma", school: "DPS, RK Puram", xp: 1980, badge: "AI Explorer", streak: 4 },
  { rank: 6, name: "Aarav Gupta", school: "Modern School, Delhi", xp: 1450, badge: "AI Explorer", streak: 5 }
];

export const CAREER_PATHWAYS = [
  {
    id: "ai-engineer",
    title: "AI & ML Engineer",
    salaryRange: "₹8L - ₹24L/yr starting",
    colleges: "IITs, BITS Pilani, Stanford, CMU",
    skillsRequired: ["Python", "Neural Networks", "LLM Fine-tuning", "APIs Orchestration"],
    xpNeeded: 2500,
    locked: false,
    color: "from-sky-500 to-blue-600"
  },
  {
    id: "data-scientist",
    title: "Industrial Data Analyst",
    salaryRange: "₹6L - ₹18L/yr starting",
    colleges: "IIITs, ISI Kolkata, UC Berkeley",
    skillsRequired: ["Data Processing", "Linear Regression", "SQL Core", "Prompt Engineering"],
    xpNeeded: 1200,
    locked: false,
    color: "from-purple-500 to-indigo-600"
  },
  {
    id: "ai-artist",
    title: "Cognitive AI Media Architect",
    salaryRange: "₹5L - ₹12L/yr starting",
    colleges: "NID Ahmedabad, RISD, NIFT",
    skillsRequired: ["Prompt Tuning", "Image Generation", "Interactive Graphics", "Lottie Mechanics"],
    xpNeeded: 600,
    locked: false,
    color: "from-pink-500 to-rose-600"
  },
  {
    id: "entrepreneur",
    title: "Tech Venture Incubator Founder",
    salaryRange: "High Potential Equity Focus",
    colleges: "ISB Hyderabad, Harvard Business School",
    skillsRequired: ["Product Launch", "Multi-Agent System Integration", "APIs Strategy", "Crowdfunding"],
    xpNeeded: 5000,
    locked: true,
    color: "from-orange-500 to-red-600"
  }
];

export const SCHOOL_PARTNERS: School[] = [
  {
    id: "sch-1",
    name: "Delhi Public School, RK Puram",
    city: "New Delhi",
    state: "Delhi",
    studentCount: 340,
    avgXp: 1850,
    partnerSince: "June 2024",
    planType: "District-Wide Ultimate"
  },
  {
    id: "sch-2",
    name: "The Orchid School",
    city: "Pune",
    state: "Maharashtra",
    studentCount: 180,
    avgXp: 1410,
    partnerSince: "September 2024",
    planType: "Pro Batch (150 Enrolled)"
  },
  {
    id: "sch-3",
    name: "NPS International School",
    city: "Bangalore",
    state: "Karnataka",
    studentCount: 220,
    avgXp: 2100,
    partnerSince: "March 2025",
    planType: "District-Wide Ultimate"
  }
];
