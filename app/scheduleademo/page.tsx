// app/scheduleademo/page.tsx
import styles from './page.module.scss';

export default function ScheduleADemoPage() {
  return (
    <div className={styles.page}>
      <h1>Schedule a Demo</h1>
      <p className={styles.subtitle}>
        See how Eterna Health can transform your healthcare operations
      </p>

      <form className={styles.form}>
        <div className={styles.formGroup}>
          <label>Full Name *</label>
          <input type="text" placeholder="Enter your name" required />
        </div>

        <div className={styles.formGroup}>
          <label>Email Address *</label>
          <input type="email" placeholder="Enter your email" required />
        </div>

        <div className={styles.formGroup}>
          <label>Phone Number *</label>
          <input type="tel" placeholder="Enter your phone number" required />
        </div>

        <div className={styles.formGroup}>
          <label>Organization Name *</label>
          <input type="text" placeholder="Enter organization name" required />
        </div>

        <div className={styles.formGroup}>
          <label>Role/Position</label>
          <input type="text" placeholder="Your role" />
        </div>

        <div className={styles.formGroup}>
          <label>Preferred Date</label>
          <input type="date" />
        </div>

        <div className={styles.formGroup}>
          <label>Additional Comments</label>
          <textarea rows={4} placeholder="Any specific requirements or questions?"></textarea>
        </div>

        <button type="submit" className={styles.submitBtn}>
          Schedule Demo
        </button>
      </form>
    </div>
  );
}
