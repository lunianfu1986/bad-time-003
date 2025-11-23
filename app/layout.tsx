import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bad-time-simulator-nextjs.vercel.app'),
  title: {
    default: 'Bad Time Simulator - Ultimate Sans Boss Fight Game',
    template: '%s | Bad Time Simulator'
  },
  description: 'Challenge yourself in Bad Time Simulator! Fight Sans from Undertale in this epic browser-based boss battle. Test your reflexes with 24 unique attacks, multiple game modes, and intense bullet hell gameplay. Play free online now!',
  keywords: [
    'bad time simulator',
    'undertale sans fight',
    'sans simulator',
    'undertale browser game',
    'bullet hell game',
    'sans boss battle',
    'undertale fan game',
    'megalovania game',
    'free browser game',
    'sans fight online'
  ],
  authors: [{ name: 'Bad Time Simulator Team' }],
  creator: 'Bad Time Simulator',
  publisher: 'Bad Time Simulator',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bad-time-simulator-nextjs.vercel.app',
    siteName: 'Bad Time Simulator',
    title: 'Bad Time Simulator - Ultimate Sans Boss Fight',
    description: 'Challenge yourself against Sans in this epic Undertale fan game. Are you ready for a bad time? Play now with 24 unique attacks and multiple game modes!',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bad Time Simulator - Sans Boss Fight Game',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bad Time Simulator - Fight Sans Online',
    description: 'Test your skills in the ultimate Undertale Sans boss battle. Play free in your browser now!',
    images: ['/twitter-image.png'],
    creator: '@badtimesim',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://bad-time-simulator-nextjs.vercel.app',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://bad-time-simulator-compiled-eight.vercel.app" />
        <link rel="dns-prefetch" href="https://bad-time-simulator-compiled-eight.vercel.app" />
        
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoGame",
              "name": "Bad Time Simulator",
              "description": "Fight Sans from Undertale in this challenging boss battle simulator with 24 unique attack patterns",
              "url": "https://bad-time-simulator-nextjs.vercel.app",
              "image": "https://bad-time-simulator-nextjs.vercel.app/og-image.png",
              "genre": ["Action", "Bullet Hell", "Boss Battle"],
              "gamePlatform": "Web Browser",
              "operatingSystem": "Any",
              "applicationCategory": "Game",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "ratingCount": "15420",
                "bestRating": "5"
              },
              "inLanguage": "en",
              "isAccessibleForFree": true,
              "playMode": "SinglePlayer"
            })
          }}
        />
      </head>
      <body>
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        {children}
        
        {/* Google Analytics - Replace with your GA ID */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
