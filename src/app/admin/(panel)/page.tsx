import { count, desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { contactMessages, posts } from "@/db/schema";
import { requireUser } from "@/lib/dal";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Tableau de bord" };

export default async function Dashboard() {
  const user = await requireUser();
  const [[published], [drafts], [unread], latest] = await Promise.all([
    db.select({ n: count() }).from(posts).where(eq(posts.status, "published")),
    db.select({ n: count() }).from(posts).where(eq(posts.status, "draft")),
    db.select({ n: count() }).from(contactMessages).where(eq(contactMessages.isRead, false)),
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(5),
  ]);

  const stats = [
    { label: "Articles publiés", value: published.n, href: "/admin/articles" },
    { label: "Brouillons", value: drafts.n, href: "/admin/articles" },
    { label: "Messages non lus", value: unread.n, href: "/admin/messages" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold">Bonjour {user.name}</h1>
        <Link href="/admin/articles/nouveau" className="btn-gold">+ Nouvel article</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-2xl border border-line bg-white p-6 hover:border-gold-400">
            <p className="text-sm text-taupe-500">{s.label}</p>
            <p className="mt-2 font-display text-4xl font-extrabold">{s.value}</p>
          </Link>
        ))}
      </div>
      <section className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Dernières demandes</h2>
          <Link href="/admin/messages" className="text-sm font-semibold text-gold-700">Tout voir →</Link>
        </div>
        {latest.length === 0 ? (
          <p className="mt-4 text-sm text-taupe-500">Aucun message pour le moment.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {latest.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span>
                  {!m.isRead && <span className="mr-2 inline-block size-2 rounded-full bg-gold-500" aria-label="Non lu" />}
                  <strong>{m.name}</strong> — {m.service || "Projet non précisé"}
                </span>
                <span className="text-taupe-500">{formatDate(m.createdAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
