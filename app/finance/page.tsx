// app/finance/page.tsx
import styles from './page.module.scss';

export default function FinancePage() {
  return (
    <div className={styles.page}>
      <h1>Healthcare Finance Management</h1>
      <p className={styles.subtitle}>
        Complete billing, invoicing, and financial management solution
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Automated billing and invoicing</li>
          <li>Insurance claim management</li>
          <li>Payment processing and tracking</li>
          <li>Revenue cycle management</li>
          <li>Financial reporting and analytics</li>
          <li>Multi-payer support</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Reduce billing errors, accelerate revenue collection, improve 
          cash flow, and gain financial insights with our comprehensive 
          healthcare finance management system.
        </p>
      </section>
    </div>
  );
}
