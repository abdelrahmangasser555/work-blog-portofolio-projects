import mongoose, { Schema, Document, Model } from "mongoose";

export interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  description: string;
  content: string; // Markdown content
  coverImage?: string | null;
  youtubeUrl?: string | null;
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
    viewHistory: [
      {
        date: { type: Date, default: Date.now },
        count: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true }
);

export const Analytics =
  mongoose.models.Analytics || mongoose.model("Analytics", analyticsSchema);
