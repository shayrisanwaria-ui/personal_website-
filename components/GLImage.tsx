import Image from "next/image";
import { getSlot } from "@/content/images";
import { resolveImage } from "@/lib/image";
import { DEMO } from "@/lib/demo";
import { GLRegister } from "./GLRegister";

type Props = {
  slot: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** false = never mirrored as a WebGL plane (used for the hover strips in the work list) */
  gl?: boolean;
  /** fill the parent instead of using the slot's aspect ratio */
  fill?: boolean;
  /** an empty picture space: the flat placeholder without the slot label (room for a picture to be dropped in) */
  blank?: boolean;
};

/**
 * Image for a manifest slot. (§5, §9)
 * - Real photo present        → next/image.
 * - Otherwise                  → a flat placeholder (solid Warm White, Bluebonnet text; Round 4) printing the slot id and required size.
 * Always renders real DOM for SEO / a11y / no-WebGL; a <GLRegister> mirrors it as a WebGL plane when the stage is running
 * (the DOM image is then hidden with opacity 0, see [data-gl="on"] in globals.css).
 */
export function GLImage({ slot, sizes = "100vw", priority, className = "", gl = true, fill = false, blank = false }: Props) {
  const s = getSlot(slot);
  const img = resolveImage(slot);
  return (
    <div
      className={`${fill ? "" : "relative"} overflow-hidden ${className}`}
      style={fill ? { position: "absolute", inset: 0 } : { aspectRatio: s.aspect }}
      data-gl-slot={slot}
    >
      {img.src && DEMO ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img.src}
          alt={s.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: `${s.focal[0] * 100}% ${s.focal[1] * 100}%` }}
        />
      ) : img.src ? (
        <Image
          src={img.src}
          alt={s.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: `${s.focal[0] * 100}% ${s.focal[1] * 100}%` }}
        />
      ) : (
        <div
          role="img"
          aria-label={s.alt}
          className="absolute inset-0 flex flex-col justify-end p-3 text-[0.7rem] font-bold leading-tight tracking-wide"
          style={{ background: "var(--warm-white)", color: "var(--bluebonnet)" }}
        >
          {blank ? null : (
            <>
              <span className="uppercase">{s.id}</span>
              <span>needs {s.width}×{s.height}</span>
            </>
          )}
        </div>
      )}
      {gl ? <GLRegister id={slot} kind="image" src={img.src} label={blank ? "" : s.id} focal={s.focal} /> : null}
    </div>
  );
}
