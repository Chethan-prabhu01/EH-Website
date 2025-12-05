'use client';

import styles from './page.module.scss';

export default function WhoWeServePage() {
  return (
    <div className={styles.page}>
      <section className={styles.contentArea}>
        <div className={styles.columnsRow}>
          <div className={styles.col}>
            <h1 className={styles.mainTitle}>Medical Specialties</h1>
            <p>Multi-Speciality</p>
            <p>General Practice</p>
            <p>Ophthalmology</p>
            <p>Dentistry</p>
            <p>Orthopedics</p>
            <p>Radiology</p>
            <p>Psychiatry &amp; Psychology</p>
            <p>ENT</p>
            <p>Dermatology</p>
            <p>Pharmacy</p>
          </div>

          <div className={styles.col}>
            <h1 className={styles.mainTitle}>By Practice Size</h1>
            <p>Multi-Speciality</p>
            <p>General Practice</p>
            <p>Third-Party System Integrations</p>
            <p>Interoperability Services</p>
          </div>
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
