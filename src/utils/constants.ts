import { PersonalInfo, Statistics, Experience, Achievement, Skill, Research } from '@/types';

// Personal Information
export const PERSONAL_INFO: PersonalInfo = {
  name: "Janeeta Faiza",
  title: "Bio-Agricultural Engineering Student",
  subtitle: "Research Enthusiast & Project Leadership Specialist",
  location: "Bandung, Indonesia",
  current: "Institut Teknologi Bandung - GPA 3.63/4.00",
  email: "janeeta.faiza@example.com",
  linkedin: "https://linkedin.com/in/janeetafaiza",
  github: "https://github.com/janeetafaiza",
  orcid: "https://orcid.org/0000-0000-0000-0000"
};

// Professional Summary
export const PROFESSIONAL_SUMMARY = "Passionate Bio-Agricultural Engineering student with proven expertise in research, project management, and team leadership. Experienced in laboratory research, organizational management, and innovative agricultural solutions with a track record of award-winning research papers and successful team leadership roles.";

// Key Statistics
export const STATISTICS: Statistics = {
  researchPapers: 25,
  competitionAwards: 3,
  studentsMentored: 100,
  revenueGrowth: 60,
  sponsorsNegotiated: 15,
  teamMembers: 50
};

// Experience Data
export const EXPERIENCES: Experience[] = [
  {
    id: "agri-micro-lab",
    title: "Agricultural Microbiology Lab Assistant",
    organization: "Institut Teknologi Bandung",
    period: { start: "Feb 2025", end: "Jun 2025" },
    description: "Conducting microbiological experiments and contributing to research papers in agricultural microbiology.",
    achievements: [
      "Conducted 12 microbiological experiments",
      "Contributed to 5+ research papers",
      "Analyzed microbial data for agricultural applications"
    ],
    metrics: [
      { label: "Experiments Conducted", value: "12" },
      { label: "Research Papers", value: "5+" },
      { label: "Safety Record", value: "100%" }
    ],
    category: "Research",
    skills: ["Microbiology", "Laboratory Techniques", "Data Analysis", "Research Writing"]
  },
  {
    id: "plant-livestock-lab",
    title: "Plant & Livestock Sciences Lab Assistant",
    organization: "Institut Teknologi Bandung",
    period: { start: "Aug 2024", end: "Dec 2024" },
    description: "Supervised laboratory experiments and maintained safety protocols in plant and livestock research.",
    achievements: [
      "Supervised 10 laboratory experiments",
      "Maintained 100% safety record",
      "Developed scientific protocols"
    ],
    metrics: [
      { label: "Experiments Supervised", value: "10" },
      { label: "Safety Record", value: "100%" },
      { label: "Protocols Developed", value: "5" }
    ],
    category: "Research",
    skills: ["Plant Science", "Animal Husbandry", "Laboratory Safety", "Protocol Development"]
  },
  {
    id: "pancasila-lecturer",
    title: "Pancasila Assistant Lecturer",
    organization: "Institut Teknologi Bandung",
    period: { start: "Jun 2024", end: "Dec 2024" },
    description: "Mentored students and led community impact projects including TAPAK LIMAN initiative.",
    achievements: [
      "Mentored 100+ students",
      "Led TAPAK LIMAN project",
      "Impacted 20+ community members"
    ],
    metrics: [
      { label: "Students Mentored", value: "100+" },
      { label: "Community Impact", value: "20+" },
      { label: "Project Success Rate", value: "95%" }
    ],
    category: "Academic",
    skills: ["Teaching", "Mentoring", "Community Engagement", "Project Leadership"]
  },
  {
    id: "kpa-treasurer",
    title: "Treasurer & Head of Fundraising",
    organization: "KPA-ITB",
    period: { start: "Jul 2024", end: "Aug 2025" },
    description: "Managed organizational finances and led fundraising initiatives with significant revenue growth.",
    achievements: [
      "Achieved 60% revenue increase",
      "Managed team of 10+ members",
      "Executed projects 15% under budget"
    ],
    metrics: [
      { label: "Revenue Increase", value: "60%" },
      { label: "Team Members", value: "10+" },
      { label: "Budget Efficiency", value: "15%" }
    ],
    category: "Leadership",
    skills: ["Financial Management", "Team Leadership", "Fundraising", "Budget Planning"]
  },
  {
    id: "kpa-hr",
    title: "HR Department Officer",
    organization: "KPA-ITB",
    period: { start: "Mar 2023", end: "Jul 2024" },
    description: "Enhanced team performance and designed evaluation systems for organizational development.",
    achievements: [
      "Improved team performance by 35%",
      "Enhanced productivity of 50+ staff",
      "Designed performance evaluation system"
    ],
    metrics: [
      { label: "Performance Improvement", value: "35%" },
      { label: "Staff Enhanced", value: "50+" },
      { label: "Systems Implemented", value: "3" }
    ],
    category: "Leadership",
    skills: ["Human Resources", "Performance Management", "Team Development", "System Design"]
  },
  {
    id: "parajuara-manager",
    title: "Manager of Marketing",
    organization: "ParaJuara.id",
    period: { start: "May 2025", end: "Present" },
    description: "Leading marketing initiatives and team performance optimization for educational platform.",
    achievements: [
      "Increased engagement by 60%",
      "Improved team performance by 40%",
      "Developed content strategy"
    ],
    metrics: [
      { label: "Engagement Increase", value: "60%" },
      { label: "Team Performance", value: "40%" },
      { label: "Content Pieces", value: "100+" }
    ],
    category: "Professional",
    skills: ["Digital Marketing", "Content Strategy", "Team Management", "Analytics"]
  }
];

// Achievements Data
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "young-scientist-2021",
    title: "Young Scientist Competition",
    organization: "Provincial Environmental Science",
    level: "Provincial",
    position: "3rd Runner-up",
    year: 2021,
    description: "Research on bioethanol production from banana peels for sustainable energy solutions.",
    impact: "Innovation in renewable energy from agricultural waste",
    category: "Research"
  },
  {
    id: "research-essay-2023",
    title: "Research Essay Competition",
    organization: "National Animal Husbandry",
    level: "National",
    position: "Silver Medalist",
    year: 2023,
    description: "Research on biodiesel production from chicken fat catalyst for climate change mitigation.",
    impact: "Sustainable fuel production from waste materials",
    category: "Research"
  },
  {
    id: "agricultural-competition-2024",
    title: "Agricultural Competition",
    organization: "Universitas Padjadjaran",
    level: "National",
    position: "3rd Winner",
    year: 2024,
    description: "Research on petroleum contaminated soil biodegradation using environmental restoration technology.",
    impact: "Environmental remediation breakthrough",
    category: "Research"
  }
];

// Skills Data
export const SKILLS: Skill[] = [
  // Programming & Analysis
  { name: "Python", category: "Programming", proficiency: 85, icon: "🐍", description: "Data analysis, automation, machine learning" },
  { name: "R", category: "Programming", proficiency: 80, icon: "📊", description: "Statistical analysis, data visualization" },
  { name: "C++", category: "Programming", proficiency: 70, icon: "⚡", description: "Algorithm development, system programming" },
  { name: "SQL", category: "Programming", proficiency: 80, icon: "🗄️", description: "Database management, data querying" },
  { name: "Power BI", category: "Programming", proficiency: 75, icon: "📈", description: "Business intelligence, data visualization" },
  { name: "SPSS", category: "Programming", proficiency: 85, icon: "📋", description: "Statistical analysis, research methodology" },
  
  // Agricultural Technology
  { name: "Remote Sensing", category: "Agricultural", proficiency: 90, icon: "🛰️", description: "Satellite imagery analysis, crop monitoring" },
  { name: "GIS", category: "Agricultural", proficiency: 90, icon: "🗺️", description: "Geographic information systems, spatial analysis" },
  { name: "Laboratory Techniques", category: "Agricultural", proficiency: 95, icon: "🔬", description: "Microbiology, soil analysis, plant pathology" },
  { name: "Field Research", category: "Agricultural", proficiency: 90, icon: "🌾", description: "Data collection, experimental design" },
  { name: "Agricultural Automation", category: "Agricultural", proficiency: 80, icon: "🤖", description: "IoT sensors, precision agriculture" },
  
  // Research & Management
  { name: "Research Methodology", category: "Research", proficiency: 90, icon: "🔍", description: "Experimental design, data analysis" },
  { name: "Project Management", category: "Management", proficiency: 95, icon: "📋", description: "Team leadership, resource planning" },
  { name: "Team Leadership", category: "Management", proficiency: 90, icon: "👥", description: "Team coordination, mentoring" },
  { name: "Public Speaking", category: "Management", proficiency: 85, icon: "🎤", description: "Presentations, conference talks" },
  { name: "Content Creation", category: "Management", proficiency: 90, icon: "✍️", description: "Technical writing, social media" },
  
  // Languages
  { name: "Indonesian", category: "Language", proficiency: 100, icon: "🇮🇩", description: "Native speaker" },
  { name: "English", category: "Language", proficiency: 85, icon: "🇺🇸", description: "Advanced (IELTS 6.5)" }
];

// Research Data
export const RESEARCH_PAPERS: Research[] = [
  {
    id: "bioethanol-banana-peels",
    title: "Bioethanol Production from Banana Peels: A Sustainable Energy Solution",
    authors: ["Janeeta Faiza", "Dr. Ahmad Rahman", "Dr. Siti Nurhaliza"],
    conference: "Provincial Environmental Science Competition",
    year: 2021,
    abstract: "This study investigates the potential of banana peels as a feedstock for bioethanol production through fermentation processes. The research demonstrates significant improvements in yield and cost-effectiveness compared to traditional methods.",
    keywords: ["bioethanol", "banana peels", "renewable energy", "fermentation", "sustainability"],
    category: "Environmental",
    status: "Completed"
  },
  {
    id: "biodiesel-chicken-fat",
    title: "Biodiesel from Chicken Fat Catalyst: Climate Change Mitigation Strategy",
    authors: ["Janeeta Faiza", "Prof. Budi Santoso", "Dr. Maya Indrawati"],
    conference: "National Animal Husbandry Research Competition",
    year: 2023,
    abstract: "Novel approach to biodiesel production using chicken fat as catalyst, contributing to waste reduction and sustainable fuel production for climate change mitigation.",
    keywords: ["biodiesel", "chicken fat", "catalyst", "climate change", "waste utilization"],
    category: "Sustainability",
    status: "Published"
  },
  {
    id: "soil-biodegradation",
    title: "Petroleum Contaminated Soil Biodegradation Using Environmental Restoration Technology",
    authors: ["Janeeta Faiza", "Dr. Rizki Pratama", "Prof. Dewi Sartika"],
    conference: "National Agricultural Competition - Universitas Padjadjaran",
    year: 2024,
    abstract: "Comprehensive study on bioremediation techniques for petroleum-contaminated soil using indigenous microorganisms and advanced environmental restoration technologies.",
    keywords: ["bioremediation", "soil contamination", "petroleum", "environmental restoration", "microorganisms"],
    category: "Environmental",
    status: "Completed"
  }
];

// Navigation Items
export const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" }
];

// Social Links
export const SOCIAL_LINKS = [
  { name: "LinkedIn", url: "https://linkedin.com/in/janeetafaiza", icon: "linkedin" },
  { name: "GitHub", url: "https://github.com/janeetafaiza", icon: "github" },
  { name: "ORCID", url: "https://orcid.org/0000-0000-0000-0000", icon: "orcid" },
  { name: "ResearchGate", url: "https://researchgate.net/profile/Janeeta-Faiza", icon: "researchgate" },
  { name: "Email", url: "mailto:janeeta.faiza@example.com", icon: "email" }
];

// Animation Constants
export const ANIMATION_DURATION = {
  FAST: 0.15,
  NORMAL: 0.3,
  SLOW: 0.5,
  SLOWER: 0.75
};

export const EASING = {
  OUT_CUBIC: "cubic-bezier(0.215, 0.61, 0.355, 1)",
  IN_OUT_CUBIC: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  OUT_EXPO: "cubic-bezier(0.19, 1, 0.22, 1)"
};

// Infinite Scroll Technologies
export const TECH_CATEGORIES = {
  PROGRAMMING: ["Python", "R", "C++", "SQL", "Power BI", "SPSS", "JavaScript", "TypeScript"],
  AGRICULTURAL: ["GIS", "Remote Sensing", "Laboratory Techniques", "Field Research", "Data Analysis", "Microscopy"],
  TOOLS: ["Spectroscopy", "Chromatography", "Soil Analysis", "Plant Science", "Microbiology", "Biotechnology"],
  SOFT_SKILLS: ["Project Management", "Team Leadership", "Research Writing", "Public Speaking", "Mentoring", "Communication"]
};

// Particle System Configuration
export const PARTICLE_CONFIG = {
  count: 50,
  types: ['dna', 'molecule', 'leaf', 'geometric'] as const,
  speed: 0.5,
  size: { min: 2, max: 8 },
  opacity: { min: 0.3, max: 0.8 }
};

// Responsive Breakpoints
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536
};

// SEO Constants
export const SEO_DEFAULTS = {
  title: "Janeeta Faiza | Bio-Agricultural Engineering Student",
  description: "Portfolio of Janeeta Faiza - Bio-Agricultural Engineering Student, Research Enthusiast & Project Leadership Specialist from Institut Teknologi Bandung",
  keywords: ["Janeeta Faiza", "Bio-Agricultural Engineering", "ITB", "Research", "Portfolio", "Student", "Indonesia", "Agricultural Technology", "Sustainability"],
  ogImage: "/og-image.jpg",
  twitterHandle: "@janeetafaiza"
};
