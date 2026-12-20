"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/config/profile";

export function Navbar() {
  const [active, setActive] = useState<string | null>(null);

  // Mark the section that is on screen now.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-6 md:py-4 md:px-10"
      >
        <Link href="/#top" className="flex items-center gap-2 text-lg font-medium tracking-tight">
          {/* Pixel cat, same as the favicon but without the lilac square */}
          <svg viewBox="2 3 12 11" width="22" height="20" shapeRendering="crispEdges" aria-hidden className="shrink-0">
            <path fill="#111111" d="M3 3h1v1h1v1h6V4h1V3h1v4h1v6h-1v1H3v-1H2V7h1z" />
            <path fill="#F4A6B8" d="M4 5h1v1H4zM11 5h1v1h-1z" />
            <path fill="#FFD84D" d="M5 8h2v2H5zM9 8h2v2H9z" />
            <path fill="#111111" d="M6 8h1v2H6zM10 8h1v2h-1z" />
            <path fill="#F4A6B8" d="M7 11h2v1H7z" />
          </svg>
          {profile.name}
        </Link>
        {/* On phones the links sit under the name and scroll sideways if needed. */}
        <ul className="-mx-5 flex items-center gap-5 overflow-x-auto px-5 font-mono text-xs [scrollbar-width:none] md:mx-0 md:gap-7 md:overflow-visible md:px-0 md:text-[13px]">
          {navItems.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`/#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={active === item.id ? "text-accent" : "hover:text-accent"}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
