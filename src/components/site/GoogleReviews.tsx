import { getGoogleReviews } from "@/lib/google-reviews";
import { siteConfig } from "@/config/site";
import { GoogleMapCard } from "./GoogleMapCard";
import { ReviewsCarousel } from "./ReviewsCarousel";
import { Stars } from "./Stars";

/**
 * Bandeau « Avis Google » : note moyenne, nombre d'avis et carrousel d'avis.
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
    <section className={`border-t border-line bg-white py-12 sm:py-14 ${className}`} aria-labelledby="avis-titre">
      <div className="container-site">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <h2 id="avis-titre" className="text-2xl font-semibold">Ils nous ont fait confiance</h2>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-600">
            <span className="font-display text-xl font-semibold text-ink">{rating}</span>
            <span className="text-gold-500">
              <Stars rating={data.rating} />
            </span>
            <span>
              {data.count} avis <span className="font-semibold text-ink">Google</span>
              {data.checkedOn && ` au ${data.checkedOn}`}
            </span>
          </p>
        </div>

        {data.reviews.length > 0 && <ReviewsCarousel reviews={data.reviews} />}

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <p className="text-xs text-taupe-500">Sélection d&apos;avis publiés sur Google, affichés tels quels.</p>
          {data.url && (
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4 hover:text-gold-700 sm:ml-auto">
              Voir tous les avis
            </a>
          )}
          {siteConfig.googleMapsEmbedUrl && (
            <GoogleMapCard src={siteConfig.googleMapsEmbedUrl} title={`Fiche Google de ${siteConfig.name}`} />
          )}
        </div>
      </div>
    </section>
  );
}
