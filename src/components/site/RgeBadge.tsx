import { siteConfig } from "@/config/site";

/**
 * Badge typographique « Certifié RGE ».
 * Ce n'est PAS le logo officiel : ajoutez celui fourni par votre organisme
 * certificateur (Qualibat, Qualit'EnR…) si vous souhaitez l'afficher.
 */
export function RgeBadge({ tone = "dark", size = "md" }: { tone?: "dark" | "light"; size?: "sm" | "md" }) {
  const { rge } = siteConfig;
  if (!rge.certified) return null;
  const light = tone === "light";
  return (
    <div
      className={`inline-flex items-stretch border ${light ? "border-white/40 text-white" : "border-ink text-ink"} ${size === "sm" ? "text-[11px]" : "text-xs"}`}
      aria-label="Entreprise certifiée RGE, Reconnu Garant de l'Environnement"
    >
      <span className={`flex items-center px-3 font-display font-bold tracking-[0.12em] ${size === "sm" ? "text-sm" : "text-lg"} ${light ? "bg-white text-ink" : "bg-ink text-white"}`}>
        RGE
      </span>
      <span className="flex flex-col justify-center px-3 py-1.5 leading-tight">
        <span className="font-semibold tracking-wide uppercase">Entreprise certifiée</span>
        <span className={light ? "text-white/70" : "text-ink-600"}>
          Reconnu Garant de l&apos;Environnement{rge.numero ? ` · n° ${rge.numero}` : ""}
        </span>
      </span>
    </div>
  );
}
