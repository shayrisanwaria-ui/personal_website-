export type Count = { prefix: string; value: number; decimals: number; suffix: string };

export const formatCount = (c: Count, v = c.value) =>
  `${c.prefix}${v.toLocaleString("en-US", { minimumFractionDigits: c.decimals, maximumFractionDigits: c.decimals })}${c.suffix}`;

/** "INR 490K+" → {prefix:"INR ", value:490, suffix:"K+"}. Returns null for strings that aren't prefix+number+suffix. */
export const parseCount = (s: string): Count | null => {
  const m = s.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/);
  if (!m) return null;
  const value = parseFloat(m[2].replace(/,/g, ""));
  if (value < 2) return null; // counting 0→1 isn't worth animating
  return { prefix: m[1], value, decimals: (m[2].split(".")[1] ?? "").length, suffix: m[3] };
};
