import "server-only";
import nodemailer from "nodemailer";

/**
 * Envoi d'e-mail via SMTP. Optionnel : sans réglages, rien n'est envoyé.
 * Resend : smtp.resend.com / 465 / utilisateur « resend » / clé API en mot de passe.
 * Gmail ou Hostinger : l'identifiant SMTP est une adresse, SMTP_FROM peut rester vide.
 */
export async function sendMail(opts: { subject: string; text: string; replyTo?: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;

  // Avec Resend/Brevo, l'identifiant SMTP n'est pas une adresse : il faut SMTP_FROM et CONTACT_TO.
  const userIsAddress = SMTP_USER.includes("@");
  const fromAddress = SMTP_FROM || (userIsAddress ? SMTP_USER : "");
  const to = CONTACT_TO || (userIsAddress ? SMTP_USER : "");
  if (!fromAddress || !to) {
    console.error("[mail] SMTP_FROM et CONTACT_TO doivent être renseignés pour ce service d'envoi.");
    return false;
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: { name: "Site Artizen Habitat", address: fromAddress },
    to,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
  });
  return true;
}
