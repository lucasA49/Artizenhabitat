import Image from "next/image";
import Link from "next/link";
import { energyServices } from "@/config/services";
import { financingUpTo, mainNav, siteConfig } from "@/config/site";
import logo from "../../../public/logo-artizen.png";

export function Footer() {
  const { contact } = siteConfig;
  const city = [contact.address.postalCode, contact.address.addressLocality].filter(Boolean).join(" ");
  return (
    <footer className="bg-ink text-white/65">
      <div className="container-site grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src={logo} alt={siteConfig.name} className="mask-edges -ml-4 h-auto w-56" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Pompe à chaleur, climatisation, isolation et façade. Un interlocuteur unique, de l&apos;étude à la mise
            en service.
            {siteConfig.mainCity && (
              <> Basée à {siteConfig.mainCity}, nous intervenons en Maine-et-Loire, Loire-Atlantique, Vendée et Deux-Sèvres.</>
            )}
          </p>
          <p className="mt-6 text-sm">
            <Link href="/financement" className="font-semibold text-white hover:text-gold-300">
              Financement {financingUpTo() || "en mensualités"}
            </Link>
          </p>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-white">Services</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {energyServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold-300">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-white">Le site</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-gold-300">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-white">Contact</h2>
          <address className="mt-6 space-y-3 text-sm not-italic">
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block font-display text-2xl font-semibold text-white hover:text-gold-300">
                {contact.phone}
              </a>
            )}
            {contact.email && <a href={`mailto:${contact.email}`} className="block hover:text-gold-300">{contact.email}</a>}
            {city && <p>{[contact.address.streetAddress, city].filter(Boolean).join(", ")}</p>}
            <p>{contact.openingHours}</p>
          </address>
          <Link href="/contact" className="btn-gold mt-8">Demander un devis</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legal.companyName}. Tous droits réservés.</p>
          <ul className="flex gap-6">
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
            <li><Link href="/politique-de-confidentialite" className="hover:text-white">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
