import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { ArrowRight, Check } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { RgeBadge } from "@/components/site/RgeBadge";
import { SectionHeading } from "@/components/site/SectionHeading";
import { energyServices } from "@/config/services";
import { siteConfig } from "@/config/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aides à la rénovation énergétique & certification RGE",
  description:
    "MaPrimeRénov', primes CEE, éco-PTZ, TVA réduite : quelles aides pour votre pompe à chaleur, votre isolation ou votre ITE ? Pourquoi passer par une entreprise certifiée RGE.",
  path: "/aides-et-rge",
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
    q: "Qu'est-ce que la certification RGE ?",
    a: "RGE signifie « Reconnu Garant de l'Environnement ». Cette qualification est délivrée aux entreprises du bâtiment qui respectent des critères de compétence et de qualité dans la rénovation énergétique. Elle est contrôlée régulièrement.",
  },
  {
    q: "Pourquoi faire appel à une entreprise RGE ?",
    a: "Pour la plupart des aides publiques (MaPrimeRénov', CEE, éco-PTZ), les travaux doivent obligatoirement être réalisés par une entreprise RGE dans le domaine concerné. C'est aussi une garantie de savoir-faire.",
  },
  {
    q: "Comment vérifier qu'une entreprise est bien RGE ?",
    a: "L'annuaire officiel des professionnels RGE est consultable sur le site France Rénov' (france-renov.gouv.fr).",
  },
  {
    q: "Les aides sont-elles cumulables ?",
    a: "Plusieurs aides peuvent souvent se cumuler (par exemple MaPrimeRénov', CEE et éco-PTZ), dans certaines limites. Les règles évoluent régulièrement : nous vous indiquons celles qui s'appliquent à votre projet au moment du devis.",
  },
];

export default function AidesPage() {
  const { rge } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Aides & certification RGE"
        title="Financez vos travaux grâce aux aides à la rénovation énergétique."
        intro="Entreprise certifiée RGE, Artizen Habitat réalise des travaux éligibles aux principales aides de l'État. Nous vous aidons à y voir clair dès le devis."
        image="/images/facade-finie.jpg"
        breadcrumbs={[{ name: "Aides & RGE", path: "/aides-et-rge" }]}
      >
        <div className="mt-8">
          <RgeBadge tone="light" />
        </div>
      </PageHero>

      {/* RGE */}
      <section className="container-site grid gap-16 py-24 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading index="01" eyebrow="La certification RGE" title="Une garantie de qualité, et la clé des aides." />
          <div className="mt-8 space-y-5 text-lg text-ink-600">
            <p>
              La mention <strong className="text-ink">RGE — Reconnu Garant de l&apos;Environnement</strong> distingue les
              entreprises qualifiées en rénovation énergétique. Elle repose sur des critères de compétence, de
              références et de contrôle des chantiers.
            </p>
            <p>
              Surtout, elle conditionne l&apos;accès à la plupart des aides publiques : sans entreprise RGE, pas de
              MaPrimeRénov&apos;, ni de prime CEE, ni d&apos;éco-prêt à taux zéro.
            </p>
          </div>
          {(rge.organisme || rge.qualifications.length > 0) && (
            <dl className="mt-10 border-t border-ink">
              {rge.organisme && (
                <div className="flex justify-between gap-6 border-b border-line py-4">
                  <dt className="text-taupe-500">Organisme certificateur</dt>
                  <dd className="font-medium text-ink">{rge.organisme}</dd>
                </div>
              )}
              {rge.numero && (
                <div className="flex justify-between gap-6 border-b border-line py-4">
                  <dt className="text-taupe-500">N° de certificat</dt>
                  <dd className="font-medium text-ink">{rge.numero}</dd>
                </div>
              )}
              {rge.qualifications.map((q) => (
                <div key={q} className="flex items-center gap-3 border-b border-line py-4 text-ink">
                  <Check className="size-4 text-gold-600" /> {q}
                </div>
              ))}
            </dl>
          )}
          <a
            href="https://france-renov.gouv.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow mt-10 text-ink hover:text-gold-700"
          >
            Annuaire officiel des pros RGE (France Rénov&apos;) <ArrowRight className="size-4" />
          </a>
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
            <SectionHeading eyebrow="Questions fréquentes" title="RGE et aides : l'essentiel." />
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
