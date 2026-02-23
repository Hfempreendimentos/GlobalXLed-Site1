import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PainelAuditoriosContent } from '@/components/PainelAuditoriosContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painéis de LED para Auditórios e Escolas | Global X Led SP',
  description:
    'Painéis de LED para auditórios e escolas. Alta resolução para apresentações, aulas e palestras. Controle de conteúdo educacional via Wi-Fi. Instalação completa em SP e todo Brasil.',
  keywords:
    'painel led auditorio, painel led escola, telão led educacional, display led apresentacao, tela led sala de aula, painel digital escola, videowall auditorio, painel led palestra, telão escola, painel led universidade',
  openGraph: {
    title: 'Painéis de LED para Auditórios e Escolas | Global X Led',
    description:
      'Painéis de LED para auditórios e escolas com alta resolução e controle educacional. Instalação profissional em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/GQkYBvnL/5.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED para Auditórios e Escolas',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function AuditoriosEscolasPage() {
  return (
    <>
      <Header />
      <PainelAuditoriosContent />
      <Footer />
    </>
  );
}
