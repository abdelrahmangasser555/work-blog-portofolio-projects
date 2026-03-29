// Static blog data used when MongoDB is not connected
// Replace/supplement with MongoDB queries once mongoose is installed

import type { BlogPost } from "@/lib/db/models/blog";

export const staticBlogs: BlogPost[] = [
  {
    slug: "why-i-stopped-paying-for-file-storage",
    title: "Why I stopped paying for file storage SaaS",
    description:
      "A deep dive into why I built my own upload pipeline and how much it costs to run on raw AWS vs paying per-seat.",
    content: `
# Why I stopped paying for file storage SaaS

Every startup I've touched has the same annoying line item: **file storage SaaS**. Uploadthing, Cloudinary, whatever — they all start cheap and scale into pain.

## The math that broke me

Running an app with ~10k uploads/month:
- **Cloudinary**: $89/month at scale
- **Raw S3 + CloudFront**: $3.40/month

That's a **26x markup** for a nice dashboard and some SDKs.

## What I built instead

DROP-OUT gives you the dashboard without the markup. It runs in your AWS account, manages your S3 buckets, wires up CloudFront CDN, and handles signed URL generation.

> "If the SaaS bill hurts, self-host it."

The total infrastructure cost? Whatever AWS charges you for storage and bandwidth. That's it.

## The tradeoffs

- **You own the infra** — which means you own the uptime
- **Setup takes minutes**, not hours (that was the whole point)
- **No vendor lock-in** — your files are in your S3 bucket, always

## Ship it

[Fork DROP-OUT →](https://github.com/abdelrahmangasser555/do-it-my-self)
    `,
    coverImage: null,
    twitterUrl: null,
    mediumUrl: null,
    dailyDevUrl: null,
    tags: ["AWS", "Infrastructure", "Cost", "SaaS"],
    author: "Abdelrahman Gasser",
    published: true,
    featured: true,
    views: 0,
    readTime: "6 min read",
    createdAt: "2026-03-15T00:00:00Z",
    updatedAt: "2026-03-15T00:00:00Z",
  },
  {
    slug: "signed-url-upload-patterns",
    title: "Building production upload flows with signed URLs",
    description:
      "The patterns I use to securely upload files directly to S3 without routing through your server.",
    content: `
# Building production upload flows with signed URLs

Routing file uploads through your server is a rookie move. Here's why signed URLs are the way, and how to do it right.

## The problem with proxy uploads

When you upload through your server:
1. You pay for bandwidth **twice** (client→server, server→S3)
2. Your server becomes a bottleneck
3. Large files can OOM your server

## Signed URLs: the pattern

\`\`\`
Client → Your API (get signed URL) → Client → S3 (direct upload)
\`\`\`

Your server never touches the file. It just authorizes the upload.

## Implementation

1. Client requests a signed URL from your API
2. API generates a pre-signed S3 PUT URL (expires in 5 min)
3. Client uploads directly to S3
4. Client confirms the upload, your API records the file reference

## Security considerations

- Set strict content-type restrictions
- Limit file size in the signed URL parameters
- Use short expiration times (5-15 minutes)
- Validate file references server-side after upload

DROP-OUT handles all of this out of the box.
    `,
    coverImage: null,
    twitterUrl: null,
    mediumUrl: null,
    dailyDevUrl: null,
    tags: ["AWS", "Security", "Tutorial", "S3"],
    author: "Abdelrahman Gasser",
    published: true,
    featured: false,
    views: 0,
    readTime: "8 min read",
    createdAt: "2026-02-20T00:00:00Z",
    updatedAt: "2026-02-20T00:00:00Z",
  },
  {
    slug: "from-solo-dev-to-shipping-products",
    title: "From solo dev to shipping products that scale",
    description:
      "Lessons learned from building and deploying multiple SaaS products as an entrepreneur who codes.",
    content: `
# From solo dev to shipping products that scale

I'm not just a developer. I'm an entrepreneur who happens to write code. Here's what I've learned shipping real products.

## The mindset shift

Most developers optimize for clean code. Product builders optimize for **shipped code**.

- Perfect is the enemy of shipped
- Users don't care about your architecture
- Revenue validates better than unit tests

## What actually matters

1. **Speed of iteration** — Ship weekly, not quarterly
2. **User feedback loops** — Talk to users before writing code
3. **Infrastructure that pays for itself** — Self-host what you can

## The tools that matter

- **Framer Motion** for that buttery UX
- **Next.js** for the full-stack play
- **AWS** for infra you actually own
- **MongoDB** for when you don't know your schema yet

## The playbook

1. Find a pain you personally have
2. Build the smallest version that solves it
3. Ship it publicly
4. Let the market tell you what's next

> "Ship it or shut up." — Me, every Monday morning
    `,
    coverImage: null,
    twitterUrl: null,
    mediumUrl: null,
    dailyDevUrl: null,
    tags: ["Entrepreneurship", "Scaling", "Product"],
    author: "Abdelrahman Gasser",
    published: true,
    featured: false,
    views: 0,
    readTime: "5 min read",
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-01-10T00:00:00Z",
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return staticBlogs.find((b) => b.slug === slug);
}

export function getAllBlogs(): BlogPost[] {
  return staticBlogs.filter((b) => b.published);
}

export function getFeaturedBlogs(): BlogPost[] {
  return staticBlogs.filter((b) => b.published && b.featured);
}
