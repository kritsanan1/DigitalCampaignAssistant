export interface Candidate {
  name: string;
  nickname: string;
  party: string;
  partyNumber: number;
  district: string;
  provinces: string[];
}

export interface ContentTemplate {
  id: string;
  title: string;
  platform: Platform;
  category: ContentCategory;
  template: string;
  variables: string[];
}

export interface GeneratedContent {
  id: string;
  content: string;
  platform: Platform;
  hashtags: string[];
  suggestedTime: string;
  targetAudience: string;
  createdAt: Date;
}

export type Platform = 'facebook' | 'twitter' | 'tiktok' | 'instagram';
export type ContentCategory = 'introduction' | 'policy' | 'activity' | 'announcement' | 'response';
export type TargetAudience = 'farmers' | 'elderly' | 'youth' | 'general' | 'women' | 'business';

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export interface LocalIssue {
  id: string;
  district: string;
  issue: string;
  description: string;
  solutions: string[];
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  district: string;
  description: string;
  targetAudience: TargetAudience[];
  status: 'planned' | 'ongoing' | 'completed';
}

export interface SpeechTemplate {
  id: string;
  title: string;
  occasion: string;
  duration: string;
  template: string;
  variables: string[];
}