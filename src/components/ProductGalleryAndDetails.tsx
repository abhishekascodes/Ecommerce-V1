'use client'

import { useState } from 'react'
import Image from 'next/image'
import AddToCartButton from "@/components/AddToCartButton"
import { Heart, ArrowLeft, MoveDown } from 'lucide-react'
import Link from 'next/link'

export default function ProductGalleryAndDetails({ product, images, variants }: { product: any, images: string[], variants: any }) {
  const [selectedSize, setSelectedSize] = useState(variants.sizes?.[0] || null)

  return (
    <div style={{ background: "var(--background)", color: "var(--primary)", minHeight: "100vh" }}>
      
      {/* Top minimal brutalist header for product */}
      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 90, padding: "2rem 5vw", display: "flex", justifyContent: "space-between", mixBlendMode: "difference", color: "white", pointerEvents: "none" }}>
         <Link href="/shop" style={{ pointerEvents: "auto", display: "flex", alignItems: "center", gap: "0.5rem" }} className="label-md cursor-hover">
           <ArrowLeft size={16} /> Back to Archive
         </Link>
         <span className="label-md">Object: {product.id.slice(-6).toUpperCase()}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", minHeight: "100vh" }}>
        
        {/* Massive scrolling exhibition gallery */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {images.map((img: string, i: number) => (
            <div key={i} style={{ width: "100%", height: "100vh", position: "relative" }}>
              <Image src={img} alt={`Exhibition View ${i}`} fill style={{ objectFit: "cover" }} priority={i === 0} />
            </div>
          ))}
        </div>
        
        {/* Sticky Detail Block */}
        <div style={{ position: "sticky", top: 0, height: "100vh", padding: "15vh 5vw", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          
          <div style={{ marginBottom: "auto" }}>
            <p className="label-md" style={{ color: "var(--on-surface-variant)" }}>{product.category}</p>
            <h1 className="display-lg" style={{ margin: "1rem 0 0.5rem 0", lineHeight: 1 }}>{product.title}</h1>
            <p className="title-md" style={{ color: "var(--on-surface-variant)" }}>${product.price} USD</p>
          </div>

          <div style={{ margin: "4rem 0" }}>
            <p className="title-md" style={{ lineHeight: 1.8, color: "var(--on-surface-variant)", fontWeight: 300 }}>
              {product.description}
            </p>
          </div>

          {/* Minimal Form Elements */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginBottom: "auto" }}>
            {variants.sizes?.length > 0 && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <span className="label-md">Dimension / Size</span>
                  <span className="label-md cursor-hover" style={{ textDecoration: "underline", color: "var(--on-surface-variant)" }}>Sizing Guide</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))", gap: "1rem" }}>
                  {variants.sizes.map((s: string) => (
                    <button 
                      key={s} 
                      onClick={() => setSelectedSize(s)}
                      className="cursor-hover"
                      style={{ 
                        padding: "1rem", 
                        background: selectedSize === s ? "var(--primary)" : "transparent",
                        color: selectedSize === s ? "var(--background)" : "var(--primary)",
                        border: "1px solid var(--primary)",
                        fontFamily: "Inter",
                        fontSize: "0.875rem"
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "1rem" }}>
              <AddToCartButton product={{ id: product.id, title: product.title, price: product.price, image: images[0] }} />
              <button className="cursor-hover" style={{ width: "3.5rem", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(26,26,26,0.2)", background: "transparent", color: "var(--primary)" }}>
                <Heart size={20} />
              </button>
            </div>
            <p className="label-md" style={{ textAlign: "center", color: "var(--on-surface-variant)" }}>Free global shipping and returns.</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--on-surface-variant)" }} className="label-md">
            Scroll to view object details <MoveDown size={14} />
          </div>
        </div>

      </div>
    </div>
  )
}
