// app/services/page.tsx
import Link from 'next/link';
import styles from './page.module.scss';

export default function ServicesPage() {
  const services = [
    {
      name: 'EHR',
      description: 'Comprehensive Electronic Health Record system',
      link: '/ehr'
    },
    {
      name: 'Consultation',
      description: 'Patient consultation management',
      link: '/consultation'
    },
    {
      name: 'Finance',
      description: 'Healthcare billing and finance management',
      link: '/finance'
    },
    {
      name: 'Lab',
      description: 'Laboratory information management',
      link: '/lab'
    },
    {
      name: 'Pharmacy',
      description: 'Pharmacy and medication management',
      link: '/pharmacy'
    },
    {
      name: 'Inventory',
      description: 'Healthcare inventory tracking',
      link: '/inventory'
    },
    {
      name: 'Administration',
      description: 'Healthcare facility administration',
      link: '/administration'
    },
    {
      name: 'Smart AI',
      description: 'AI-powered healthcare solutions',
      link: '/smartai'
    }
  ];

  return (
    <div className={styles.page}>
      <h1>Our Services</h1>
      <p className={styles.subtitle}>
        Comprehensive healthcare solutions to digitize your medical infrastructure
      </p>
      <div className={styles.grid}>
        {services.map((service) => (
          <Link key={service.name} href={service.link} className={styles.card}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
