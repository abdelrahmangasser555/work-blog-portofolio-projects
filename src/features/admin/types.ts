export interface AnalyticsData {
  blogSlug: string;
  views: number;
  uniqueVisitors: number;
  totalTimeSpent: number;
  avgTimeSpent: number;
  viewHistory: { date: string; count: number }[];
  visitors: {
    ip: string;
    userAgent: string;
    referrer: string;
    country: string;
    city: string;
    visitedAt: string;
    timeSpent: number;
    pagesVisited: string[];
  }[];
}

export interface BlogData {
  _id?: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  coverImage?: string | null;
  youtubeUrl?: string | null;
  twitterUrl?: string | null;
  mediumUrl?: string | null;
  dailyDevUrl?: string | null;
  tags: string[];
  author?: string;
  published: boolean;
  featured: boolean;
  views: number;
  readTime?: string;
  createdAt: string;
}

export interface SiteVisitData {
  _id: string;
  ip: string;
  userAgent: string;
  referrer: string;
  pagesVisited: { page: string; enteredAt: string; leftAt: string }[];
  totalTimeSpent: number;
  createdAt: string;
}

export interface SolutionData {
  _id: string;
  solutionSlug: string;
  title: string;
  views: number;
  uniqueVisitors: number;
  totalTimeSpent: number;
  lastViewed: string;
  visitors: {
    ip: string;
    userAgent: string;
    referrer: string;
    visitedAt: string;
    timeSpent: number;
  }[];
}
