import Link from "next/link";
import type { ComponentProps } from "react";
import { DEMO, demoHref } from "@/lib/demo";

/** `next/link` in the real site; a plain relative <a> in the static preview. */
export function AppLink({ href, ...props }: ComponentProps<typeof Link>) {
  if (DEMO && typeof href === "string") return <a href={demoHref(href)} {...(props as ComponentProps<"a">)} />;
  return <Link href={href} {...props} />;
}
