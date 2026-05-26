import Link from "next/link";
import styles from "./landing.module.css";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  let user = null;
  try {
    user = await currentUser();
  } catch (error) {
    console.warn("Clerk authentication failed to resolve on landing page. Continuing as guest:", error);
  }

  return (
    <div className={styles.hero}>
      {/* Floating Blur Ambience Blobs */}
      <div className={styles.glowBlob1} />
      <div className={styles.glowBlob2} />

      <nav className={styles.navbar}>
        <div className="text-gradient" style={{ fontSize: '1.65rem', fontWeight: 900, letterSpacing: '-0.5px' }}>CODEXA</div>
        <div>
          {user ? <UserButton /> : null}
        </div>
      </nav>

      <div style={{ zIndex: 2, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Short & Sharp Badge */}
        <div style={{
          background: 'rgba(0, 255, 102, 0.08)',
          border: '1px solid rgba(0, 255, 102, 0.2)',
          color: '#00ff66',
          padding: '6px 16px',
          borderRadius: '100px',
          fontSize: '0.72rem',
          fontWeight: 800,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '24px',
          boxShadow: '0 4px 15px rgba(0, 255, 102, 0.1)',
        }} className="animate-fade-in">
          ⚡ LOCK IN. NO CAP.
        </div>

        {/* Short & Sharp Title */}
        <h1 className={`${styles.title} animate-fade-in`} style={{ animationDelay: '0.05s' }}>
          Stop grinding. <br/>
          Start <span className="text-gradient">conquerin'.</span>
        </h1>
        
        {/* Short & Sharp Subtitle */}
        <p className={`${styles.subtitle} animate-fade-in`} style={{ animationDelay: '0.12s', animationFillMode: 'both' }}>
          Lock in. Level up. Repeat.
        </p>

        {/* Short & Sharp CTA */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both', marginTop: '8px' }}>
          <Link href="/dashboard" className={styles.ctaButton}>
            Speedrun CODEXA
          </Link>
        </div>
      </div>
    </div>
  );
}