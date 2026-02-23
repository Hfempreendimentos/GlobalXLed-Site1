'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Zap, Shield } from 'lucide-react';

const badges = [
  { icon: Zap, text: 'Entrega rápida' },
  { icon: Shield, text: 'Garantia' },
  { icon: CheckCircle2, text: 'Suporte técnico' },
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-8 md:pt-0">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.ibb.co/S7yHhDsC/1.jpg"
          alt="Painéis de LED"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1E3D]/95 via-[#0F172A]/90 to-[#0F172A]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,132,255,0.15),transparent_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6 leading-tight">
            Painéis de LED premium para quem exige{' '}
            <span className="text-gradient-blue">impacto e resultados</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
            Indoor, outdoor e totem de alta definição, controle remoto via Wi‑Fi e instalação profissional em todo o Brasil.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-all duration-300 hover:glow-blue text-base px-8 h-12"
            >
              <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20de%20painel%20de%20LED.">
                Solicitar orçamento
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-[#0A84FF] text-[#0A84FF] hover:bg-[#0A84FF]/10 transition-all duration-300 text-base px-8 h-12"
            >
              <a href="#portfolio">Ver portfólio</a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-6">
            {badges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 glass-card rounded-full px-4 py-2 transition-all duration-300 hover:bg-white/10"
                >
                  <Icon className="h-4 w-4 text-[#0A84FF]" />
                  <span className="text-sm font-medium text-gray-200">{badge.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0F172A] to-transparent z-10" />
    </section>
  );
}
