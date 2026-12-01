"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";

const links = [
  { href: "/admin", label: "Tableau de bord", exact: true },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/compte", label: "Mon compte" },
];

export function Sidebar({ userName, unread }: { userName: string; unread: number }) {
  const pathname = usePathname();
  return (
    <aside className="bg-ink text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-64">
      <div className="flex h-full flex-col gap-6 p-5">
        <Link href="/admin" className="font-display text-lg font-extrabold tracking-[0.12em] uppercase">
          <span className="text-gold-gradient">Artizen</span> <span className="text-taupe-400">Admin</span>
        </Link>
        <nav aria-label="Administration" className="flex gap-1 overflow-x-auto lg:flex-col">
          {links.map((l) => {
            const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                  active ? "bg-white/10 text-gold-300" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {l.label}
                {l.href === "/admin/messages" && unread > 0 && (
                  <span className="ml-2 rounded-full bg-gold-500 px-2 py-0.5 text-xs font-bold text-ink">{unread}</span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto hidden space-y-3 border-t border-white/10 pt-5 text-sm lg:block">
          <p className="text-white/60">Connecté : <span className="text-white">{userName}</span></p>
          <Link href="/" target="_blank" className="block text-white/70 hover:text-gold-300">Voir le site ↗</Link>
          <form action={logout}>
            <button className="text-white/70 hover:text-gold-300">Se déconnecter</button>
          </form>
        </div>
      </div>
    </aside>
  );
}
