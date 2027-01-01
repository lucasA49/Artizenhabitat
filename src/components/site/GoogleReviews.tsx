import { getGoogleReviews } from "@/lib/google-reviews";
import { siteConfig } from "@/config/site";
import { GoogleMapCard } from "./GoogleMapCard";
import { ArrowRight } from "./Icons";
import { SectionHeading } from "./SectionHeading";

function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating.toLocaleString("fr-FR")} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i + 1));
        return (
          <svg key={i} viewBox="0 0 24 24" className={className} aria-hidden>
            <defs>
              <linearGradient id={`star-${i}-${fill}`}>
                <stop offset={fill} stopColor="currentColor" />
                <stop offset={fill} stopColor="currentColor" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#star-${i}-${fill})`}
              d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
            />
          </svg>
        );
      })}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

/**
 * Section « Avis Google » : note moyenne, nombre d'avis et derniers avis.
 * Source : API Google si GOOGLE_PLACES_API_KEY est configurée, sinon src/config/reviews.ts.
 *
 * Pas de balisage AggregateRating en JSON-LD : Google interdit d'afficher en étoiles
 * dans ses résultats des avis provenant d'un autre site (dont Google Maps).
 */
export async function GoogleReviews({ className = "" }: { className?: string }) {
  const data = await getGoogleReviews();
  if (!data) return null;
  const rating = data.rating.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section className={`border-t border-line bg-white py-24 sm:py-32 ${className}`} aria-labelledby="avis-titre">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div id="avis-titre">
            <SectionHeading eyebrow="Avis clients" title="Ils nous ont fait confiance." />
          </div>
          <div className="shrink-0">
            <p className="flex items-baseline gap-3">
              <span className="font-display text-6xl font-semibold text-ink">{rating}</span>
              <span className="text-ink-600">/ 5</span>
            </p>
            <div className="mt-2 text-gold-500">
              <Stars rating={data.rating} className="size-5" />
            </div>
            <p className="mt-2 text-sm text-ink-600">
              {data.count} avis sur <span className="font-semibold text-ink">Google</span>
              {data.checkedOn && ` au ${data.checkedOn}`}
            </p>
          </div>
        </div>

        {data.reviews.length > 0 && (
          <ul className="mt-14 gap-6 md:columns-2 lg:columns-3">
            {data.reviews.map((r) => (
              <li key={`${r.author}-${r.publishTime}`} className="mb-6 flex break-inside-avoid flex-col border border-line bg-cream p-7">
                <div className="text-gold-500">
                  <Stars rating={r.rating} />
                </div>
                <blockquote className="mt-5 whitespace-pre-line text-ink-700">«&nbsp;{r.text}&nbsp;»</blockquote>
                <footer className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-white"
                  >
                    {initials(r.author)}
                  </span>
                  <span className="text-sm">
                    {r.authorUrl ? (
                      <a href={r.authorUrl} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-ink hover:text-gold-700">
                        {r.author}
                      </a>
                    ) : (
                      <span className="font-semibold text-ink">{r.author}</span>
                    )}
                    {r.relativeTime && <span className="block text-taupe-500">{r.relativeTime} · Google</span>}
                  </span>
                </footer>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-taupe-500">Sélection d&apos;avis publiés sur Google, affichés tels quels.</p>
          {data.url && (
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="link-arrow text-ink hover:text-gold-700">
              Voir tous les avis sur Google <ArrowRight className="size-4" />
            </a>
          )}
        </div>

        {siteConfig.googleMapsEmbedUrl && (
          <div className="mt-10">
            <GoogleMapCard src={siteConfig.googleMapsEmbedUrl} title={`Fiche Google de ${siteConfig.name}`} />
          </div>
        )}
      </div>
    </section>
  );
}
