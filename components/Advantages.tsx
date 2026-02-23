import { Eye, Shield, Wifi, RefreshCw, Wrench, DollarSign } from 'lucide-react';

const advantages = [
  {
    icon: Eye,
    title: 'Alta definição e brilho',
    description: 'Painéis com tecnologia de ponta que garantem imagens nítidas e cores vibrantes mesmo sob luz solar direta.',
  },
  {
    icon: Shield,
    title: 'Estrutura metálica resistente',
    description: 'Construídos com metalon de alta qualidade para máxima durabilidade e segurança em qualquer ambiente.',
  },
  {
    icon: Wifi,
    title: 'Controle via Wi‑Fi/APP',
    description: 'Atualize conteúdo remotamente através de aplicativo ou interface web, de qualquer lugar do mundo.',
  },
  {
    icon: RefreshCw,
    title: 'Conteúdo dinâmico e remoto',
    description: 'Programe exibições, crie campanhas e altere mensagens em tempo real sem intervenção física.',
  },
  {
    icon: Wrench,
    title: 'Instalação e suporte técnico',
    description: 'Equipe especializada para instalação profissional e suporte técnico rápido quando você precisar.',
  },
  {
    icon: DollarSign,
    title: 'Custo-benefício superior',
    description: 'Tecnologia de ponta com preços competitivos e retorno garantido sobre o investimento.',
  },
];

export function Advantages() {
  return (
    <section id="vantagens" className="py-16 lg:py-24 bg-gradient-to-b from-[#0F172A] to-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Por que escolher a <span className="text-gradient-blue">Global X Led</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Diferenciais que fazem toda a diferença no seu projeto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 transition-all duration-300 hover:bg-white/10 hover:glow-blue group"
              >
                <div className="rounded-full bg-gradient-to-r from-[#0A84FF]/20 to-[#4F46E5]/20 p-3 w-fit mb-6 group-hover:from-[#0A84FF]/30 group-hover:to-[#4F46E5]/30 transition-all duration-300">
                  <Icon className="h-6 w-6 text-[#0A84FF]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{advantage.title}</h3>
                <p className="text-gray-400 leading-relaxed">{advantage.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
