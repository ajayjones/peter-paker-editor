export type Specialization = 'UI_UX' | 'WEB_DESIGN' | 'GRAPHIC_DESIGN' | 'LOGO_BRAND' | 'INTERIOR_DESIGN';

export type TargetAudience = 'STARTUPS' | 'LOCAL_COMPANIES' | 'ENTERPRISES' | 'INTERNATIONAL';

export type ThemeColorway = 'noir' | 'mint' | 'terracotta' | 'indigo' | 'coral' | 'sage' | 'forest' | 'ocean' | 'lavender' | 'crimson' | 'sunset';

export type FontStyle = 'modern' | 'editorial' | 'nordic' | 'retro_journal' | 'futuristic_syne' | 'technical_mono';

export type LayoutDesign = 'GRID_BENTO' | 'MINIMAL_STORY' | 'SPLIT_MINIMAL' | 'CREATIVE_SKEW' | 'TALL_COLUMNS';

export type ScrollType = 'SMOOTH' | 'SNAP_SECTIONS' | 'HORIZONTAL_PANELS' | 'CARDS_STACK';

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  impactMetrics: string[];
  tools: string[];
  process: { phase: string; description: string }[];
  visualPrompt: string; // for the CSS grid visualizer
  aspect: string; // e.g. "16:9"
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  startingPrice: string;
  timeline: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  avatarSeed: string;
  quote: string;
  statHighlight: string;
}

export interface PortfolioPreset {
  headline: string;
  subheadline: string;
  valueProp: string;
  aboutText: string;
  skills: string[];
  tools: string[];
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
}

export interface CustomizeSettings {
  specialization: Specialization;
  targetAudience: TargetAudience;
  themeColorway: ThemeColorway;
  fontStyle: FontStyle;
  layoutDesign: LayoutDesign;
  scrollType: ScrollType;
  designerName: string;
  designerTitle: string;
  experienceYears: number;
  location: string;
  hourlyRate: string;
  email: string;
  phone: string;
  githubUrl?: string;
  linkedinUrl?: string;
  dribbbleUrl?: string;
  customProfileImage?: string;
  showPricing: boolean;
  showScheduler: boolean;
  isCompactMode: boolean;
}

export interface ClientInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}
