// app/specialities/page.tsx
import styles from './page.module.scss';

export default function SpecialitiesPage() {
  const specialities = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'General Medicine',
    'Oncology',
    'Radiology',
    'Emergency Medicine',
    'Anesthesiology',
    'Dermatology',
    'Gynecology',
    'Urology'
  ];

  return (
    <div className={styles.page}>
      <h1>Medical Specialities</h1>
      <p className={styles.subtitle}>
        Our platform supports healthcare providers across all medical specialities
      </p>
      <div className={styles.grid}>
        {specialities.map((speciality) => (
          <div key={speciality} className={styles.card}>
            <h3>{speciality}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
