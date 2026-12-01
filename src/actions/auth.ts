"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { requireUser } from "@/lib/dal";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request";
import { createSession, deleteSession } from "@/lib/session";

export type LoginState = { error?: string; email?: string } | undefined;

// Hash factice : on compare toujours un mot de passe pour éviter de révéler
// par le temps de réponse si un e-mail existe.
const DUMMY_HASH = bcrypt.hashSync("artizen-dummy-password", 12);

const LoginSchema = z.object({
  email: z.email().max(191),
  password: z.string().min(1).max(200),
});

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const parsed = LoginSchema.safeParse({ email, password: formData.get("password") });
  if (!parsed.success) return { error: "Identifiants invalides.", email };

  // ⚠️ TEMPORAIRE : limite de tentatives désactivée par défaut.
  // Pour la réactiver (recommandé une fois le site stabilisé) : LOGIN_RATE_LIMIT=on
  const rateLimitEnabled = process.env.LOGIN_RATE_LIMIT === "on";
  const ip = await getClientIp();
  if (rateLimitEnabled) {
    const limiter = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000);
    if (!limiter.ok) {
      const minutes = Math.ceil(limiter.retryAfterMs / 60000);
      return { error: `Trop de tentatives. Réessayez dans ${minutes} min.`, email };
    }
  }

  let user: typeof users.$inferSelect | undefined;
  try {
    [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  } catch (error) {
    console.error("[login] base de données inaccessible :", (error as Error).message);
    return {
      error: "Connexion à la base de données impossible. Vérifiez DATABASE_URL et que les tables sont créées.",
      email,
    };
  }
  const valid = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid) {
    // Ralentit les attaques par force brute sans jamais bloquer l'utilisateur
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));
    return { error: "E-mail ou mot de passe incorrect.", email };
  }

  resetRateLimit(`login:${ip}`);
  await createSession(user.id, user.passwordHash);

  const next = String(formData.get("next") ?? "");
  // Anti « open redirect » : uniquement un chemin interne de l'admin
  redirect(/^\/admin(\/[\w\-/]*)?$/.test(next) ? next : "/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

export type PasswordState = { error?: string; success?: boolean } | undefined;

const PasswordSchema = z
  .object({
    current: z.string().min(1),
    next: z.string().min(12, "12 caractères minimum").max(200),
    confirm: z.string(),
  })
  .refine((d) => d.next === d.confirm, { message: "Les mots de passe ne correspondent pas.", path: ["confirm"] });

export async function changePassword(_: PasswordState, formData: FormData): Promise<PasswordState> {
  const me = await requireUser();
  const parsed = PasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Formulaire invalide." };

  const [user] = await db.select().from(users).where(eq(users.id, me.id)).limit(1);
  if (!user || !(await bcrypt.compare(parsed.data.current, user.passwordHash))) {
    return { error: "Mot de passe actuel incorrect." };
  }
  const newHash = await bcrypt.hash(parsed.data.next, 12);
  await db.update(users).set({ passwordHash: newHash }).where(eq(users.id, me.id));
  // Les autres sessions sont invalidées ; on garde celle-ci ouverte
  await createSession(me.id, newHash);
  return { success: true };
}
