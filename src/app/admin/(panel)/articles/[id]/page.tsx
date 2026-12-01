import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireUser } from "@/lib/dal";

export const metadata = { title: "Modifier l'article" };

export default async function EditArticlePage({ params, searchParams }: PageProps<"/admin/articles/[id]">) {
  await requireUser();
  const id = Number((await params).id);
  if (!id) notFound();
  const [post] = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
  if (!post) notFound();
  const saved = (await searchParams).saved === "1";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Modifier l&apos;article</h1>
      {saved && (
        <p role="status" className="rounded-xl bg-green-50 p-4 text-sm font-medium text-green-800">
          ✓ Article enregistré. Le site public est mis à jour.
        </p>
      )}
      <PostEditor
        key={post.updatedAt.toISOString()}
        post={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage ?? "",
          coverAlt: post.coverAlt,
          metaTitle: post.metaTitle ?? "",
          metaDescription: post.metaDescription ?? "",
          focusKeyword: post.focusKeyword ?? "",
          status: post.status,
          publishedAt: post.publishedAt?.toISOString() ?? "",
        }}
      />
    </div>
  );
}
