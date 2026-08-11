export type Language = 'en' | 'sw' | 'fr' | 'es';

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
  description: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  awsServices: string[];
  techStack: string[];
  highlights: string[];
  architectureType: string;
  githubUrl: string;
  liveDemoUrl?: string;
  credlyUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  coursework?: string;
  keyGained?: string;
  topicsCovered?: string;
  practicalTraining?: string;
}

export interface AnalyticsData {
  totalViews: number;
  uniqueVisitors: number;
  contactRequests: number;
  uptime: string;
  avgResponseMs: number;
  visitorsByRegion: { country: string; count: number }[];
  recentEvents: { type: string; timestamp: string; path: string }[];
}

export interface CloudNode {
  id: string;
  name: string;
  type: 'compute' | 'storage' | 'database' | 'security' | 'monitoring' | 'networking';
  status: 'healthy' | 'active' | 'synced';
  latencyMs: number;
  details: string;
  awsService: string;
}
