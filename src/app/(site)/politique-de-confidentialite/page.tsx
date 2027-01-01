import { PageHero } from "@/components/site/PageHero";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Comment ${siteConfig.name} collecte et protège vos données personnelles.`,
  path: "/politique-de-confidentialite",
  local: false,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Politique de confidentialité"
        breadcrumbs={[{ name: "Politique de confidentialité", path: "/politique-de-confidentialite" }]}
      />
      <div className="container-site prose prose-lg max-w-3xl py-16 sm:py-20 prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight">
        <h2>Responsable du traitement</h2>
        <p>
          {siteConfig.legal.companyName}, {siteConfig.contact.address.streetAddress}, {siteConfig.contact.address.postalCode}{" "}
          {siteConfig.contact.address.addressLocality} (SIRET {siteConfig.legal.siret}), représentée par{" "}
          {siteConfig.legal.publisher}.
        </p>
        <h2>Données collectées</h2>
        <p>
          Lorsque vous utilisez le formulaire de contact, nous collectons votre nom, votre e-mail et, si vous les
          indiquez, votre téléphone, votre code postal et la description de votre projet.
        </p>
        <h2>Finalité</h2>
        <p>Ces données servent uniquement à répondre à votre demande et à établir un devis.</p>
        <h2>Durée de conservation</h2>
        <p>Vos données sont conservées au maximum 3 ans après notre dernier échange.</p>
        <h2>Vos droits</h2>
        <p>
          Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos
          données. Pour l&apos;exercer, contactez-nous
          {siteConfig.contact.email ? ` à ${siteConfig.contact.email}` : " via le formulaire de contact"}.
        </p>
        <p>
          Vous pouvez également introduire une réclamation auprès de la CNIL (
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
        </p>
        <h2>Cookies</h2>
        <p>
          Ce site ne dépose pas de cookies publicitaires ni de traceurs tiers sans action de votre part. Seul un cookie technique est
          utilisé pour l&apos;espace d&apos;administration.
        </p>
        <p>
          Sur la page d&apos;accueil, la carte Google ne se charge que si vous cliquez sur « Afficher la carte Google ».
          Google peut alors déposer des cookies et recevoir votre adresse IP, selon ses{" "}
          <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer">règles de confidentialité</a>.
        </p>
      </div>
    </>
  );
}
