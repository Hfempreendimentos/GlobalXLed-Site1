import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelIgrejasContent } from '@/components/PainelIgrejasContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Igrejas e Templos | Global X Led SP',
  description:
    'Painéis de LED profissionais para igrejas e templos. Alta definição para cultos, transmissão ao vivo, letras de músicas e mensagens. Controle Wi-Fi. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led igreja, painel led templo, telão led igreja, painel led culto, display led igreja, tela led templo, painel digital igreja, videowall igreja, painel led louvor, telão culto, painel led transmissão ao vivo',
  openGraph: {
    title: 'Painéis de LED para Igrejas e Templos | Global X Led',
    description:
      'Painéis de LED para igrejas com alta definição para cultos, transmissão ao vivo e conteúdo multimídia. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/Zp3v45HW/7.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Igrejas e Templos',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function IgrejasTemplosPage() {
  return (
    <>
      <Header />
      <PainelIgrejasContent />
      <Footer />
    </>
  );
}
