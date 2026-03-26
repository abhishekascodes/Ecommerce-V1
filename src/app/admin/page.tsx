import prisma from "@/lib/db";
import { ArrowUpRight } from "lucide-react";

export default async function AdminDashboardOverview() {
  const productCount = await prisma.product.count();
  const orderCount = await prisma.order.count();
  const userCount = await prisma.user.count();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem", maxWidth: "1200px" }}>
      <header>
        <h1 className="headline-lg" style={{ margin: 0 }}>Overview</h1>
        <p className="title-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>Your enterprise analytics at a glance.</p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }}>
        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <h2 className="title-md" style={{ color: "var(--on-surface-variant)", margin: 0 }}>Total Revenue</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "green", background: "rgba(0,255,0,0.1)", padding: "0.25rem 0.5rem", borderRadius: "1rem" }} className="label-md">
              <ArrowUpRight size={14} /> +12.5%
            </div>
          </div>
          <p className="display-lg" style={{ margin: "1.5rem 0 0", fontSize: "2.5rem" }}>$54,290</p>
        </div>
        
        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
           <h2 className="title-md" style={{ color: "var(--on-surface-variant)", margin: 0 }}>Active Orders</h2>
           <p className="display-lg" style={{ margin: "1.5rem 0 0", fontSize: "2.5rem" }}>{orderCount}</p>
        </div>

        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
           <h2 className="title-md" style={{ color: "var(--on-surface-variant)", margin: 0 }}>Products</h2>
           <p className="display-lg" style={{ margin: "1.5rem 0 0", fontSize: "2.5rem" }}>{productCount}</p>
        </div>

        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
           <h2 className="title-md" style={{ color: "var(--on-surface-variant)", margin: 0 }}>Customers</h2>
           <p className="display-lg" style={{ margin: "1.5rem 0 0", fontSize: "2.5rem" }}>{userCount}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
          <h2 className="title-md" style={{ marginBottom: "2rem" }}>Revenue Analytics</h2>
          {/* Mock Chart Area */}
          <div style={{ width: "100%", height: "300px", background: "var(--surface-low)", borderRadius: "0.5rem", display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "1rem", gap: "0.5rem", position: "relative" }}>
            {[40, 60, 45, 80, 50, 90, 75, 100, 65, 85, 55, 70].map((h, i) => (
              <div key={i} style={{ width: "100%", height: `${h}%`, background: "var(--primary)", borderRadius: "2px 2px 0 0", opacity: i === 11 ? 1 : 0.4 }} />
            ))}
          </div>
        </div>

        <div className="card-lowest" style={{ padding: "2rem", background: "var(--surface)" }}>
          <h2 className="title-md" style={{ marginBottom: "2rem" }}>Recent Activity</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--secondary)" }} />
                <div>
                  <p className="title-md" style={{ margin: 0, fontSize: "0.875rem" }}>New user registered</p>
                  <p className="label-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.25rem" }}>{i * 12} mins ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
