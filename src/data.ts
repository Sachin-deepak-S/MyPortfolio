import { Project, Experience, Achievement, Certification, SkillCategory } from './types';

export const projectsData: Project[] = [
  {
    id: 0,
    title: 'Safe Vision Hub',
    type: 'AI / Content Moderation',
    category: 'ai',
    iconName: 'shield',
    bgClass: 'mock-bg-1',
    desc: 'A production-ready content moderation system classifying images and videos as safe or NSFW. Combines a locally trained CNN with fallback to commercial APIs (DeepAI, Sightengine), built on FastAPI with JWT auth, admin dashboard, and an automated model-retraining pipeline.',
    tags: ['FastAPI', 'Python', 'CNN', 'JWT', 'Computer Vision'],
    github: 'https://github.com/Sachin-deepak-S/Safe-Vision-Hub',
    live: ''
  },
  {
    id: 1,
    title: 'ReTrace AI',
    type: 'AI / Media Forensics',
    category: 'ai',
    iconName: 'forensics',
    bgClass: 'mock-bg-2',
    desc: 'An advanced media forensics system that detects AI-generated content, deepfakes, manipulations, NSFW content, watermarks, and metadata inconsistencies.',
    tags: ['FastAPI', 'Node.js', 'ML', 'Deepfake Detection'],
    github: 'https://github.com/Sachin-deepak-S/Retrace-AI',
    live: ''
  },
  {
    id: 2,
    title: 'ENTREPIX ML',
    type: 'AI / Churn Prediction',
    category: 'ai fullstack',
    iconName: 'churn',
    bgClass: 'mock-bg-3',
    desc: 'An AI-powered web application predicting customer churn and providing actionable retention insights.',
    tags: ['ML', 'Python', 'Flask', 'JavaScript', 'Scikit-learn'],
    github: 'https://github.com/Sachin-deepak-S/ENTREPIX-ML-Web-Application',
    live: ''
  },
  {
    id: 3,
    title: 'WattWhisper',
    type: 'AI / IoT Smart Outlet',
    category: 'fullstack',
    iconName: 'iot',
    bgClass: 'mock-bg-4',
    desc: 'An intelligent IoT smart outlet combining real-time electrical sensing with AI-powered current signature analysis to identify connected appliances and prevent overload automatically.',
    tags: ['IoT', 'AI', 'Embedded C', 'Sensors'],
    github: 'https://github.com/Sachin-deepak-S/WattWhisper',
    live: ''
  },
  {
    id: 4,
    title: 'Food Delivery UI',
    type: 'UI/UX · Figma Prototype',
    category: 'ui',
    iconName: 'figma',
    bgClass: 'mock-bg-2',
    desc: 'A Food Delivery App UI prototype designed in Figma.',
    tags: ['Figma', 'UI Design', 'Prototyping'],
    github: 'https://github.com/Sachin-deepak-S/Food-delivery-app-ui',
    live: ''
  },
  {
    id: 5,
    title: 'Fitness Adventure',
    type: 'Full Stack · Gamified',
    category: 'fullstack',
    iconName: 'trophy',
    bgClass: 'mock-bg-3',
    desc: 'A PHP + MySQL web application that gamifies your fitness journey.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Gamification'],
    github: 'https://github.com/Sachin-deepak-S/fitness-adventure',
    live: ''
  },
  {
    id: 6,
    title: 'Smart Planner',
    type: 'Full Stack · Live',
    category: 'fullstack',
    iconName: 'planner',
    bgClass: 'mock-bg-5',
    desc: 'A modern full-stack productivity web app for students and professionals.',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'Email Notifications'],
    github: 'https://github.com/Sachin-deepak-S/smart-planner-php',
    live: 'http://sachindeepak-planner.gt.tc'
  },
  {
    id: 7,
    title: 'Login & Register',
    type: 'UI / Auth · Live',
    category: 'ui fullstack',
    iconName: 'lock',
    bgClass: 'mock-bg-1',
    desc: 'A modern Login and Registration Form UI built using HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Form Validation'],
    github: 'https://github.com/Sachin-deepak-S/login-register-form',
    live: 'https://sachin-deepak-s.github.io/login-register-form'
  },
  {
    id: 8,
    title: 'Modern Developer Portfolio',
    type: 'Portfolio Template',
    category: 'ui fullstack',
    iconName: 'portfolio',
    bgClass: 'mock-bg-2',
    desc: 'A modern animated developer portfolio template built using HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Animations'],
    github: 'https://github.com/Sachin-deepak-S/modern-developer-portfolio',
    live: ''
  },
  {
    id: 9,
    title: 'GitHub Profile',
    type: 'Profile / Readme',
    category: 'ui',
    iconName: 'github',
    bgClass: 'mock-bg-3',
    desc: 'A creative and interactive GitHub profile README with custom badges.',
    tags: ['Markdown', 'GitHub Actions', 'Badges'],
    github: 'https://github.com/Sachin-deepak-S/Sachin-deepak-S',
    live: 'https://github.com/Sachin-deepak-S'
  }
];

export const experienceData: Experience[] = [
  {
    id: 0,
    role: 'Engineering Intern — Solar Energy',
    company: 'Vikram Solar Ltd',
    duration: '01 Jul 2025 – 30 Jul 2025 · 30 Days',
    badgeText: 'Solar / Hardware',
    badgeType: 'solar',
    desc: "Completed a 30-day industrial internship at Vikram Solar Ltd, one of India's leading solar energy companies. Gained hands-on experience in solar panel manufacturing, photovoltaic systems, energy monitoring, and industrial electrical engineering processes.",
    skills: ['Solar PV Systems', 'Energy Monitoring', 'Industrial Electrical', 'Circuit Analysis', 'Manufacturing'],
    certificateUrl: 'https://drive.google.com/file/d/1zaeKBS1UL0o2Z7yhcf74FxgCH0A3e6ef/view?usp=sharing'
  },
  {
    id: 1,
    role: 'Cyber Security Intern',
    company: 'Edunet Foundation — AICTE Collaboration',
    duration: '15 Jan 2025 – 26 Feb 2025 · 6 Weeks',
    badgeText: 'AICTE Certified',
    badgeType: 'aicte',
    desc: 'Completed a 6-week certified internship on Cyber Security in collaboration with the All India Council for Technical Education (AICTE), implemented by Edunet Foundation. Covered network security fundamentals, ethical hacking concepts, vulnerability assessment, and modern threat mitigation strategies.',
    skills: ['Cyber Security', 'Network Security', 'Ethical Hacking', 'Vulnerability Assessment', 'AICTE Certified'],
    certificateUrl: 'https://drive.google.com/file/d/15wmjrUjF6nsk6PGoakhDHb5TRzGH1Gip/view?usp=sharing'
  },
  {
    id: 2,
    role: 'Programming Intern',
    company: 'InternPe · IPI#32627',
    duration: '15 Jul 2024 – 11 Aug 2024 · 4 Weeks',
    badgeText: 'Completed',
    badgeType: 'completed',
    desc: 'Worked as a programming intern at InternPe, applying strong software development fundamentals in a professional environment. Demonstrated sincere and dedicated performance with a proactive attitude and sharp technical knowledge, as recognised in the official completion certificate (IPI#32627).',
    skills: ['Java', 'Problem Solving', 'OOP Concepts', 'Software Development', 'Team Collaboration'],
    certificateUrl: 'https://drive.google.com/file/d/1W2udyXNruP1ThSTC_1ooBk6YyL6j61df/view?usp=sharing'
  }
];

export const achievementsData: Achievement[] = [
  {
    id: 0,
    prize: 'III Prize',
    emoji: '🏆',
    date: 'Oct 25, 2025',
    title: 'ENTREPIX — Ideathon 2025',
    organization: 'M. Kumarasamy College of Engineering',
    desc: 'Competed in ENTREPIX, an idea-pitching challenge by the Sustainable Engineers Club. Awarded III Prize for originality, feasibility, and impactful presentation.',
    certificateUrl: 'https://drive.google.com/file/d/1d_ZO9m7CaOscXsneMLUd_SSgIOHJ9zNw/view?usp=drive_link'
  },
  {
    id: 1,
    prize: '3rd Prize',
    emoji: '🔧',
    date: 'Feb 12–14, 2026',
    title: 'PCBathon — DAKSHAA T26',
    organization: 'K.S. Rangasamy College of Technology',
    desc: 'Won Third Prize in PCBathon at DAKSHAA T26 — a National Level Techno Cultural Fest. Recognised for PCB design accuracy, component placement, and layout quality.',
    certificateUrl: 'https://drive.google.com/file/d/1WJOAz1hgCRXfpiam2LuosLOI4fLIF97e/view?usp=drive_link'
  },
  {
    id: 2,
    prize: 'IEEE Paper',
    emoji: '📝',
    date: '2025',
    title: 'IEEE International Conference',
    organization: 'Surya College of Engineering & Technology, Erode',
    desc: 'Presented a research paper in an IEEE-sponsored international conference at Surya College. Published in IEEE Xplore, covering cutting-edge technology and engineering methods.',
    certificateUrl: 'https://drive.google.com/file/d/1MCtdY-BjF3sj87KO3hATVN6YhoqdgHv9/view?usp=sharing',
    publicationUrl: 'https://ieeexplore.ieee.org/document/11469418'
  }
];

export const certificationsData: Certification[] = [
  {
    id: 0,
    platform: 'NPTEL · IIT',
    score: 68,
    scoreLabel: 'Score',
    color: 'var(--accent-teal)',
    date: 'NPTEL · IIT Online',
    title: 'Cloud Computing',
    organization: 'NPTEL — IIT Online Course',
    desc: 'Completed Cloud Computing via NPTEL, covering cloud architecture, deployment models, virtualization, and service platforms with a score of 68%.',
    certificateUrl: 'https://drive.google.com/file/d/1hJ02uIBXNzoSkoZvIxOropjsIlLbvYlj/view?usp=sharing'
  },
  {
    id: 1,
    platform: 'NPTEL · IIT',
    score: 56,
    scoreLabel: 'Score',
    color: '#60b8e0',
    date: 'NPTEL · IIT Online',
    title: 'NPTEL Elective Course',
    organization: 'NPTEL — IIT Online Course',
    desc: 'Completed an NPTEL elective via the IIT online certification platform, demonstrating initiative in self-paced technical learning with a score of 56%.',
    certificateUrl: 'https://drive.google.com/file/d/1gRKZ8QeO3uaHLRXujPBnPR3oR0hKKIis/view?usp=sharing'
  },
  {
    id: 2,
    platform: 'JLPT · N5',
    score: 50,
    maxScore: 180,
    scoreLabel: 'JLPT',
    color: 'var(--accent-purple)',
    date: 'JLPT · Japanese Language',
    title: 'Japanese Language N5',
    organization: 'JLPT — Japanese Language Proficiency',
    desc: 'Cleared the Japanese Language Proficiency Test N5 with a score of 90/180, demonstrating foundational proficiency in reading, listening, and vocabulary.',
    certificateUrl: 'https://drive.google.com/file/d/1jeojmjqx1lB8IgeNif_8nRe93qbQ-mDM/view?usp=sharing'
  },
  {
    id: 3,
    platform: 'ServiceNow',
    scoreLabel: 'CAD',
    color: '#81B5A3',
    date: 'ServiceNow Certified',
    title: 'Certified Application Developer (CAD)',
    organization: 'ServiceNow',
    desc: 'Validates professional skills required to design, develop, test, secure, and deploy custom applications on the ServiceNow Now Platform.',
    certificateUrl: 'https://drive.google.com/file/d/1hO7AnvznBcYVNdoLgj2D4SIbkep3BlS6/view?usp=sharing'
  },
  {
    id: 4,
    platform: 'ServiceNow',
    scoreLabel: 'CSA',
    color: '#3dbf8c',
    date: 'ServiceNow Certified',
    title: 'Certified System Administrator (CSA)',
    organization: 'ServiceNow',
    desc: 'Demonstrates core configuration, customization, administration, and performance management competence of the ServiceNow Now Platform.',
    certificateUrl: 'https://drive.google.com/file/d/1hXZfT_BdFaBDn5x213kPbaYPLOTpD5pB/view?usp=sharing'
  }
];

export const skillsData: SkillCategory[] = [
  {
    icon: '💻',
    title: 'Programming Languages',
    desc: 'Core programming languages utilized in software and embedded applications',
    skills: [
      { name: 'Java', progress: 85 },
      { name: 'Python', progress: 85 },
      { name: 'C++', progress: 80 },
      { name: 'PHP', progress: 75 },
      { name: 'JavaScript', progress: 80 },
      { name: 'Embedded C', progress: 82 }
    ]
  },
  {
    icon: '⚙️',
    title: 'Backend & Frameworks',
    desc: 'Enterprise backend solutions, web architectures, and system patterns',
    skills: [
      { name: 'Spring Boot', progress: 82 },
      { name: 'Role-Based Access Control', progress: 80 }
    ]
  },
  {
    icon: '🗄️',
    title: 'Databases',
    desc: 'Relational and non-relational database management systems',
    skills: [
      { name: 'MySQL', progress: 85 },
      { name: 'MongoDB', progress: 75 }
    ]
  },
  {
    icon: '🎨',
    title: 'Frontend',
    desc: 'Modern and responsive client-side technologies and event schedulers',
    skills: [
      { name: 'HTML5', progress: 90 },
      { name: 'CSS3', progress: 88 },
      { name: 'JavaScript', progress: 80 },
      { name: 'FullCalendar.js', progress: 78 }
    ]
  },
  {
    icon: '🧠',
    title: 'AI / Machine Learning',
    desc: 'Deep neural networks and interactive research platforms',
    skills: [
      { name: 'TensorFlow', progress: 75 },
      { name: 'Google Colab', progress: 82 }
    ]
  },
  {
    icon: '🛠️',
    title: 'Tools & DevOps',
    desc: 'Productivity environments, version control, and design interfaces',
    skills: [
      { name: 'Git', progress: 85 },
      { name: 'GitHub', progress: 85 },
      { name: 'Figma', progress: 78 },
      { name: 'Arduino IDE', progress: 80 },
      { name: 'VS Code', progress: 85 }
    ]
  },
  {
    icon: '🔌',
    title: 'Hardware & Design',
    desc: 'Professional PCB design suites and electronic modeling tools',
    skills: [
      { name: 'PCB Design (Altium Designer)', progress: 85 }
    ]
  }
];
