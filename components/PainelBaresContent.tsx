'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Utensils, X, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const galleryImages = [
  { src: 'https://i.ibb.co/pj2T9V5R/1.jpg', alt: 'Painel LED Bar/Restaurante 1' },
  { src: 'https://i.ibb.co/KxHJSjKP/2.jpg', alt: 'Painel LED Bar/Restaurante 2' },
  { src: 'https://i.ibb.co/5WZrBZXS/3.jpg', alt: 'Painel LED Bar/Restaurante 3' },
  { src: 'https://i.ibb.co/LDZC0XF1/4.jpg', alt: 'Painel LED Bar/Restaurante 4' },
  { src: 'https://i.ibb.co/HDr62rSz/5.jpg', alt: 'Painel LED Bar/Restaurante 5' },
  { src: 'https://i.ibb.co/ZzqSQgB4/6.jpg', alt: 'Painel LED Bar/Restaurante 6' },
  { src: 'https://i.ibb.co/tPwtLnQm/7.jpg', alt: 'Painel LED Bar/Restaurante 7' },
  { src: 'https://i.ibb.co/HL55xpB8/8.jpg', alt: 'Painel LED Bar/Restaurante 8' },
  { src: 'https://i.ibb.co/rnY42gD/9.jpg', alt: 'Painel LED Bar/Restaurante 9' },
];

export function PainelBaresContent() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-[#0A0A0F] via-[#111827] to-[#0A0A0F]">
        <section className="relative pt-32 pb-12 px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwQTg0RkYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyOHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-8">
              <Button
                asChild
                variant="ghost"
                className="text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300 group"
              >
                <Link href="/" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Voltar para página inicial
                </Link>
              </Button>
            </div>

            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#0A84FF]/10 border border-[#0A84FF]/20 rounded-full px-4 py-2 mb-6">
                <Utensils className="h-4 w-4 text-[#0A84FF]" />
                <span className="text-sm font-medium text-[#0A84FF]">Solução para Gastronomia</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Painéis de LED para
                <br />
                <span className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] bg-clip-text text-transparent">
                  Bares e Restaurantes
                </span>
              </h1>

              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
                Transforme a experiência dos seus clientes com painéis de LED modernos. Exiba cardápios digitais,
                promoções especiais e crie um ambiente único com controle remoto via Wi-Fi.
              </p>

              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-base px-8 py-6"
              >
                <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20para%20painel%20LED%20para%20bar/restaurante.">
                  Solicitar Orçamento
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-6 md:py-12 px-6 lg:px-8 bg-gradient-to-b from-transparent via-[#0A84FF]/5 to-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Nossos Projetos
              </h2>
              <p className="text-gray-400 text-lg">
                Veja como nossos painéis transformaram bares e restaurantes
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer group"
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-6 md:py-12 px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Destaque seu Estabelecimento
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Solicite um orçamento personalizado e descubra como nossos painéis de LED podem
              atrair mais clientes e aumentar suas vendas com cardápios digitais dinâmicos.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-lg px-12 py-7"
            >
              <a href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20para%20painel%20LED%20para%20bar/restaurante.">
                Solicitar Orçamento Agora
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-7xl w-full bg-black/95 border-white/10 p-0">
          {selectedImage !== null && (
            <div className="relative w-full h-[80vh]">
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                fill
                className="object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-full p-2 hover:bg-white/20 transition-colors"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
