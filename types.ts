
export type Language = 'en' | 'vi';

export interface NavItem {
  id: string;
  label: Record<Language, string>;
}

export interface Experience {
  company: string;
  role: Record<Language, string>;
  period: string;
  description: Record<Language, string[]>;
  tech: string[];
  link?: string;
}

export interface Project {
  id: string;
  title: string;
  description: Record<Language, string>;
  tech: string[];
  image: string;
  gallery?: string[];
  demoUrl?: string;
  githubUrl?: string;
  isComingSoon?: boolean;
  details?: {
    overview: Record<Language, string>;
    features: Record<Language, string[]>;
    technicalSolutions: Record<Language, string[]>;
    results: Record<Language, string[]>;
  };
}

export interface Translation {
  hero: {
    name: Record<Language, string>;
    title: Record<Language, string>;
    slogan: Record<Language, string>;
<<<<<<< HEAD
=======
    avatar: string;
>>>>>>> eba9008 (update avatar)
  };
  about: {
    title: string;
    content: string[];
    techStack: string[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  projects: {
    title: string;
    items: Project[];
  };
  aiAssistant: {
    title: string;
    placeholder: string;
    intro: string;
  };
}
