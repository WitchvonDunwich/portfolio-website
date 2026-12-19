"use client";

import { useState } from "react";
import { ImageSlot } from "@/components/ImageSlot";
import type { AboutPhoto } from "./data";

// Position of each card in the pile: front, second, third.
const pile = [
  "z-30 rotate-0 translate-x-0 translate-y-0",
  "z-20 rotate-[4deg] translate-x-3 -translate-y-1.5",
  "z-10 -rotate-[5deg] -translate-x-3 -translate-y-1",
];

// A small pile of photos. Click (or press Enter) to bring the next photo to the front.
export function PhotoStack({ photos }: { photos: AboutPhoto[] }) {
  const [front, setFront] = useState(0);
  const count = photos.length;

  if (count < 2) {
    const only = photos[0];
    return (
      <ImageSlot
        src={only?.src}
        alt={only?.alt ?? ""}
        hint="Photo"
        sizes="(min-width: 768px) 288px, 100vw"
        className="aspect-[4/5] !bg-lilac"
      />
    );
  }

  const current = photos[front];
  const next = () => setFront((i) => (i + 1) % count);

  return (
    <div>
      <button
        type="button"
        onClick={next}
        aria-label={`Show next photo (${front + 1} of ${count})`}
        className="relative block aspect-[4/5] w-full cursor-pointer"
      >
        {photos.map((photo, i) => {
          const rank = (i - front + count) % count;
          return (
            <div
              key={photo.alt + i}
              aria-hidden={rank !== 0}
              className={`absolute inset-0 border-[6px] border-paper bg-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${pile[Math.min(rank, pile.length - 1)]}`}
            >
              <ImageSlot
                src={photo.src}
                alt={rank === 0 ? photo.alt : ""}
                hint={`Photo ${i + 1}`}
                sizes="(min-width: 768px) 288px, 100vw"
                className="h-full w-full !bg-lilac"
              />
            </div>
          );
        })}
      </button>
      <div className="mt-4 flex items-baseline justify-between gap-4 font-mono text-xs text-muted">
        <p className="text-body">{current.caption ?? ""}</p>
        <p className="shrink-0" aria-live="polite">
          {front + 1}/{count} · tap for next
        </p>
      </div>
    </div>
  );
}
