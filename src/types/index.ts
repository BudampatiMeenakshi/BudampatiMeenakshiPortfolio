export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'AI / Machine Learning' | 'Cloud & Systems';
  featured: boolean;
  technologies: string[];
  description: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  architectureDetails?: string;
  iconName: string;
}

export interface SkillCategory {
  name: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    level: 'Core' | 'Proficient' | 'Advanced' | 'Practicing';
    tag: string;
    icon?: string;
  }[];
}

export interface Education {
  institution: string;
  degree: string;
  specialization?: string;
  score: string;
  scoreType: string;
  period: string;
  location: string;
  highlights: string[];
  badge?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  skillsLearned: string[];
  badgeColor: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  role: string;
  organization: string;
  date: string;
  category: 'Leadership' | 'Academic' | 'Hackathon' | 'Technical';
  description: string;
  tags: string[];
}
