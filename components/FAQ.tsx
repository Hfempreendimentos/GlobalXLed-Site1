import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Indoor vs outdoor — qual escolher?',
    answer: 'Painéis indoor são ideais para ambientes internos protegidos, oferecendo alta definição com pixel pitch menor (P2.5, P2.8, P3.0). Painéis outdoor possuem proteção contra intempéries (IP65), alto brilho para vencer a luz solar e estrutura robusta em metalon. A escolha depende do local de instalação e das condições climáticas.',
  },
  {
    question: 'Qual a vida útil e garantia?',
    answer: 'Nossos painéis de LED possuem vida útil média de 100.000 horas de operação (aproximadamente 11 anos em uso contínuo). Oferecemos garantia de fábrica de 1 ano para todos os componentes, além de suporte técnico especializado.',
  },
  {
    question: 'Como funciona o controle de conteúdo (Wi‑Fi/APP/PC)?',
    answer: 'Todos os nossos painéis possuem sistema de controle remoto via Wi‑Fi. Você pode atualizar o conteúdo através de aplicativo mobile, interface web ou software para PC. É possível programar exibições, criar playlists, agendar campanhas e fazer alterações em tempo real de qualquer lugar com internet.',
  },
  {
    question: 'Consumo de energia e manutenção preventiva',
    answer: 'O consumo varia conforme o tamanho e modelo do painel, mas em média fica entre 200W e 800W por metro quadrado. Utilizamos tecnologia LED de baixo consumo. Recomendamos limpeza semestral e verificação técnica anual para garantir performance máxima e durabilidade.',
  },
  {
    question: 'Prazo de instalação e cobertura',
    answer: 'O prazo de instalação varia de 3 a 7 dias úteis após aprovação do projeto, dependendo da complexidade. Atendemos todo o território nacional, com equipes especializadas em São Paulo e parcerias em outras regiões. Entre em contato para orçamento personalizado.',
  },
  {
    question: 'Acabamento em ACM: resistência e qualidade',
    answer: 'Utilizamos acabamento em ACM (Aluminium Composite Material) de alta qualidade, que oferece excelente resistência, durabilidade e acabamento profissional. O ACM é resistente a intempéries e proporciona um visual moderno e sofisticado para o seu projeto.',
  },
];

export function FAQ() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-[#111827] to-[#0F172A]">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Perguntas <span className="text-gradient-blue">Frequentes</span>
          </h2>
          <p className="text-lg text-gray-400">
            Tire suas dúvidas sobre nossos painéis de LED.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="glass-card rounded-2xl px-6 border-none"
            >
              <AccordionTrigger className="text-left text-white hover:text-[#0A84FF] transition-colors [&[data-state=open]]:text-[#0A84FF]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
