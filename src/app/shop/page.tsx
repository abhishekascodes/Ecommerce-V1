import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/db";

export default async function Shop({ searchParams }: { searchParams: { category?: string } }) {
  const whereClause: any = {}
  if (searchParams.category) whereClause.category = searchParams.category

  const products = await prisma.product.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' }
  });

  const categories = ["Outerwear", "Dresses", "Footwear", "Accessories"]

  return (
    <div style={{ padding: "20vh 5vw 10rem", minHeight: "100vh", background: "var(--background)" }}>
      
      {/* Massive Header */}
      <header style={{ marginBottom: "15vh", textAlign: "center" }}>
        <h1 className="display-xl" style={{ margin: 0, color: "var(--primary)" }}>The Archive.</h1>
        <div style={{ marginTop: "4rem", display: "flex", justifyContent: "center", gap: "3vw", flexWrap: "wrap" }}>
          <Link href="/shop" className="title-md cursor-hover" style={{ color: !searchParams.category ? "var(--primary)" : "var(--on-surface-variant)", borderBottom: !searchParams.category ? "1px solid var(--primary)" : "none" }}>All</Link>
          {categories.map(c => (
            <Link key={c} href={`/shop?category=${c}`} className="title-md cursor-hover" style={{ color: searchParams.category === c ? "var(--primary)" : "var(--on-surface-variant)", borderBottom: searchParams.category === c ? "1px solid var(--primary)" : "none" }}>{c}</Link>
          ))}
        </div>
      </header>
      
      {/* Asymmetric Exhibition Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "5vw 2vw", alignItems: "start" }}>
        {products.map((product, index) => {
          let images = [];
          try { images = JSON.parse(product.images); } catch(e) { images = [""]; }
          
          // Pattern for extreme asymmetry
          const isLarge = index % 5 === 0;
          const isMedium = index % 5 === 1 || index % 5 === 4;
          const isSmall = !isLarge && !isMedium;
          
          let colSpan = "span 4";
          let marginTop = "0";
          if (isLarge) { colSpan = "span 6"; }
          if (isMedium) { colSpan = "span 5"; marginTop = "15vh"; }
          if (isSmall) { colSpan = "span 3"; marginTop = "5vh"; }
          
          // Mobile massive stack override
          const style = { gridColumn: colSpan, marginTop } as React.CSSProperties
          
          return (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id} 
              className="product-card fade-up-section cursor-hover" 
              style={{ ...style, display: "block", textDecoration: "none" }}
            >
              <div className="product-image-container" style={{ width: "100%", aspectRatio: isLarge ? "4/5" : "3/4", position: "relative", marginBottom: "2rem" }}>
                <Image src={images[0]} alt={product.title} fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ paddingLeft: "1vw", borderLeft: "1px solid rgba(26, 26, 26, 0.1)" }}>
                <h3 className="title-md" style={{ margin: 0, color: "var(--primary)", fontWeight: 400 }}>{product.title}</h3>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
                  <span className="label-md" style={{ color: "var(--on-surface-variant)" }}>{product.category}</span>
                  <span className="label-md" style={{ color: "var(--primary)" }}>${product.price}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
      
      {products.length === 0 && (
         <div style={{ textAlign: "center", padding: "10vh 0" }}>
           <p className="title-md" style={{ color: "var(--on-surface-variant)" }}>The archive is momentarily empty.</p>
         </div>
      )}
    </div>
  )
}
