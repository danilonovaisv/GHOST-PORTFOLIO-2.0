import type { Metadata } from 'next';
import '@/styles/globals.css';
import { LocaleProvider } from '@/providers/LocaleProvider';
import { SiteHeader } from '@/components/layout/SiteHeader';

export const metadata: Metadata = {
  title: {
    default: 'Danilo Novais | Diretor de Criação • Brand, Motion & AI',
    template: '%s | Danilo Novais',
  },
  description:
    'Portfólio executivo de Danilo Novais — Diretor de Criação com mais de 12 anos de estrada liderando campanhas, branding, motion, inteligência artificial e experiências digitais.',
  metadataBase: new URL('https://portfoliodanilo.com'),
  icons: {
    icon: '/icons/favicon_dark.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen bg-[#040013] text-[#fcffff] antialiased">
        <LocaleProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0048ff] focus:px-4 focus:py-2 focus:text-white"
          >
            Pular para o conteúdo principal
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
        </LocaleProvider>
      </body>
    </html>
  );
}
