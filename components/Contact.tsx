'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    city: '',
    state: '',
    phone: '',
    email: '',
    projectType: '',
    dimensions: '',
    message: '',
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.consent) {
      toast.error('Você precisa aceitar a política de privacidade para continuar.');
      return;
    }

    const whatsappMessage = `
*Nova solicitação de orçamento - Global X Led*

*Nome:* ${formData.name}
*Empresa:* ${formData.company || 'Não informado'}
*Cidade/UF:* ${formData.city}, ${formData.state}
*Telefone:* ${formData.phone}
*Email:* ${formData.email}
*Tipo de Projeto:* ${formData.projectType}
*Dimensões:* ${formData.dimensions || 'Não informado'}

*Mensagem:*
${formData.message || 'Sem mensagem adicional'}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/5511910085631?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    toast.success('Redirecionando para WhatsApp...');

    setFormData({
      name: '',
      company: '',
      city: '',
      state: '',
      phone: '',
      email: '',
      projectType: '',
      dimensions: '',
      message: '',
      consent: false,
    });
  };

  return (
    <section id="contato" className="py-16 lg:py-24 bg-[#111827]">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Solicite seu <span className="text-gradient-blue">Orçamento</span>
          </h2>
          <p className="text-lg text-gray-400">
            Preencha o formulário e receba uma proposta personalizada.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name" className="text-white mb-2 block">
                Nome completo *
              </Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div>
              <Label htmlFor="company" className="text-white mb-2 block">
                Empresa
              </Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="city" className="text-white mb-2 block">
                Cidade *
              </Label>
              <Input
                id="city"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div>
              <Label htmlFor="state" className="text-white mb-2 block">
                Estado *
              </Label>
              <Input
                id="state"
                required
                placeholder="Ex: SP"
                maxLength={2}
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value.toUpperCase() })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="phone" className="text-white mb-2 block">
                Telefone/WhatsApp *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                placeholder="(11) 91234-5678"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-white mb-2 block">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="projectType" className="text-white mb-2 block">
                Tipo de Projeto *
              </Label>
              <Select
                required
                value={formData.projectType}
                onValueChange={(value) => setFormData({ ...formData, projectType: value })}
              >
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="indoor">Indoor</SelectItem>
                  <SelectItem value="outdoor">Outdoor</SelectItem>
                  <SelectItem value="totem">Totem</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                  <SelectItem value="locacao">Locação para Eventos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="dimensions" className="text-white mb-2 block">
                Dimensões desejadas
              </Label>
              <Input
                id="dimensions"
                placeholder="Ex: 2,00 x 3,00 m"
                value={formData.dimensions}
                onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="message" className="text-white mb-2 block">
              Mensagem
            </Label>
            <Textarea
              id="message"
              rows={4}
              placeholder="Conte-nos mais sobre seu projeto..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="bg-white/5 border-white/10 text-white resize-none"
            />
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, consent: checked as boolean })
              }
              className="mt-1"
            />
            <Label htmlFor="consent" className="text-sm text-gray-400 leading-relaxed cursor-pointer">
              Concordo com a coleta e tratamento dos meus dados pessoais de acordo com a LGPD e
              autorizo o contato da Global X Led para apresentação de propostas comerciais. *
            </Label>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity text-base h-12"
          >
            Enviar solicitação
          </Button>
        </form>
      </div>
    </section>
  );
}
