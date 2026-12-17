import Image from "next/image";

type Props = {
  src: string | null | undefined;
  alt: string;
  hint?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// Shows the image, or an empty tile (with an optional hint) when there is no image yet.
export function ImageSlot({ src, alt, hint, className = "", sizes = "(min-width: 768px) 50vw, 100vw", priority }: Props) {
  return (
    <div className={`relative overflow-hidden bg-tile ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        hint && (
          <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.04em] text-muted">
            {hint}
          </span>
        )
      )}
    </div>
  );
}
