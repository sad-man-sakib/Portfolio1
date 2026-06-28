export type ProjectCategory = 'Apps' | 'Websites' | 'Games';

export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProjectLink {
  type: 'github' | 'demo' | 'case-study';
  url: string;
  label?: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: number;
  
  // High-level details
  coverImage: string;
  galleryImages: string[];
  
  // Deep dive details
  fullDescription: string;
  technologies: string[];
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  
  links: ProjectLink[];
}
