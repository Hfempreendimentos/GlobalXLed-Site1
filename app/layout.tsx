import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'Painéis de LED Indoor e Outdoor SP | Venda e Locação | Global X Led P2.5 P2.8 P3.0 P3.9',
  description:
    'Painéis de LED para fachadas, eventos e publicidade em São Paulo. Venda e locação com instalação profissional. Indoor P2.5 P2.8 P3.0 e Outdoor P3.9. Controle Wi-Fi, telões LED, videowall. Atendimento em todo Brasil. Orçamento grátis!',
  keywords:
    'painel de led, painel led outdoor, painel led indoor, letreiro led, telão led, painel led p3.9, painel led p2.5, painel led p2.8, painel led p3.0, painel led são paulo, painel led sp, tela led, outdoor led, totem led, painel led preço, painéis de led para fachada, telão de led, painel de led grande, painel led publicidade, led outdoor, painel led rgb, tela de led gigante, display led, painel led full color, videowall led, painel led eventos, locação painel led, aluguel painel led, locação telão led, painel led casamento, painel led festa, painel led show, painel led congresso, painel led loja, painel led fachada comercial, painel led propaganda, led wall, tela de led exterior, painel digital led, letreiro digital led, painel led gigante, painel led modular, instalação painel led, manutenção painel led, painel led alta definição, painel led 4k, painel led hd, painel led profissional, comprar painel led, venda painel led, distribuidora painel led, fabricante painel led, painel led corporativo, painel led igreja, painel led academia, painel led restaurante',
  openGraph: {
    title: 'Painéis de LED Indoor e Outdoor | Venda e Locação | Global X Led São Paulo',
    description:
      'Painéis de LED profissionais para fachadas, eventos e publicidade. Venda e locação com instalação completa. Alta definição P2.5 a P3.9, controle Wi-Fi. Atendimento em todo Brasil.',
    images: [
      {
        url: 'https://i.ibb.co/S7yHhDsC/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Painéis de LED Global X Led - Indoor e Outdoor - Venda e Locação',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
    siteName: 'Global X Led - Painéis de LED Indoor e Outdoor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Painéis de LED Indoor e Outdoor | Venda e Locação | Global X Led',
    description:
      'Painéis de LED profissionais para fachadas, eventos e publicidade. Venda e locação com instalação completa. Alta definição, controle Wi-Fi. Atendimento em todo Brasil.',
    images: ['https://i.ibb.co/S7yHhDsC/1.jpg'],
  },
  themeColor: '#0A84FF',
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  alternates: {
    canonical: 'https://www.globalxled.com.br',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="https://i.ibb.co/ycnDWDkF/favicon-4.png" />
        <link rel="apple-touch-icon" href="https://i.ibb.co/ycnDWDkF/favicon-4.png" />
        <meta name="geo.region" content="BR-SP" />
        <meta name="geo.placename" content="São Paulo" />
        <meta name="geo.position" content="-23.550520;-46.633308" />
        <meta name="ICBM" content="-23.550520, -46.633308" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Global X Led',
              description: 'Painéis de LED Indoor e Outdoor para venda e locação em São Paulo e todo Brasil',
              image: 'https://i.ibb.co/bgDtZcSz/kgsq8wiqgxcdvywotmmr.webp',
              telephone: '+55 11 91008-5631',
              email: 'contato@globalxled.com.br',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Rua João Carlos de Arthur, 81',
                addressLocality: 'São Paulo',
                addressRegion: 'SP',
                addressCountry: 'BR',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '-23.550520',
                longitude: '-46.633308',
              },
              url: 'https://www.globalxled.com.br',
              sameAs: [],
              areaServed: {
                '@type': 'Country',
                name: 'Brasil',
              },
              priceRange: '$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '18:00',
                },
              ],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '500',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: 'Painéis de LED Indoor e Outdoor',
              description: 'Painéis de LED profissionais para fachadas, eventos e publicidade',
              brand: {
                '@type': 'Brand',
                name: 'Global X Led',
              },
              offers: {
                '@type': 'AggregateOffer',
                availability: 'https://schema.org/InStock',
                priceCurrency: 'BRL',
                seller: {
                  '@type': 'Organization',
                  name: 'Global X Led',
                },
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://www.globalxled.com.br',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Locação',
                  item: 'https://www.globalxled.com.br/locacao',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
