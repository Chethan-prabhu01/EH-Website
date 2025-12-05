'use client';

import Image from 'next/image';
import styles from './page.module.scss';

export default function ResourcesPage() {
  return (
    <div className={styles.resourcesPage}>
      {/* Top content */}
      <section className={styles.contentArea}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Explore our resources</h1>
          <button className={styles.viewAllBtn}>View All</button>
        </div>

        <div className={styles.cardsRow}>
          <article className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/resources/blogs.jpg"      // replace with your image
                alt="Blogs"
                fill
                className={styles.cardImage}
              />
              <div className={styles.cardGradient} />
            </div>
            <div className={styles.cardLabel}>Blogs</div>
          </article>

          <article className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/resources/success.jpg"    // replace with your image
                alt="Success Stories"
                fill
                className={styles.cardImage}
              />
              <div className={styles.cardGradient} />
            </div>
            <div className={styles.cardLabel}>Success Stories</div>
          </article>

          <article className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/resources/events.jpg"     // replace with your image
                alt="Events"
                fill
                className={styles.cardImage}
              />
              <div className={styles.cardGradient} />
            </div>
            <div className={styles.cardLabel}>Events</div>
          </article>
        </div>
      </section>

      {/* Divider same width as content */}
      <div className={styles.divider} />

      {/* Bottom bar */}
      <section className={styles.bottomBar}>
        <span className={styles.bottomText}>Schedule a Demo</span>
        <div className={styles.iconRow}>
          {/* Replace with SVGs if you have them */}
          <button className={styles.iconBtn} aria-label="Email">✉️</button>
          <button className={styles.iconBtn} aria-label="YouTube">▶️</button>
          <button className={styles.iconBtn} aria-label="Close">✕</button>
          <button className={styles.iconBtn} aria-label="LinkedIn">in</button>
        </div>
      </section>
    </div>
  );
}
