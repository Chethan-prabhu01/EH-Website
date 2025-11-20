// app/rxscript/page.tsx
import styles from './page.module.scss';

export default function RxScriptPage() {
  return (
    <div className={styles.page}>
      <h1>RxScript - Digital Prescription System</h1>
      <p className={styles.subtitle}>
        Modern e-prescription solution for healthcare providers
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Electronic prescription generation</li>
          <li>Drug interaction alerts</li>
          <li>Digital signature integration</li>
          <li>Direct pharmacy communication</li>
          <li>Prescription history tracking</li>
          <li>Medication refill management</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Advantages</h2>
        <p>
          RxScript eliminates handwriting errors, reduces prescription fraud, 
          improves medication adherence, and streamlines the prescription 
          fulfillment process between doctors and pharmacies.
        </p>
      </section>
    </div>
  );
}
