export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow flex items-center gap-3 ${dark ? "text-gold-300" : "text-gold-700"}`}>
        {index && <span className={dark ? "text-white/40" : "text-taupe-400"}>{index}</span>}
        {eyebrow}
      </p>
      <h2 className={`mt-5 text-3xl leading-[1.1] font-semibold text-balance sm:text-5xl ${dark ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-6 text-lg text-pretty ${dark ? "text-white/70" : "text-ink-600"}`}>{intro}</p>}
    </div>
  );
}
