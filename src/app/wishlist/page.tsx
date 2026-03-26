import prisma from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { HeartCrack } from "lucide-react";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div style={{ padding: "120px 5vw 8rem", minHeight: "100vh", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h1 className="display-lg" style={{ marginBottom: "2rem" }}>Your Wishlist</h1>
        <p className="title-md" style={{ color: "var(--on-surface-variant)", marginBottom: "3rem" }}>Please sign in to view your saved items.</p>
        <Link href="/login" className="btn-primary">Sign In</Link>
      </div>
    )
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string },
    include: { wishlist: true }
  });

  const products = user?.wishlist || [];

  return (
    <div style={{ padding: "120px 5vw 8rem", minHeight: "100vh", maxWidth: "1400px", margin: "0 auto" }}>
      <header style={{ marginBottom: "6rem" }}>
        <h1 className="display-lg" style={{ margin: 0 }}>Wishlist.</h1>
        <p className="title-md" style={{ color: "var(--on-surface-variant)", marginTop: "1rem" }}>
          Curated pieces you've saved for later.
        </p>
      </header>

      {products.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "6rem 4rem", background: "var(--surface)", borderRadius: "1rem" }} className="card-lowest">
          <HeartCrack size={48} color="var(--on-surface-variant)" style={{ marginBottom: "2rem" }} />
          <p className="title-md" style={{ color: "var(--on-surface-variant)", marginBottom: "3rem" }}>Your wishlist is currently empty.</p>
          <Link href="/shop" className="btn-primary">Explore Collection</Link>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "4rem" }}>
          {products.map((product) => {
            let images = [];
            try { images = JSON.parse(product.images); } catch(e) { images = [""]; }
            return (
              <div key={product.id} className="product-card" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <Link href={`/product/${product.id}`} style={{ width: "100%", aspectRatio: "3/4", position: "relative", overflow: "hidden", borderRadius: "0.75rem", background: "var(--surface-low)", display: "block" }}>
                  <img src={images[0]} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Link>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 className="title-md" style={{ margin: 0 }}>{product.title}</h3>
                    <p className="label-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>{product.category}</p>
                  </div>
                  <span className="title-md" style={{ fontWeight: 600 }}>${product.price}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
