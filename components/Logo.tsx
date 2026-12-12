/** Two-letter monogram: "Mumbai Pav Co." → MP, "AarthaCrest" → AC, "MAST MAHEK" → MM, "NMIMS" → NM. */
export function monogram(name: string) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[\s.&-]+/)
    .filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

type Props = {
  /** URL of the real logo (from `logoMap`), or null for the monogram stand-in */
  src: string | null;
  name: string;
  size?: number;
  className?: string;
};

/**
 * Small round logo. A real file at /public/images/logos/<id>.{svg,png,webp,jpg} replaces the monogram automatically.
 * Until then a Warm White disc with a Bluebonnet monogram stands in (Satoshi Bold; on a Warm White card the disc gets a Bluebonnet rim, see home.css).
 */
export function Logo({ src, name, size = 44, className = "" }: Props) {
  return (
    <span className={`logo ${className}`} data-logo={src ? "real" : "placeholder"} style={{ width: size, height: size }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${name} logo`} width={size} height={size} loading="lazy" decoding="async" />
      ) : (
        <span aria-hidden className="logo-mono" style={{ fontSize: size * 0.38 }}>
          {monogram(name)}
        </span>
      )}
    </span>
  );
}
