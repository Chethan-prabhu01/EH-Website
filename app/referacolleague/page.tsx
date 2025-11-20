// app/referacolleague/page.tsx
import styles from './page.module.scss';

export default function ReferAColleaguePage() {
  return (
    <div className={styles.page}>
      <h1>Refer a Colleague</h1>
      <p className={styles.subtitle}>
        Know someone who could benefit from Eterna Health? Refer them today!
      </p>

      <form className={styles.form}>
        <h2>Your Information</h2>
        <div className={styles.formGroup}>
          <input type="text" placeholder="Your Name" required />
        </div>
        <div className={styles.formGroup}>
          <input type="email" placeholder="Your Email" required />
        </div>

        <h2>Colleague Information</h2>
        <div className={styles.formGroup}>
          <input type="text" placeholder="Colleague's Name" required />
        </div>
        <div className={styles.formGroup}>
          <input type="email" placeholder="Colleague's Email" required />
        </div>
        <div className={styles.formGroup}>
          <input type="text" placeholder="Colleague's Organization" />
        </div>
        <div className={styles.formGroup}>
          <textarea rows={4} placeholder="Why do you think they'd benefit from Eterna Health?"></textarea>
        </div>

        <button type="submit" className={styles.submitBtn}>
          Send Referral
        </button>
      </form>
    </div>
  );
}
