import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ComingSoon() {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 5vw", textAlign: "center", background: "var(--background)" }}>
      <h1 className="display-lg" style={{ color: "var(--primary)", marginBottom: "2rem" }}>Curating Perfection.</h1>
      <p className="title-md" style={{ color: "var(--on-surface-variant)", maxWidth: "500px", lineHeight: 1.6, marginBottom: "4rem" }}>
        This exhibition space is currently being prepared. The aesthetic experience will be available shortly.
      </p>
      <Link href="/" className="btn-secondary cursor-hover" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <ArrowLeft size={16} /> Return to Exhibition
      </Link>
    </div>
  )
}
