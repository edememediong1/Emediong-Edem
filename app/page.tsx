import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import WorkProcess from '@/components/WorkProcess';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-blue-500/30 selection:text-blue-900">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <WorkProcess />
      <Experience />
      <Education />
      <Footer />
    </main>
  );
}
