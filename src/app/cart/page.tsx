'use client'

import { useCart } from "@/components/CartProvider"
import Link from "next/link"
import { Trash2 } from "lucide-react"

export default function CartPage() {
  const { cart, updateQuantity, removeItem, total } = useCart()

  return (
    <div style={{ padding: "120px 5vw 8rem", minHeight: "100vh", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 className="headline-lg" style={{ marginBottom: "4rem" }}>Your Bag.</h1>
      
      {cart.length === 0 ? (
        <div>
          <p className="title-md" style={{ color: "var(--on-surface-variant)", marginBottom: "2rem" }}>Your bag is empty.</p>
          <Link href="/shop" className="btn-primary">Return to Shop</Link>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "4rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: "2rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(173, 179, 180, 0.2)" }}>
                <Link href={`/product/${item.id}`} style={{ width: "120px", aspectRatio: "3/4", background: "var(--surface-low)", borderRadius: "0.5rem", overflow: "hidden" }}>
                  <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Link>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <h3 className="title-md" style={{ margin: 0 }}>{item.title}</h3>
                    <p className="title-md" style={{ marginTop: "0.5rem" }}>${item.price}</p>
                  </div>
                  <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", border: "1px solid rgba(173, 179, 180, 0.2)", borderRadius: "2rem", padding: "0.5rem 1rem" }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem" }}>-</button>
                      <span className="label-md">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem" }}>+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--on-surface-variant)" }}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ background: "var(--surface)", padding: "3rem", borderRadius: "1rem", height: "fit-content" }} className="card-lowest">
            <h2 className="title-md" style={{ marginBottom: "2rem" }}>Order Summary</h2>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Subtotal</span>
              <span>${total}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(173, 179, 180, 0.2)" }}>
              <span style={{ color: "var(--on-surface-variant)" }}>Shipping</span>
              <span>Complimentary</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3rem" }}>
              <span className="title-md" style={{ fontWeight: 600 }}>Total</span>
              <span className="title-md" style={{ fontWeight: 600 }}>${total}</span>
            </div>
            <Link href="/checkout" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}
