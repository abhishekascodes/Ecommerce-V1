import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'
import Navbar from '@/components/Navbar'
import CustomCursor from '@/components/CustomCursor'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Atelier Noir | Portfolio & E-Commerce',
  description: 'The Digital Curator. A hyper-premium architectural fashion e-commerce portfolio piece.',
  keywords: ['fashion', 'e-commerce', 'portfolio', 'architecture', 'nextjs', 'react'],
  openGraph: {
    title: 'Atelier Noir',
    description: 'The apex of modern architectural fashion.',
    url: 'https://ateliernoir.vercel.app',
    siteName: 'Atelier Noir',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <CustomCursor />
        <Providers>
          <Navbar />
          <main style={{ paddingTop: '80px', minHeight: '100vh' }}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

