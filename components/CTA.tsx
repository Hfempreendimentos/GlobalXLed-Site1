import { Button } from '@/components/ui/button';
import { MessageSquare, Phone } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Pronto para destacar sua marca?
        </h2>
        <p className="text-xl text-white/90 mb-10 leading-relaxed">
          Entre em contato agora e receba um orçamento personalizado para seu projeto de painel de LED.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-[#0A84FF] hover:bg-gray-100 transition-all duration-300 hover:glow-blue-strong text-base px-8 h-14"
          >
            <a
              href="https://wa.me/5511910085631?text=Olá%20Global%20X%20Led!%20Quero%20um%20orçamento%20de%20painel%20de%20LED."
              className="flex items-center gap-2"
            >
              <MessageSquare className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </Button>
          <div className="flex items-center gap-2 text-white text-lg font-medium">
            <Phone className="h-5 w-5" />
            <span>(11) 91008-5631</span>
          </div>
        </div>
      </div>
    </section>
  );
}
