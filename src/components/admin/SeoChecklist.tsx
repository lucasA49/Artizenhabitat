"use client";

import { stripMarkdown, wordCount } from "@/lib/utils";

type Input = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  content: string;
  slug: string;
  focusKeyword: string;
  coverImage: boolean;
  coverAlt: string;
};

const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function analyzeSeo(i: Input) {
  const title = i.metaTitle || i.title;
  const description = i.metaDescription || i.excerpt;
  const kw = norm(i.focusKeyword.trim());
  const words = wordCount(i.content);
  const plain = norm(stripMarkdown(i.content));
  const firstParagraph = norm(stripMarkdown(i.content.split(/\n\s*\n/).find((p) => p.trim() && !p.trim().startsWith("#")) ?? ""));
  const h2Count = (i.content.match(/^##\s/gm) ?? []).length;
  const internalLinks = (i.content.match(/\]\((\/|https?:\/\/(www\.)?artizenhabitat)/g) ?? []).length;
  const imagesNoAlt = (i.content.match(/!\[\s*\]\(/g) ?? []).length;
  const kwCount = kw ? plain.split(kw).length - 1 : 0;
  const density = words && kw ? (kwCount * kw.split(/\s+/).length * 100) / words : 0;

  const checks: { ok: boolean; warn?: boolean; label: string }[] = [
    { ok: !!kw, label: "Mot-clé principal défini" },
    { ok: title.length >= 30 && title.length <= 60, warn: title.length > 0, label: `Titre SEO entre 30 et 60 caractères (${title.length})` },
    { ok: description.length >= 120 && description.length <= 160, warn: description.length > 0, label: `Meta description entre 120 et 160 caractères (${description.length})` },
    { ok: !!kw && norm(title).includes(kw), label: "Mot-clé présent dans le titre SEO" },
    { ok: !!kw && norm(description).includes(kw), label: "Mot-clé présent dans la meta description" },
    { ok: !!kw && norm(i.slug).includes(norm(kw).replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")), label: "Mot-clé présent dans l'URL" },
    { ok: !!kw && firstParagraph.includes(kw), label: "Mot-clé dans le premier paragraphe" },
    { ok: words >= 600, warn: words >= 300, label: `Contenu de 600 mots ou plus (${words})` },
    { ok: h2Count >= 2, warn: h2Count === 1, label: `Au moins 2 sous-titres H2 (${h2Count})` },
    { ok: density >= 0.5 && density <= 2.5, warn: density > 0, label: `Densité du mot-clé entre 0,5 % et 2,5 % (${density.toFixed(1)} %)` },
    { ok: internalLinks >= 1, label: "Au moins un lien interne (ex : vers /services ou /contact)" },
    { ok: i.coverImage, label: "Image de couverture ajoutée" },
    { ok: !i.coverImage || i.coverAlt.trim().length > 5, label: "Texte alternatif de la couverture renseigné" },
    { ok: imagesNoAlt === 0, label: "Toutes les images du contenu ont un texte alternatif" },
  ];
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
  return { checks, score };
}

export function SeoChecklist(props: Input) {
  const { checks, score } = analyzeSeo(props);
  const color = score >= 80 ? "text-green-700 bg-green-50" : score >= 50 ? "text-amber-700 bg-amber-50" : "text-red-700 bg-red-50";
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Analyse SEO</h3>
        <span className={`rounded-full px-3 py-1 text-sm font-bold ${color}`}>{score}/100</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-2">
            <span aria-hidden className={c.ok ? "text-green-600" : c.warn ? "text-amber-500" : "text-red-500"}>
              {c.ok ? "●" : "○"}
            </span>
            <span className={c.ok ? "text-ink-600" : "text-ink-600/70"}>{c.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
