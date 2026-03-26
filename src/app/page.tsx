import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/db";
import HomeAnimations from "@/components/HomeAnimations";
import { ArrowRight } from "lucide-react";

export default async function Home() {
  const featuredProducts = await prisma.product.findMany({ take: 6 }); // Need more for horizontal scroll
  
  // Split products for different sections to break the grid
  const highlights = featuredProducts.slice(0, 4);
  const editorial = featuredProducts.slice(4, 6);

  return (
    <div className="home-container" style={{ overflow: "hidden", background: "var(--background)" }}>
      <HomeAnimations />
      
      {/* Cinematic Hero */}
      <section style={{ height: "100vh", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 5vw", overflow: "hidden" }}>
        <div className="hero-image-wrapper" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0 }}>
           <Image 
             src="/images/expensive_hero_1774524672252.png" 
             alt="Couture Architecture" 
             fill
             priority
             style={{ objectFit: "cover", objectPosition: "center 20%" }} 
           />
           {/* Subtle gradient overlay to ensure text legibility while keeping it light */}
           <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(252,251,249,0.8) 0%, rgba(252,251,249,0.2) 50%, rgba(252,251,249,0) 100%)" }} />
        </div>

        <div style={{ position: "relative", zIndex: 10, maxWidth: "1200px" }}>
          <h1 className="display-xl hero-display-text" style={{ margin: 0, color: "var(--primary)" }}>
            Atelier<br/>
            Noir.
          </h1>
          <div className="hero-subtext" style={{ marginTop: "2rem", display: "flex", gap: "3rem", alignItems: "flex-start" }}>
            <p className="title-md" style={{ color: "var(--primary-dim)", maxWidth: "350px", lineHeight: 1.6 }}>
              Defining the apex of modern architectural fashion. Cashmere, alabaster, and structured absence.
            </p>
            <Link href="/shop" className="btn-primary" style={{ padding: "1.2rem 3.5rem" }}>
              The Collection <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="fade-up-section" style={{ padding: "12vh 10vw", textAlign: "center", background: "var(--surface)" }}>
        <h2 className="display-lg" style={{ maxWidth: "800px", margin: "0 auto", lineHeight: 1.2, color: "var(--primary)" }}>
          "True luxury is found in the space between structures."
        </h2>
        <p className="label-md" style={{ marginTop: "2rem", color: "var(--on-surface-variant)" }}>The Monolith Collection</p>
      </section>

      {/* Horizontal Scroll Exhibition */}
      <section className="horizontal-scroll-container" style={{ height: "100vh", padding: "10vh 0", background: "var(--background)", overflow: "hidden" }}>
        <div style={{ padding: "0 5vw", marginBottom: "4rem" }}>
          <h2 className="headline-lg fade-up-section">Exhibition</h2>
        </div>
        
        <div className="horizontal-scroll-wrapper" style={{ display: "flex", gap: "5vw", padding: "0 5vw", width: "fit-content" }}>
          {highlights.map((product, i) => {
            let images = [];
            try { images = JSON.parse(product.images); } catch(e) { images = [""]; }
            
            return (
              <Link href={`/product/${product.id}`} key={product.id} className="product-card cursor-hover" style={{ width: "25vw", minWidth: "350px", flexShrink: 0, display: "block" }}>
                <div className="product-image-container" style={{ width: "100%", aspectRatio: i % 2 === 0 ? "3/4" : "4/5", position: "relative", marginBottom: "2rem" }}>
                  <Image src={images[0]} alt={product.title} fill style={{ objectFit: "cover" }} className="product-image" />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div>
                    <h3 className="title-md" style={{ margin: 0, fontWeight: 500 }}>{product.title}</h3>
                    <p className="label-md" style={{ marginTop: "0.5rem", color: "var(--on-surface-variant)" }}>{product.category}</p>
                  </div>
                  <span className="title-md" style={{ fontWeight: 400 }}>${product.price}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Asymmetric Editorial Feature */}
      <section style={{ padding: "12vh 5vw", background: "var(--surface)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10vw", alignItems: "center" }}>
         <div className="fade-up-section">
            <h2 className="display-lg" style={{ marginBottom: "1.5rem" }}>Object<br/>Study</h2>
            <p className="title-md" style={{ color: "var(--on-surface-variant)", lineHeight: 1.8, marginBottom: "2.5rem", maxWidth: "400px" }}>
              Every structural seam is an intent. Every fabric choice, an obsessive pursuit of perfection.
            </p>
            <Link href="/concept" className="btn-secondary cursor-hover">Read The Manifesto</Link>
         </div>
         <div className="fade-up-section parallax-img-container" style={{ width: "100%", aspectRatio: "4/5", position: "relative", overflow: "hidden" }}>
            <Image 
              src="/images/expensive_featured_1774524688059.png" 
              alt="Editorial Featured Object" 
              fill 
              style={{ objectFit: "cover", transform: "scale(1.2)" }} 
            />
         </div>
      </section>
    </div>
  )
}
