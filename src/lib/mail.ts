import "server-only";
import nodemailer from "nodemailer";

/** Envoi d'e-mail via SMTP (Hostinger : smtp.hostinger.com, port 465). Optionnel. */
export async function sendMail(opts: { subject: string; text: string; replyTo?: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Site Artizen Habitat" <${SMTP_USER}>`,
    to: CONTACT_TO || SMTP_USER,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
  });
  return true;
}
