import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelOutdoorContent } from '@/components/PainelOutdoorContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED Outdoor Externo | Global X Led SP',
  description:
    'Painéis de LED outdoor para ambientes externos. Alta resistência às intempéries, brilho intenso, proteção IP65. Ideal para fachadas, propaganda e sinalização externa. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led outdoor, painel led externo, painel led fachada, outdoor led, tela led externa, painel led resistente, painel led ip65, display led outdoor, painel led propaganda, led outdoor alta luminosidade, painel led sol e chuva',
  openGraph: {
    title: 'Painéis de LED Outdoor Externo | Global X Led',
    description:
      'Painéis de LED outdoor de alta resistência para ambientes externos. Brilho intenso, proteção contra intempéries. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/MkcHt7j2/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED Outdoor Externo',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function OutdoorExternoPage() {
  return (
    <>
      <Header />
      <PainelOutdoorContent />
      <Footer />
    </>
  );
}
