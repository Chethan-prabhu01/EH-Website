// app/sitemap/page.tsx
import Link from 'next/link';
import styles from './page.module.scss';

export default function SitemapPage() {
  return (
    <div className={styles.page}>
      <h1>Sitemap</h1>

      <div className={styles.sitemapGrid}>
        <div className={styles.column}>
          <h3>Products</h3>
          <ul>
            <li><Link href="/ehr">EHR</Link></li>
            <li><Link href="/rxscript">RxScript</Link></li>
            <li><Link href="/urorecall">UroRecall</Link></li>
            <li><Link href="/etsense">ETSense</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Services</h3>
          <ul>
            <li><Link href="/consultation">Consultation</Link></li>
            <li><Link href="/finance">Finance</Link></li>
            <li><Link href="/lab">Lab</Link></li>
            <li><Link href="/pharmacy">Pharmacy</Link></li>
            <li><Link href="/inventory">Inventory</Link></li>
            <li><Link href="/administration">Administration</Link></li>
            <li><Link href="/smartai">Smart AI</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Resources</h3>
          <ul>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/faqs">FAQs</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Company</h3>
          <ul>
            <li><Link href="/aboutus">About Us</Link></li>
            <li><Link href="/who-we-are">Who We Are</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/referacolleague">Refer a Colleague</Link></li>
            <li><Link href="/partnerwithus">Partner with Us</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Legal</h3>
          <ul>
            <li><Link href="/privacypolicy">Privacy Policy</Link></li>
            <li><Link href="/termsandconditions">Terms & Conditions</Link></li>
            <li><Link href="/cookiepolicy">Cookie Policy</Link></li>
            <li><Link href="/security">Security</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
