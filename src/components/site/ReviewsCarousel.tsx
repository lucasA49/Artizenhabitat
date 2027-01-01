"use client";

import { useEffect, useRef, useState } from "react";
import type { GoogleReview } from "@/lib/google-reviews";
import { ArrowRight } from "./Icons";
import { Stars } from "./Stars";

function ReviewCard({ review }: { review: GoogleReview }) {
  const text = useRef<HTMLQuoteElement>(null);
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);

  // « Lire la suite » seulement si le texte dépasse vraiment
  useEffect(() => {
    const el = text.current;
    if (!el) return;
    const check = () => setClipped((c) => (el.classList.contains("line-clamp-3") ? el.scrollHeight > el.clientHeight + 1 : c));
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li className="flex w-[85%] shrink-0 snap-start flex-col border border-line bg-cream p-5 sm:w-[340px]">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">{review.author}</span>
        <span className="text-gold-500">
          <Stars rating={review.rating} className="size-3.5" />
        </span>
      </div>
      <blockquote ref={text} className={`mt-3 text-sm leading-relaxed text-ink-700 ${open ? "whitespace-pre-line" : "line-clamp-3"}`}>
        «&nbsp;{review.text}&nbsp;»
      </blockquote>
      <div className="mt-auto flex items-center justify-between gap-3 pt-3 text-xs">
        <span className="text-taupe-500">{review.relativeTime}</span>
        {clipped && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`${open ? "Réduire" : "Lire la suite de"} l'avis de ${review.author}`}
            className="font-semibold text-ink underline underline-offset-4 hover:text-gold-700"
          >
            {open ? "Réduire" : "Lire la suite"}
          </button>
        )}
      </div>
    </li>
  );
}

/** Carrousel horizontal : glisser au doigt, ou flèches. Pas de défilement automatique. */
export function ReviewsCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = list.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };
  const move = (direction: 1 | -1) => {
    const el = list.current;
    const card = el?.firstElementChild;
    if (el && card) el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };
  const arrow = "flex size-10 items-center justify-center border border-line bg-white text-ink hover:border-ink disabled:opacity-30 disabled:hover:border-line";

  return (
    <div className="mt-6">
      <ul
        ref={list}
        onScroll={update}
        tabIndex={0}
        aria-label="Avis clients"
        className="flex snap-x snap-mandatory items-start gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r) => (
          <ReviewCard key={`${r.author}-${r.relativeTime}`} review={r} />
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Avis précédents" className={arrow}>
          <ArrowRight className="size-4 rotate-180" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Avis suivants" className={arrow}>
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
