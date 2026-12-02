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
    "Artizen Habitat, entreprise RGE à Cholet et dans le Grand Ouest : pompe à chaleur, climatisation, isolation, ITE et ravalement de façade. Devis gratuit.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "fr_FR",
  language: "fr",
  themeColor: "#050608",
  keywords: [
    "pompe à chaleur Cholet",
    "isolation Cholet",
    "entreprise RGE Cholet",
    "rénovation énergétique Grand Ouest",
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
  /**
   * ⭐ SEO LOCAL — ville principale, ajoutée automatiquement aux titres Google,
   * au H1 de l'accueil et des pages services (ex: "Angers" → « Pompe à chaleur à Angers »).
   * Laisser vide tant que l'adresse n'est pas définitive.
   */
  mainCity: "Cholet",
  /** Villes / départements desservis (ex: ["Lyon", "Villeurbanne", "Rhône (69)"]) */
  areaServed: ["Cholet", "Grand Ouest"] as string[],
  /** Coordonnées GPS de l'entreprise (clic droit sur Google Maps) — ex: { latitude: 47.47, longitude: -0.55 } */
  geo: null as { latitude: number; longitude: number } | null,
  /** Lien de la fiche Google Business Profile (« Partager » → copier le lien) */
  googleBusinessUrl: "https://share.google/VyFC0dfElsoyYr3q6",
  /** Année de création, ex: "2019" */
  foundingDate: "2026-02-02",
  contact: {
    email: "",
    /** Affiché tel quel ; converti en +33 pour les données structurées */
    phone: "07 66 90 48 26",
    address: {
      streetAddress: "21 Rue du Bocage",
      postalCode: "49300",
      addressLocality: "Cholet",
      addressRegion: "Pays de la Loire",
      addressCountry: "FR",
    },
    openingHours: "Du lundi au vendredi, 8h – 20h",
    /** Format schema.org, ex: ["Mo-Fr 08:00-18:00"] */
    openingHoursSpec: ["Mo-Fr 08:00-20:00"],
  },
  legal: {
    companyName: "Artizen Habitat",
    legalForm: "SASU (société par actions simplifiée unipersonnelle)",
    capital: "7 500 €",
    siren: "101 125 656",
    siret: "101 125 656 00013",
    rcs: "101 125 656 R.C.S. Angers",
    vat: "FR71101125656",
    naf: "47.99A",
    publisher: "Adrien Aivand Assadi, Président", // directeur de la publication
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

/** Ajoute « à <ville> » si une ville principale est définie et que le texte reste ≤ maxLength. */
export function withCity(text: string, maxLength = Infinity) {
  const city = siteConfig.mainCity;
  if (!city) return text;
  const local = `${text} à ${city}`;
  return local.length <= maxLength ? local : text;
}

/** "07 66 90 48 26" → "+33766904826" (lien tel: et schema.org) */
export function internationalPhone(phone = siteConfig.contact.phone) {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `+33${digits.slice(1)}` : digits;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
