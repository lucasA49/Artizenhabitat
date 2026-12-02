import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { absoluteUrl } from "@/config/site";
import { getPublishedPosts } from "@/lib/posts";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const latestPost = posts[0]?.updatedAt ?? new Date();

  return [
    { url: absoluteUrl("/"), lastModified: latestPost, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: s.category === "energie" ? 0.9 : 0.6,
      images: [absoluteUrl(s.image)],
    })),
    { url: absoluteUrl("/aides"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/financement"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: absoluteUrl("/blog"), lastModified: latestPost, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(p.coverImage ? { images: [absoluteUrl(p.coverImage)] } : {}),
    })),
    { url: absoluteUrl("/mentions-legales"), changeFrequency: "yearly", priority: 0.1 },
    { url: absoluteUrl("/politique-de-confidentialite"), changeFrequency: "yearly", priority: 0.1 },
  ];
}
