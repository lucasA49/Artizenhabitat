import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getPublishedPosts } from "@/lib/posts";
import { ORG_ID, pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Conseils rénovation énergétique",
  description:
    "Guides pratiques sur la pompe à chaleur, l'isolation, la façade et les aides (MaPrimeRénov', CEE) : les conseils d'Artizen Habitat, entreprise RGE, pour bien rénover.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <PageHero
        eyebrow="Le blog"
        title="Conseils, idées et retours de chantier."
        intro="Guides pratiques, idées d'aménagement et retours de chantier pour vous aider à préparer votre projet."
        breadcrumbs={[{ name: "Conseils & actualités", path: "/blog" }]}
      />
      <section className="container-site py-20 sm:py-24">
        {posts.length ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <p className="text-lg text-ink-600">Les premiers articles arrivent très bientôt.</p>
        )}
      </section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absoluteUrl("/blog#blog"),
          url: absoluteUrl("/blog"),
          name: `Blog ${siteConfig.name}`,
          inLanguage: siteConfig.language,
          publisher: { "@id": ORG_ID },
          blogPost: posts.slice(0, 20).map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
            ...(p.publishedAt ? { datePublished: new Date(p.publishedAt).toISOString() } : {}),
          })),
        }}
      />
    </>
  );
}
