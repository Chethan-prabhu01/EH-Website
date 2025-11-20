// app/registernow/page.tsx
import styles from './page.module.scss';

export default function RegisterNowPage() {
  return (
    <div className={styles.page}>
      <h1>Register for Free Webinar</h1>
      <form className={styles.form}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="text" placeholder="Organization" />
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
}
