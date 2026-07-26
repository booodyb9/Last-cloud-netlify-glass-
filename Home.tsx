import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Hero from '../../components/Hero';
import Services from '../../components/Services';
import Features from '../../components/Features';
import ProjectStats from '../../components/ProjectStats';
import GlassVisualizer from '../../components/GlassVisualizer';
import TrustedPartners from '../../components/TrustedPartners';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <ProjectStats />
        <GlassVisualizer />
        <TrustedPartners />
      </main>
      <Footer />
    </>
  );
}
