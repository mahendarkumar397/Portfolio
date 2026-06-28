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
        SPLAT_RADIUS={2.5} 
        SPLAT_FORCE={6000} 
        DENSITY_DISSIPATION={1.0} 
        VELOCITY_DISSIPATION={0.5} 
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
