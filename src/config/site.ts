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
    "Artizen Habitat à Cholet (49, 44, 85, 79) : pompe à chaleur, climatisation, isolation, ITE et ravalement de façade. Devis gratuit, financement en mensualités.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "fr_FR",
  language: "fr",
  themeColor: "#050608",
  keywords: [
    "pompe à chaleur Cholet",
    "isolation Cholet",
    "rénovation énergétique Cholet",
    "pompe à chaleur Maine-et-Loire",
    "pompe à chaleur Vendée",
    "rénovation énergétique Grand Ouest",
    "installateur pompe à chaleur",
    "pompe à chaleur air eau",
    "climatisation réversible",
    "isolation des combles",
    "isolation thermique par l'extérieur",
    "ITE",
    "ravalement de façade",
    "rénovation énergétique",
    "financement travaux rénovation",
  ],
  /**
   * Certification RGE. ⚠️ Ne passer `certified` à true qu'avec un certificat valide
   * (vérifiable sur france-renov.gouv.fr) : sinon, pratique commerciale trompeuse.
   * À false, le badge et toute mention RGE disparaissent du site.
   */
  rge: {
    certified: false,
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
  areaServed: ["Cholet", "Maine-et-Loire (49)", "Loire-Atlantique (44)", "Vendée (85)", "Deux-Sèvres (79)"] as string[],
  /** Coordonnées GPS de l'entreprise (clic droit sur Google Maps) — ex: { latitude: 47.47, longitude: -0.55 } */
  geo: null as { latitude: number; longitude: number } | null,
  /** Lien de la fiche Google Business Profile (« Partager » → copier le lien) */
  googleBusinessUrl: "https://share.google/VyFC0dfElsoyYr3q6",
  /** Carte Google intégrée de la fiche (sans clé) : note et nombre d'avis à jour */
  googleMapsEmbedUrl: "https://www.google.com/maps?cid=11157062767643101170&hl=fr&output=embed",
  /** Année de création, ex: "2019" */
  foundingDate: "2026-02-02",
  contact: {
    email: "contact.artizenhabitat@gmail.com",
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
  /**
   * Financement des travaux (crédit affecté). Les mentions légales du crédit sont
   * affichées sur /financement et dans les mentions légales.
   */
  financing: {
    lender: "Franfinance",
    /**
     * Durée maximale affichée (ex: 180). ⚠️ Afficher un chiffre impose un exemple représentatif
     * du crédit (montant, TAEG, mensualités, coût total) : laisser à null tant qu'il n'est pas fourni.
     */
    maxMonths: null as number | null,
    /** N° ORIAS du prêteur, tel qu'indiqué par l'entreprise */
    orias: "07 008 346",
    /** N° ORIAS d'Artizen Habitat en tant qu'intermédiaire (à renseigner : obligatoire) */
    intermediaryOrias: "26 013 020",
  },
  social: {
    twitter: "", // ex: "@artizenhabitat"
    sameAs: [] as string[], // URLs Facebook, Instagram, LinkedIn, Google Business…
  },
};

export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/aides", label: "Aides" },
  { href: "/financement", label: "Financement" },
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

/** « jusqu'à 180 mois » si une durée est configurée, sinon "" */
export function financingUpTo() {
  const m = siteConfig.financing.maxMonths;
  return m ? `jusqu'à ${m} mois` : "";
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
