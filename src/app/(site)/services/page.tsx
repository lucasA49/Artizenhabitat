import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { RgeBadge } from "@/components/site/RgeBadge";
import { ServiceCard } from "@/components/site/ServiceCard";
import { energyServices, interiorServices, services } from "@/config/services";
import { absoluteUrl } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pompe à chaleur, isolation, ITE, ravalement — nos services",
  description:
    "Entreprise certifiée RGE : pompe à chaleur, climatisation, isolation des combles, isolation thermique par l'extérieur et ravalement de façade. Rénovation intérieure en complément.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Rénovation énergétique et travaux, par une entreprise RGE."
        intro="Pompe à chaleur, climatisation, isolation et façade : nos solutions pour réduire vos consommations, complétées par nos travaux de rénovation intérieure."
        breadcrumbs={[{ name: "Nos services", path: "/services" }]}
      />
      <section className="container-site py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl font-semibold sm:text-4xl">Rénovation énergétique</h2>
          <RgeBadge size="sm" />
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {energyServices.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>
      {interiorServices.length > 0 && (
        <section className="border-t border-line bg-white py-20 sm:py-24">
          <div className="container-site">
            <h2 className="text-3xl font-semibold sm:text-4xl">Rénovation intérieure</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {interiorServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services Artizen Habitat",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/services/${s.slug}`),
            name: s.title,
          })),
        }}
      />
    </>
  );
}
