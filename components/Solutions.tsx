import { Monitor, Sun, Smartphone, Wrench, Calendar, Settings } from 'lucide-react';

const solutions = [
  {
    icon: Monitor,
    title: 'Indoor',
    description: 'Painéis de alta definição para ambientes internos com qualidade de imagem superior.',
  },
  {
    icon: Sun,
    title: 'Outdoor',
    description: 'Resistentes às intempéries, com alto brilho para vencer a luz solar.',
  },
  {
    icon: Smartphone,
    title: 'Totem',
    description: 'Soluções verticais ideais para recepções, lojas e pontos de venda.',
  },
  {
    icon: Settings,
    title: 'Projetos Personalizados',
    description: 'Desenvolvemos soluções sob medida para seu negócio e necessidades específicas.',
  },
  {
    icon: Calendar,
    title: 'Locação para Eventos',
    description: 'Painéis de LED profissionais para eventos corporativos, shows e feiras.',
  },
  {
    icon: Wrench,
    title: 'Manutenção',
    description: 'Suporte técnico completo, limpeza e manutenção preventiva dos equipamentos.',
  },
];

export function Solutions() {
  return (
    <section id="solucoes" className="py-16 lg:py-24 bg-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Soluções completas em <span className="text-gradient-blue">painéis de LED</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Do conceito à instalação: tudo para seu painel de LED funcionar e vender.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 transition-all duration-300 hover:bg-white/10 hover:glow-blue group"
              >
                <div className="rounded-full bg-gradient-to-r from-[#0A84FF]/20 to-[#4F46E5]/20 p-3 w-fit mb-6 group-hover:from-[#0A84FF]/30 group-hover:to-[#4F46E5]/30 transition-all duration-300">
                  <Icon className="h-6 w-6 text-[#0A84FF]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{solution.title}</h3>
                <p className="text-gray-400 leading-relaxed">{solution.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
