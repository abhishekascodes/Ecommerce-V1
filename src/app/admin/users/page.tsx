import prisma from "@/lib/db";
import { UserPlus } from "lucide-react";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem", maxWidth: "1200px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 className="headline-lg" style={{ margin: 0 }}>Users</h1>
          <p className="title-md" style={{ color: "var(--on-surface-variant)", marginTop: "0.5rem" }}>Manage staff and customer accounts.</p>
        </div>
        <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <UserPlus size={18} /> Invite User
        </button>
      </header>

      <div className="card-lowest" style={{ background: "var(--surface)", overflow: "hidden" }}>
        <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.2)", background: "var(--surface-low)" }}>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Name</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Email</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Role</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Joined</th>
              <th className="label-md" style={{ padding: "1.5rem", color: "var(--on-surface-variant)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} style={{ borderBottom: "1px solid rgba(173, 179, 180, 0.1)" }}>
                <td className="title-md" style={{ padding: "1.5rem", fontWeight: 500 }}>{user.name || "N/A"}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>{user.email}</td>
                <td className="title-md" style={{ padding: "1.5rem" }}>
                  <span style={{ padding: "0.25rem 0.75rem", borderRadius: "2rem", background: user.role === 'ADMIN' ? 'rgba(0,0,255,0.05)' : 'var(--surface-high)', color: user.role === 'ADMIN' ? 'var(--primary)' : 'var(--on-surface)' }} className="label-md">
                    {user.role}
                  </span>
                </td>
                <td className="label-md" style={{ padding: "1.5rem" }}>{user.createdAt.toLocaleDateString()}</td>
                <td style={{ padding: "1.5rem" }}>
                  <button style={{ background: "none", border: "none", color: "var(--on-surface-variant)", cursor: "pointer", fontWeight: 600 }} className="label-md">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
