import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./home.css";
import { display, text } from "@/lib/fonts";
import { cssVariables, palette } from "@/content/theme";
import { about, hero, site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Cursor } from "@/components/Cursor";
import { Toast } from "@/components/Toast";
import { GLStage } from "@/components/GLStage";
import { Curtain } from "@/components/Curtain";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: hero.line,
  openGraph: { title: site.title, description: hero.line, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title: site.title, description: hero.line },
};

/** JSON-LD Person: name, email, LinkedIn, and where I'm studying (Mesa School of Business and NMIMS, Round 2). */
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: site.email,
  sameAs: [site.linkedin],
  alumniOf: about.education
    .filter((e) => e.studying)
    .map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
};

export const viewport: Viewport = { themeColor: palette.bluebonnet };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${text.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVariables() }} />
        <script
          dangerouslySetInnerHTML={{
            // `js` arms reveals. `pre` shows the preloader (first visit of the tab, motion allowed, nothing deep-linked to a #hash).
            // `inc` keeps the curtain closed on a page reached through it (static preview, where every page is its own document).
            // Flags live in sessionStorage, or in window.name when the frame blocks storage (same logic as lib/flags.ts).
            __html:
              "var d=document.documentElement,n=window.name;d.classList.add('js');" +
              "function g(k){try{return sessionStorage.getItem(k)!==null}catch(e){return n.indexOf('['+k+']')>-1}}" +
              "function c(k){try{sessionStorage.removeItem(k)}catch(e){window.name=n.replace('['+k+']','')}}" +
              "try{var m=matchMedia('(prefers-reduced-motion: reduce)').matches;" +
              "if(g('ss-in')){c('ss-in');if(!m)d.classList.add('inc')}" +
              "else if(!g('ss-pre')&&!m&&!location.hash)d.classList.add('pre')}catch(e){}",
          }}
        />
      </head>
      <body className="theme-site">
        <a href="#main" className="skip">Skip to content</a>
        <GLStage />
        <Curtain />
        <Motion />
        <Cursor />
        <Toast />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
