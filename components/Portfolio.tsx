'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X } from 'lucide-react';

const images = [
  { src: 'https://i.ibb.co/GQkYBvnL/5.jpg', alt: 'Painel LED Indoor' },
  { src: 'https://i.ibb.co/S7yHhDsC/1.jpg', alt: 'Painel LED Estabelecimento' },
  { src: 'https://i.ibb.co/7xT52yNm/2.jpg', alt: 'Painel LED Interno' },
  { src: 'https://i.ibb.co/Zp3v45HW/7.jpg', alt: 'Painel LED Outdoor' },
  { src: 'https://i.ibb.co/W4JB2wVP/8.jpg', alt: 'Painel LED Fachada' },
  { src: 'https://i.ibb.co/JwddL0Mx/9.jpg', alt: 'Totem LED' },
  { src: 'https://i.ibb.co/5h3hccjp/11.jpg', alt: 'Painel LED Comercial' },
  { src: 'https://i.ibb.co/gF9Y38f4/Imagem-do-Whats-App-de-2025-10-20-s-14-42-45-131f49bb.jpg', alt: 'Instalação LED' },
  { src: 'https://i.ibb.co/0VjkNKLV/lateral-2.jpg', alt: 'Painel Lateral' },
  { src: 'https://i.ibb.co/5hvDn0XY/lateral.jpg', alt: 'Vista Lateral' },
  { src: 'https://i.ibb.co/Nn1PjtfD/painel-estabelecimento.jpg', alt: 'Painel Estabelecimento' },
];

export function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Nosso <span className="text-gradient-blue">Portfólio</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Conheça alguns dos projetos que transformaram a comunicação visual de nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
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

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-7xl w-full bg-black/95 border-white/10 p-0">
          {selectedImage !== null && (
            <div className="relative w-full h-[80vh]">
              <Image
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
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
    </section>
  );
}
