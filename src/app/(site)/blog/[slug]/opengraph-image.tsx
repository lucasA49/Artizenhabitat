import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { getPublishedPostBySlug } from "@/lib/posts";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedPostBySlug((await params).slug);
  const mark = await readFile(path.join(process.cwd(), "src/app/icon.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#050608",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(212,163,43,0.22), transparent 55%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={markSrc} width={84} height={84} alt="" style={{ borderRadius: 12 }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: 4 }}>
            <span style={{ color: "#e5b843" }}>ARTIZEN</span>
            <span style={{ color: "#a89a85", marginLeft: 12 }}>HABITAT</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 1000 }}>
          {post?.title ?? siteConfig.tagline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#e5b843" }}>
          <div style={{ width: 60, height: 3, background: "#d4a32b" }} />
          {siteConfig.tagline}
        </div>
      </div>
    ),
    size,
  );
}
