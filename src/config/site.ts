/**
 * Configuration centrale du site.
 * Ces valeurs alimentent : métadonnées, sitemap, robots.txt, manifest,
 * données structurées JSON-LD, en-tête, pied de page et page contact.
 *
 * ⚠️ SEO LOCAL : renseignez au minimum `contact` et `areaServed`.
 * C'est le facteur n°1 pour apparaître sur « rénovation + votre ville ».
 */
export const siteConfig = {
  name: "Artizen Habitat",
  shortName: "Artizen",
  tagline: "Rénovation & Aménagement",
  description:
    "Artizen Habitat, entreprise certifiée RGE : pompe à chaleur, climatisation, isolation des combles, isolation thermique par l'extérieur (ITE) et ravalement de façade. Étude et devis gratuits, aides à la rénovation énergétique sous conditions.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "fr_FR",
  language: "fr",
  themeColor: "#050608",
  keywords: [
    "entreprise RGE",
    "installateur pompe à chaleur",
    "pompe à chaleur air eau",
    "climatisation réversible",
    "isolation des combles",
    "isolation thermique par l'extérieur",
    "ITE",
    "ravalement de façade",
    "rénovation énergétique",
    "MaPrimeRénov'",
  ],
  /**
   * Certification RGE — affichée sur tout le site.
   * Renseignez l'organisme (Qualibat, Qualit'EnR / QualiPAC…) et le numéro de
   * certificat : c'est un vrai gage de confiance, et vérifiable sur france-renov.gouv.fr.
   */
  rge: {
    certified: true,
    organisme: "",
    numero: "",
    /** ex: ["QualiPAC", "Qualibat 7131 — Isolation thermique par l'extérieur"] */
    qualifications: [] as string[],
  },
  /** Villes / départements desservis (ex: ["Lyon", "Villeurbanne", "Rhône (69)"]) */
  areaServed: [] as string[],
  contact: {
    email: "",
    phone: "", // format international conseillé : "+33 6 12 34 56 78"
    address: {
      streetAddress: "",
      postalCode: "",
      addressLocality: "",
      addressRegion: "",
      addressCountry: "FR",
    },
    openingHours: "Du lundi au vendredi, 8h – 18h",
    /** Format schema.org, ex: ["Mo-Fr 08:00-18:00"] */
    openingHoursSpec: ["Mo-Fr 08:00-18:00"],
  },
  legal: {
    companyName: "Artizen Habitat",
    siret: "",
    publisher: "", // directeur de la publication
    host: "Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chypre",
  },
  social: {
    twitter: "", // ex: "@artizenhabitat"
    sameAs: [] as string[], // URLs Facebook, Instagram, LinkedIn, Google Business…
  },
};

export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/aides-et-rge", label: "Aides & RGE" },
  { href: "/blog", label: "Conseils" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
