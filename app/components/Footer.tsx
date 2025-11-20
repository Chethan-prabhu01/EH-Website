// app/components/Footer.tsx
import Link from 'next/link';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h4>Products</h4>
          <ul>
            <li><Link href="/ehr">EHR</Link></li>
            <li><Link href="/rxscript">RxScript</Link></li>
            <li><Link href="/urorecall">UroRecall</Link></li>
            <li><Link href="/etsense">ETSense</Link></li>
            <li><Link href="/products">View all</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Services</h4>
          <ul>
            <li><Link href="/ehr">EHR</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Resources</h4>
          <ul>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Company</h4>
          <ul>
            <li><Link href="/aboutus">About Us</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/referacolleague">Refer a Colleague</Link></li>
            <li><Link href="/partnerwithus">Partner with us</Link></li>
            <li><Link href="/faqs">FAQs</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.logoSection}>
          <img src="/logo.png" alt="Eterna Health Logo" width="149" height="67" />
          
        </div>
        <p className={styles.email}>✉️ hello@eternahealth.ai</p>
      </div>

      <div className={styles.legal}>
        <div className={styles.links}>
          <Link href="/privacypolicy">Privacy Policy</Link>
          <Link href="/termsandconditions">Terms & Conditions</Link>
          <Link href="/cookiepolicy">Cookie Policy</Link>
          <Link href="/security">Security</Link>
          <Link href="/sitemap">Sitemap</Link>
        </div>
        <p>© 2025 Eterna Health Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}
