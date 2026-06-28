'use client';

import { HeroSection } from '@/components/layout/HeroSection';
import { StorySection } from '@/components/layout/StorySection';
import { ProjectsSection } from '@/components/layout/ProjectsSection';
import { ContactSection } from '@/components/layout/ContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
