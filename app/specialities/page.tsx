'use client';

import styles from './page.module.scss';

export default function CompanyPage() {
  return (
    <div className={styles.companyPage}>
      <section className={styles.columnsSection}>
        <div className={styles.leftCol}>
          <h1 className={styles.mainTitle}>Join the Movement</h1>
          <button className={styles.knowMoreBtn}>Know more</button>
        </div>
        <div className={styles.linkCol}>
          <h2 className={styles.colTitle}>About Eterna Health</h2>
          <a href="#" className={styles.linkItem}>Who We Are</a>
          <a href="#" className={styles.linkItem}>Leadership</a>
          <a href="#" className={styles.linkItem}>Our Journey</a>
        </div>
        <div className={styles.linkCol}>
          <h2 className={styles.colTitle}>Join Us</h2>
          <a href="#" className={styles.linkItem}>Careers</a>
          <a href="#" className={styles.linkItem}>Refer a Colleague</a>
          <a href="#" className={styles.linkItem}>Partner with us</a>
        </div>
        <div className={styles.linkCol}>
          <h2 className={styles.colTitle}>Security and Legal</h2>
          <a href="#" className={styles.linkItem}>Privacy Policy</a>
          <a href="#" className={styles.linkItem}>Cybersecurity</a>
          <a href="#" className={styles.linkItem}>Cookies Policy</a>
        </div>
      </section>

      <div className={styles.divider} />

      <section className={styles.bottomBar}>
        <span className={styles.bottomText}>Schedule a Demo</span>
        <div className={styles.iconRow}>
          <button className={styles.iconBtn} aria-label="Email">✈️</button>
          <button className={styles.iconBtn} aria-label="YouTube">▶️</button>
          <button className={styles.iconBtn} aria-label="Close">✕</button>
          <button className={styles.iconBtn} aria-label="LinkedIn">in</button>
        </div>
      </section>
    </div>
  );
}
