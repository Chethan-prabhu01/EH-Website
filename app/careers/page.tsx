// app/careers/page.tsx
import styles from './page.module.scss';

export default function CareersPage() {
  const openings = [
    {
      title: 'Senior Frontend Developer',
      location: 'Bangalore, India',
      type: 'Full-time'
    },
    {
      title: 'Healthcare Solutions Architect',
      location: 'Bangalore, India',
      type: 'Full-time'
    },
    {
      title: 'Product Manager - Healthcare IT',
      location: 'Bangalore, India',
      type: 'Full-time'
    }
  ];

  return (
    <div className={styles.page}>
      <h1>Careers at Eterna Health</h1>
      <p className={styles.subtitle}>
        Join our team and help transform healthcare technology
      </p>

      <div className={styles.openings}>
        <h2>Current Openings</h2>
        {openings.map((job) => (
          <div key={job.title} className={styles.jobCard}>
            <h3>{job.title}</h3>
            <p className={styles.meta}>
              📍 {job.location} | 💼 {job.type}
            </p>
            <button className={styles.applyBtn}>Apply Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
