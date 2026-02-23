import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelGondolasContent } from '@/components/PainelGondolasContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Gôndolas de Supermercado | Global X Led SP',
  description:
    'Painéis de LED para gôndolas de supermercado. Destaque promoções, atualize preços em tempo real, atraia clientes. Controle Wi-Fi. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led supermercado, painel led gondola, display led varejo, tela led promocao, painel digital supermercado, letreiro led loja, painel led preco, display promocional led, painel led corredor, tela led mercado',
  openGraph: {
    title: 'Painéis de LED para Gôndolas de Supermercado | Global X Led',
    description:
      'Painéis de LED para gôndolas que aumentam vendas com promoções dinâmicas e controle remoto. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/JwddL0Mx/9.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Gôndolas de Supermercado',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function GondolasSupermercadoPage() {
  return (
    <>
      <Header />
      <PainelGondolasContent />
      <Footer />
    </>
  );
}
