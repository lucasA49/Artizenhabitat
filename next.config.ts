import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const isHttps = siteUrl.startsWith("https://");
const siteHost = new URL(siteUrl).host;

/**
 * Content-Security-Policy : n'autorise que les ressources du site lui-même.
 * - Aucun script, formulaire ou image provenant d'un autre domaine ; seule iframe admise : la carte Google.
 * - 'unsafe-inline' pour les scripts est nécessaire au rendu statique de Next.js
 *   (sans nonce) ; tout le contenu dynamique est échappé par React.
 * - frame-ancestors 'none' : le site ne peut pas être intégré dans une iframe (clickjacking).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "frame-src https://www.google.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isHttps ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Par défaut, les ressources ne peuvent pas être chargées par un autre site…
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  // HTTPS forcé pendant 2 ans (uniquement si le site est en https)
  ...(isHttps
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

// …sauf les images publiques, qui doivent rester partageables (réseaux sociaux, Google Images).
const publicImage = [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Hébergement mutualisé (Hostinger) : nombre de processus et mémoire limités.
    // On compile dans un seul processus, sans workers parallèles.
    cpus: 1,
    webpackBuildWorker: false,
    serverActions: {
      // Anti-CSRF : seules les requêtes venant du domaine du site sont acceptées.
      // (utile derrière le proxy Hostinger s'il ne transmet pas x-forwarded-host)
      allowedOrigins: [siteHost, siteHost.startsWith("www.") ? siteHost.slice(4) : `www.${siteHost}`],
      // Images de 5 Mo max + marge multipart (le défaut de 1 Mo bloquait les envois)
      bodySizeLimit: "6mb",
    },
  },
  async redirects() {
    return [{ source: "/aides-et-rge", destination: "/aides", permanent: true }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/uploads/:path*", headers: publicImage },
      { source: "/images/:path*", headers: publicImage },
      { source: "/_next/image", headers: publicImage },
      { source: "/blog/:slug/:og(opengraph-image.*)", headers: publicImage },
      { source: "/opengraph-image.png", headers: publicImage },
      { source: "/logo-artizen.png", headers: publicImage },
      { source: "/icon.png", headers: publicImage },
      { source: "/apple-icon.png", headers: publicImage },
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
