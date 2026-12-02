import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Clock, Phone, Pin } from "./Icons";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Header() {
  const { phone, email, openingHours } = siteConfig.contact;
  // « Cholet · Maine-et-Loire (49) · … » → « 49 · 44 · 85 · 79 »
  const departments = siteConfig.areaServed.map((a) => a.match(/\((\d{2,3})\)/)?.[1]).filter(Boolean).join(" · ");
  return (
    <>
      <div className="hidden bg-ink text-[13px] text-white/70 md:block">
        <div className="container-site flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <Pin className="size-3.5 text-gold-400" />
            <strong className="font-semibold text-white">
              {siteConfig.mainCity ? `Basée à ${siteConfig.mainCity}` : siteConfig.name}
            </strong>
            <span aria-hidden>·</span>
            {departments ? `Intervention : ${departments}` : "Aides à la rénovation énergétique sous conditions"}
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock className="size-3.5 text-gold-400" /> {openingHours}
            </span>
            {email && <a href={`mailto:${email}`} className="hover:text-white">{email}</a>}
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur-md">
        <nav aria-label="Navigation principale" className="container-site flex h-20 items-center justify-between gap-8">
          <Logo />
          <NavLinks />
          <div className="flex items-center gap-5">
            {phone && (
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="hidden items-center gap-2 text-sm font-semibold text-ink hover:text-gold-700 xl:flex">
                <Phone className="size-4 text-gold-600" /> {phone}
              </a>
            )}
            <Link href="/contact" className="btn-primary hidden !h-11 sm:inline-flex">
              Devis gratuit
            </Link>
            <MobileNav />
          </div>
        </nav>
      </header>
    </>
  );
}
