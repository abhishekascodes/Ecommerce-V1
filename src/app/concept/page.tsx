import Link from "next/link";

export default function Concept() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--surface)", padding: "20vh 5vw 10vh" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 className="display-xl" style={{ marginBottom: "4rem", color: "var(--primary)" }}>The Manifesto.</h1>
        <div style={{ columnCount: 2, columnGap: "4rem", color: "var(--primary-dim)", lineHeight: 1.8 }} className="title-md">
          <p style={{ marginBottom: "2rem" }}>
            Atelier Noir represents the culmination of a decade spent studying the intersection of architectural forms and human movement. We do not design clothing; we engineer structural absences that happen to be worn.
          </p>
          <p style={{ marginBottom: "2rem" }}>
            Our palette is deliberately restricted. By removing the distraction of color, we force a relentless focus on silhouette, texture, and the physics of drape.
          </p>
          <p>
            This is not fashion. This is an exhibition of monumental minimalism. Every button is considered. Every seam is intentional. Welcome to the apex.
          </p>
        </div>
        <div style={{ marginTop: "6rem", textAlign: "center" }}>
          <Link href="/shop" className="btn-primary cursor-hover">Enter The Collection</Link>
        </div>
      </div>
    </div>
  )
}
