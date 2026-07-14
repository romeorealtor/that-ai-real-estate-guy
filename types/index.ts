export type Tier = 'free' | 'subscriber' | 'inner-circle';

export interface Video {
  slug: string;
  title: string;
  description: string;
  duration: string;
  publishDate: string;
  categoryTags: string[];
  tier: Tier;
  youtubeId: string;
  thumbnailGradient: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  categoryTags: string[];
}

export interface Tool {
  name: string;
  category: string;
  description: string;
  pricingText: string;
  rating: number;
  editorialBadge?: string;
  icon: string;
}

export interface Prompt {
  title: string;
  description: string;
  category: string;
  accessTier: Tier;
  compatibleModels: string[];
  promptText: string;
}

export interface MembershipState {
  isLoggedIn: boolean;
  tier: Tier;
  email: string;
}
