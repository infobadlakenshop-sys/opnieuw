import './globals.css'
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { CartProvider } from '@/lib/cart-context'
import { Toaster } from 'sonner'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: true
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: true
})

export const metadata: Metadata = {
  title: 'Badlakenshop.nl - Hoogwaardige Badlakens uit Portugal',
  description: 'Ontdek onze collectie premium badlakens van 100% katoen, vakkundig gemaakt in Portugal. Gratis verzending vanaf €100. 14 dagen retourneren.',
  keywords: 'badlakens, Portugal, katoen, premium, badkamer, textiel',
  authors: [{ name: 'Badlakenshop.nl' }],
  openGraph: {
    title: 'Badlakenshop.nl - Hoogwaardige Badlakens uit Portugal',
    description: 'Ontdek onze collectie premium badlakens van 100% katoen, vakkundig gemaakt in Portugal.',
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Badlakenshop.nl'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          async
          defer
          src="//assets.pinterest.com/js/pinit.js"
        ></script>
      </head>
      <body>
        <CartProvider>
          {children}
          <Toaster position="bottom-right" />
        </CartProvider>
      </body>
    </html>
  )
}