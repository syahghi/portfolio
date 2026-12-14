import siteContent from './siteContent.json';

export interface UIDesignProject {
  id: string;
  category: 'Web App' | 'Mobile App' | 'E-commerce' | 'Website' | 'AI';
  title: string;
  tagline: string;
  description: string;
  problem?: string;
  solution?: string;
  image: string;
  dribbbleUrl: string;
  logoLetter: string;
  logoBgColor: string;
  ambientGradient: string;
  cardTint: string;
}

export interface AdsProject {
  id: string;
  platform: string;
  title: string;
  objective: string;
  description: string;
  strategies: string[];
  result: string;
}

export interface ITSupportProject {
  id: string;
  category: 'Hardware' | 'Operating System' | 'Network' | 'Helpdesk';
  title: string;
  scope: string;
  description: string;
  procedures: string[];
  tools: string[];
  metrics: string;
}

export const personalInfo = siteContent.personalInfo;
export const heroContent = siteContent.heroContent;
export const portfolioSectionContent = siteContent.portfolioSection;
export const ambientIcons = siteContent.ambientIcons;
export const uiProjects = siteContent.uiProjects as UIDesignProject[];
export const itProjects = siteContent.itProjects as ITSupportProject[];
export const adsProjects = (siteContent.adsProjects || []) as AdsProject[];
export const skillCategories = siteContent.skillCategories;
export const skillMatrix = skillCategories;
export const aboutContent = siteContent.aboutContent;
export const contactContent = siteContent.contactContent;
