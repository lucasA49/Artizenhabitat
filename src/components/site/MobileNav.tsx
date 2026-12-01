"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, siteConfig } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const phone = siteConfig.contact.phone;

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        className="grid size-11 place-items-center text-ink"
      >
        <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 8h18M3 16h18" />}
        </svg>
      </button>
      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-cream px-6 py-6">
          <ul className="divide-y divide-line border-b border-line">
            {mainNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-5 font-display text-2xl font-semibold ${active ? "text-gold-700" : "text-ink"}`}
                  >
                    {item.label}
                    <span aria-hidden className="text-base text-taupe-400">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-8 w-full">
            Demander un devis gratuit
          </Link>
          {phone && (
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn-outline mt-3 w-full">
              Appeler le {phone}
            </a>
          )}
        </nav>
      )}
    </div>
  );
}
