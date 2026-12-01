import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; path: string }[]; tone?: "dark" | "light" }) {
  const all = [{ name: "Accueil", path: "/" }, ...items];
  const light = tone === "light";
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="text-[13px]">
        <ol className={`flex flex-wrap items-center gap-2 ${light ? "text-white/70" : "text-taupe-500"}`}>
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className={`line-clamp-1 ${light ? "text-white" : "text-ink"}`}>{item.name}</span>
              ) : (
                <Link href={item.path} className={light ? "hover:text-white" : "hover:text-ink"}>{item.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </>
  );
}
