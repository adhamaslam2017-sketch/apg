export type Platform = 
  | 'Instagram' 
  | 'Twitter' 
  | 'TikTok' 
  | 'Facebook' 
  | 'Pinterest' 
  | 'Reddit' 
  | 'LinkedIn' 
  | 'Web';

export type MatchType = 
  | 'Exact Match' 
  | 'Cropped/Edited' 
  | 'Watermarked Copy' 
  | 'Re-upload' 
  | 'Similar Subject/Angle' 
  | 'Meme Variant';

export interface EngagementStats {
  likes?: number;
  shares?: number;
  comments?: number;
  retweets?: number;
}

export interface SocialMatch {
  id: string;
  platform: Platform;
  title: string;
  authorHandle: string;
  authorName: string;
  authorAvatar?: string;
  postUrl: string;
  similarityScore: number; // 0 to 100
  matchType: MatchType;
  imageUrl: string;
  dateFound: string; // YYYY-MM-DD or relative time
  engagement?: EngagementStats;
  notes: string;
  isOriginalSourceCandidate?: boolean;
}

export interface ImageAnalysis {
  primarySubject: string;
  detectedObjects: string[];
  dominantColors: string[];
  ocrText?: string;
  perceptualHash: string;
  aspectRatio: string;
  authenticityStatus: 'Original Likely' | 'Edited/Filtered' | 'Contains Watermark' | 'AI Generated Candidate';
  estimatedOriginDate?: string;
  summaryText: string;
}

export interface SearchResponse {
  analysis: ImageAnalysis;
  matches: SocialMatch[];
  groundingSources?: Array<{ title: string; url: string }>;
}

export type SortByOption = 'score_desc' | 'score_asc' | 'date_newest' | 'date_oldest' | 'engagement_desc';

export type Language = 'ar' | 'en';
