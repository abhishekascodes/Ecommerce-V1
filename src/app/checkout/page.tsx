'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/components/CartProvider'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Check, Lock, ChevronRight } from 'lucide-react'

export default function Checkout() {
  const { cart, total, clearCart } = useCart()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [isProcessing, setIsProcessing] = useState(false)
  
  const handlePayment = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setStep(3)
      clearCart()
    }, 3000)
  }

  if (cart.length === 0 && step !== 3) {
    return (
      <div style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "var(--background)", textAlign: "center" }}>
        <h1 className="display-lg" style={{ color: "var(--primary)", marginBottom: "2rem" }}>Bag Empty.</h1>
        <Link href="/shop" className="btn-secondary cursor-hover">Return to Archive</Link>
      </div>
    )
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)", display: "flex", flexDirection: "column" }}>
      
      {/* Brutalist Header */}
      <header style={{ padding: "2rem 5vw", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(26,26,26,0.1)" }}>
        <Link href="/shop" className="label-md cursor-hover" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><ArrowLeft size={16}/> Continue Exploring</Link>
        <span className="label-md" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Lock size={14}/> Secure Checkout</span>
      </header>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: step === 3 ? "1fr" : "1fr 400px", minHeight: "calc(100vh - 80px)" }}>
        
        {/* Main Form Area */}
        <div style={{ padding: "10vh 5vw", borderRight: step === 3 ? "none" : "1px solid rgba(26,26,26,0.1)" }}>
          <AnimatePresence mode="wait">
            
            {/* Step 1: Shipping */}
            {step === 1 && (
              <motion.div key="shipping" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h1 className="headline-lg" style={{ marginBottom: "3rem" }}>Shipping Details</h1>
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", maxWidth: "600px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                    <input type="text" placeholder="First Name" className="checkout-input" />
                    <input type="text" placeholder="Last Name" className="checkout-input" />
                  </div>
                  <input type="email" placeholder="Email Address" className="checkout-input" />
                  <input type="text" placeholder="Street Address" className="checkout-input" />
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>
                    <input type="text" placeholder="City" className="checkout-input" />
                    <input type="text" placeholder="Postal Code" className="checkout-input" />
                  </div>
                  <button onClick={() => setStep(2)} className="btn-primary cursor-hover" style={{ width: "100%", marginTop: "2rem" }}>
                    Proceed to Payment <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h1 className="headline-lg" style={{ marginBottom: "3rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <button onClick={() => setStep(1)} style={{ background: "none", border: "none" }} className="cursor-hover"><ArrowLeft size={24}/></button>
                  Payment
                </h1>
                
                <div style={{ maxWidth: "600px", background: "var(--surface)", border: "1px solid var(--primary)", padding: "3rem" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    <input type="text" placeholder="Card Number" className="checkout-input" />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                      <input type="text" placeholder="MM/YY" className="checkout-input" />
                      <input type="text" placeholder="CVC" className="checkout-input" />
                    </div>
                    <input type="text" placeholder="Name on Card" className="checkout-input" />
                  </div>
                </div>

                <div style={{ maxWidth: "600px", marginTop: "3rem" }}>
                  <button onClick={handlePayment} disabled={isProcessing} className="btn-primary cursor-hover" style={{ width: "100%", opacity: isProcessing ? 0.7 : 1 }}>
                    {isProcessing ? "Authenticating Transaction..." : `Pay $${total} USD`}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", border: "2px solid var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem" }}>
                  <Check size={40} color="var(--primary)" />
                </div>
                <h1 className="display-lg" style={{ marginBottom: "1rem" }}>Transaction Complete.</h1>
                <p className="title-md" style={{ color: "var(--on-surface-variant)", maxWidth: "500px", lineHeight: 1.6, marginBottom: "4rem" }}>
                  Your acquisition has been confirmed. The pieces are being prepared for dispatch from our Milan atelier. A dossier of your order has been sent to your email.
                </p>
                <Link href="/" className="btn-secondary cursor-hover">Return to Exhibition</Link>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        {step !== 3 && (
          <div style={{ background: "var(--surface)", padding: "10vh 3vw", borderLeft: "1px solid rgba(26,26,26,0.1)" }}>
            <h2 className="title-md" style={{ marginBottom: "3rem" }}>Order Synopsis</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginBottom: "3rem" }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: "1.5rem" }}>
                  <div style={{ width: "80px", height: "100px", position: "relative" }}>
                     <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="label-md" style={{ margin: 0, fontWeight: 500 }}>{item.title}</h3>
                      <p className="label-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>QTY: {item.quantity}</p>
                    </div>
                    <span className="title-md">${item.price * item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ borderTop: "1px solid rgba(26,26,26,0.1)", paddingTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="label-md" style={{ color: "var(--on-surface-variant)" }}>Subtotal</span>
                <span className="title-md">${total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="label-md" style={{ color: "var(--on-surface-variant)" }}>Global Shipping</span>
                <span className="title-md">Complimentary</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
                <span className="title-md" style={{ fontWeight: 500 }}>Total</span>
                <span className="title-md" style={{ fontWeight: 500 }}>${total} USD</span>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .checkout-input {
          width: 100%;
          padding: 1rem 0;
          border: none;
          border-bottom: 1px solid rgba(26,26,26,0.2);
          background: transparent;
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          color: var(--primary);
          outline: none;
          transition: border-color 0.3s ease;
          border-radius: 0;
        }
        .checkout-input:focus {
          border-bottom-color: var(--primary);
        }
        .checkout-input::placeholder {
          color: var(--on-surface-variant);
          font-weight: 300;
        }
      `}</style>
    </div>
  )
}
