import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/site/ContactForm";
import { Clock, Mail, Phone, Pin } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { absoluteUrl, siteConfig } from "@/config/site";
import { ORG_ID, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Devis gratuit pompe à chaleur",
  description:
    "Contactez Artizen Habitat, entreprise RGE, pour votre pompe à chaleur, climatisation, isolation ou ravalement de façade. Visite technique et devis gratuits, sans engagement.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const city = [contact.address.postalCode, contact.address.addressLocality].filter(Boolean).join(" ");
  const items = [
    contact.phone && { icon: Phone, label: "Téléphone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    contact.email && { icon: Mail, label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
    city && { icon: Pin, label: "Adresse", value: [contact.address.streetAddress, city].filter(Boolean).join(", ") },
    { icon: Clock, label: "Horaires", value: contact.openingHours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet."
        intro="Décrivez-nous vos travaux : nous vous recontactons rapidement pour convenir d'une visite technique et établir un devis gratuit."
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="container-site grid gap-16 py-20 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-semibold">Nos coordonnées</h2>
          <dl className="mt-8 border-t border-ink">
            {items.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-line py-5">
                <Icon className="mt-0.5 size-5 text-gold-600" />
                <div>
                  <dt className="eyebrow text-taupe-500">{label}</dt>
                  <dd className="mt-1.5 text-lg font-medium text-ink">
                    {href ? <a href={href} className="hover:text-gold-700">{value}</a> : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          {siteConfig.googleBusinessUrl && (
            <a href={siteConfig.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8 w-full">
              Itinéraire & avis sur Google
            </a>
          )}
          {siteConfig.areaServed.length > 0 && (
            <div className="mt-10">
              <h2 className="eyebrow text-taupe-500">Zone d&apos;intervention</h2>
              <p className="mt-3 text-ink">{siteConfig.areaServed.join(", ")}</p>
            </div>
          )}
          <div className="relative mt-10 hidden aspect-[4/5] lg:block">
            <Image src="/images/salle-de-bain-2.jpg" alt="Salle de bain rénovée avec douche vitrée" fill sizes="30vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="text-2xl font-semibold">Demande de devis</h2>
          <p className="mt-2 text-ink-600">Les champs marqués d&apos;un astérisque sont obligatoires.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact"),
          name: "Contact — Artizen Habitat",
          about: { "@id": ORG_ID },
        }}
      />
    </>
  );
}
