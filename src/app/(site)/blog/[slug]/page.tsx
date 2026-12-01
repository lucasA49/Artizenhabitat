import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { ArrowRight } from "@/components/site/Icons";
import { Markdown } from "@/components/site/Markdown";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/posts";
import { ORG_ID } from "@/lib/seo";
import { formatDate, readingTime, stripMarkdown, truncate, wordCount } from "@/lib/utils";

export const revalidate = 3600;

// Pré-rendu à la demande : chaque article est généré à la première visite puis mis en cache
export function generateStaticParams() {
  return [];
}

function describe(post: { metaDescription: string | null; excerpt: string; content: string }) {
  return post.metaDescription || post.excerpt || truncate(stripMarkdown(post.content), 160);
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPublishedPostBySlug((await params).slug);
  if (!post) return { title: "Article introuvable", robots: { index: false } };
  const title = post.metaTitle || post.title;
  const description = describe(post);
  const path = `/blog/${post.slug}`;
  return {
    title,
    description,
    ...(post.focusKeyword ? { keywords: [post.focusKeyword] } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [siteConfig.name],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPublishedPostBySlug((await params).slug);
  if (!post) notFound();

  const related = (await getPublishedPosts(4)).filter((p) => p.id !== post.id).slice(0, 3);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const published = post.publishedAt ?? post.createdAt;

  return (
    <>
      <PageHero
        eyebrow="Conseils & actualités"
        title={post.title}
        breadcrumbs={[
          { name: "Conseils & actualités", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      >
        <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-taupe-500">
          <time dateTime={published.toISOString()}>Publié le {formatDate(published)}</time>
          {post.updatedAt.getTime() - published.getTime() > 86_400_000 && (
            <time dateTime={post.updatedAt.toISOString()}>· Mis à jour le {formatDate(post.updatedAt)}</time>
          )}
          <span>· {readingTime(post.content)} min de lecture</span>
        </p>
      </PageHero>

      <article className="container-site py-16 sm:py-20">
        <div className="mx-auto max-w-[46rem]">
          {post.coverImage && (
            <Image
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              width={1200}
              height={675}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 768px, 100vw"
              className="mb-14 aspect-[16/9] w-full object-cover"
            />
          )}
          {post.excerpt && (
            <p className="mb-12 text-2xl leading-relaxed text-ink">
              {post.excerpt}
            </p>
          )}
          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink prose-h2:mt-12 prose-a:text-ink prose-a:decoration-gold-500 prose-a:underline-offset-4 hover:prose-a:text-gold-700 prose-img:rounded-none prose-strong:text-ink prose-blockquote:border-gold-500 prose-li:marker:text-gold-600">
            <Markdown content={post.content} />
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-y border-ink py-8 sm:flex-row sm:items-center">
            <p className="font-display text-xl font-semibold">Un projet similaire ? Parlons-en.</p>
            <Link href="/contact" className="btn-primary">
              Demander un devis <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-20 sm:py-24">
          <div className="container-site">
            <h2 className="text-3xl font-semibold sm:text-4xl">À lire aussi</h2>
            <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          url,
          headline: post.title,
          description: describe(post),
          inLanguage: siteConfig.language,
          datePublished: published.toISOString(),
          dateModified: post.updatedAt.toISOString(),
          wordCount: wordCount(post.content),
          ...(post.focusKeyword ? { keywords: post.focusKeyword } : {}),
          image: absoluteUrl(post.coverImage ?? "/logo-artizen.png"),
          author: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: siteConfig.url },
          publisher: { "@id": ORG_ID },
          isPartOf: { "@id": absoluteUrl("/blog#blog") },
        }}
      />
    </>
  );
}
