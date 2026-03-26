'use client'

import { SessionProvider } from 'next-auth/react'
import { ReactLenis } from '@studio-freight/react-lenis'
import { CartProvider } from './CartProvider'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <ReactLenis root>
          {children}
        </ReactLenis>
      </CartProvider>
    </SessionProvider>
  )
}
