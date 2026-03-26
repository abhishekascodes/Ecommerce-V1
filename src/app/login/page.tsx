'use client'

import { signIn } from "next-auth/react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("admin@atelier.com")
  const [password, setPassword] = useState("password123")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password
    })

    if (res?.error) {
      setError("Invalid credentials")
      setLoading(false)
    } else {
      router.push("/admin")
      router.refresh()
    }
  }

  return (
    <div style={{ padding: "120px 5vw 8rem", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div className="card-lowest" style={{ background: "var(--surface)", padding: "4rem", width: "100%", maxWidth: "500px", borderRadius: "1rem" }}>
        <h1 className="headline-lg" style={{ marginBottom: "1rem", textAlign: "center" }}>Welcome Back.</h1>
        <p className="title-md" style={{ color: "var(--on-surface-variant)", textAlign: "center", marginBottom: "3rem" }}>Sign in to your account.</p>
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {error && <p className="label-md" style={{ color: "crimson", background: "rgba(220, 20, 60, 0.1)", padding: "1rem", borderRadius: "0.5rem", textAlign: "center" }}>{error}</p>}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label className="label-md">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="ghost-border" style={{ padding: "1rem", borderRadius: "0.5rem", width: "100%", background: "var(--surface-low)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label className="label-md">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="ghost-border" style={{ padding: "1rem", borderRadius: "0.5rem", width: "100%", background: "var(--surface-low)" }} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "1.25rem", marginTop: "1rem", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  )
}
