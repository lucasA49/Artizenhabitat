import type { ServiceIcon } from "@/config/services";

type Props = { className?: string };
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

const paths: Record<ServiceIcon, React.ReactNode> = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
  layout: <><rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M3 9h18M9 9v12" /></>,
  bath: <><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" /><path d="M6 12V5.5A2.5 2.5 0 0 1 10.5 4" /><path d="M7 20l-1 2M17 20l1 2" /></>,
  kitchen: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M4 10h16M8 6.5h.01M12 6.5h.01M8 14v3" /></>,
  paint: <><rect x="3" y="3" width="15" height="6" rx="1.5" /><path d="M18 6h3v5H11v3" /><rect x="9.5" y="14" width="3" height="7" rx="1" /></>,
  pump: <><rect x="3" y="5" width="18" height="13" rx="1.5" /><circle cx="10" cy="11.5" r="4" /><path d="M10 9v5M7.5 11.5h5M17 9h1.5M17 12h1.5M17 15h1.5M6 18v2M18 18v2" /></>,
  snow: <><path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" /><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2" /></>,
  roof: <><path d="M2 12 12 4l10 8" /><path d="M5 10v10h14V10" /><path d="M7 13h10M7 16h10" /></>,
  facade: <><rect x="4" y="3" width="16" height="18" /><path d="M4 8h16M4 13h16M8 3v18M16 3v18" /></>,
  wall: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9.5h18M3 14.5h18M9 4v5.5M15 9.5v5M9 14.5V20" /></>,
};

export function ServiceIconSvg({ icon, className }: Props & { icon: ServiceIcon }) {
  return <svg {...base} className={className}>{paths[icon]}</svg>;
}

export function ArrowRight({ className }: Props) {
  return <svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
export function Check({ className }: Props) {
  return <svg {...base} className={className}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
}
export function Phone({ className }: Props) {
  return <svg {...base} className={className}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
}
export function Mail({ className }: Props) {
  return <svg {...base} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
}
export function Pin({ className }: Props) {
  return <svg {...base} className={className}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
}
export function Clock({ className }: Props) {
  return <svg {...base} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
}
export function Shield({ className }: Props) {
  return <svg {...base} className={className}><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>;
}
export function User({ className }: Props) {
  return <svg {...base} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>;
}
export function Sparkle({ className }: Props) {
  return <svg {...base} className={className}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>;
}
export function Doc({ className }: Props) {
  return <svg {...base} className={className}><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></svg>;
}
export function Leaf({ className }: Props) {
  return <svg {...base} className={className}><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z" /><path d="M5 19 13 11" /></svg>;
}
export function Euro({ className }: Props) {
  return <svg {...base} className={className}><path d="M17 6.5A7 7 0 1 0 17 17.5" /><path d="M4 10h9M4 14h9" /></svg>;
}
