import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/config/services";
import { ArrowRight } from "./Icons";

export function ServiceCard({
  service,
  index,
  headingLevel = "h3",
}: {
  service: Service;
  index?: number;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col border-b border-line pt-6 pb-7">
        {index !== undefined && (
          <span className="font-display text-sm font-medium text-gold-700">{String(index + 1).padStart(2, "0")}</span>
        )}
        <Heading className="mt-2 text-2xl font-semibold">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-ink-600">{service.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-gold-700">
          Découvrir <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
