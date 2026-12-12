import { SHOW_MARKERS } from "@/content/site";

/** Visible [TODO] / [EDIT] flag. Renders nothing when SHOW_MARKERS is false. */
export function Marker({ kind = "TODO", children }: { kind?: "TODO" | "EDIT"; children: React.ReactNode }) {
  if (!SHOW_MARKERS) return null;
  return (
    <span className="marker" data-marker={kind}>
      [{kind}: {children}]
    </span>
  );
}
