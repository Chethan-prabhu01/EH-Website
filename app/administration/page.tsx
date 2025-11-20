// app/administration/page.tsx
import styles from './page.module.scss';

export default function AdministrationPage() {
  return (
    <div className={styles.page}>
      <h1>Healthcare Facility Administration</h1>
      <p className={styles.subtitle}>
        Centralized management for healthcare operations
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Staff management and scheduling</li>
          <li>Facility resource allocation</li>
          <li>Department coordination</li>
          <li>Compliance and regulatory management</li>
          <li>Reporting and analytics dashboard</li>
          <li>Document management</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Streamline administrative tasks, improve resource utilization, 
          ensure regulatory compliance, and gain insights into facility 
          operations with our comprehensive administration module.
        </p>
      </section>
    </div>
  );
}
