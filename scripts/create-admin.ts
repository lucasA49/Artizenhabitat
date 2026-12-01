/**
 * Crée (ou met à jour) un compte administrateur.
 * Usage : npm run admin:create -- email@exemple.fr "MotDePasseSolide" "Prénom Nom"
 */
import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";

loadEnvConfig(process.cwd());

async function main() {
  const [emailArg, password, name = "Administrateur"] = process.argv.slice(2);
  const email = emailArg?.trim().toLowerCase();
  if (!email || !password) {
    console.error('Usage : npm run admin:create -- email@exemple.fr "MotDePasse" "Nom"');
    process.exit(1);
  }
  if (password.length < 12) {
    console.error("Le mot de passe doit contenir au moins 12 caractères.");
    process.exit(1);
  }
  const conn = await mysql.createConnection({ uri: process.env.DATABASE_URL! });
  const hash = await bcrypt.hash(password, 12);
  await conn.execute(
    `INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), name = VALUES(name)`,
    [email, name, hash],
  );
  await conn.end();
  console.log(`✓ Compte administrateur prêt : ${email}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
