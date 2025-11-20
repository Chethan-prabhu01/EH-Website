// app/ehr/page.tsx
import styles from './page.module.scss';

export default function EHRPage() {
  return (
    <div className={styles.page}>
      <h1>Electronic Health Records (EHR)</h1>
      <p className={styles.subtitle}>
        Comprehensive digital health record management system
      </p>

      <section className={styles.section}>
        <h2>Key Features</h2>
        <ul>
          <li>Complete patient medical history tracking</li>
          <li>Digital prescriptions and lab orders</li>
          <li>Real-time access to patient data</li>
          <li>Secure cloud-based storage</li>
          <li>Integration with lab and pharmacy systems</li>
          <li>Customizable templates for different specialties</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Our EHR system streamlines clinical workflows, reduces paperwork, 
          improves data accuracy, and enhances patient care coordination across 
          your healthcare facility.
        </p>
      </section>
    </div>
  );
}
