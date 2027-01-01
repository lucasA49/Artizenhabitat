"use client";

import { useState } from "react";

/**
 * Carte Google de la fiche (note et nombre d'avis à jour, sans clé API).
 * Chargée seulement au clic : aucun cookie Google sans action du visiteur.
 */
export function GoogleMapCard({ src, title }: { src: string; title: string }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return <iframe src={src} title={title} referrerPolicy="no-referrer-when-downgrade" className="mt-3 h-[360px] w-full border border-line" />;
  }
  return (
    <button type="button" onClick={() => setOpen(true)} className="text-left font-semibold text-ink underline underline-offset-4 hover:text-gold-700">
      Afficher la carte Google <span className="font-normal text-taupe-500">(dépose des cookies Google)</span>
    </button>
  );
}
