import prisma from "@/lib/db";
import { Download, Search } from "lucide-react";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: true, user: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem", maxWidth: "1200px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 className="headline-lg" style={{ margin: 0 }}>Orders</h1>
          <p className="title-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>Track and manage customer orders.</p>
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", background: "var(--surface)", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid rgba(173,179,180,0.2)" }}>
            <Search size={16} color="var(--on-surface-variant)" />
            <input type="text" placeholder="Search orders..." style={{ border: "none", background: "transparent", outline: "none", paddingLeft: "0.5rem" }} />
          </div>
          <button className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1rem" }}>
            <Download size={18} /> Export CSV
          </button>
        </div>
      </header>

      <div className="card-lowest" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.2)", background: "var(--surface-low)" }}>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Order ID</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Date</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Customer</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Status</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Total</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: "3rem", textAlign: "center", color: "var(--on-surface-variant)" }} className="title-md">No orders found.</td>
              </tr>
            ) : orders.map(order => (
              <tr key={order.id} style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.1)" }}>
                <td className="title-md" style={{ padding: "1.5rem", fontWeight: 600 }}>#{order.id.slice(-6).toUpperCase()}</td>
                <td className="label-md" style={{ padding: "1.5rem" }}>{order.createdAt.toLocaleDateString()}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>{order.user?.name || "Guest User"}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>
                  <span style={{ padding: "0.25rem 0.75rem", borderRadius: "2rem", background: "var(--surface-high)", color: "var(--on-surface)" }} className="label-md">
                    {order.status}
                  </span>
                </td>
                <td className="title-md" style={{ padding: "1.5rem" }}>${order.totalAmount.toFixed(2)}</td>
                <td style={{ padding: "1.5rem" }}>
                  <button style={{ background: "none", border: "none", color: "var(--on-surface-variant)", cursor: "pointer", fontWeight: 600 }} className="label-md">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
