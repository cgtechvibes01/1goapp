import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '1GoApp - Portal Kerajaan Terpusat',
  description: 'Satu aplikasi untuk semua perkhidmatan kerajaan. Tiada keperluan memuat turun banyak aplikasi. Akses semua perkhidmatan dalam satu platform.',
  keywords: ['kerajaan', 'perkhidmatan awam', 'portal', 'digital', 'malaysia', 'pwa', 'aplikasi'],
  authors: [{ name: 'CG Tech Vibes' }],
  creator: 'CG Tech Vibes',
  publisher: 'CG Tech Vibes',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ms_MY',
    url: 'https://1goapp.gov.my',
    title: '1GoApp - Portal Kerajaan Terpusat',
    description: 'Satu aplikasi untuk semua perkhidmatan kerajaan.',
    siteName: '1GoApp',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '1GoApp - Portal Kerajaan Terpusat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '1GoApp - Portal Kerajaan Terpusat',
    description: 'Satu aplikasi untuk semua perkhidmatan kerajaan.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  themeColor: '#0056a0',
}

export const viewport: Viewport = {
  themeColor: '#0056a0',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ms">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="1GoApp" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}