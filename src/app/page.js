import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Resume from '@/components/Resume';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SplashCursor from '@/components/SplashCursor';

export default function Home() {
  return (
    <>
      <SplashCursor 
        SPLAT_RADIUS={0.4} 
        SPLAT_FORCE={8000} 
        DENSITY_DISSIPATION={2.5} 
        VELOCITY_DISSIPATION={1.5} 
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Resume />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
