import "server-only";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/db";
import { users } from "@/db/schema";
import { decrypt, SESSION_COOKIE, sessionVersion } from "@/lib/session";

/** Vérifie la session (cookie signé). Redirige vers /admin/login si invalide. */
export const verifySession = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await decrypt(token);
  if (!session?.userId) redirect("/admin/login");
  return { userId: session.userId, sv: session.sv };
});

/** Renvoie l'utilisateur connecté (sans le hash du mot de passe). */
export const requireUser = cache(async () => {
  const { userId, sv } = await verifySession();
  const [row] = await db
    .select({ id: users.id, email: users.email, name: users.name, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  // Compte supprimé ou mot de passe changé depuis l'ouverture de la session → déconnexion
  if (!row || sv !== sessionVersion(row.passwordHash)) redirect("/admin/login");
  return { id: row.id, email: row.email, name: row.name };
});
