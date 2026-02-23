import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

const navigation = {
  solutions: [
    { name: 'Soluções', href: '#solucoes' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Modelos', href: '#modelos' },
    { name: 'Vantagens', href: '#vantagens' },
  ],
  company: [
    { name: 'Início', href: '#inicio' },
    { name: 'Contato', href: '#contato' },
    { name: 'Orçamento', href: '#orcamento' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1E3D] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="space-y-4">
            <Image
              src="https://i.ibb.co/M55D9mDv/Logo.png"
              alt="Global X Led"
              width={160}
              height={48}
              className="h-12 w-auto"
            />
            <p className="text-sm text-gray-400 leading-relaxed">
              Tecnologia em painéis de LED para marcas que querem ser vistas.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navegação</h3>
            <ul className="space-y-3">
              {navigation.solutions.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-[#0A84FF] transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Empresa</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-[#0A84FF] transition-colors duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#0A84FF]" />
                <span>Rua João Carlos de Arthur, 81<br />Vila São Santana, São Paulo - SP</span>
              </li>
              <li>
                <a
                  href="tel:+5511910085631"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#0A84FF] transition-colors duration-200"
                >
                  <Phone className="h-4 w-4 text-[#0A84FF]" />
                  (11) 91008-5631
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@globalxled.com.br"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#0A84FF] transition-colors duration-200"
                >
                  <Mail className="h-4 w-4 text-[#0A84FF]" />
                  contato@globalxled.com.br
                </a>
              </li>
              <li className="text-sm text-gray-400 mt-2">
                www.globalxled.com.br
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-center text-sm text-gray-400">
              &copy; {currentYear} Global X Led. Todos os direitos reservados.
            </p>
            <a
              href="/politica-de-privacidade"
              className="text-sm text-gray-400 hover:text-[#0A84FF] transition-colors duration-200"
            >
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
