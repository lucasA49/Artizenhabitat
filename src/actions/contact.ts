"use server";

import { z } from "zod";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { sendMail } from "@/lib/mail";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request";

export type ContactState =
  | { success?: boolean; error?: string; fieldErrors?: Record<string, string[] | undefined> }
  | undefined;

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom.").max(120),
  email: z.email("Adresse e-mail invalide.").max(191),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[0-9+().\s-]*$/, "Numéro de téléphone invalide."),
  postalCode: z.string().trim().max(20),
  service: z.string().trim().max(120),
  message: z.string().trim().min(10, "Votre message est un peu court.").max(5000),
  consent: z.literal("on", "Merci d'accepter le traitement de vos données."),
});

export async function sendContact(_: ContactState, formData: FormData): Promise<ContactState> {
  // Pot de miel anti-spam : champ invisible que seuls les robots remplissent
  if (formData.get("website")) return { success: true };

  const parsed = ContactSchema.safeParse({
    name: formData.get("name") ?? "",
    email: String(formData.get("email") ?? "").trim(),
    phone: formData.get("phone") ?? "",
    postalCode: formData.get("postalCode") ?? "",
    service: formData.get("service") ?? "",
    message: formData.get("message") ?? "",
    consent: formData.get("consent") ?? "",
  });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const ip = await getClientIp();
  if (!rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000).ok) {
    return { error: "Vous avez envoyé plusieurs messages récemment. Réessayez plus tard ou appelez-nous." };
  }

  const { name, email, phone, postalCode, service, message } = parsed.data;
  const data = { name, email, phone, postalCode, service, message };
  try {
    await db.insert(contactMessages).values(data);
  } catch (error) {
    console.error("[contact] enregistrement impossible :", error);
    return { error: "Une erreur est survenue. Merci de réessayer ou de nous contacter par téléphone." };
  }

  try {
    await sendMail({
      subject: `Nouvelle demande de ${data.name}${data.service ? ` — ${data.service}` : ""}`,
      replyTo: data.email,
      text: [
        `Nom : ${data.name}`,
        `E-mail : ${data.email}`,
        `Téléphone : ${data.phone || "-"}`,
        `Code postal : ${data.postalCode || "-"}`,
        `Projet : ${data.service || "-"}`,
        "",
        data.message,
      ].join("\n"),
    });
  } catch (error) {
    // Le message est enregistré en base : l'e-mail n'est qu'une notification
    console.error("[contact] notification e-mail en échec :", error);
  }

  return { success: true };
}
