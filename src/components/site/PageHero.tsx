import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";

/** En-tête de page : sobre sur fond papier, ou plein cadre photo si `image` est fourni. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumbs: { name: string; path: string }[];
  image?: string;
  children?: React.ReactNode;
}) {
  if (image) {
    return (
      <section className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-ink sm:min-h-[540px]">
        <Image src={image} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/20" aria-hidden />
        <div className="container-site pt-16 pb-14 sm:pb-16">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          {eyebrow && <p className="eyebrow mt-10 text-gold-300">{eyebrow}</p>}
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold text-balance text-white sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg text-pretty text-white/80">{intro}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-line">
      <div className="container-site pt-12 pb-14 sm:pt-16 sm:pb-20">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && <p className="eyebrow mt-12 text-gold-700">{eyebrow}</p>}
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-pretty text-ink-600">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
