"use client";

import { useState } from "react";

/**
 * Carte Google de la fiche (note et nombre d'avis à jour, sans clé API).
 * Chargée seulement au clic : aucun cookie Google sans action du visiteur.
 */
export function GoogleMapCard({ src, title }: { src: string; title: string }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return <iframe src={src} title={title} referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full border border-line" />;
  }
  return (
    <div className="flex flex-col items-start justify-between gap-5 border border-line bg-cream p-7 sm:flex-row sm:items-center">
      <p className="max-w-xl text-sm text-ink-600">
        Retrouvez notre fiche, notre note et le nombre d&apos;avis en direct sur Google. En affichant la carte, vous
        acceptez que Google dépose des cookies.
      </p>
      <button type="button" onClick={() => setOpen(true)} className="btn-outline shrink-0">
        Afficher la carte Google
      </button>
    </div>
  );
}
