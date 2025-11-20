// app/termsandconditions/page.tsx
import styles from './page.module.scss';

export default function TermsAndConditionsPage() {
  return (
    <div className={styles.page}>
      <h1>Terms and Conditions</h1>
      <p className={styles.lastUpdated}>Last updated: November 2025</p>

      <section className={styles.section}>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using Eterna Health services, you accept and agree 
          to be bound by these Terms and Conditions.
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. Use of Services</h2>
        <p>
          You agree to use our services only for lawful purposes and in 
          accordance with these Terms. You must not misuse our services or 
          attempt to access them using unauthorized methods.
        </p>
      </section>

      <section className={styles.section}>
        <h2>3. User Responsibilities</h2>
        <p>
          You are responsible for maintaining the confidentiality of your 
          account credentials and for all activities that occur under your 
          account.
        </p>
      </section>

      <section className={styles.section}>
        <h2>4. Intellectual Property</h2>
        <p>
          All content, features, and functionality of our services are owned 
          by Eterna Health and are protected by intellectual property laws.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Limitation of Liability</h2>
        <p>
          Eterna Health shall not be liable for any indirect, incidental, 
          special, consequential, or punitive damages arising out of your 
          use of our services.
        </p>
      </section>
    </div>
  );
}
