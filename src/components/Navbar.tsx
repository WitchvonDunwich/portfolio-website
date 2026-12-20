"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/config/profile";

export function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false); // mobile menu

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 md:py-4 md:px-10"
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
        {/* Desktop: links in a row */}
        <ul className="hidden items-center gap-7 font-mono text-[13px] md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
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

        {/* Mobile: three-line menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md hover:bg-lilac md:hidden"
        >
          <span className="relative block h-3.5 w-5" aria-hidden>
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-transform duration-200 motion-reduce:transition-none ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-transform duration-200 motion-reduce:transition-none ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 font-mono text-sm md:hidden">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "true" : undefined}
                className={`block py-3 ${active === item.id ? "text-accent" : "hover:text-accent"}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
