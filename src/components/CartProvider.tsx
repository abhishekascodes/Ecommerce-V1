'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type CartItem = {
  id: string
  title: string
  price: number
  image: string
  quantity: number
}

type CartContextType = {
  cart: CartItem[]
  addItem: (product: any) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  total: number
  isCartDrawerOpen: boolean
  toggleCartDrawer: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('atelier_cart')
    if (saved) {
      try { setCart(JSON.parse(saved)) } catch(e) {}
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('atelier_cart', JSON.stringify(cart))
    }
  }, [cart, mounted])

  const addItem = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setIsCartDrawerOpen(true) // Auto-open cart on add
  }

  const removeItem = (id: string) => setCart(prev => prev.filter(item => item.id !== id))
  
  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
  }

  const clearCart = () => setCart([])
  const toggleCartDrawer = () => setIsCartDrawerOpen(prev => !prev)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, total, isCartDrawerOpen, toggleCartDrawer }}>
      {children}
      {mounted && <CartDrawer />}
    </CartContext.Provider>
  )
}

function CartDrawer() {
  const { cart, removeItem, updateQuantity, total, isCartDrawerOpen, toggleCartDrawer } = useCart()
  
  if (!isCartDrawerOpen) return null

  return (
    <>
      <div 
        onClick={toggleCartDrawer}
        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', zIndex: 1000, backdropFilter: 'blur(4px)' }} 
      />
      <div style={{ position: 'fixed', top: 0, right: 0, width: '450px', maxWidth: '100%', height: '100%', background: 'var(--surface)', zIndex: 1001, display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 40px rgba(0,0,0,0.1)' }}>
        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(173, 179, 180, 0.2)' }}>
          <h2 className="title-md" style={{ margin: 0 }}>Review Bag</h2>
          <button onClick={toggleCartDrawer} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '50%', background: 'var(--surface-low)' }}>×</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {cart.length === 0 ? (
            <p className="label-md" style={{ textAlign: 'center', color: 'var(--on-surface-variant)', marginTop: '2rem' }}>Your bag is currently empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '80px', aspectRatio: '3/4', background: 'var(--surface-low)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 className="label-md" style={{ margin: 0 }}>{item.title}</h3>
                    <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', fontSize: '0.8rem' }}>Remove</button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid rgba(173, 179, 180, 0.2)', borderRadius: '2rem', padding: '0.25rem 0.75rem' }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>-</button>
                      <span className="label-md">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>+</button>
                    </div>
                    <span className="title-md">${item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: '2rem', borderTop: '1px solid rgba(173, 179, 180, 0.2)', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--surface-lowest)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="title-md">Subtotal</span>
              <span className="title-md" style={{ fontWeight: 600 }}>${total}</span>
            </div>
            <p className="label-md" style={{ color: 'var(--on-surface-variant)', textAlign: 'center' }}>Shipping & taxes calculated at checkout.</p>
            <a href="/checkout" className="btn-primary" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>Proceed to Checkout</a>
          </div>
        )}
      </div>
    </>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
