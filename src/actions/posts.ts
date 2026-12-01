"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireUser } from "@/lib/dal";
import { saveImage } from "@/lib/uploads";
import { slugify } from "@/lib/utils";

export type PostFormState =
  | { error?: string; fieldErrors?: Record<string, string[] | undefined> }
  | undefined;

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null);

const PostSchema = z.object({
  title: z.string().trim().min(5, "Titre trop court.").max(200),
  slug: z.string().trim().max(191),
  excerpt: z.string().trim().max(320, "320 caractères maximum."),
  content: z.string().trim().min(1, "Le contenu est vide."),
  coverImage: optional(500),
  coverAlt: z.string().trim().max(200),
  metaTitle: optional(80),
  metaDescription: optional(180),
  focusKeyword: optional(100),
  status: z.enum(["draft", "published"]),
  publishedAt: z.string().trim(),
});

function revalidatePublic(...slugs: (string | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  for (const slug of new Set(slugs)) if (slug) revalidatePath(`/blog/${slug}`);
}

export async function savePost(_: PostFormState, formData: FormData): Promise<PostFormState> {
  const user = await requireUser();
  const id = Number(formData.get("id")) || null;

  const parsed = PostSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  const data = parsed.data;

  const slug = slugify(data.slug || data.title);
  if (!slug) return { fieldErrors: { slug: ["URL invalide."] } };

  const [conflict] = await db
    .select({ id: posts.id })
    .from(posts)
    .where(id ? and(eq(posts.slug, slug), ne(posts.id, id)) : eq(posts.slug, slug))
    .limit(1);
  if (conflict) return { fieldErrors: { slug: ["Cette URL est déjà utilisée par un autre article."] } };

  let coverImage = data.coverImage;
  const file = formData.get("coverFile");
  if (file instanceof File && file.size > 0) {
    try {
      coverImage = await saveImage(file, slug);
    } catch (e) {
      return { fieldErrors: { coverFile: [(e as Error).message] } };
    }
  }
  if (coverImage && !coverImage.startsWith("/uploads/")) coverImage = null;

  let publishedAt: Date | null = data.publishedAt ? new Date(data.publishedAt) : null;
  if (publishedAt && Number.isNaN(publishedAt.getTime())) publishedAt = null;
  if (data.status === "published" && !publishedAt) publishedAt = new Date();

  const values = {
    title: data.title,
    slug,
    excerpt: data.excerpt,
    content: data.content,
    coverImage,
    coverAlt: data.coverAlt,
    metaTitle: data.metaTitle,
    metaDescription: data.metaDescription,
    focusKeyword: data.focusKeyword,
    status: data.status,
    publishedAt,
  };

  let postId = id;
  if (id) {
    const [previous] = await db.select({ slug: posts.slug }).from(posts).where(eq(posts.id, id)).limit(1);
    if (!previous) return { error: "Article introuvable." };
    await db.update(posts).set(values).where(eq(posts.id, id));
    revalidatePublic(previous.slug, slug);
  } else {
    const [inserted] = await db
      .insert(posts)
      .values({ ...values, authorId: user.id })
      .$returningId();
    postId = inserted.id;
    revalidatePublic(slug);
  }

  revalidatePath("/admin/articles");
  redirect(`/admin/articles/${postId}?saved=1`);
}

export async function deletePost(formData: FormData) {
  await requireUser();
  const id = Number(formData.get("id"));
  if (!id) return;
  const [post] = await db.select({ slug: posts.slug }).from(posts).where(eq(posts.id, id)).limit(1);
  await db.delete(posts).where(eq(posts.id, id));
  revalidatePublic(post?.slug);
  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

export async function uploadContentImage(
  formData: FormData,
): Promise<{ url?: string; error?: string }> {
  await requireUser();
  const file = formData.get("file");
  if (!(file instanceof File)) return { error: "Aucun fichier." };
  try {
    const name = slugify(String(formData.get("name") ?? "").replace(/\.[a-z0-9]+$/i, ""));
    return { url: await saveImage(file, name) };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
