'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = [
  { name: 'Início', href: '/#inicio' },
  { name: 'Soluções', href: '/#solucoes' },
  { name: 'Locação', href: '/locacao' },
  { name: 'Modelos', href: '/#modelos' },
  { name: 'Portfólio', href: '/#portfolio' },
  { name: 'Vantagens', href: '/#vantagens' },
  { name: 'Contato', href: '/#contato' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#111827]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Global">
        <div className="flex h-20 items-center justify-between">
          <div className="flex lg:flex-1">
            <a href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Global X Led</span>
              <Image
                src="https://i.ibb.co/bgDtZcSz/kgsq8wiqgxcdvywotmmr.webp"
                alt="Global X Led"
                width={160}
                height={48}
                className="h-12 w-auto"
              />
            </a>
          </div>
          <div className="flex lg:hidden items-center gap-3">
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-xs px-3 py-1.5 h-auto"
            >
              <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20de%20painel%20de%20LED.">
                Solicitar Orçamento
              </a>
            </Button>
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Abrir menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-gray-300 hover:text-[#0A84FF] transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-[#0A84FF] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Button
              asChild
              className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity"
            >
              <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20de%20painel%20de%20LED.">
                Solicitar Orçamento
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#111827] px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
            <div className="flex items-center justify-between">
              <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Global X Led</span>
                <Image
                  src="https://i.ibb.co/bgDtZcSz/kgsq8wiqgxcdvywotmmr.webp"
                  alt="Global X Led"
                  width={140}
                  height={42}
                  className="h-10 w-auto"
                />
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Fechar menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium leading-7 text-gray-300 hover:bg-white/5 hover:text-[#0A84FF]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-[#0A84FF] to-[#4F46E5]"
                  >
                    <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20de%20painel%20de%20LED.">
                      Solicitar Orçamento
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
