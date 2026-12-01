"use client";

import { useActionState, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { savePost, uploadContentImage, type PostFormState } from "@/actions/posts";
import { siteConfig } from "@/config/site";
import { slugify } from "@/lib/utils";
import { SeoChecklist } from "./SeoChecklist";

export type EditablePost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  status: "draft" | "published";
  publishedAt: string; // ISO
};

const empty: Omit<EditablePost, "id"> = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  coverAlt: "",
  metaTitle: "",
  metaDescription: "",
  focusKeyword: "",
  status: "draft",
  publishedAt: "",
};

const TOOLS: [string, string, string, string][] = [
  ["H2", "\n## ", "\n", "Sous-titre"],
  ["H3", "\n### ", "\n", "Sous-titre"],
  ["Gras", "**", "**", "texte"],
  ["Italique", "_", "_", "texte"],
  ["Lien", "[", "](/contact)", "texte du lien"],
  ["Liste", "\n- ", "\n", "élément"],
  ["Citation", "\n> ", "\n", "citation"],
];

function toLocalInput(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function Counter({ value, max, ideal }: { value: string; max: number; ideal?: [number, number] }) {
  const n = value.length;
  const ok = ideal ? n >= ideal[0] && n <= ideal[1] : n <= max;
  return <span className={`text-xs ${n > max ? "text-red-600" : ok ? "text-green-700" : "text-taupe-500"}`}>{n}/{max}</span>;
}

function Errors({ errors }: { errors?: string[] }) {
  return errors?.length ? <p className="mt-1 text-sm text-red-700">{errors[0]}</p> : null;
}

export function PostEditor({ post }: { post?: EditablePost }) {
  const [state, action, pending] = useActionState<PostFormState, FormData>(savePost, undefined);
  const [v, setV] = useState(post ?? { ...empty });
  const [slugTouched, setSlugTouched] = useState(Boolean(post?.slug));
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [coverPreview, setCoverPreview] = useState(post?.coverImage ?? "");
  const [publishedLocal, setPublishedLocal] = useState(() => toLocalInput(post?.publishedAt ?? ""));
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const fe = state?.fieldErrors ?? {};

  const set = <K extends keyof typeof v>(key: K, value: (typeof v)[K]) => setV((p) => ({ ...p, [key]: value }));
  const effectiveSlug = slugTouched ? v.slug : slugify(v.title);
  const seoTitle = v.metaTitle || v.title || "Titre de l'article";
  const seoDesc = v.metaDescription || v.excerpt || "Ajoutez une meta description pour contrôler l'extrait affiché par Google.";

  function insert(before: string, after = "", placeholder = "") {
    const el = textarea.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const selected = value.slice(s, e) || placeholder;
    const next = value.slice(0, s) + before + selected + after + value.slice(e);
    set("content", next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + before.length, s + before.length + selected.length);
    });
  }

  async function onContentImage(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setUploadError("");
    const fd = new FormData();
    fd.set("file", file);
    fd.set("name", file.name);
    const res = await uploadContentImage(fd);
    setUploading(false);
    if (res.error || !res.url) return setUploadError(res.error ?? "Échec de l'envoi.");
    insert(`\n![`, `](${res.url})\n`, "Description de l'image");
  }

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="slug" value={effectiveSlug} />
      <input type="hidden" name="coverImage" value={v.coverImage} />
      <input type="hidden" name="publishedAt" value={publishedLocal ? new Date(publishedLocal).toISOString() : ""} />

      <div className="space-y-6">
        {state?.error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.error}</p>}
        {Object.keys(fe).length > 0 && (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">Merci de corriger les champs en erreur.</p>
        )}

        <section className="space-y-5 rounded-2xl border border-line bg-white p-6">
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="title" className="label">Titre de l&apos;article (H1)</label>
              <Counter value={v.title} max={200} />
            </div>
            <input id="title" name="title" required value={v.title} onChange={(e) => set("title", e.target.value)} className="field text-lg font-semibold" />
            <Errors errors={fe.title} />
          </div>
          <div>
            <label htmlFor="slug-input" className="label">URL</label>
            <div className="flex items-center rounded-xl border border-line bg-sand/40 pl-4 focus-within:border-gold-500">
              <span className="shrink-0 text-sm text-taupe-500">/blog/</span>
              <input
                id="slug-input"
                value={effectiveSlug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", slugify(e.target.value) + (e.target.value.endsWith("-") ? "-" : ""));
                }}
                className="w-full bg-transparent px-1 py-3 outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-taupe-500">Courte, en minuscules, avec le mot-clé principal. Évitez de la modifier après publication.</p>
            <Errors errors={fe.slug} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="excerpt" className="label">Chapô / résumé</label>
              <Counter value={v.excerpt} max={320} ideal={[120, 220]} />
            </div>
            <textarea id="excerpt" name="excerpt" rows={3} value={v.excerpt} onChange={(e) => set("excerpt", e.target.value)} className="field" />
            <Errors errors={fe.excerpt} />
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3">
            <div className="flex flex-wrap gap-1" role="toolbar" aria-label="Mise en forme">
              {TOOLS.map(([label, before, after, placeholder]) => (
                <button key={label} type="button" onClick={() => insert(before, after, placeholder)} disabled={tab === "preview"} className="rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-sand disabled:opacity-40">
                  {label}
                </button>
              ))}
              <label className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-sand ${tab === "preview" ? "pointer-events-none opacity-40" : ""}`}>
                {uploading ? "Envoi…" : "Image"}
                <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => { onContentImage(e.target.files?.[0]); e.target.value = ""; }} />
              </label>
            </div>
            <div className="flex rounded-lg bg-sand p-1 text-sm">
              {(["write", "preview"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-md px-3 py-1 font-medium ${tab === t ? "bg-white shadow-sm" : "text-taupe-600"}`}>
                  {t === "write" ? "Écrire" : "Aperçu"}
                </button>
              ))}
            </div>
          </div>
          {uploadError && <p className="px-4 pt-3 text-sm text-red-700">{uploadError}</p>}
          <textarea
            ref={textarea}
            id="content"
            name="content"
            aria-label="Contenu (Markdown)"
            value={v.content}
            onChange={(e) => set("content", e.target.value)}
            rows={24}
            className={`w-full resize-y rounded-b-2xl p-5 font-mono text-sm leading-relaxed outline-none ${tab === "preview" ? "hidden" : ""}`}
            placeholder={"Rédigez votre article en Markdown.\n\n## Un sous-titre\n\nUn paragraphe avec un **mot important** et un [lien vers nos services](/services)."}
          />
          {tab === "preview" && (
            <div className="prose max-w-none p-6 prose-headings:font-display">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{v.content || "_Rien à afficher._"}</ReactMarkdown>
            </div>
          )}
          <Errors errors={fe.content} />
        </section>

        <section className="space-y-4 rounded-2xl border border-line bg-white p-6">
          <h2 className="font-bold">Référencement (SEO)</h2>
          <div>
            <label htmlFor="focusKeyword" className="label">Mot-clé principal</label>
            <input id="focusKeyword" name="focusKeyword" value={v.focusKeyword} onChange={(e) => set("focusKeyword", e.target.value)} placeholder="ex : rénovation salle de bain" className="field" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="metaTitle" className="label">Titre SEO (balise title)</label>
              <Counter value={v.metaTitle || v.title} max={60} ideal={[30, 60]} />
            </div>
            <input id="metaTitle" name="metaTitle" value={v.metaTitle} maxLength={80} onChange={(e) => set("metaTitle", e.target.value)} placeholder={v.title || "Par défaut : titre de l'article"} className="field" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="metaDescription" className="label">Meta description</label>
              <Counter value={v.metaDescription || v.excerpt} max={160} ideal={[120, 160]} />
            </div>
            <textarea id="metaDescription" name="metaDescription" rows={3} maxLength={180} value={v.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} placeholder="Par défaut : le chapô" className="field" />
          </div>
          <div className="rounded-xl border border-line p-4" aria-label="Aperçu Google">
            <p className="text-xs text-taupe-500">Aperçu dans Google</p>
            <p className="mt-2 truncate text-sm text-[#202124]">{siteConfig.url.replace(/^https?:\/\//, "")} › blog › {effectiveSlug || "…"}</p>
            <p className="truncate text-xl text-[#1a0dab]">{seoTitle} | {siteConfig.name}</p>
            <p className="line-clamp-2 text-sm text-[#4d5156]">{seoDesc}</p>
          </div>
        </section>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <section className="space-y-4 rounded-2xl border border-line bg-white p-5">
          <h2 className="font-bold">Publication</h2>
          <div>
            <label htmlFor="status" className="label">Statut</label>
            <select id="status" name="status" value={v.status} onChange={(e) => set("status", e.target.value as "draft" | "published")} className="field">
              <option value="draft">Brouillon</option>
              <option value="published">Publié</option>
            </select>
          </div>
          <div>
            <label htmlFor="publishedLocal" className="label">Date de publication</label>
            <input id="publishedLocal" type="datetime-local" value={publishedLocal} onChange={(e) => setPublishedLocal(e.target.value)} className="field" suppressHydrationWarning />
            <p className="mt-1 text-xs text-taupe-500">Vide = maintenant. Une date future programme l&apos;article.</p>
          </div>
          <button type="submit" disabled={pending} className="btn-gold w-full">
            {pending ? "Enregistrement…" : v.status === "published" ? "Publier / mettre à jour" : "Enregistrer le brouillon"}
          </button>
        </section>

        <section className="space-y-4 rounded-2xl border border-line bg-white p-5">
          <h2 className="font-bold">Image de couverture</h2>
          {coverPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverPreview} alt="" className="aspect-[16/9] w-full rounded-xl object-cover" />
          )}
          <input
            type="file"
            name="coverFile"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setCoverPreview(URL.createObjectURL(f));
            }}
            className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
          />
          <p className="text-xs text-taupe-500">JPG, PNG, WebP ou AVIF · 5 Mo max · idéalement 1600×900 px.</p>
          <Errors errors={fe.coverFile} />
          {coverPreview && (
            <button type="button" onClick={() => { set("coverImage", ""); setCoverPreview(""); }} className="text-xs font-semibold text-red-700">
              Retirer l&apos;image
            </button>
          )}
          <div>
            <label htmlFor="coverAlt" className="label">Texte alternatif (alt)</label>
            <input id="coverAlt" name="coverAlt" value={v.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} placeholder="Décrivez l'image (utile pour Google Images)" className="field" />
          </div>
        </section>

        <SeoChecklist
          title={v.title}
          metaTitle={v.metaTitle}
          metaDescription={v.metaDescription}
          excerpt={v.excerpt}
          content={v.content}
          slug={effectiveSlug}
          focusKeyword={v.focusKeyword}
          coverImage={Boolean(coverPreview)}
          coverAlt={v.coverAlt}
        />
      </aside>
    </form>
  );
}
