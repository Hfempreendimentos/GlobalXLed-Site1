import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Calendar, Truck, Wrench, Award, Clock, DollarSign, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Locação de Painéis de LED para Eventos | Global X Led',
  description:
    'Aluguel de painéis de LED para eventos, congressos, shows e festas em São Paulo e Brasil. Telões LED Indoor e Outdoor, instalação e suporte técnico inclusos. Orçamento rápido!',
  keywords:
    'locação painel de led, aluguel painel led, locação telão led, aluguel telão eventos, painel led para eventos, telão led casamento, painel led congresso, locação led outdoor, aluguel videowall, telão led show, painel led festa, aluguel led sp',
  openGraph: {
    title: 'Locação de Painéis de LED para Eventos | Global X Led',
    description:
      'Aluguel de painéis de LED para eventos profissionais. Instalação, suporte técnico e operação inclusos. Cobertura em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/S7yHhDsC/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Locação de Painéis de LED para Eventos',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RentalPage() {
  const benefits = [
    {
      icon: Calendar,
      title: 'Flexibilidade de Prazo',
      description: 'Alugue por dias, semanas ou meses conforme sua necessidade',
    },
    {
      icon: Truck,
      title: 'Entrega e Instalação',
      description: 'Transporte, montagem e desmontagem inclusos no serviço',
    },
    {
      icon: Wrench,
      title: 'Suporte Técnico',
      description: 'Equipe técnica disponível durante todo o evento',
    },
    {
      icon: Award,
      title: 'Equipamentos Premium',
      description: 'Painéis de última geração com alta definição',
    },
    {
      icon: Clock,
      title: 'Atendimento Rápido',
      description: 'Resposta em até 2 horas e orçamento em 24h',
    },
    {
      icon: DollarSign,
      title: 'Melhor Custo-Benefício',
      description: 'Preços competitivos sem comprometer a qualidade',
    },
  ];

  const eventTypes = [
    'Casamentos e Festas',
    'Congressos e Convenções',
    'Shows e Festivais',
    'Feiras e Exposições',
    'Eventos Corporativos',
    'Lançamentos de Produtos',
    'Conferências e Seminários',
    'Eventos Esportivos',
  ];

  const features = [
    'Painéis LED Indoor P2.5, P2.8 e P3.0',
    'Painéis LED Outdoor P3.9 à prova d\'água',
    'Controle e operação profissional',
    'Conteúdo personalizado',
    'Transmissão ao vivo',
    'Alta definição e brilho intenso',
    'Montagem em estruturas ou fixação',
    'Seguro completo incluído',
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-[#0A0A0F] via-[#111827] to-[#0A0A0F]">
        <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwQTg0RkYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyOHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />

          <div className="relative mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#0A84FF]/10 border border-[#0A84FF]/20 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-[#0A84FF]" />
                <span className="text-sm font-medium text-[#0A84FF]">Locação Profissional</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Locação de Painéis de LED
                <br />
                <span className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] bg-clip-text text-transparent">
                  para Eventos
                </span>
              </h1>

              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                Transforme seu evento com telões de LED de alta qualidade. Oferecemos soluções completas com instalação,
                suporte técnico e operação profissional para eventos de todos os tamanhos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-base px-8 py-6"
                >
                  <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20para%20locação%20de%20painel%20de%20LED.">
                    Solicitar Orçamento de Locação
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-[#0A84FF] text-[#0A84FF] hover:bg-[#0A84FF]/10 text-base px-8 py-6"
                >
                  <a href="#beneficios">
                    Ver Benefícios
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="beneficios" className="py-20 px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Por Que Alugar com a Global X Led?
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Oferecemos muito mais do que apenas equipamentos. É uma solução completa para seu evento.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#0A84FF] to-[#4F46E5] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-gray-400">{benefit.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-transparent via-[#0A84FF]/5 to-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ideal para Todo Tipo de Evento
                </h2>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  Nossos painéis de LED são perfeitos para eventos corporativos, sociais, culturais e esportivos.
                  Atendemos desde pequenas conferências até grandes festivais com milhares de pessoas.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {eventTypes.map((type, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF] flex-shrink-0" />
                      <span className="text-gray-300">{type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Card className="bg-white/5 border-white/10 p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">O Que Está Incluso</h3>
                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#0A84FF] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Nossos Modelos para Locação
              </h2>
              <p className="text-gray-400 text-lg">
                Painéis de LED de última geração para Indoor e Outdoor
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-white/10 to-white/5 border-white/10 overflow-hidden group">
                <CardContent className="p-8">
                  <div className="inline-block px-4 py-1 bg-[#0A84FF]/20 border border-[#0A84FF] rounded-full text-sm font-medium text-[#0A84FF] mb-4">
                    Indoor
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Painéis LED Indoor</h3>
                  <p className="text-gray-300 mb-6">
                    Perfeitos para ambientes internos com imagem de altíssima definição
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Modelos P2.5, P2.8 e P3.0
                    </li>
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Ultra alta definição
                    </li>
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Leve e fácil montagem
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white/10 to-white/5 border-white/10 overflow-hidden group">
                <CardContent className="p-8">
                  <div className="inline-block px-4 py-1 bg-[#4F46E5]/20 border border-[#4F46E5] rounded-full text-sm font-medium text-[#4F46E5] mb-4">
                    Outdoor
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Painéis LED Outdoor</h3>
                  <p className="text-gray-300 mb-6">
                    Resistentes e com alto brilho para eventos ao ar livre
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Modelo P3.9 à prova d'água
                    </li>
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Brilho de até 5500 nits
                    </li>
                    <li className="flex items-center gap-2 text-gray-300">
                      <CheckCircle2 className="h-5 w-5 text-[#0A84FF]" />
                      Resistente a chuva e sol
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 lg:px-8 bg-gradient-to-r from-[#0A84FF]/10 via-[#4F46E5]/10 to-[#0A84FF]/10">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto para Impactar seu Evento?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Solicite agora um orçamento personalizado para locação de painéis de LED.
              Atendemos em São Paulo e todo o Brasil com entrega rápida.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-lg px-12 py-7"
            >
              <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20para%20locação%20de%20painel%20de%20LED.">
                Solicitar Orçamento Agora
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
