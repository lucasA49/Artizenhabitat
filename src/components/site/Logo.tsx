import Image from "next/image";
import Link from "next/link";
import mark from "@/app/icon.png";
import { siteConfig } from "@/config/site";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} — accueil`}>
      <Image src={mark} alt="" width={40} height={40} className="size-10" loading="eager" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-bold tracking-[0.14em] uppercase ${light ? "text-white" : "text-ink"}`}>
          Artizen <span className={light ? "text-gold-400" : "text-gold-600"}>Habitat</span>
        </span>
        <span className={`mt-1.5 text-[10px] font-medium tracking-[0.22em] uppercase ${light ? "text-white/50" : "text-taupe-500"}`}>
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
