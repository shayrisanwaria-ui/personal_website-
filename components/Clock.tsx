"use client";
import { useEffect, useState } from "react";
import { istTime } from "@/lib/format";

export function Clock({ prefix = "IST" }: { prefix?: string }) {
  const [t, setT] = useState<string>("");
  useEffect(() => {
    const tick = () => setT(istTime());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {prefix} {t || "--:--"}
    </span>
  );
}
