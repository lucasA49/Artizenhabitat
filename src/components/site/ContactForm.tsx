"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState } from "@/actions/contact";
import { energyServices, interiorServices } from "@/config/services";
import { Check } from "./Icons";

function FieldError({ errors, id }: { errors?: string[]; id: string }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {errors[0]}
    </p>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, undefined);
  const serviceRef = useRef<HTMLSelectElement>(null);

  // Pré-sélection du service depuis ?service=… (lien depuis une page service)
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && serviceRef.current) serviceRef.current.value = wanted;
  }, []);
  const fe = state?.fieldErrors ?? {};

  if (state?.success) {
    return (
      <div role="status" className="border border-line bg-white p-10 sm:p-14">
        <div className="grid size-12 place-items-center bg-ink text-gold-300">
          <Check className="size-7" />
        </div>
        <h2 className="mt-8 text-3xl font-semibold">Merci, votre demande est bien envoyée.</h2>
        <p className="mt-3 text-ink-600/80">
          Nous revenons vers vous dans les plus brefs délais pour échanger sur votre projet.
        </p>
      </div>
    );
  }

  const aria = (name: string) =>
    fe[name]?.length ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <form action={action} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">Nom et prénom *</label>
          <input id="name" name="name" required autoComplete="name" className="field" {...aria("name")} />
          <FieldError id="name-error" errors={fe.name} />
        </div>
        <div>
          <label htmlFor="email" className="label">E-mail *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" {...aria("email")} />
          <FieldError id="email-error" errors={fe.email} />
        </div>
        <div>
          <label htmlFor="phone" className="label">Téléphone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" {...aria("phone")} />
          <FieldError id="phone-error" errors={fe.phone} />
        </div>
        <div>
          <label htmlFor="postalCode" className="label">Code postal du chantier</label>
          <input id="postalCode" name="postalCode" autoComplete="postal-code" inputMode="numeric" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="service" className="label">Type de projet</label>
        <select id="service" name="service" ref={serviceRef} defaultValue="" className="field">
          <option value="">Sélectionnez…</option>
          <optgroup label="Rénovation énergétique (RGE)">
            {energyServices.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </optgroup>
          <optgroup label="Rénovation intérieure">
            {interiorServices.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </optgroup>
          <option value="Autre projet">Autre projet / je ne sais pas</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="label">Votre projet *</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Type de logement, surface, chauffage actuel, travaux envisagés, délais souhaités…"
          className="field resize-y"
          {...aria("message")}
        />
        <FieldError id="message-error" errors={fe.message} />
      </div>

      {/* Pot de miel anti-spam (invisible pour les humains) */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink-600/90">
          <input type="checkbox" name="consent" required className="mt-1 size-4 accent-ink" {...aria("consent")} />
          <span>
            J&apos;accepte que mes données soient utilisées pour être recontacté(e) au sujet de ma demande.{" "}
            <Link href="/politique-de-confidentialite" className="underline hover:text-gold-700">
              En savoir plus
            </Link>
          </span>
        </label>
        <FieldError id="consent-error" errors={fe.consent} />
      </div>

      {state?.error && (
        <p role="alert" className="border-l-2 border-red-700 bg-red-50 p-4 text-sm text-red-800">{state.error}</p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
        {pending ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}
