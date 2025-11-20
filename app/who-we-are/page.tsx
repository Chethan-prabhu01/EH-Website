// app/who-we-are/page.tsx
import styles from './page.module.scss';

export default function WhoWeArePage() {
  return (
    <div className={styles.page}>
      <h1>Who We Are</h1>
      
      <section className={styles.section}>
        <h2>Our Mission</h2>
        <p>
          At Eterna Health, we are dedicated to transforming healthcare through innovative 
          digital solutions. Our mission is to make healthcare more efficient, accessible, 
          and patient-centered by leveraging cutting-edge technology.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Our Vision</h2>
        <p>
          We envision a world where healthcare providers can focus entirely on patient care, 
          freed from administrative burdens through intelligent automation and seamless 
          digital infrastructure.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What We Do</h2>
        <p>
          Eterna Health provides comprehensive healthcare IT solutions including Electronic 
          Health Records (EHR), practice management, billing, laboratory information systems, 
          pharmacy management, and AI-powered analytics. Our integrated platform streamlines 
          operations across all aspects of healthcare delivery.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Why Choose Us</h2>
        <ul>
          <li>Industry-leading technology and innovation</li>
          <li>Comprehensive end-to-end healthcare solutions</li>
          <li>Dedicated customer support and training</li>
          <li>Secure, compliant, and scalable infrastructure</li>
          <li>Proven track record with healthcare providers</li>
        </ul>
      </section>
    </div>
  );
}
