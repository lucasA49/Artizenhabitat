"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/actions/auth";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);
  const dark =
    "block w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30";
  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white/80">E-mail</label>
        <input id="email" name="email" type="email" required autoComplete="username" defaultValue={state?.email} className={dark} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-white/80">Mot de passe</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={dark} />
      </div>
      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{state.error}</p>
      )}
      <button type="submit" disabled={pending} className="btn-gold w-full">
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
