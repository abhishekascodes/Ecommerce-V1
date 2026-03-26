import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut } from "lucide-react"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--background)" }}>
      <aside style={{ width: "260px", background: "var(--surface)", borderRight: "1px solid rgba(173,179,180,0.2)", padding: "2rem", display: "flex", flexDirection: "column", gap: "3rem" }}>
        <div>
          <h2 className="title-md" style={{ fontFamily: "Noto Serif", fontSize: "1.25rem", margin: 0 }}>Atelier Admin</h2>
          <p className="label-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.25rem" }}>Enterprise Panel</p>
        </div>
        
        <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
          <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", borderRadius: "0.5rem", background: "var(--surface-low)", fontWeight: 600 }} className="title-md">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/admin/products" style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", borderRadius: "0.5rem", color: "var(--on-surface-variant)" }} className="title-md">
            <Package size={18} /> Products
          </Link>
          <Link href="/admin/orders" style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", borderRadius: "0.5rem", color: "var(--on-surface-variant)" }} className="title-md">
            <ShoppingBag size={18} /> Orders
          </Link>
          <Link href="/admin/users" style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", borderRadius: "0.5rem", color: "var(--on-surface-variant)" }} className="title-md">
            <Users size={18} /> Users
          </Link>
          <Link href="/admin/settings" style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem", borderRadius: "0.5rem", color: "var(--on-surface-variant)" }} className="title-md">
            <Settings size={18} /> Settings
          </Link>
        </nav>

        <div style={{ borderTop: "1px solid rgba(173,179,180,0.2)", paddingTop: "2rem" }}>
          <Link href="/api/auth/signout" style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "crimson" }} className="title-md">
            <LogOut size={18} /> Sign Out
          </Link>
        </div>
      </aside>
      
      <main style={{ flex: 1, padding: "3rem", height: "100vh", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  )
}
