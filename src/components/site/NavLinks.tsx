"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/site";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-8 lg:flex">
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative py-2 text-[15px] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-gold-500 after:transition-transform after:duration-300 ${
                active ? "text-ink after:scale-x-100" : "text-ink-600 after:scale-x-0 hover:text-ink hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
