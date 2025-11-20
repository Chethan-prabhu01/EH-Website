// app/smartai/page.tsx
import styles from './page.module.scss';

export default function SmartAIPage() {
  return (
    <div className={styles.page}>
      <h1>Smart AI Solutions</h1>
      <p className={styles.subtitle}>
        AI-powered healthcare analytics and automation
      </p>

      <section className={styles.section}>
        <h2>Features</h2>
        <ul>
          <li>Predictive analytics for patient outcomes</li>
          <li>Clinical decision support systems</li>
          <li>Automated diagnosis assistance</li>
          <li>Natural language processing for medical records</li>
          <li>Resource optimization algorithms</li>
          <li>Pattern recognition for disease detection</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Technology</h2>
        <p>
          Leverage machine learning and artificial intelligence to improve 
          clinical decision-making, predict patient risks, automate routine 
          tasks, and enhance overall healthcare delivery efficiency.
        </p>
      </section>
    </div>
  );
}
