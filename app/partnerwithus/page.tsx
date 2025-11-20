// app/partnerwithus/page.tsx
import styles from './page.module.scss';

export default function PartnerWithUsPage() {
  return (
    <div className={styles.page}>
      <h1>Partner With Us</h1>
      <p className={styles.subtitle}>
        Join forces with Eterna Health to transform healthcare together
      </p>

      <section className={styles.info}>
        <h2>Why Partner With Eterna Health?</h2>
        <ul>
          <li>Access to cutting-edge healthcare technology</li>
          <li>Collaborative innovation opportunities</li>
          <li>Expanded market reach</li>
          <li>Revenue sharing opportunities</li>
          <li>Joint marketing and sales support</li>
        </ul>
      </section>

      <form className={styles.form}>
        <h2>Partnership Inquiry</h2>
        <div className={styles.formGroup}>
          <input type="text" placeholder="Company Name" required />
        </div>
        <div className={styles.formGroup}>
          <input type="text" placeholder="Contact Person" required />
        </div>
        <div className={styles.formGroup}>
          <input type="email" placeholder="Email Address" required />
        </div>
        <div className={styles.formGroup}>
          <input type="tel" placeholder="Phone Number" required />
        </div>
        <div className={styles.formGroup}>
          <select required>
            <option value="">Partnership Type</option>
            <option value="technology">Technology Partner</option>
            <option value="reseller">Reseller Partner</option>
            <option value="integration">Integration Partner</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <textarea rows={5} placeholder="Tell us about your organization and partnership interest" required></textarea>
        </div>

        <button type="submit" className={styles.submitBtn}>
          Submit Partnership Inquiry
        </button>
      </form>
    </div>
  );
}
