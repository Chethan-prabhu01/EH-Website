import Link from 'next/link';
import styles from './page.module.scss';

export default function OphthalmologyPage() {
  return (
    <div className={styles.productDetailPage}>
      {/* Sub-navigation for product sections */}
      <div className={styles.subNav}>
        <div className={styles.subNavContent}>
          <h1 className={styles.productTitle}>Ophthalmology Consult</h1>
          <nav className={styles.tabs}>
            <Link href="#overview" className={styles.tabActive}>Overview</Link>
            <Link href="#features">Features</Link>
            <Link href="#pricing">Pricing</Link>
            <Link href="#solutions">Solutions</Link>
            <Link href="#resources">Resources</Link>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <h2 className={styles.heroTitle}>
              Unlock a New Era Of From <span className={styles.highlight}>Ophthalmology Care</span>
            </h2>
          </div>
          <div className={styles.heroRight}>
            <p className={styles.heroSubtitle}>
              Deliver smarter eye care with a secure, scalable, and adaptive EHR platform designed for ophthalmology.
            </p>
            <div className={styles.heroButtons}>
              <button className={styles.primaryBtn}>Get free demo</button>
              <button className={styles.secondaryBtn}>Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className={styles.partners}>
        <div className={styles.partnersContent}>
          <h3 className={styles.partnersTitle}>
            Practices that depends on Eterna Health for making smarter
          </h3>
          <div className={styles.partnerLogos}>
            <img src="/1.jpg" alt="Partner 1" />
            <img src="/2.jpg" alt="Partner 2" />
            <img src="/3.jpg" alt="Partner 3" />
            <img src="/4.jpg" alt="Partner 4" />
            <img src="/5.jpg" alt="Partner 5" />
          </div>
        </div>
      </section>
    </div>
  );
}
