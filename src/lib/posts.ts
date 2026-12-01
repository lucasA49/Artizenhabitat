import "server-only";
import { and, desc, eq, lte } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { posts, type Post } from "@/db/schema";

const publishedWhere = () =>
  and(eq(posts.status, "published"), lte(posts.publishedAt, new Date()));

const listColumns = {
  id: posts.id,
  slug: posts.slug,
  title: posts.title,
  excerpt: posts.excerpt,
  coverImage: posts.coverImage,
  coverAlt: posts.coverAlt,
  publishedAt: posts.publishedAt,
  updatedAt: posts.updatedAt,
};

export type PostListItem = Pick<Post, keyof typeof listColumns>;

/**
 * Le site public ne doit jamais tomber si la base est indisponible
 * (ex: pendant le build) : on journalise et on renvoie une liste vide.
 */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error("[db] requête publique en échec :", (error as Error).message);
    return fallback;
  }
}

export const getPublishedPosts = cache((limit?: number) =>
  safe(async () => {
    const q = db
      .select(listColumns)
      .from(posts)
      .where(publishedWhere())
      .orderBy(desc(posts.publishedAt));
    return limit ? q.limit(limit) : q;
  }, [] as PostListItem[]),
);

export const getPublishedPostBySlug = cache((slug: string) =>
  safe(async () => {
    const [post] = await db
      .select()
      .from(posts)
      .where(and(eq(posts.slug, slug), publishedWhere()))
      .limit(1);
    return post ?? null;
  }, null as Post | null),
);
