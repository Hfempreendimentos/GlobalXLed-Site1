import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelPostoContent } from '@/components/PainelPostoContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Postos de Gasolina | Global X Led SP',
  description:
    'Painéis de LED profissionais para postos de combustível. Controle remoto de preços via Wi-Fi, alta visibilidade 24h, estrutura resistente IP65. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led posto gasolina, painel preço combustível, letreiro led posto, painel digital posto gasolina, painel led preço gasolina, display led posto, painel outdoor posto, totem led posto gasolina, painel led ip65, controle remoto preço combustível',
  openGraph: {
    title: 'Painéis de LED para Postos de Gasolina | Global X Led',
    description:
      'Painéis de LED para postos com controle remoto de preços, alta visibilidade e resistência outdoor. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/S4f1KKWM/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Postos de Gasolina',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function PostoGasolinaPage() {
  return (
    <>
      <Header />
      <PainelPostoContent />
      <Footer />
    </>
  );
}
