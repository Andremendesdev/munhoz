import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { PracticeAreas } from '@/components/sections/PracticeAreas';
import { About } from '@/components/sections/About';
import { Differentials } from '@/components/sections/Differentials';
import { Process } from '@/components/sections/Process';
import { Results } from '@/components/sections/Results';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { CTAFinal } from '@/components/sections/CTAFinal';
import { Contact } from '@/components/sections/Contact';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <PracticeAreas />
        <About />
        <Differentials />
        <Process />
        <Results />
        <Testimonials />
        <FAQ />
        <CTAFinal />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
