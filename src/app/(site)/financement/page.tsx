import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CreditNotice } from "@/components/site/CreditNotice";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { ArrowRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { services } from "@/config/services";
import { financingUpTo, siteConfig } from "@/config/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

const { lender } = siteConfig.financing;
const upTo = financingUpTo();

export const metadata = pageMetadata({
  title: "Financement de vos travaux",
  description: `Financez votre pompe à chaleur, votre isolation ou votre façade en plusieurs mensualités${upTo ? `, ${upTo},` : ""} avec ${lender}. Sous réserve d'acceptation du dossier.`,
  path: "/financement",
});

const steps = [
  {
    title: "Devis détaillé",
    text: "Après la visite technique, vous recevez un devis précis : c'est le montant de vos travaux qui est financé.",
  },
  {
    title: "Simulation de mensualités",
    text: `Nous étudions avec vous une durée de remboursement adaptée à votre budget${upTo ? `, ${upTo}` : ""}.`,
  },
  {
    title: "Étude du dossier",
    text: `Votre demande est transmise à ${lender}, qui l'étudie et vous donne sa réponse. Rien n'est engagé avant son acceptation.`,
  },
  {
    title: "Réalisation des travaux",
    text: "Une fois le financement accepté et le délai de rétractation écoulé, nous planifions votre chantier.",
  },
];

const points = [
  { name: upTo ? upTo.charAt(0).toUpperCase() + upTo.slice(1) : "En mensualités", text: "Un paiement étalé pour préserver votre budget." },
  { name: "Crédit affecté", text: "Le prêt et le contrat de travaux sont liés : l'un ne va pas sans l'autre." },
  { name: "Un seul interlocuteur", text: "Nous montons le dossier avec vous, en même temps que le devis." },
  { name: "TVA à taux réduit", text: "Les travaux d'amélioration énergétique d'un logement de plus de 2 ans peuvent bénéficier d'une TVA à 5,5 %, sous conditions." },
];

const faq = [
  {
    q: "Quels travaux peuvent être financés ?",
    a: "Tous nos travaux : pompe à chaleur, climatisation, isolation des combles, isolation par l'extérieur, ravalement de façade et rénovation intérieure.",
  },
  {
    q: `Sur quelle durée puis-je rembourser ?`,
    a: `La durée est choisie avec vous selon le montant des travaux et votre budget${upTo ? `, ${upTo},` : ","} sous réserve d'acceptation de votre dossier par ${lender}.`,
  },
  {
    q: "Qu'est-ce qu'un crédit affecté ?",
    a: "C'est un crédit destiné à financer un achat précis, ici vos travaux. Le contrat de crédit et le contrat de travaux sont liés : si l'un est annulé, l'autre l'est aussi.",
  },
  {
    q: "Puis-je changer d'avis ?",
    a: "Oui. Vous disposez d'un délai légal de rétractation de 14 jours à compter de la signature de l'offre de crédit.",
  },
];

export default function FinancementPage() {
  return (
    <>
      <PageHero
        eyebrow="Financement"
        title={upTo ? `Financez vos travaux ${upTo}.` : "Financez vos travaux en mensualités."}
        intro={`Pompe à chaleur, isolation, façade : étalez le coût de votre projet en mensualités avec notre partenaire ${lender}, sous réserve d'acceptation de votre dossier.`}
        image="/images/facade-finie.jpg"
        breadcrumbs={[{ name: "Financement", path: "/financement" }]}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact?service=Financement" className="btn-gold">
            Étudier mon financement <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="container-site grid gap-16 py-24 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading index="01" eyebrow="Comment ça marche" title="Un financement monté avec votre devis." />
          <ol className="mt-12">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-ink py-7 last:border-b">
                <span className="font-display text-sm font-medium text-gold-700">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-ink-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative aspect-[4/5] lg:col-span-5 lg:col-start-8">
          <Image src="/images/pac-jardin.jpg" alt="Pompe à chaleur installée dans le jardin d'une maison" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div className="container-site">
          <SectionHeading dark index="02" eyebrow="Les avantages" title="Rénover sans tout payer d'un coup." />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {points.map((a) => (
              <div key={a.name} className="border-t border-white/25 pt-6">
                <h3 className="text-2xl font-semibold text-white">{a.name}</h3>
                <p className="mt-3 text-white/65">{a.text}</p>
              </div>
            ))}
          </div>
          <CreditNotice tone="light" className="mt-14 max-w-3xl" />
        </div>
      </section>

      <section className="container-site py-24 sm:py-28">
        <SectionHeading index="03" eyebrow="Travaux finançables" title="Tous nos travaux peuvent être financés." />
        <ul className="mt-12 grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex items-center justify-between border-b border-line py-5 text-lg text-ink hover:text-gold-700">
                {s.title}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="container-site grid gap-12 py-24 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions fréquentes" title="Le financement en pratique." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faq} />
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd(faq)} />

      <CtaBand
        title="Votre projet, en mensualités"
        text="Lors de la visite, nous chiffrons vos travaux et étudions avec vous la solution de financement la plus adaptée."
        image="/images/hero-pac-maison.jpg"
      />
    </>
  );
}
