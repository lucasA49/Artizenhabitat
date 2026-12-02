import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { CreditNotice } from "@/components/site/CreditNotice";
import { ServiceCard } from "@/components/site/ServiceCard";
import { getService, services } from "@/config/services";
import { absoluteUrl, financingUpTo, siteConfig, withCity } from "@/config/site";
import { faqJsonLd, ORG_ID, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: { url: service.image, alt: service.h1 ?? service.title },
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const isEnergy = service.category === "energie";
  const others = services.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3);
  const url = absoluteUrl(`/services/${service.slug}`);

  return (
    <>
      <PageHero
        eyebrow={isEnergy ? "Rénovation énergétique" : "Rénovation intérieure"}
        title={withCity(service.h1 ?? service.title)}
        intro={service.excerpt}
        image={service.image}
        breadcrumbs={[
          { name: "Nos services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      >
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-gold">
            {isEnergy ? "Étude & devis gratuits" : "Demander un devis"} <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <div className="container-site grid gap-16 py-20 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="space-y-6 text-xl leading-relaxed text-ink-700">
            {service.intro.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>

          <h2 className="mt-20 text-3xl font-semibold sm:text-4xl">Nos prestations</h2>
          <ul className="mt-8 border-t border-ink">
            {service.prestations.map((p, i) => (
              <li key={p} className="grid grid-cols-[3rem_1fr] border-b border-line py-5 text-lg">
                <span className="font-display text-sm text-gold-700">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 text-3xl font-semibold sm:text-4xl">Pourquoi nous confier ce projet</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-3">
            {service.benefits.map((b) => (
              <div key={b.title} className="border-t border-ink pt-5">
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-ink-600">{b.text}</p>
              </div>
            ))}
          </div>

          {service.aides && service.aides.length > 0 && (
            <div className="mt-20 bg-ink p-8 text-white sm:p-10">
              <p className="eyebrow text-gold-300">Aides possibles</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Des travaux finançables en partie</h2>
              <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {service.aides.map((a) => (
                  <li key={a} className="border-t border-white/20 py-4 font-medium">{a}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-white/60">
                Sous conditions d&apos;éligibilité (revenus, logement, performance des équipements).
              </p>
              <Link href="/aides" className="link-arrow mt-6 text-white hover:text-gold-300">
                Tout savoir sur les aides <ArrowRight className="size-4" />
              </Link>
            </div>
          )}

          <div className="mt-6 border border-line bg-white p-8 sm:p-10">
            <p className="eyebrow text-gold-700">Financement</p>
            <h2 className="mt-4 text-3xl font-semibold">Payez en mensualités{financingUpTo() ? `, ${financingUpTo()}` : ""}</h2>
            <p className="mt-4 text-ink-600">
              Votre projet de {service.title.toLowerCase()} peut être financé avec notre partenaire{" "}
              {siteConfig.financing.lender}, sous réserve d&apos;acceptation de votre dossier.
            </p>
            <Link href="/financement" className="link-arrow mt-6 text-ink hover:text-gold-700">
              Le financement en détail <ArrowRight className="size-4" />
            </Link>
            <CreditNotice className="mt-8 border-t border-line pt-6" />
          </div>

          <h2 className="mt-20 mb-8 text-3xl font-semibold sm:text-4xl">Questions fréquentes</h2>
          <Faq items={service.faq} />
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="space-y-8 lg:sticky lg:top-28">
            <div className="border border-line bg-white p-8">
              <p className="eyebrow text-gold-700">Devis gratuit</p>
              <p className="mt-4 font-display text-2xl font-semibold text-ink">Un projet de {service.title.toLowerCase()} ?</p>
              <p className="mt-3 text-ink-600">Visite technique et devis détaillé offerts, sans engagement.</p>
              <Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="btn-primary mt-8 w-full">
                Demander un devis
              </Link>
              {siteConfig.contact.phone && (
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="btn-outline mt-3 w-full">
                  {siteConfig.contact.phone}
                </a>
              )}
            </div>
            <nav aria-label="Autres services">
              <p className="eyebrow text-taupe-500">Autres services</p>
              <ul className="mt-4 border-t border-line">
                {services
                  .filter((s) => s.slug !== service.slug && s.category === service.category)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="group flex items-center justify-between border-b border-line py-4 text-ink hover:text-gold-700">
                        {s.title}
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-site">
          <h2 className="text-3xl font-semibold sm:text-4xl">Découvrez aussi</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Votre projet de ${service.title.toLowerCase()}`} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: withCity(service.h1 ?? service.title),
            serviceType: service.title,
            category: isEnergy ? "Rénovation énergétique" : "Rénovation intérieure",
            description: service.metaDescription,
            url,
            provider: { "@id": ORG_ID },
            image: absoluteUrl(service.image),
            ...(siteConfig.areaServed.length
              ? { areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })) }
              : {}),
            ...(service.aides?.length ? { termsOfService: `Aides possibles sous conditions : ${service.aides.join(", ")}.` } : {}),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.title,
              itemListElement: service.prestations.map((p) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: p },
              })),
            },
          },
          faqJsonLd(service.faq),
        ]}
      />
    </>
  );
}
