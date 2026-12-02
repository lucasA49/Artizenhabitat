import type { Metadata } from "next";
import { services } from "@/config/services";
import { absoluteUrl, internationalPhone, siteConfig, withCity } from "@/config/site";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Suffixe ajouté par le template du layout : « | Artizen Habitat ». */
const TITLE_SUFFIX_LENGTH = ` | ${siteConfig.name}`.length;
/** Google coupe les titres au-delà d'environ 60 caractères. */
export const MAX_TITLE_LENGTH = 60;

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
};

/**
 * Métadonnées standard d'une page : titre, description, canonical, OG, Twitter.
 * - La ville principale (siteConfig.mainCity) est ajoutée au titre si elle tient dans les 60 caractères.
 * - Une image de partage est TOUJOURS fournie : un `openGraph` défini dans une page remplace
 *   entièrement celui du layout, l'image par défaut serait sinon perdue.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  local = true,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** Image de partage (chemin public, ex: /images/x.jpg). Défaut : visuel Open Graph du site. */
  image?: { url: string; alt: string; width?: number; height?: number };
  /** Ajouter la ville principale au titre (défaut : oui) */
  local?: boolean;
}): Metadata {
  const max = absoluteTitle ? MAX_TITLE_LENGTH : MAX_TITLE_LENGTH - TITLE_SUFFIX_LENGTH;
  const finalTitle = local ? withCity(title, max) : title;
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  return {
    title: absoluteTitle ? { absolute: finalTitle } : finalTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: finalTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: finalTitle, description, images: [ogImage.url] },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

const DAYS: Record<string, string> = {
  Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday",
};
const DAY_ORDER = Object.keys(DAYS);

/** "Mo-Fr 08:00-18:00" → OpeningHoursSpecification (format préféré par Google). */
function openingHoursSpecification(specs: string[]) {
  return specs.flatMap((spec) => {
    const m = spec.match(/^([A-Z][a-z])(?:-([A-Z][a-z]))?\s+(\d{2}:\d{2})-(\d{2}:\d{2})$/);
    if (!m) return [];
    const [, from, to = from, opens, closes] = m;
    const days = DAY_ORDER.slice(DAY_ORDER.indexOf(from), DAY_ORDER.indexOf(to) + 1).map((d) => DAYS[d]);
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes }];
  });
}

export function organizationJsonLd() {
  const { contact, social, legal } = siteConfig;
  const hasAddress = Boolean(contact.address.addressLocality);
  const sameAs = [...social.sameAs, ...(siteConfig.googleBusinessUrl ? [siteConfig.googleBusinessUrl] : [])];
  return {
    "@context": "https://schema.org",
    // Sous-types de HomeAndConstructionBusiness : chauffagiste (PAC, clim) + entreprise générale (isolation, façade)
    "@type": ["HVACBusiness", "GeneralContractor"],
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: legal.companyName,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo-artizen.png"), width: 585, height: 343 },
    image: [absoluteUrl("/images/hero-pac-maison.jpg"), absoluteUrl("/logo-artizen.png")],
    priceRange: "€€",
    currenciesAccepted: "EUR",
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: internationalPhone() } : {}),
    ...(contact.phone || contact.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            availableLanguage: "French",
            ...(contact.phone ? { telephone: internationalPhone() } : {}),
            ...(contact.email ? { email: contact.email } : {}),
          },
        }
      : {}),
    ...(hasAddress ? { address: { "@type": "PostalAddress", ...contact.address } } : {}),
    ...(siteConfig.geo ? { geo: { "@type": "GeoCoordinates", ...siteConfig.geo } } : {}),
    ...(siteConfig.googleBusinessUrl ? { hasMap: siteConfig.googleBusinessUrl } : {}),
    ...(contact.openingHoursSpec.length
      ? { openingHoursSpecification: openingHoursSpecification(contact.openingHoursSpec) }
      : {}),
    ...(siteConfig.areaServed.length
      ? {
          areaServed: siteConfig.areaServed.map((name) =>
            /\(\d{2,3}\)$/.test(name)
              ? { "@type": "AdministrativeArea", name: name.replace(/\s*\(\d+\)$/, "") }
              : { "@type": "City", name },
          ),
        }
      : { areaServed: { "@type": "Country", name: "France" } }),
    ...(legal.siret ? { taxID: legal.siret.replace(/\s/g, "") } : {}),
    ...(legal.vat ? { vatID: legal.vat } : {}),
    ...(siteConfig.foundingDate ? { foundingDate: siteConfig.foundingDate } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    knowsAbout: [
      "Pompe à chaleur",
      "Climatisation réversible",
      "Isolation des combles",
      "Isolation thermique par l'extérieur",
      "Ravalement de façade",
      "Rénovation énergétique",
      "MaPrimeRénov'",
      "Certificats d'économies d'énergie",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": `${absoluteUrl(`/services/${s.slug}`)}#service`, name: s.title },
      })),
    },
    ...(siteConfig.rge.certified
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            name: "RGE — Reconnu Garant de l'Environnement",
            credentialCategory: "Qualification professionnelle",
            ...(siteConfig.rge.numero ? { identifier: siteConfig.rge.numero } : {}),
            ...(siteConfig.rge.organisme
              ? { recognizedBy: { "@type": "Organization", name: siteConfig.rge.organisme } }
              : {}),
          },
        }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}
