// app/security/page.tsx
import styles from './page.module.scss';

export default function SecurityPage() {
  return (
    <div className={styles.page}>
      <h1>Security & Compliance</h1>
      <p className={styles.subtitle}>
        Protecting patient data and ensuring regulatory compliance
      </p>

      <section className={styles.section}>
        <h2>Security Measures</h2>
        <ul>
          <li>End-to-end encryption</li>
          <li>Multi-factor authentication</li>
          <li>Role-based access control</li>
          <li>Regular security audits</li>
          <li>Data backup and recovery</li>
          <li>Intrusion detection systems</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Compliance Standards</h2>
        <p>
          Our platform is designed to comply with HIPAA, GDPR, and other 
          international healthcare data protection regulations. We implement 
          industry-leading security practices to ensure the confidentiality, 
          integrity, and availability of patient data.
        </p>
      </section>
    </div>
  );
}
