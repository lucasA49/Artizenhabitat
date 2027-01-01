import "server-only";
import { manualReviews } from "@/config/reviews";
import { siteConfig } from "@/config/site";

/**
 * Avis Google via l'API Google Places (New).
 *
 * Variables d'environnement :
 * - GOOGLE_PLACES_API_KEY (obligatoire) : clé Google Cloud avec « Places API (New) » activée.
 * - GOOGLE_PLACE_ID (conseillé) : identifiant de la fiche. Sans lui, la fiche est recherchée
 *   par son nom + adresse (un appel de plus, mis en cache lui aussi).
 *
 * L'appel est fait côté serveur uniquement (la clé n'est jamais envoyée au navigateur)
 * et mis en cache 12 h : quelques dizaines d'appels par mois, dans le quota gratuit de Google.
 * Google renvoie au maximum 5 avis (les « plus pertinents »).
 * En cas d'absence de clé ou d'erreur, on affiche les avis recopiés dans src/config/reviews.ts.
 */

const API = "https://places.googleapis.com/v1";
const REVALIDATE = 60 * 60 * 12;

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
};

export type GoogleReviews = {
  rating: number;
  count: number;
  url?: string;
  /** Date du relevé, uniquement pour les avis recopiés à la main */
  checkedOn?: string;
  reviews: GoogleReview[];
};

function manual(): GoogleReviews | null {
  const { rating, count, checkedOn, items } = manualReviews;
  if (!items.length) return null;
  return {
    rating,
    count,
    checkedOn,
    url: siteConfig.googleBusinessUrl || undefined,
    reviews: items.map(({ date, ...r }) => ({ ...r, relativeTime: date })),
  };
}

type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    publishTime?: string;
    authorAttribution?: { displayName?: string; uri?: string };
  }[];
};

async function googleFetch<T>(path: string, init: { method?: string; fieldMask: string; body?: unknown }, key: string) {
  const res = await fetch(`${API}${path}`, {
    method: init.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": init.fieldMask,
    },
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
    cache: "force-cache",
    next: { revalidate: REVALIDATE, tags: ["google-reviews"] },
  });
  if (!res.ok) throw new Error(`Google Places ${res.status} : ${(await res.text()).slice(0, 200)}`);
  return (await res.json()) as T;
}

async function findPlaceId(key: string) {
  const { address } = siteConfig.contact;
  const textQuery = [siteConfig.name, address.streetAddress, address.postalCode, address.addressLocality]
    .filter(Boolean)
    .join(" ");
  const data = await googleFetch<{ places?: { id: string }[] }>(
    "/places:searchText",
    { method: "POST", fieldMask: "places.id", body: { textQuery, languageCode: "fr", regionCode: "FR" } },
    key,
  );
  return data.places?.[0]?.id ?? null;
}

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return manual();
  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) return manual();
    const place = await googleFetch<PlaceResponse>(
      `/places/${encodeURIComponent(placeId)}?languageCode=fr&regionCode=FR`,
      { fieldMask: "rating,userRatingCount,googleMapsUri,reviews" },
      key,
    );
    if (!place.rating || !place.userRatingCount) return manual();
    return {
      rating: place.rating,
      count: place.userRatingCount,
      url: place.googleMapsUri ?? (siteConfig.googleBusinessUrl || undefined),
      reviews: (place.reviews ?? [])
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Client Google",
          authorUrl: r.authorAttribution?.uri,
          rating: r.rating ?? 0,
          text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
          relativeTime: r.relativePublishTimeDescription ?? "",
          publishTime: r.publishTime,
        }))
        .filter((r) => r.text),
    };
  } catch (error) {
    console.error("[avis google]", (error as Error).message);
    return manual();
  }
}
