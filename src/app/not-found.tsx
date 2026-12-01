import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenu" className="flex flex-1 items-center">
        <div className="container-site py-28">
          <p className="eyebrow text-gold-700">Erreur 404</p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] font-semibold sm:text-7xl">Cette page n&apos;existe pas.</h1>
          <p className="mt-6 max-w-lg text-lg text-ink-600">Elle a peut-être été déplacée. Voici quelques pistes pour retrouver votre chemin.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">Retour à l&apos;accueil</Link>
            <Link href="/services" className="btn-outline">Nos services</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
