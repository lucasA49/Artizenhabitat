import { readFile } from "node:fs/promises";
import path from "node:path";
import { EXT_TO_MIME, UPLOAD_DIR } from "@/lib/uploads";

/** Sert les images envoyées depuis l'admin (stockées hors du dossier de build). */
export async function GET(_req: Request, ctx: RouteContext<"/uploads/[...path]">) {
  const segments = (await ctx.params).path;
  const filePath = path.resolve(UPLOAD_DIR, ...segments);
  if (!filePath.startsWith(UPLOAD_DIR + path.sep)) return new Response("Not found", { status: 404 });

  const mime = EXT_TO_MIME[path.extname(filePath).slice(1).toLowerCase()];
  if (!mime) return new Response("Not found", { status: 404 });

  try {
    const data = await readFile(filePath);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": mime,
        // Noms de fichiers uniques : cache permanent
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        // Un fichier envoyé ne peut jamais s'exécuter comme une page
        "Content-Security-Policy": "default-src 'none'; sandbox",
        "Content-Disposition": "inline",
        "Cross-Origin-Resource-Policy": "cross-origin",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
