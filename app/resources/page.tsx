// app/resources/page.tsx
import Link from 'next/link';
import styles from './page.module.scss';

export default function ResourcesPage() {
  const resources = [
    {
      title: 'Blog',
      description: 'Read our latest insights on healthcare technology',
      link: '/blog'
    },
    {
      title: 'FAQs',
      description: 'Frequently asked questions about our services',
      link: '/faqs'
    },
    {
      title: 'Documentation',
      description: 'Technical documentation and guides',
      link: '#'
    },
    {
      title: 'Case Studies',
      description: 'Success stories from our healthcare partners',
      link: '#'
    }
  ];

  return (
    <div className={styles.page}>
      <h1>Resources</h1>
      <p className={styles.subtitle}>
        Explore our knowledge base and learn more about healthcare digitization
      </p>
      <div className={styles.grid}>
        {resources.map((resource) => (
          <Link key={resource.title} href={resource.link} className={styles.card}>
            <h3>{resource.title}</h3>
            <p>{resource.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
