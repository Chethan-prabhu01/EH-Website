// app/urorecall/page.tsx
import styles from './page.module.scss';

export default function UroRecallPage() {
  return (
    <div className={styles.page}>
      <h1>UroRecall - Patient Follow-up System</h1>
      <p className={styles.subtitle}>
        Automated patient recall and appointment management
      </p>

      <section className={styles.section}>
        <h2>Key Features</h2>
        <ul>
          <li>Automated patient follow-up reminders</li>
          <li>Appointment scheduling and management</li>
          <li>SMS and email notification system</li>
          <li>Post-treatment tracking</li>
          <li>Patient engagement analytics</li>
          <li>Customizable recall protocols</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          UroRecall improves patient retention, reduces no-shows, ensures 
          timely follow-ups for chronic conditions, and enhances overall 
          patient care continuity.
        </p>
      </section>
    </div>
  );
}
