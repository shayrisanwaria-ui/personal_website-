import { AboutSlide } from "@/components/home/AboutSlide";
import { ExperienceSlide } from "@/components/home/ExperienceSlide";
import { Hero } from "@/components/home/Hero";
import { Stack } from "@/components/home/Stack";
import { LOGO_IDS } from "@/content/images";
import { logoMap } from "@/lib/image";

export default function Home() {
  return (
    <>
      {/* Slide 1 · the name  →  Slide 2 · About  →  Slide 3 · Experience (Work and Education doors).
          Round 4: no tunnel. The sections are stacked: each one slides up over the one before it (components/home/Stack.tsx). */}
      <Stack>
        <Hero />
        <AboutSlide />
        <ExperienceSlide logos={logoMap(LOGO_IDS)} />
      </Stack>
    </>
  );
}
