// app/cookiepolicy/page.tsx
import styles from './page.module.scss';

export default function CookiePolicyPage() {
  return (
    <div className={styles.page}>
      <h1>Cookie Policy</h1>
      <p className={styles.lastUpdated}>Last updated: November 2025</p>

      <section className={styles.section}>
        <h2>What Are Cookies</h2>
        <p>
          Cookies are small text files that are placed on your device when 
          you visit our website. They help us provide you with a better 
          experience and understand how you use our services.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How We Use Cookies</h2>
        <p>
          We use cookies to recognize your device, remember your preferences, 
          analyze site traffic, personalize content, and improve our services.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Types of Cookies We Use</h2>
        <ul>
          <li>Essential Cookies - Required for basic site functionality</li>
          <li>Analytics Cookies - Help us understand how visitors use our site</li>
          <li>Functional Cookies - Remember your preferences and settings</li>
          <li>Marketing Cookies - Used to deliver relevant advertisements</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Managing Cookies</h2>
        <p>
          You can control and manage cookies through your browser settings. 
          Please note that disabling cookies may affect the functionality 
          of our website.
        </p>
      </section>
    </div>
  );
}
