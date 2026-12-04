import { Hero } from "@/components/sections/Hero";
import { AIShowcase } from "@/components/sections/AIShowcase";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ProjectIndex } from "@/components/sections/ProjectIndex";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

/*
 * The previous sections (components/Hero, Grid, RecentProjects, Clients,
 * Experience, Approach, Footer and components/ui/*) are kept in the repo
 * untouched; this page now composes the redesigned sections instead.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <AIShowcase />
      <SelectedWork />
      <ProjectIndex />
      <About />
      <Stack />
      <ExperienceTimeline />
      <Testimonials />
      <Contact />
    </>
  );
}
