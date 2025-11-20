// app/etsense/page.tsx
import styles from './page.module.scss';

export default function ETSensePage() {
  return (
    <div className={styles.page}>
      <h1>ETSense - Smart Sensor Integration</h1>
      <p className={styles.subtitle}>
        IoT-enabled healthcare monitoring and automation
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Real-time patient vital monitoring</li>
          <li>Smart device integration</li>
          <li>Automated alert systems</li>
          <li>Remote patient monitoring</li>
          <li>Data analytics and insights</li>
          <li>Equipment tracking and management</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Technology</h2>
        <p>
          ETSense leverages IoT technology and smart sensors to provide 
          continuous patient monitoring, predictive analytics, and automated 
          workflows for modern healthcare facilities.
        </p>
      </section>
    </div>
  );
}
