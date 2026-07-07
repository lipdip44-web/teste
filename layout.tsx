import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SALT - Restaurante Premium em Maputo | Onde Ice Meets Fire',
  description: 'Descubra SALT, o restaurante premium em Maputo com gastronomia ousada, coquetéis artesanais e experiências inesquecíveis. Faça sua reserva agora.',
  keywords: ['restaurante Maputo', 'gastronomia', 'bar', 'coquetéis', 'SALT', 'experiência gastronómica'],
  generator: 'v0.app',
  applicationName: 'SALT Restaurant',
  referrer: 'strict-origin-when-cross-origin',
  creator: 'SALT',
  openGraph: {
    title: 'SALT - Restaurante Premium em Maputo',
    description: 'Onde Ice Meets Fire. Bold flavours. Crafted moments. Unforgettable nights.',
    url: 'https://saltmz.com',
    siteName: 'SALT',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'SALT Restaurant',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SALT - Restaurante Premium em Maputo',
    description: 'Experiência gastronómica ousada e coquetéis artesanais',
    images: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=630&fit=crop'],
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f59e0b' },
    { media: '(prefers-color-scheme: dark)', color: '#1e293b' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-MZ" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <link rel="canonical" href="https://saltmz.com" />
        <meta name="language" content="Portuguese" />
        <meta name="revisit-after" content="7 days" />
        <meta name="author" content="SALT Restaurant" />
      </head>
      <body className="antialiased bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
