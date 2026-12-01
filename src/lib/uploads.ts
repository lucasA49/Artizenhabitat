import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const UPLOAD_DIR = path.resolve(
  /*turbopackIgnore: true*/ process.env.UPLOAD_DIR ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "uploads"),
);
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;

export const EXT_TO_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

/** Vérifie la signature binaire réelle du fichier (ne fait pas confiance au type déclaré). */
function sniff(buf: Buffer): keyof typeof IMAGE_TYPES | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return "image/png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP")
    return "image/webp";
  if (buf.toString("ascii", 4, 8) === "ftyp" && /avi[fs]/.test(buf.toString("ascii", 8, 12)))
    return "image/avif";
  return null;
}

export async function saveImage(file: File, baseName: string) {
  if (file.size === 0) throw new Error("Fichier vide.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("Image trop lourde (5 Mo maximum).");
  const buf = Buffer.from(await file.arrayBuffer());
  const mime = sniff(buf);
  if (!mime) throw new Error("Format non supporté (JPG, PNG, WebP ou AVIF).");

  const now = new Date();
  const sub = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}`;
  const safeBase = (baseName || "image").slice(0, 60) || "image";
  const filename = `${safeBase}-${randomBytes(4).toString("hex")}.${IMAGE_TYPES[mime]}`;
  await mkdir(path.join(UPLOAD_DIR, sub), { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, sub, filename), buf);
  return `/uploads/${sub}/${filename}`;
}
