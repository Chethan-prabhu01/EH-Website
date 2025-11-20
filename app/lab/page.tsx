// app/lab/page.tsx
import styles from './page.module.scss';

export default function LabPage() {
  return (
    <div className={styles.page}>
      <h1>Laboratory Information Management</h1>
      <p className={styles.subtitle}>
        Integrated lab management and diagnostics system
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Lab test ordering and tracking</li>
          <li>Sample management</li>
          <li>Result reporting and delivery</li>
          <li>Quality control management</li>
          <li>Equipment integration</li>
          <li>Inventory management for reagents</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Streamline laboratory workflows, reduce turnaround times, 
          improve accuracy, and enhance diagnostic services with our 
          comprehensive lab information system.
        </p>
      </section>
    </div>
  );
}
