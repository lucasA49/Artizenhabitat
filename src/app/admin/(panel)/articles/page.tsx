import { desc } from "drizzle-orm";
import Link from "next/link";
import { deletePost } from "@/actions/posts";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireUser } from "@/lib/dal";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Articles" };

export default async function ArticlesPage() {
  await requireUser();
  const rows = await db
    .select({ id: posts.id, title: posts.title, slug: posts.slug, status: posts.status, publishedAt: posts.publishedAt, updatedAt: posts.updatedAt })
    .from(posts)
    .orderBy(desc(posts.updatedAt));
  const now = new Date();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold">Articles</h1>
        <Link href="/admin/articles/nouveau" className="btn-gold">+ Nouvel article</Link>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-sand/60 text-xs tracking-wide text-taupe-600 uppercase">
            <tr>
              <th className="px-5 py-3">Titre</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3">Modifié</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-taupe-500">Aucun article. Créez le premier !</td></tr>
            )}
            {rows.map((p) => {
              const scheduled = p.status === "published" && p.publishedAt && p.publishedAt > now;
              return (
                <tr key={p.id}>
                  <td className="px-5 py-4">
                    <Link href={`/admin/articles/${p.id}`} className="font-semibold hover:text-gold-700">{p.title}</Link>
                    <p className="text-xs text-taupe-500">/blog/{p.slug}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      scheduled ? "bg-blue-50 text-blue-700" : p.status === "published" ? "bg-green-50 text-green-700" : "bg-stone-100 text-stone-600"
                    }`}>
                      {scheduled ? `Programmé (${formatDate(p.publishedAt!)})` : p.status === "published" ? "Publié" : "Brouillon"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-taupe-600">{formatDate(p.updatedAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {p.status === "published" && !scheduled && (
                        <Link href={`/blog/${p.slug}`} target="_blank" className="rounded-lg px-3 py-1.5 text-xs font-semibold hover:bg-sand">Voir ↗</Link>
                      )}
                      <Link href={`/admin/articles/${p.id}`} className="rounded-lg px-3 py-1.5 text-xs font-semibold hover:bg-sand">Modifier</Link>
                      <form action={deletePost}>
                        <input type="hidden" name="id" value={p.id} />
                        <ConfirmSubmit />
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
