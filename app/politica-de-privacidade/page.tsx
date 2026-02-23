import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock, Eye, FileText, UserCheck, Database } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Global X Led',
  description:
    'Conheça nossa política de privacidade e como protegemos seus dados pessoais. Global X Led - Compromisso com a transparência e segurança.',
  openGraph: {
    title: 'Política de Privacidade | Global X Led',
    description:
      'Conheça nossa política de privacidade e como protegemos seus dados pessoais.',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdate = 'Janeiro de 2025';

  const sections = [
    {
      icon: FileText,
      title: '1. Informações que Coletamos',
      content: [
        'Coletamos informações que você nos fornece diretamente, como:',
        '• Nome completo e nome da empresa',
        '• Endereço de e-mail e telefone para contato',
        '• Informações sobre o projeto ou serviço solicitado',
        '• Endereço de instalação quando aplicável',
        '• Dados de comunicação através de nossos canais de atendimento',
      ],
    },
    {
      icon: Database,
      title: '2. Como Usamos suas Informações',
      content: [
        'Utilizamos as informações coletadas para:',
        '• Processar e responder suas solicitações de orçamento',
        '• Fornecer nossos serviços de venda e locação de painéis de LED',
        '• Enviar comunicações sobre seus pedidos e serviços',
        '• Melhorar nossos produtos e serviços',
        '• Cumprir obrigações legais e regulatórias',
        '• Enviar informações relevantes sobre produtos e serviços (com seu consentimento)',
      ],
    },
    {
      icon: Lock,
      title: '3. Proteção dos seus Dados',
      content: [
        'A Global X Led implementa medidas de segurança para proteger suas informações:',
        '• Criptografia de dados sensíveis',
        '• Controle de acesso restrito às informações',
        '• Monitoramento contínuo de segurança',
        '• Treinamento regular da equipe sobre proteção de dados',
        '• Backup seguro de informações',
      ],
    },
    {
      icon: UserCheck,
      title: '4. Compartilhamento de Informações',
      content: [
        'Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing.',
        '',
        'Podemos compartilhar suas informações apenas com:',
        '• Prestadores de serviços que auxiliam nossas operações',
        '• Autoridades legais quando exigido por lei',
        '• Parceiros de instalação e transporte para execução dos serviços contratados',
      ],
    },
    {
      icon: Eye,
      title: '5. Seus Direitos',
      content: [
        'De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:',
        '• Acessar suas informações pessoais',
        '• Corrigir dados incompletos, inexatos ou desatualizados',
        '• Solicitar a exclusão de dados pessoais',
        '• Revogar consentimento para uso de dados',
        '• Solicitar a portabilidade de dados',
        '• Obter informações sobre o tratamento de seus dados',
      ],
    },
    {
      icon: Shield,
      title: '6. Retenção de Dados',
      content: [
        'Mantemos suas informações pessoais apenas pelo tempo necessário para:',
        '• Cumprir as finalidades descritas nesta política',
        '• Atender requisitos legais e regulatórios',
        '• Resolver disputas e fazer cumprir nossos acordos',
        '',
        'Após esse período, os dados são excluídos de forma segura.',
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-[#0A0A0F] via-[#111827] to-[#0A0A0F]">
        <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwQTg0RkYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyOHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />

          <div className="relative mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#0A84FF]/10 border border-[#0A84FF]/20 rounded-full px-4 py-2 mb-6">
                <Shield className="h-4 w-4 text-[#0A84FF]" />
                <span className="text-sm font-medium text-[#0A84FF]">LGPD Compliance</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Política de
                <br />
                <span className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] bg-clip-text text-transparent">
                  Privacidade
                </span>
              </h1>

              <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-4">
                Na Global X Led, levamos a proteção dos seus dados pessoais a sério. Esta política explica como
                coletamos, usamos e protegemos suas informações.
              </p>

              <p className="text-sm text-gray-400">
                Última atualização: {lastUpdate}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card key={index} className="bg-white/5 border-white/10 overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#0A84FF] to-[#4F46E5] flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white mt-2">{section.title}</h2>
                    </div>
                    <div className="ml-16 space-y-2">
                      {section.content.map((line, lineIndex) => (
                        <p key={lineIndex} className="text-gray-300 leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="py-12 px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card className="bg-gradient-to-br from-[#0A84FF]/10 to-[#4F46E5]/10 border-[#0A84FF]/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Cookies e Tecnologias Similares</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Nosso site pode utilizar cookies e tecnologias similares para melhorar sua experiência de
                  navegação. Cookies são pequenos arquivos de texto armazenados no seu dispositivo que nos ajudam a:
                </p>
                <ul className="space-y-2 text-gray-300 ml-4">
                  <li>• Lembrar suas preferências e configurações</li>
                  <li>• Entender como você utiliza nosso site</li>
                  <li>• Melhorar o desempenho e funcionalidade do site</li>
                  <li>• Fornecer conteúdo personalizado</li>
                </ul>
                <p className="text-gray-300 mt-4 leading-relaxed">
                  Você pode configurar seu navegador para recusar cookies, mas isso pode afetar algumas
                  funcionalidades do site.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-12 px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card className="bg-white/5 border-white/10">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">Alterações nesta Política</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas
                  práticas ou por motivos legais. Recomendamos que você revise esta página regularmente para se
                  manter informado.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  A data da última atualização está indicada no início desta política.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-12 px-6 lg:px-8 mb-12">
          <div className="mx-auto max-w-4xl">
            <Card className="bg-gradient-to-r from-[#0A84FF]/10 via-[#4F46E5]/10 to-[#0A84FF]/10 border-[#0A84FF]/20">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-white mb-4">Entre em Contato</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados
                  pessoais, entre em contato conosco:
                </p>
                <div className="space-y-2 text-gray-300">
                  <p>
                    <strong className="text-white">E-mail:</strong>{' '}
                    <a
                      href="mailto:contato@globalxled.com.br"
                      className="text-[#0A84FF] hover:underline"
                    >
                      contato@globalxled.com.br
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Telefone:</strong>{' '}
                    <a href="tel:+5511910085631" className="text-[#0A84FF] hover:underline">
                      (11) 91008-5631
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">WhatsApp:</strong>{' '}
                    <a
                      href="https://wa.me/5511910085631"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A84FF] hover:underline"
                    >
                      (11) 91008-5631
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
