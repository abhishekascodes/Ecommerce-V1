'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Heart, User, Search, X } from 'lucide-react'
import { useCart } from './CartProvider'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const { cart, toggleCartDrawer } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)

  // Hide/Show navbar logic
  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(window.scrollY > lastScrollY) // true if scrolling down (hide), false if up (show)
      } else {
        setScrolled(false)
      }
      lastScrollY = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const menuLinks = [
    { name: 'The Exhibition', href: '/shop' },
    { name: 'Philosophy', href: '/concept' },
    { name: 'Wishlist', href: '/coming-soon' },
    { name: 'Client Account', href: '/coming-soon' },
  ]

  return (
    <>
      <nav 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0,
          width: '100%', 
          zIndex: 100, 
          padding: '2rem 5vw',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), background 0.4s ease',
          transform: scrolled ? 'translateY(-100%)' : 'translateY(0)',
          background: 'transparent',
          color: pathname === '/' && !scrolled ? 'var(--primary)' : 'var(--primary)'
        }}
      >
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="label-md cursor-hover" 
            style={{ background: 'none', border: 'none', padding: 0, color: 'inherit' }}
          >
            Menu
          </button>
        </div>

        <Link href="/" className="cursor-hover" style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.02em', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          ATELIER NOIR.
        </Link>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button onClick={() => toggleCartDrawer()} className="cursor-hover" style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="label-md">Bag {cartCount > 0 && `(${cartCount})`}</span>
          </button>
        </div>
      </nav>

      {/* Full Screen Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ opacity: 0, clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'var(--surface)',
              zIndex: 999,
              display: 'flex',
              padding: '0 5vw'
            }}
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="label-md cursor-hover"
              style={{ position: 'absolute', top: '2rem', left: '5vw', background: 'none', border: 'none', color: 'var(--primary)', zIndex: 1000 }}
            >
              Close
            </button>
            <Link href="/" className="cursor-hover" style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.02em', position: 'absolute', top: '2rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--primary)', zIndex: 1000 }}>
              ATELIER NOIR.
            </Link>

            <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1.5fr 1fr', alignItems: 'center', gap: '5vw' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '10vw' }}>
                {menuLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, delay: 0.2 + (i * 0.1), ease: [0.25, 1, 0.5, 1] }}
                  >
                    <Link href={link.href} className="display-lg cursor-hover" style={{ color: 'var(--primary)', position: 'relative', display: 'inline-block' }}>
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                  style={{ display: 'flex', gap: '2rem', marginTop: '4rem' }}
                >
                  <Link href="/coming-soon" className="label-md cursor-hover" style={{ color: 'var(--on-surface-variant)' }}>Instagram</Link>
                  <Link href="/coming-soon" className="label-md cursor-hover" style={{ color: 'var(--on-surface-variant)' }}>Journal</Link>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                style={{ width: '100%', height: '70vh', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', inset: 0, background: 'var(--surface-high)' }} />
                {/* Dynamically loads the generated menu image */}
                <Image src="/images/expensive_menu_1774524770037.png" alt="Menu Featured" fill style={{ objectFit: 'cover' }} priority />
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
