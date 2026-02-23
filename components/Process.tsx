import { FileText, Palette, Wrench, Headphones } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    title: 'Briefing',
    description: 'Entendemos suas necessidades, objetivos e o contexto do seu negócio.',
  },
  {
    icon: Palette,
    title: 'Projeto/Arte',
    description: 'Desenvolvemos o projeto técnico e criamos artes personalizadas para seu painel.',
  },
  {
    icon: Wrench,
    title: 'Instalação',
    description: 'Nossa equipe realiza a instalação profissional com estrutura de qualidade.',
  },
  {
    icon: Headphones,
    title: 'Suporte/Conteúdo',
    description: 'Oferecemos treinamento, suporte contínuo e ajuda na gestão de conteúdo.',
  },
];

export function Process() {
  return (
    <section className="py-16 lg:py-24 bg-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-gradient-blue">Processo</span> simples e eficiente
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Sem complicação: projeto, instalação e suporte contínuo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="flex flex-col items-center mb-6">
                    <div className="text-3xl font-bold text-white/10 mb-2 select-none">
                      {index + 1}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] rounded-full blur-xl opacity-50" />
                      <div className="relative glass-card rounded-full p-6">
                        <Icon className="h-8 w-8 text-[#0A84FF]" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 right-0 w-full h-0.5 bg-gradient-to-r from-[#0A84FF]/50 to-transparent transform translate-x-1/2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
