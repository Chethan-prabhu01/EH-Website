// app/privacypolicy/page.tsx
import styles from './page.module.scss';

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <h1>Privacy Policy</h1>
      <p className={styles.lastUpdated}>Last updated: November 2025</p>

      <section className={styles.section}>
        <h2>1. Information We Collect</h2>
        <p>
          We collect information that you provide directly to us, including 
          personal information, health information, and usage data when you 
          use our services.
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. How We Use Your Information</h2>
        <p>
          We use the information we collect to provide, maintain, and improve 
          our services, communicate with you, ensure security, and comply with 
          legal obligations.
        </p>
      </section>

      <section className={styles.section}>
        <h2>3. Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to 
          protect your personal information against unauthorized access, 
          alteration, disclosure, or destruction.
        </p>
      </section>

      <section className={styles.section}>
        <h2>4. Your Rights</h2>
        <p>
          You have the right to access, correct, delete, or transfer your 
          personal information. You may also object to certain processing 
          activities.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact 
          us at hello@eternahealth.ai
        </p>
      </section>
    </div>
  );
}
