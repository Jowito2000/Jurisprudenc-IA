import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CookieBanner } from '@/components/layout/cookie-banner'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

const merriweather = Merriweather({
  weight: ['300', '400', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-merriweather',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://justicia.es'),
  title: {
    default: 'justicIA - Jurisprudencia espanola con inteligencia artificial',
    template: '%s | justicIA',
  },
  description:
    'Plataforma de busqueda de jurisprudencia espanola con inteligencia artificial. Acceso a resoluciones del CENDOJ, Tribunal Constitucional y BOE con citas verificables.',
  keywords: [
    'jurisprudencia',
    'CENDOJ',
    'Tribunal Supremo',
    'Tribunal Constitucional',
    'BOE',
    'sentencias',
    'derecho espanol',
    'buscador juridico',
    'inteligencia artificial juridica',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'justicIA',
    title: 'justicIA - Jurisprudencia espanola con inteligencia artificial',
    description:
      'Busca jurisprudencia, consulta al asistente y explora resoluciones judiciales de fuentes oficiales espanolas.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg"
        >
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  )
}
