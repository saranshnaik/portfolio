import Hero from '@/features/hero/components/Hero';
import About from '@/features/about/components/About';
import ProjectGrid from '@/features/projects/components/ProjectGrid';
import Experience from '@/features/experience/components/Experience';
import Achievements from '@/features/achievements/components/Achievements';
import Skills from '@/features/skills/components/Skills';
import Contact from '@/features/contact/components/Contact';

export default function Home() {
  return (
    <div className="flex flex-col pb-8">
      <Hero />
      <About />
      <ProjectGrid />
      <Experience />
      <Achievements />
      <Skills />
      <Contact />
    </div>
  );
}
