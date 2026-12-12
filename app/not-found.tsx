import { AppLink as Link } from "@/components/AppLink";

/** 404: the same flat blue, Warm White type and a Blaze Orange highlight (24px or larger). */
export default function NotFound() {
  return (
    <section className="section flex min-h-svh flex-col justify-center !pt-[calc(var(--header-h)+2rem)]">
      <p className="meta muted m-0">404</p>
      <h1 className="display t-title m-0 mt-4">Page not found</h1>
      <p className="m-0 mt-8 text-[1.5rem] font-bold leading-tight" style={{ color: "var(--blaze)" }}>
        That page doesn&apos;t exist.
      </p>
      <p className="m-0 mt-10">
        <Link href="/" className="btn-light" data-surface="light">Back to the home page</Link>
      </p>
    </section>
  );
}
