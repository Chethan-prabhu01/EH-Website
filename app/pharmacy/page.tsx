// app/pharmacy/page.tsx
import styles from './page.module.scss';

export default function PharmacyPage() {
  return (
    <div className={styles.page}>
      <h1>Pharmacy Management System</h1>
      <p className={styles.subtitle}>
        Complete pharmacy operations and medication management
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Prescription processing and dispensing</li>
          <li>Drug inventory management</li>
          <li>Medication stock tracking</li>
          <li>Expiry date monitoring</li>
          <li>Supplier management</li>
          <li>Patient medication history</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Optimize pharmacy operations, reduce medication errors, prevent 
          stock-outs, improve inventory control, and ensure regulatory 
          compliance with our pharmacy management system.
        </p>
      </section>
    </div>
  );
}
