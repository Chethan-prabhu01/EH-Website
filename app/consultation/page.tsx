// app/consultation/page.tsx
import styles from './page.module.scss';

export default function ConsultationPage() {
  return (
    <div className={styles.page}>
      <h1>Consultation Management</h1>
      <p className={styles.subtitle}>
        Streamline patient consultations and clinical workflows
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Patient registration and check-in</li>
          <li>Appointment scheduling</li>
          <li>Clinical note documentation</li>
          <li>Diagnosis and treatment tracking</li>
          <li>Telemedicine consultation support</li>
          <li>Patient history access</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Optimize consultation workflows, reduce wait times, improve 
          documentation accuracy, and enhance patient satisfaction with 
          our integrated consultation management system.
        </p>
      </section>
    </div>
  );
}
