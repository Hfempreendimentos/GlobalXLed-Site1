import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelFachadasContent } from '@/components/PainelFachadasContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Fachadas | Global X Led SP',
  description:
    'Painéis de LED para fachadas comerciais. Alta visibilidade 24h, resistência às intempéries, acabamento em ACM. Ideal para lojas, escritórios e estabelecimentos. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led fachada, letreiro led fachada, painel outdoor fachada, tela led fachada, display led comercial, painel led loja, fachada led, painel digital fachada, luminoso led fachada, painel led estabelecimento',
  openGraph: {
    title: 'Painéis de LED para Fachadas | Global X Led',
    description:
      'Painéis de LED para fachadas com alta visibilidade, resistência outdoor e acabamento profissional. Instalação completa em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/W4JB2wVP/8.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Fachadas',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function FachadasPage() {
  return (
    <>
      <Header />
      <PainelFachadasContent />
      <Footer />
    </>
  );
}
