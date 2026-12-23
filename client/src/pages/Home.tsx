import Header from '@/components/Header';
import { usePageMeta } from '@/lib/seo';
import Hero from '@/components/Hero';
import Clients from '@/components/Clients';
import Services from '@/components/Services';
import Results from '@/components/Results';
import Portfolio from '@/components/Portfolio';
import WebsiteProjects from '@/components/WebsiteProjects';
import InstitutionalFilm from '@/components/InstitutionalFilm';
import Studio from '@/components/Studio';
import Packages from '@/components/Packages';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  usePageMeta({
    title: 'Mercavejo | Agência de Marketing em Catanduva',
    description: 'A Mercavejo é uma agência de marketing em Catanduva, SP. Criamos estratégias de tráfego pago, redes sociais, sites, identidade visual, vídeos, vendas e conteúdo em estúdio de podcast.',
    canonicalPath: '/',
  });

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main id="main-content">
        <Hero />
        <Clients />
        <Services />
        <Results />
        <Portfolio />
        <WebsiteProjects />
        <InstitutionalFilm />
        <Testimonials />
        <Studio />
        <Packages />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
