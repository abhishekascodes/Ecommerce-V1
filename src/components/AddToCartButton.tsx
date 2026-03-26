'use client'

import { useCart } from "@/components/CartProvider"

export default function AddToCartButton({ product }: { product: any }) {
  const { addItem } = useCart()

  return (
    <button 
      className="btn-primary" 
      onClick={() => addItem(product)}
      style={{ width: "100%", padding: "1.25rem" }}
    >
      Add to bag
    </button>
  )
}
