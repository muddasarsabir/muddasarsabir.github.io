import type {
  BlogPost,
  BlogTopic,
  ContactFormErrors,
  ContactFormValues,
  IdeaItem,
  IdeaStage,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterBlogs(
  posts: BlogPost[],
  topic: BlogTopic,
  query: string,
): BlogPost[] {
  const normalizedQuery = query.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesTopic = topic === 'All' || post.topic === topic;
    if (!matchesTopic) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.topic.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterIdeas(ideas: IdeaItem[], stage: IdeaStage): IdeaItem[] {
  if (stage === 'All') {
    return ideas;
  }
  return ideas.filter((idea) => idea.stage === stage);
}

export function toggleIdeaUpvote(
  ideas: IdeaItem[],
  upvotedIds: string[],
  targetId: string,
): { ideas: IdeaItem[]; upvotedIds: string[] } {
  const alreadyUpvoted = upvotedIds.includes(targetId);
  const nextUpvotedIds = alreadyUpvoted
    ? upvotedIds.filter((id) => id !== targetId)
    : [...upvotedIds, targetId];

  const nextIdeas = ideas.map((idea) => {
    if (idea.id !== targetId) return idea;
    return {
      ...idea,
      upvotes: Math.max(0, idea.upvotes + (alreadyUpvoted ? -1 : 1)),
    };
  });

  return { ideas: nextIdeas, upvotedIds: nextUpvotedIds };
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatMiddleEllipsis(
  value: string,
  head = 10,
  tail = 8,
): string {
  if (value.length <= head + tail + 3) {
    return value;
  }
  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}

export interface CommandSearchEntry {
  id: string;
  kind: 'Page' | 'Project' | 'Blog' | 'Idea';
  title: string;
  subtitle: string;
  route: 'home' | 'about' | 'projects' | 'blogs' | 'ideas' | 'contact';
}

export function searchPortfolioItems(
  query: string,
  entries: CommandSearchEntry[],
): CommandSearchEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return entries.slice(0, 8);
  }
  return entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(normalized) ||
      entry.subtitle.toLowerCase().includes(normalized) ||
      entry.kind.toLowerCase().includes(normalized),
  );
}

export function buildResumePlainText(): string {
  return [
    `${PROFILE.fullName}`,
    `${PROFILE.role} | ${PROFILE.location}`,
    `Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
    `GitHub: https://github.com/muddasarsabir | LinkedIn: https://www.linkedin.com/in/muddasarsabir/`,
    '',
    'SUMMARY',
    PROFILE.lead,
    '',
    'CORE CAPABILITIES',
    '- Model Development, Training & Quantization (PyTorch, TensorFlow, Scikit-learn, ONNX)',
    '- Computer Vision & NLP / LLM Pipelines (Hugging Face Transformers, OpenCV, RAG)',
    '- End-to-End MLOps & Production Serving (MLflow, Docker, Kubernetes, CI/CD, Drift Detection)',
    '- Software Engineering (Python, C++, TypeScript, React, SQL, FastAPI)',
    '',
    'EDUCATION',
    `- Bachelor of Science in Software Engineering — ${PROFILE.university}`,
    '',
    'FREELANCE & PARTNER',
    `- Upwork / Fiverr / Freelancer (${PROFILE.handle})`,
    `- Engineering Partner: ${PROFILE.partner.name} (${PROFILE.partner.url})`,
  ].join('\n');
}
