export type Discipline =
  | 'All'
  | 'Neuroscience'
  | 'Earth & Ocean'
  | 'Astrophysics'
  | 'Computation'
  | 'History of Science';

export type NavSection = 'recent' | 'disciplines' | 'saved' | 'archive';

export type SortOption = 'latest' | 'cited' | 'readingTime';

export interface ResearchArticle {
  id: string;
  accessionNumber: string;
  tier: 'lead' | 'featured' | 'index';
  discipline: Exclude<Discipline, 'All'>;
  title: string;
  subtitle: string;
  authors: string[];
  institution: string;
  publishedDate: string;
  publishedTimestamp: number;
  readMinutes: number;
  citations: number;
  doi: string;
  abstract: string;
  keyFindings: string[];
  methodology: string;
  imageUrl?: string;
  imageAlt?: string;
  figureCaption?: string;
  pullQuote?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  referencedArticleId?: string;
  referencedArticleTitle?: string;
  isPreviewPlaceholder?: boolean;
}

export interface ChatRequestPayload {
  prompt: string;
  history: ChatMessage[];
  attachedArticle?: ResearchArticle | null;
}

export interface ChatResponsePayload {
  reply: string;
  referencedArticleId?: string;
  referencedArticleTitle?: string;
  isPreviewPlaceholder?: boolean;
}

export type ChatApiHandler = (
  payload: ChatRequestPayload
) => Promise<ChatResponsePayload>;
