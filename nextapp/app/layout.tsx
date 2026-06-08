import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Munhoz Filho | Advocacia de Excelência e Resultado',
  description:
    'Munhoz Filho Sociedade de Advogados — Advocacia de excelência com mais de 25 anos de experiência em direito civil, criminal, trabalhista e empresarial. Agende sua consulta.',
  keywords:
    'advogado, advocacia, direito civil, direito criminal, direito trabalhista, direito empresarial, Munhoz Filho, sociedade de advogados, São Paulo',
  authors: [{ name: 'Munhoz Filho Sociedade de Advogados' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Munhoz Filho | Advocacia de Excelência',
    description:
      'Escritório de advocacia premium com expertise em múltiplas áreas do direito. Resultado, ética e comprometimento.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Munhoz Filho Sociedade de Advogados',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Munhoz Filho | Advocacia de Excelência',
    description: 'Escritório de advocacia premium com expertise em múltiplas áreas do direito.',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/fundo.jpg" as="image" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Ir para o conteúdo principal
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
