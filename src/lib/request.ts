import "server-only";
import { headers } from "next/headers";

/**
 * IP du visiteur. On ne fait pas confiance à la PREMIÈRE valeur de X-Forwarded-For,
 * que n'importe qui peut falsifier : on prend celle ajoutée par le proxy de l'hébergeur
 * (x-real-ip, sinon la DERNIÈRE entrée de X-Forwarded-For).
 */
export async function getClientIp() {
  const h = await headers();
  const realIp = h.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const chain = h.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return chain?.at(-1) || "unknown";
}
