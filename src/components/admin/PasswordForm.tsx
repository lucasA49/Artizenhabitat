"use client";

import { useActionState } from "react";
import { changePassword, type PasswordState } from "@/actions/auth";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePassword, undefined);
  return (
    <form action={action} className="max-w-md space-y-4 rounded-2xl border border-line bg-white p-6">
      <h2 className="text-lg font-bold">Changer mon mot de passe</h2>
      <div>
        <label htmlFor="current" className="label">Mot de passe actuel</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className="field" />
      </div>
      <div>
        <label htmlFor="next" className="label">Nouveau mot de passe (12 caractères min.)</label>
        <input id="next" name="next" type="password" required minLength={12} autoComplete="new-password" className="field" />
      </div>
      <div>
        <label htmlFor="confirm" className="label">Confirmer</label>
        <input id="confirm" name="confirm" type="password" required autoComplete="new-password" className="field" />
      </div>
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      {state?.success && <p role="status" className="text-sm text-green-700">✓ Mot de passe modifié.</p>}
      <button disabled={pending} className="btn-dark">{pending ? "Enregistrement…" : "Enregistrer"}</button>
    </form>
  );
}
