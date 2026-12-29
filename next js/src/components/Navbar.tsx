"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "الرئيسية (Home)" },
  { href: "/menu", label: "المنيو (Menu)" },
  { href: "/about", label: "عن المطعم (About)" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-cream/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-olive transition hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-olive text-base text-white shadow-sm"
          >
            🔥
          </span>
          <span>نار وزيتون</span>
        </Link>

        <ul className="flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/70 p-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-olive text-white shadow-sm"
                      : "text-stone-700 hover:bg-stone-100 hover:text-olive"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
