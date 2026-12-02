import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CreditNotice } from "@/components/site/CreditNotice";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { energyServices } from "@/config/services";
import { financingUpTo, siteConfig } from "@/config/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aides rénovation énergétique",
  description:
    "MaPrimeRénov', primes CEE, éco-PTZ, TVA réduite : quelles aides pour votre pompe à chaleur, votre isolation ou votre ITE ? Les dispositifs et leurs conditions.",
  path: "/aides",
});

const aides = [
  {
    name: "MaPrimeRénov'",
    text: "Aide de l'État pour les travaux de rénovation énergétique (isolation, pompe à chaleur air/eau…). Son montant dépend de vos revenus et des travaux réalisés.",
  },
  {
    name: "Primes CEE",
    text: "Les certificats d'économies d'énergie obligent les fournisseurs d'énergie à financer une partie de vos travaux, sous forme de prime.",
  },
  {
    name: "Éco-prêt à taux zéro",
    text: "Un prêt sans intérêts pour financer le reste à charge de vos travaux de rénovation énergétique, sous conditions.",
  },
  {
    name: "TVA à taux réduit",
    text: "Les travaux d'amélioration de la performance énergétique d'un logement de plus de deux ans peuvent bénéficier d'une TVA à 5,5 %.",
  },
];

const faq = [
  {
    q: "Comment savoir à quelles aides j'ai droit ?",
    a: "Cela dépend de vos revenus, de votre logement et des travaux envisagés. Lors de la visite, nous étudions votre situation et vous indiquons les aides envisageables. Vous pouvez aussi faire une simulation sur france-renov.gouv.fr.",
  },
  {
    q: "Peut-on combiner les aides et un financement ?",
    a: `Oui. Les aides réduisent le coût de vos travaux, et le reste à charge peut être financé en mensualités${financingUpTo() ? `, ${financingUpTo()},` : ""} avec ${siteConfig.financing.lender}, sous réserve d'acceptation du dossier.`,
  },
  {
    q: "Les aides sont-elles cumulables ?",
    a: "Plusieurs aides peuvent souvent se cumuler (par exemple MaPrimeRénov', CEE et éco-PTZ), dans certaines limites. Les règles évoluent régulièrement : nous vous indiquons celles qui s'appliquent à votre projet au moment du devis.",
  },
];

export default function AidesPage() {
  return (
    <>
      <PageHero
        eyebrow="Aides à la rénovation"
        title="Financez vos travaux grâce aux aides à la rénovation énergétique."
        intro="MaPrimeRénov', primes CEE, éco-prêt à taux zéro, TVA réduite : nous vous aidons à y voir clair dès le devis sur les aides envisageables pour votre projet."
        image="/images/facade-finie.jpg"
        breadcrumbs={[{ name: "Aides", path: "/aides" }]}
      />

      {/* AIDES + FINANCEMENT */}
      <section className="container-site grid gap-16 py-24 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading index="01" eyebrow="Notre accompagnement" title="Des aides, et un financement pour le reste." />
          <div className="mt-8 space-y-5 text-lg text-ink-600">
            <p>
              Dès la visite technique, nous étudions votre projet et vous indiquons les aides auxquelles vos travaux
              peuvent ouvrir droit, selon vos revenus et votre logement.
            </p>
            <p>
              Pour le reste à charge, vous pouvez étaler le paiement de vos travaux en mensualités
              {financingUpTo() ? `, ${financingUpTo()},` : ""} avec notre partenaire {siteConfig.financing.lender}, sous réserve
              d&apos;acceptation de votre dossier.
            </p>
          </div>
          <Link href="/financement" className="link-arrow mt-10 text-ink hover:text-gold-700">
            Le financement en détail <ArrowRight className="size-4" />
          </Link>
          <CreditNotice className="mt-10 border-t border-line pt-6" />
        </div>
        <div className="relative aspect-[4/5] lg:col-span-5 lg:col-start-8">
          <Image src="/images/pac-jardin.jpg" alt="Pompe à chaleur installée dans le jardin d'une maison" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* AIDES */}
      <section className="bg-ink py-24 text-white sm:py-28">
        <div className="container-site">
          <SectionHeading dark index="02" eyebrow="Les aides" title="Les principaux dispositifs." intro="Montants et conditions dépendent de vos revenus, de votre logement et des travaux. Ils évoluent régulièrement." />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {aides.map((a) => (
              <div key={a.name} className="border-t border-white/25 pt-6">
                <h3 className="text-2xl font-semibold text-white">{a.name}</h3>
                <p className="mt-3 text-white/65">{a.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-3xl text-sm text-white/50">
            Informations générales, données à titre indicatif et non contractuel. Les conditions d&apos;éligibilité et
            les montants sont fixés par la réglementation en vigueur : renseignez-vous sur{" "}
            <a href="https://france-renov.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              france-renov.gouv.fr
            </a>{" "}
            avant de signer votre devis.
          </p>
        </div>
      </section>

      {/* TRAVAUX ÉLIGIBLES */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading index="03" eyebrow="Travaux concernés" title="Nos travaux de rénovation énergétique." />
        <ul className="mt-12 border-t border-ink">
          {energyServices.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:items-center">
                <span className="font-display text-2xl font-semibold text-ink group-hover:text-gold-700 sm:col-span-5">{s.title}</span>
                <span className="text-ink-600 sm:col-span-6">{s.aides?.join(" · ")}</span>
                <ArrowRight className="hidden size-5 justify-self-end text-ink transition-transform duration-300 group-hover:translate-x-1 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-taupe-500">Aides possibles sous conditions d&apos;éligibilité.</p>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="container-site grid gap-12 py-24 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions fréquentes" title="Les aides : l'essentiel." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faq} />
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd(faq)} />

      <CtaBand title="Estimons ensemble vos aides" text="Lors de la visite, nous étudions votre projet et vous indiquons les aides auxquelles vos travaux peuvent ouvrir droit." image="/images/hero-pac-maison.jpg" />
    </>
  );
}
