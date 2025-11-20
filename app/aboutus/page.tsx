// app/aboutus/page.tsx
import styles from './page.module.scss';

export default function AboutUsPage() {
  return (
    <div className={styles.page}>
      <h1>About Eterna Health</h1>
      
      <div className={styles.content}>
        <p>
          Eterna Health is a leading healthcare technology company committed to 
          revolutionizing the way healthcare is delivered and managed. Since our inception, 
          we have been at the forefront of digital transformation in the healthcare industry.
        </p>

        <p>
          Our team of experienced healthcare professionals, software engineers, and data 
          scientists work together to create innovative solutions that address the real-world 
          challenges faced by healthcare providers.
        </p>

        <h2>Our Values</h2>
        <div className={styles.values}>
          <div className={styles.valueCard}>
            <h3>Innovation</h3>
            <p>Continuously pushing boundaries with cutting-edge technology</p>
          </div>
          <div className={styles.valueCard}>
            <h3>Quality</h3>
            <p>Delivering excellence in every solution we create</p>
          </div>
          <div className={styles.valueCard}>
            <h3>Trust</h3>
            <p>Building lasting relationships through reliability and transparency</p>
          </div>
          <div className={styles.valueCard}>
            <h3>Impact</h3>
            <p>Making a meaningful difference in healthcare delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}
