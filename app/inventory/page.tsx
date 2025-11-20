// app/inventory/page.tsx
import styles from './page.module.scss';

export default function InventoryPage() {
  return (
    <div className={styles.page}>
      <h1>Healthcare Inventory Management</h1>
      <p className={styles.subtitle}>
        Comprehensive tracking and management of medical supplies
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Real-time inventory tracking</li>
          <li>Automated reorder alerts</li>
          <li>Supplier management</li>
          <li>Expiry date monitoring</li>
          <li>Usage analytics</li>
          <li>Multi-location support</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Benefits</h2>
        <p>
          Prevent stock-outs, reduce waste, optimize procurement, control 
          costs, and maintain optimal inventory levels with our intelligent 
          inventory management system.
        </p>
      </section>
    </div>
  );
}
