import mongoose, { Schema, Document, Model } from "mongoose";

export interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  description: string;
  content: string; // Markdown content
  coverImage?: string | null;
  youtubeUrl?: string | null;
  twitterUrl?: string | null;
  mediumUrl?: string | null;
  dailyDevUrl?: string | null;
  tags: string[];
  author: string;
  published: boolean;
  featured: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
  readTime?: string;
}

interface BlogDocument extends Document, Omit<BlogPost, "_id"> {}

const blogSchema = new Schema<BlogDocument>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: null },
    youtubeUrl: { type: String, default: null },
    twitterUrl: { type: String, default: null },
    mediumUrl: { type: String, default: null },
    dailyDevUrl: { type: String, default: null },
    tags: [{ type: String }],
    author: { type: String, default: "Abdelrahman Gasser" },
    published: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    readTime: { type: String },
  },
  { timestamps: true }
);

// Prevent hot-reload re-compilation issues
export const Blog: Model<BlogDocument> =
  mongoose.models.Blog || mongoose.model<BlogDocument>("Blog", blogSchema);

// Analytics model
export interface BlogAnalytics {
  blogSlug: string;
  views: number;
  uniqueVisitors: number;
  lastViewed: string;
}

const analyticsSchema = new Schema(
  {
    blogSlug: { type: String, required: true, unique: true, index: true },
    views: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    lastViewed: { type: Date, default: Date.now },
    totalTimeSpent: { type: Number, default: 0 }, // seconds
    avgTimeSpent: { type: Number, default: 0 }, // seconds
    viewHistory: [
      {
        date: { type: Date, default: Date.now },
        count: { type: Number, default: 1 },
      },
    ],
    visitors: [
      {
        ip: { type: String },
        userAgent: { type: String },
        referrer: { type: String },
        country: { type: String },
        city: { type: String },
        visitedAt: { type: Date, default: Date.now },
        timeSpent: { type: Number, default: 0 }, // seconds
        pagesVisited: [{ type: String }],
      },
    ],
  },
  { timestamps: true }
);

export const Analytics =
  mongoose.models.Analytics || mongoose.model("Analytics", analyticsSchema);

// Site-wide visit tracking
const siteVisitSchema = new Schema(
  {
    ip: { type: String },
    userAgent: { type: String },
    referrer: { type: String },
    country: { type: String },
    city: { type: String },
    pagesVisited: [{ page: String, enteredAt: Date, leftAt: Date }],
    totalTimeSpent: { type: Number, default: 0 },
    visitedAt: { type: Date, default: Date.now },
    description: { type: String },
  },
  { timestamps: true }
);

export const SiteVisit =
  mongoose.models.SiteVisit || mongoose.model("SiteVisit", siteVisitSchema);

// Solution analytics tracking
const solutionAnalyticsSchema = new Schema(
  {
    solutionSlug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    views: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 },
    lastViewed: { type: Date, default: Date.now },
    viewHistory: [
      {
        date: { type: Date, default: Date.now },
        count: { type: Number, default: 1 },
      },
    ],
    visitors: [
      {
        ip: { type: String },
        userAgent: { type: String },
        referrer: { type: String },
        country: { type: String },
        city: { type: String },
        visitedAt: { type: Date, default: Date.now },
        timeSpent: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

export const SolutionAnalytics =
  mongoose.models.SolutionAnalytics ||
  mongoose.model("SolutionAnalytics", solutionAnalyticsSchema);

// Subscriber model
const subscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    subscribedAt: { type: Date, default: Date.now },
    source: { type: String, default: "blog" },
  },
  { timestamps: true }
);

export const Subscriber =
  mongoose.models.Subscriber ||
  mongoose.model("Subscriber", subscriberSchema);

// Blog reactions model
const blogReactionSchema = new Schema(
  {
    blogSlug: { type: String, required: true, index: true },
    visitorId: { type: String, required: true },
    reaction: { type: String, enum: ["like", "helpful", "dislike"], required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

blogReactionSchema.index({ blogSlug: 1, visitorId: 1 }, { unique: true });

export const BlogReaction =
  mongoose.models.BlogReaction ||
  mongoose.model("BlogReaction", blogReactionSchema);

// Home page analytics model
const homeAnalyticsSchema = new Schema(
  {
    visitorId: { type: String, required: true },
    ip: { type: String },
    userAgent: { type: String },
    referrer: { type: String },
    country: { type: String },
    city: { type: String },
    visitedAt: { type: Date, default: Date.now },
    timeSpent: { type: Number, default: 0 },
  },
  { timestamps: true }
);

homeAnalyticsSchema.index({ visitorId: 1 });

export const HomeAnalytics =
  mongoose.models.HomeAnalytics ||
  mongoose.model("HomeAnalytics", homeAnalyticsSchema);
