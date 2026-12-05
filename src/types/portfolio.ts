export type ActiveRoute =
  | 'home'
  | 'about'
  | 'projects'
  | 'blogs'
  | 'ideas'
  | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Computer Vision'
  | 'NLP & LLMs'
  | 'Predictive ML'
  | 'MLOps & Systems';

export type ProjectArtworkKind =
  | 'vision'
  | 'nlp'
  | 'timeseries'
  | 'fraud'
  | 'generative';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  clientOrContext: string;
  summary: string;
  challenge: string;
  architecture: string;
  outcomeMetric: string;
  stack: string[];
  artwork: ProjectArtworkKind;
  featured: boolean;
  repoUrl: string;
  liveUrl?: string;
}

export interface ServiceOffering {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; context: string }[];
}

export interface EducationEntry {
  id: string;
  level: string;
  institution: string;
  location: string;
  period: string;
  focus: string;
}

export interface FreelancePlatform {
  id: string;
  platform: string;
  handle: string;
  summary: string;
  focusAreas: string;
  url: string;
}

export type BlogTopic = 'All' | 'MLOps' | 'Computer Vision' | 'LLMs' | 'Data Engineering';

export interface BlogPost {
  id: string;
  title: string;
  topic: Exclude<BlogTopic, 'All'>;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export type IdeaStage = 'All' | 'Exploring' | 'Prototyping' | 'Open Source';

export interface IdeaItem {
  id: string;
  title: string;
  stage: Exclude<IdeaStage, 'All'>;
  domain: string;
  createdAt: string;
  summary: string;
  architectureNote: string;
  upvotes: number;
}

export interface CryptoWallet {
  id: 'btc' | 'eth' | 'xmr';
  name: string;
  symbol: string;
  network: string;
  address: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface SubmittedMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
