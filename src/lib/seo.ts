import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Métadonnées standard d'une page : titre, description, canonical, OG, Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
    },
    twitter: { card: "summary_large_image", title, description },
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

export function organizationJsonLd() {
  const { contact, social } = siteConfig;
  const hasAddress = Boolean(contact.address.addressLocality);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ORG_ID,
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo-artizen.png"), width: 585, height: 343 },
    image: absoluteUrl("/logo-artizen.png"),
    priceRange: "€€",
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(hasAddress ? { address: { "@type": "PostalAddress", ...contact.address } } : {}),
    ...(contact.openingHoursSpec.length ? { openingHours: contact.openingHoursSpec } : {}),
    ...(siteConfig.areaServed.length
      ? { areaServed: siteConfig.areaServed.map((name) => ({ "@type": "City", name })) }
      : {}),
    ...(social.sameAs.length ? { sameAs: social.sameAs } : {}),
    knowsAbout: [
      "Pompe à chaleur",
      "Climatisation réversible",
      "Isolation des combles",
      "Isolation thermique par l'extérieur",
      "Ravalement de façade",
      "Rénovation énergétique",
    ],
    ...(siteConfig.rge.certified
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            name: "RGE — Reconnu Garant de l'Environnement",
            credentialCategory: "Qualification professionnelle",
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
