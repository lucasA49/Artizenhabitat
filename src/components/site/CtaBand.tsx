import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowRight } from "./Icons";

export function CtaBand({
  title = "Parlons de votre projet",
  text = "Visite technique et devis détaillé gratuits, sans engagement. Décrivez-nous vos travaux, nous revenons vers vous rapidement.",
  image = "/images/interieur-lumineux.jpg",
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  const phone = siteConfig.contact.phone;
  return (
    <section className="bg-ink">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-[560px]">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center px-6 py-16 sm:px-12 lg:px-20">
          <div className="max-w-lg">
            <p className="eyebrow text-gold-300">Devis gratuit</p>
            <h2 className="mt-5 text-4xl leading-[1.1] font-semibold text-balance text-white sm:text-5xl">{title}</h2>
            <p className="mt-6 text-lg text-white/70">{text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-gold">
                Demander un devis <ArrowRight className="size-4" />
              </Link>
              {phone && (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn-outline-light">
                  {phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
