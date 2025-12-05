'use client';

import Image from 'next/image';
import styles from './page.module.scss';

export default function ServicesPage() {
  return (
    <div className={styles.servicesPage}>
      <section className={styles.topSection}>
        {/* LEFT: two rows of columns */}
        <div className={styles.leftBlock}>
          {/* Row 1 */}
          <div className={styles.row}>
            <div className={styles.col}>
              <h2 className={styles.colTitle}>Integration Services</h2>
              <p>EHR Setup &amp; Configuration</p>
              <p>Data Migration</p>
              <p>Third-Party System Integrations</p>
              <p>Interoperability Services</p>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Development Services</h2>
              <p>Custom Feature Development</p>
              <p>API Development &amp; Support</p>
              <p>Mobile App Development</p>
              <p>UI/UX Design Services</p>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Clinical Workflow Optimization</h2>
              <p>Workflow Consulting</p>
              <p>Clinical Decision Support Systems</p>
              <p>Training for Staff</p>
            </div>
          </div>

          {/* Row 2 */}
          <div className={styles.row}>
            <div className={styles.col}>
              <h2 className={styles.colTitle}>Infrastructure Management</h2>
              <p>Cloud Deployment &amp; Management</p>
              <p>Infrastructure as a Service</p>
              <p>Backup &amp; Disaster Recovery</p>
              <p>Networking Management</p>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Security, Support and Data</h2>
              <p>Virtual Help Desk &amp; Troubleshooting</p>
              <p>Regulatory Reporting</p>
              <p>Cybersecurity Audits</p>
              <p>IT Consulting</p>
            </div>
          </div>
        </div>

        {/* RIGHT: schedule card */}
        <aside className={styles.scheduleCard}>
          <div className={styles.cardImageWrapper}>
            <Image
              src="/services/schedule.jpg"  // replace with your asset
              alt="Doctor"
              fill
              className={styles.cardImage}
            />
            <div className={styles.cardOverlay} />
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>Schedule Call with us</h3>
            <p className={styles.cardText}>
              Click here to discover the full range of products we offer and find
              the perfect one to help you achieve your goals.
            </p>
            <button className={styles.cardButton}>Schedule Call</button>
          </div>
        </aside>
      </section>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Bottom bar */}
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
