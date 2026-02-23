import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelBaresContent } from '@/components/PainelBaresContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Bares e Restaurantes | Global X Led SP',
  description:
    'Painéis de LED profissionais para bares e restaurantes. Cardápios digitais dinâmicos, promoções em tempo real, controle Wi-Fi. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led restaurante, painel led bar, cardapio digital led, menu digital, painel led gastronomia, display led restaurante, totem led cardapio, painel digital menu, letreiro led bar, painel led lanchonete, tela led restaurante',
  openGraph: {
    title: 'Painéis de LED para Bares e Restaurantes | Global X Led',
    description:
      'Painéis de LED para bares e restaurantes com cardápios digitais, promoções dinâmicas e controle remoto. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/pj2T9V5R/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Bares e Restaurantes',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function BaresRestaurantesPage() {
  return (
    <>
      <Header />
      <PainelBaresContent />
      <Footer />
    </>
  );
}
