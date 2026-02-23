import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { Solutions } from '@/components/Solutions';
import { Models } from '@/components/Models';
import { Portfolio } from '@/components/Portfolio';
import { Advantages } from '@/components/Advantages';
import { Process } from '@/components/Process';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main itemScope itemType="https://schema.org/WebPage">
        <Hero />
        <Stats />
        <Solutions />
        <Models />
        <Portfolio />
        <Advantages />
        <Process />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
