export interface Project {
  id: number;
  title: string;
  type: string;
  category: string;
  iconName: 'shield' | 'forensics' | 'churn' | 'iot' | 'figma' | 'trophy' | 'planner' | 'lock' | 'portfolio' | 'github';
  bgClass: string;
  desc: string;
  tags: string[];
  github: string;
  live?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  badgeText: string;
  badgeType: 'solar' | 'aicte' | 'completed';
  desc: string;
  skills: string[];
  certificateUrl: string;
}

export interface Achievement {
  id: number;
  prize: string;
  emoji: string;
  date: string;
  title: string;
  organization: string;
  desc: string;
  certificateUrl: string;
  publicationUrl?: string;
}

export interface Certification {
  id: number;
  platform: string;
  score?: number;
  maxScore?: number;
  scoreLabel: string;
  color: string;
  date: string;
  title: string;
  organization: string;
  desc: string;
  certificateUrl: string;
}

export interface SkillItem {
  name: string;
  progress: number;
}

export interface SkillCategory {
  icon: string;
  title: string;
  desc: string;
  skills: SkillItem[];
}
