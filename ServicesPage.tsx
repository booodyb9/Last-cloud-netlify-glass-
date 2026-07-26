import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Services from '../../components/Services';

export default function ServicesPage() {
  return (
    <>
      <SEO title="خدماتنا | شركة زجاج الرياض" path="/services" />
      <Navbar />
      <main className="pt-20">
        <Services />
      </main>
      <Footer />
    </>
  );
}
