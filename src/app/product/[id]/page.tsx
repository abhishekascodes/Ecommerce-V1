import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import ProductGalleryAndDetails from "@/components/ProductGalleryAndDetails";
import Link from "next/link";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id }
  });

  if (!product) return notFound();

  const recommendations = await prisma.product.findMany({
    where: { id: { not: product.id } },
    take: 3
  });

  let images = [];
  try { images = JSON.parse(product.images); } catch(e) { images = [""]; }

  let variants = { sizes: [], colors: [] };
  try { variants = JSON.parse(product.variants); } catch(e) { }

  return (
    <div style={{ padding: "120px 5vw 8rem", minHeight: "100vh", maxWidth: "1600px", margin: "0 auto" }}>
      <ProductGalleryAndDetails product={product} images={images} variants={variants} />
      
      {/* AI Recommendations Section */}
      <section style={{ marginTop: "10rem", paddingTop: "5rem", borderTop: "1px solid rgba(173,179,180,0.2)" }}>
        <h2 className="headline-lg" style={{ marginBottom: "3rem", display: "flex", alignItems: "center", gap: "1rem" }}><Sparkles color="var(--secondary)" /> Curated For You</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "4rem" }}>
          {recommendations.map((rec) => {
            let recImages = [];
            try { recImages = JSON.parse(rec.images); } catch(e) { recImages = [""]; }
            return (
              <div key={rec.id} className="product-card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <Link href={`/product/${rec.id}`} style={{ width: "100%", aspectRatio: "3/4", position: "relative", overflow: "hidden", borderRadius: "0.75rem", background: "var(--surface-low)", display: "block" }}>
                  <Image src={recImages[0] || "/placeholder.jpg"} alt={rec.title} fill sizes="(max-width: 768px) 100vw, 350px" style={{ objectFit: "cover" }} />
                </Link>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 className="title-md" style={{ margin: 0 }}>{rec.title}</h3>
                    <p className="label-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>{rec.category}</p>
                  </div>
                  <span className="title-md" style={{ fontWeight: 600 }}>${rec.price}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
