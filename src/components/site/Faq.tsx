export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink/80">
      {items.map(({ q, a }) => (
        <details key={q} className="group border-b border-line">
          <summary className="flex list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold">{q}</h3>
            <span aria-hidden className="relative mt-1.5 size-4 shrink-0">
              <span className="absolute top-1/2 left-0 h-px w-4 bg-ink" />
              <span className="absolute top-0 left-1/2 h-4 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="-mt-2 max-w-2xl pb-7 text-ink-600">{a}</p>
        </details>
      ))}
    </div>
  );
}
