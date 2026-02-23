import { Wifi, Zap, Award, Lightbulb } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: '500+',
    label: 'Projetos entregues',
  },
  {
    icon: Lightbulb,
    value: '6000+',
    label: 'Nits de brilho',
  },
  {
    icon: Wifi,
    value: '100%',
    label: 'Controle Wi‑Fi',
  },
  {
    icon: Zap,
    value: 'Premium',
    label: 'Estrutura metalon',
  },
];

export function Stats() {
  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-[#0F172A] to-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-4 lg:p-6 text-center transition-all duration-300 hover:bg-white/10 hover:glow-blue group"
              >
                <div className="flex justify-center mb-3 lg:mb-4">
                  <div className="rounded-full bg-gradient-to-r from-[#0A84FF]/20 to-[#4F46E5]/20 p-2 lg:p-3 group-hover:from-[#0A84FF]/30 group-hover:to-[#4F46E5]/30 transition-all duration-300">
                    <Icon className="h-4 w-4 lg:h-6 lg:w-6 text-[#0A84FF]" />
                  </div>
                </div>
                <div className="text-xl lg:text-3xl font-bold text-white mb-1 lg:mb-2">{stat.value}</div>
                <div className="text-xs lg:text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
