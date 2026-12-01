"use client";

import { useState } from "react";

/** Bouton de suppression en deux clics (sans boîte de dialogue bloquante). */
export function ConfirmSubmit({ label = "Supprimer", confirmLabel = "Confirmer ?" }: { label?: string; confirmLabel?: string }) {
  const [armed, setArmed] = useState(false);
  return armed ? (
    <button type="submit" className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white" onBlur={() => setArmed(false)} autoFocus>
      {confirmLabel}
    </button>
  ) : (
    <button type="button" onClick={() => setArmed(true)} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50">
      {label}
    </button>
  );
}
