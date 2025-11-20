// app/contact/page.tsx
import styles from './page.module.scss';

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <h1>Contact Us</h1>
      <p className={styles.subtitle}>
        Get in touch with our team for any inquiries or support
      </p>

      <div className={styles.container}>
        <div className={styles.contactInfo}>
          <div className={styles.infoCard}>
            <h3>📧 Email</h3>
            <p>hello@eternahealth.ai</p>
          </div>

          <div className={styles.infoCard}>
            <h3>📞 Phone</h3>
            <p>+91 XXXXX XXXXX</p>
          </div>

          <div className={styles.infoCard}>
            <h3>📍 Address</h3>
            <p>Eterna Health Pvt Ltd<br />Bangalore, Karnataka<br />India</p>
          </div>
        </div>

        <form className={styles.form}>
          <h2>Send us a message</h2>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Phone Number" />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows={6} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}
