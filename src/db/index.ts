import "server-only";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { mysqlPool?: mysql.Pool };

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

const pool = globalForDb.mysqlPool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForDb.mysqlPool = pool;

export const db = drizzle(pool, { schema, mode: "default" });
