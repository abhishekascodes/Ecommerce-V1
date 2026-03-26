import prisma from "@/lib/db";
import { Plus } from "lucide-react";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem", maxWidth: "1200px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 className="headline-lg" style={{ margin: 0 }}>Products</h1>
          <p className="title-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>Manage your store's inventory and catalog.</p>
        </div>
        <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Plus size={18} /> Add Product
        </button>
      </header>

      <div className="card-lowest" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.2)", background: "var(--surface-low)" }}>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Product</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Category</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Price</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Stock</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product: any) => {
              let images = [];
              try {
                images = JSON.parse(product.images);
              } catch(e) {}
              return (
              <tr key={product.id} style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.1)" }}>
                <td style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                    <div style={{ width: "40px", aspectRatio: "3/4", background: "var(--surface-low)", borderRadius: "0.25rem", overflow: "hidden" }}>
                      <img src={images[0] || ""} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <span className="title-md" style={{ fontWeight: 500 }}>{product.title}</span>
                  </div>
                </td>
                <td className="title-md" style={{ padding: "1.5rem" }}>{product.category}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>${product.price}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>
                  <span style={{ padding: "0.25rem 0.75rem", borderRadius: "2rem", background: product.inventoryCount > 10 ? "rgba(0,255,0,0.1)" : "rgba(255,165,0,0.1)", color: product.inventoryCount > 10 ? "green" : "darkorange" }} className="label-md">
                    {product.inventoryCount} in stock
                  </span>
                </td>
                <td style={{ padding: "1.5rem" }}>
                  <button style={{ background: "none", border: "none", color: "var(--on-surface-variant)", cursor: "pointer", fontWeight: 600 }} className="label-md">Edit</button>
                </td>
              </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
