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
        <Link href="/#top" className="text-lg font-medium tracking-tight">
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
