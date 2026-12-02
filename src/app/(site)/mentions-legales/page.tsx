import { PageHero } from "@/components/site/PageHero";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site ${siteConfig.name}.`,
  path: "/mentions-legales",
  local: false,
});

export default function LegalPage() {
  const { legal, contact } = siteConfig;
  const addr = [contact.address.streetAddress, contact.address.postalCode, contact.address.addressLocality]
    .filter(Boolean)
    .join(" ");
  return (
    <>
      <PageHero title="Mentions légales" breadcrumbs={[{ name: "Mentions légales", path: "/mentions-legales" }]} />
      <div className="container-site prose prose-lg max-w-3xl py-16 sm:py-20 prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight">
        <h2>Éditeur du site</h2>
        <p>
          {legal.companyName}, {legal.legalForm} au capital de {legal.capital}
          {addr && <><br />Siège social : {addr}</>}
          <br />RCS : {legal.rcs}
          <br />SIRET : {legal.siret}
          <br />N° de TVA intracommunautaire : {legal.vat}
          {contact.email && <><br />E-mail : {contact.email}</>}
          {contact.phone && <><br />Téléphone : {contact.phone}</>}
        </p>
        {legal.publisher && <p>Directeur de la publication : {legal.publisher}</p>}
        <h2>Intermédiation en crédit</h2>
        <p>
          {legal.companyName} intervient en qualité d&apos;intermédiaire de crédit à titre non exclusif pour le compte
          de {siteConfig.financing.lender}, prêteur
          {siteConfig.financing.orias ? <> (ORIAS n° {siteConfig.financing.orias}, vérifiable sur orias.fr)</> : null}. Elle
          apporte son concours à la réalisation d&apos;opérations de crédit sans agir en qualité de prêteur
          {siteConfig.financing.intermediaryOrias ? <> (ORIAS n° {siteConfig.financing.intermediaryOrias})</> : null}. Toute offre
          de financement est soumise à l&apos;acceptation du dossier par le prêteur.
        </p>
        <p>
          Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.
        </p>
        <h2>Hébergement</h2>
        <p>{legal.host}</p>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus de ce site (textes, logo, images) est la propriété de {legal.companyName},
          sauf mention contraire. Toute reproduction sans autorisation est interdite.
        </p>
      </div>
    </>
  );
}
