import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ 
      background: 'var(--surface)', 
      color: 'var(--primary)', 
      padding: '15vh 5vw 5vh', 
      borderTop: '1px solid rgba(26,26,26,0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '10vh'
    }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 className="title-md" style={{ color: 'var(--on-surface-variant)' }}>The Newsletter</h2>
          <p className="label-md" style={{ lineHeight: 1.6 }}>Join the archive to receive curated editorials, early access to new collections, and private event invitations.</p>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--primary)', paddingBottom: '0.5rem' }}>
            <input type="email" placeholder="Your Email Address" style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', fontFamily: 'Inter', fontSize: '1rem', color: 'var(--primary)' }} />
            <button className="label-md cursor-hover" style={{ background: 'none', border: 'none', color: 'var(--primary)' }}>Subscribe</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 className="title-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>Collections</h2>
          <Link href="/shop" className="label-md cursor-hover">The Archive</Link>
          <Link href="/shop?category=Outerwear" className="label-md cursor-hover">Outerwear</Link>
          <Link href="/shop?category=Dresses" className="label-md cursor-hover">Dresses</Link>
          <Link href="/shop?category=Accessories" className="label-md cursor-hover">Accessories</Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 className="title-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '1rem' }}>Concierge</h2>
          <Link href="/coming-soon" className="label-md cursor-hover">Contact</Link>
          <Link href="/coming-soon" className="label-md cursor-hover">Shipping & Returns</Link>
          <Link href="/coming-soon" className="label-md cursor-hover">Care Guide</Link>
          <Link href="/coming-soon" className="label-md cursor-hover">Ateliers</Link>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 'auto' }}>
        <h1 className="display-xl" style={{ fontSize: 'clamp(3rem, 15vw, 15rem)', margin: 0, lineHeight: 0.8, letterSpacing: '-0.04em', opacity: 0.1 }}>
          ATELIER
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" className="label-md cursor-hover">Instagram</a>
            <a href="#" className="label-md cursor-hover">Journal</a>
          </div>
          <p className="label-md" style={{ color: 'var(--on-surface-variant)' }}>
            &copy; {new Date().getFullYear()} ATELIER NOIR. ALL RIGHTS RESERVED.
          </p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link href="/coming-soon" className="label-md cursor-hover">Privacy</Link>
            <Link href="/coming-soon" className="label-md cursor-hover">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
