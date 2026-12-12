export interface Profile {
  name: string;
  role: string;
  specialties: string[];
  summary: string;
  biography: string[];
  philosophy: string;
  location: string;
  image: string;
  email: string;
  cvPath: string;
  cvAvailable: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin";
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  current?: boolean;
}

export interface PortfolioProject {
  slug: string;
  name: string;
  type: string;
  summary: string;
  details: string;
  technologies: string[];
  features: string[];
  architecture?: string[];
  status: string;
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  professionalExperience?: boolean;
}

export interface EducationEntry {
  qualification: string;
  institution: string;
  period: string;
  details: string;
  subjects: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
}

export interface Interest {
  name: string;
  description: string;
}

export interface Service {
  name: string;
  description: string;
  icon: string;
}
