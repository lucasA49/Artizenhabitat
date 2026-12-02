import { siteConfig } from "@/config/site";

/**
 * Mentions obligatoires de toute publicité pour un crédit (Code de la consommation,
 * art. L312-5 et suivants). À afficher partout où le financement est mis en avant.
 */
export function CreditNotice({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const { lender, orias, intermediaryOrias } = siteConfig.financing;
  const light = tone === "light";
  return (
    <div className={`text-sm ${light ? "text-white/60" : "text-ink-600"} ${className}`}>
      <p className={`font-semibold ${light ? "text-white" : "text-ink"}`}>
        Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.
      </p>
      <p className="mt-2">
        Offre de crédit affecté sous réserve d&apos;acceptation du dossier par {lender}, prêteur
        {orias ? ` (ORIAS n° ${orias})` : ""}. {siteConfig.name} intervient en qualité d&apos;intermédiaire de crédit à
        titre non exclusif et apporte son concours à la réalisation d&apos;opérations de crédit sans agir en qualité de
        prêteur{intermediaryOrias ? ` (ORIAS n° ${intermediaryOrias}, www.orias.fr)` : ""}. Vous disposez d&apos;un délai de rétractation de 14 jours.
      </p>
    </div>
  );
}
