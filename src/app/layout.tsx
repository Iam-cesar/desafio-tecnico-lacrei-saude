import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import StyledComponentsRegistry from '@/lib/registry';
import { Providers } from '@/lib/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SkipLink } from '@/components/SkipLink';
import { MainContent } from '@/components/MainContent';

export const metadata: Metadata = {
  title: {
    default: 'Lacrei Saúde – Cuidado com segurança e respeito',
    template: '%s | Lacrei Saúde',
  },
  description:
    'Encontre pessoas profissionais de saúde que acolhem a comunidade LGBTQIAPN+ com segurança, respeito e inclusão.',
};

export const viewport: Viewport = {
  themeColor: '#018762',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <noscript>Algumas funções, como o filtro de busca e o menu no celular, precisam de JavaScript ativado.</noscript>
        <StyledComponentsRegistry>
          <Providers>
            <SkipLink />
            <Header />
            <MainContent>{children}</MainContent>
            <Footer />
          </Providers>
        </StyledComponentsRegistry>
        <Script src="https://vlibras.gov.br/app/vlibras-plugin.js" />
      </body>
    </html>
  );
}
