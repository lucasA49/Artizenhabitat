import "server-only";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

type Db = MySql2Database<typeof schema>;

const globalForDb = globalThis as unknown as { mysqlPool?: mysql.Pool; drizzleDb?: Db };

function createPool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL n'est pas défini");
  return mysql.createPool({
    uri: url,
    // Hébergement mutualisé : peu de connexions simultanées autorisées
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 5),
    waitForConnections: true,
    enableKeepAlive: true,
    charset: "utf8mb4",
    timezone: "Z",
  });
}

/**
 * Connexion créée à la PREMIÈRE requête, pas au chargement du module :
 * le build (`next build`) fonctionne même si la base n'est pas encore
 * configurée ou joignable (les pages publiques se replient sur des listes vides).
 */
function getDb(): Db {
  if (!globalForDb.drizzleDb) {
    globalForDb.mysqlPool ??= createPool();
    globalForDb.drizzleDb = drizzle(globalForDb.mysqlPool, { schema, mode: "default" });
  }
  return globalForDb.drizzleDb;
}

export const db = new Proxy({} as Db, {
  get(_target, prop) {
    const instance = getDb();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
