import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { ArrowRight } from "@/components/site/Icons";
import { PostCard } from "@/components/site/PostCard";
import { CreditNotice } from "@/components/site/CreditNotice";
import { SectionHeading } from "@/components/site/SectionHeading";
import { energyServices, interiorServices } from "@/config/services";
import { financingUpTo, siteConfig, withCity } from "@/config/site";
import { getPublishedPosts } from "@/lib/posts";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: siteConfig.mainCity
    ? `Pompe à chaleur & isolation à ${siteConfig.mainCity} | ${siteConfig.name}`
    : `Pompe à chaleur, isolation, façade | ${siteConfig.name}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
  local: false,
});

const aides = ["MaPrimeRénov'", "Primes CEE", "Éco-prêt à taux zéro", "TVA à 5,5 %"];

const steps = [
  { title: "Visite & diagnostic", text: "Nous étudions votre logement, votre chauffage actuel et votre isolation pour cibler les travaux vraiment utiles." },
  { title: "Étude, devis & aides", text: "Vous recevez un devis détaillé et la liste des aides auxquelles votre projet peut ouvrir droit." },
  { title: "Travaux", text: "Nos équipes réalisent l'installation ou l'isolation dans les règles de l'art, chantier protégé et nettoyé." },
  { title: "Mise en service & suivi", text: "Réglages, explications, documents pour vos aides, puis entretien si vous le souhaitez." },
];

const faq = [
  {
    q: "Proposez-vous un financement ?",
    a: `Oui. Vous pouvez financer vos travaux en mensualités${financingUpTo() ? `, ${financingUpTo()},` : ""} avec ${siteConfig.financing.lender}, sous réserve d'acceptation de votre dossier. Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.`,
  },
  {
    q: "Dans quels secteurs intervenez-vous ?",
    a: "Nous sommes basés à Cholet et intervenons en Maine-et-Loire (49), Loire-Atlantique (44), Vendée (85) et Deux-Sèvres (79).",
  },
  {
    q: "Par quels travaux commencer ?",
    a: "En général par l'isolation (combles, puis murs), qui réduit les besoins de chauffage, puis par le système de chauffage (pompe à chaleur) dimensionné sur un logement mieux isolé. La visite technique permet de définir les priorités.",
  },
  {
    q: "Quelles aides puis-je obtenir ?",
    a: "Selon vos revenus, votre logement et les travaux : MaPrimeRénov', primes CEE, éco-prêt à taux zéro et TVA à taux réduit. Nous vous indiquons les aides envisageables au moment du devis.",
  },
  { q: "La visite et le devis sont-ils payants ?", a: "Non. La visite technique et le devis sont gratuits et sans engagement." },
];

export default async function HomePage() {
  const posts = await getPublishedPosts(3);
  const [first, second, ...rest] = energyServices;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex h-[calc(100svh-7.5rem)] max-h-[880px] min-h-[640px] items-end overflow-hidden bg-ink">
        <Image
          src="/images/hero-pac-maison.jpg"
          alt="Maison individuelle équipée d'une pompe à chaleur extérieure"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/55 sm:bg-transparent sm:bg-gradient-to-r sm:from-black/85 sm:via-black/55 sm:to-black/5" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" aria-hidden />
        <div className="container-site pt-20 pb-14 sm:pb-20">
          <h1 className="max-w-3xl text-[2.6rem] leading-[1.02] font-semibold text-balance text-white sm:text-7xl">
            {withCity("Pompe à chaleur, isolation, façade")}.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-pretty text-white/85 sm:text-xl">
            Réduisez durablement vos factures d&apos;énergie avec une entreprise
            {siteConfig.mainCity ? <> basée à {siteConfig.mainCity}, présente en Maine-et-Loire, Loire-Atlantique, Vendée et Deux-Sèvres</> : " de confiance"}.
            Vos travaux peuvent être financés en partie par les aides de l&apos;État.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-gold">
              Étude & devis gratuits <ArrowRight className="size-4" />
            </Link>
            <Link href="/aides" className="btn-outline-light">Quelles aides pour mon projet ?</Link>
          </div>
        </div>
      </section>

      {/* BANDEAU ATOUTS */}
      <section aria-label="Nos atouts" className="border-b border-line bg-white">
        <ul className="container-site grid sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Financement", `${financingUpTo() || "en mensualités"}, sous réserve d'acceptation`],
            ["Aides de l'État", "MaPrimeRénov', CEE… sous conditions"],
            ["Étude & devis", "gratuits et sans engagement"],
            ["Interlocuteur unique", "de la visite à la mise en service"],
          ].map(([a, b], i) => (
            <li key={a} className={`border-b border-line py-6 sm:px-6 lg:border-b-0 ${i % 2 ? "sm:border-l" : ""} ${i > 0 ? "lg:border-l" : "lg:pl-0"} sm:first:pl-0`}>
              <p className="font-display text-lg font-semibold text-ink">{a}</p>
              <p className="text-sm text-ink-600">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES ÉNERGIE */}
      <section className="py-24 sm:py-32" aria-labelledby="services-titre">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div id="services-titre">
              <SectionHeading
                index="01"
                eyebrow="Rénovation énergétique"
                title="Nos solutions pour consommer moins."
                intro="Cinq expertises complémentaires pour un logement plus économe et plus confortable."
              />
            </div>
            <Link href="/services" className="link-arrow shrink-0 self-start text-ink hover:text-gold-700 md:self-auto">
              Tous nos services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {[first, second].map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden bg-ink p-8 sm:p-10">
                <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/5" aria-hidden />
                {s.highlight && <p className="eyebrow text-gold-300">{s.highlight}</p>}
                <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-white/80">{s.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  Découvrir <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {rest.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden bg-ink p-7">
                <Image src={s.image} alt={s.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/5" aria-hidden />
                {s.highlight && <p className="eyebrow text-gold-300">{s.highlight}</p>}
                <h3 className="mt-3 text-2xl font-semibold text-white">{s.title}</h3>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  Découvrir <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AIDES & FINANCEMENT */}
      <section className="bg-ink py-24 text-white sm:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              dark
              index="02"
              eyebrow="Aides & financement"
              title="Des travaux aidés, et financés en mensualités."
            />
            <p className="mt-8 text-lg text-white/70">
              MaPrimeRénov&apos;, primes CEE, éco-prêt à taux zéro : nous vous indiquons dès le devis les aides
              envisageables pour votre projet. Pour le reste à charge, vous pouvez étaler le paiement en
              mensualités{financingUpTo() ? `, ${financingUpTo()},` : ""} avec {siteConfig.financing.lender}.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/aides" className="btn-gold">
                Les aides en détail <ArrowRight className="size-4" />
              </Link>
              <Link href="/financement" className="btn-outline-light">Le financement</Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ul className="border-t border-white/20">
              {aides.map((a) => (
                <li key={a} className="flex items-center justify-between border-b border-white/20 py-5">
                  <span className="font-display text-2xl font-semibold">{a}</span>
                  <span className="text-xs tracking-wider text-white/50 uppercase">sous conditions</span>
                </li>
              ))}
            </ul>
            <CreditNotice tone="light" className="mt-8" />
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="container-site grid gap-16 py-24 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading index="03" eyebrow="Notre méthode" title="De l'étude à la mise en service." />
          <div className="relative mt-12 hidden aspect-[4/5] lg:block">
            <Image src="/images/service-isolation-combles.jpg" alt="Combles en cours d'isolation" fill sizes="40vw" className="object-cover" />
          </div>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-ink py-8 last:border-b">
              <span className="font-display text-sm font-medium text-gold-700">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-ink-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* AVIS GOOGLE (affiché seulement si GOOGLE_PLACES_API_KEY est configurée) */}
      <GoogleReviews />

      {/* TRAVAUX INTÉRIEURS */}
      {interiorServices.length > 0 && (
        <section className="border-t border-line bg-white py-20 sm:py-24">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Et aussi" title="Rénovation intérieure." intro="Pour compléter vos travaux, nous intervenons aussi à l'intérieur." />
            </div>
            <ul className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:col-start-6">
              {interiorServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between border-b border-line py-5 text-lg text-ink hover:text-gold-700">
                    {s.title}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="border-t border-line py-24 sm:py-32">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading eyebrow="Conseils" title="Bien rénover, mieux consommer." />
              <Link href="/blog" className="link-arrow shrink-0 self-start text-ink hover:text-gold-700 md:self-auto">
                Tous les articles <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="container-site grid gap-12 py-24 sm:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions fréquentes" title="Vos questions, nos réponses." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faq} />
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd(faq)} />

      <CtaBand
        title="Votre étude gratuite"
        text="Pompe à chaleur, isolation ou façade : décrivez-nous votre logement, nous revenons vers vous rapidement pour une visite et un devis détaillé."
        image="/images/facade-finie.jpg"
      />
    </>
  );
}
