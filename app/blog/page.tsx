// app/blog/page.tsx
import styles from './page.module.scss';

export default function BlogPage() {
  const posts = [
    {
      title: 'The Future of Healthcare Technology',
      date: 'November 1, 2025',
      excerpt: 'Exploring how AI and machine learning are transforming patient care...'
    },
    {
      title: 'Digital Transformation in Hospitals',
      date: 'October 28, 2025',
      excerpt: 'A comprehensive guide to implementing EHR systems effectively...'
    },
    {
      title: 'Patient Data Security Best Practices',
      date: 'October 25, 2025',
      excerpt: 'Ensuring HIPAA compliance and protecting sensitive health information...'
    }
  ];

  return (
    <div className={styles.page}>
      <h1>Blog</h1>
      <p className={styles.subtitle}>
        Insights and updates from the world of healthcare technology
      </p>

      <div className={styles.posts}>
        {posts.map((post) => (
          <article key={post.title} className={styles.post}>
            <h2>{post.title}</h2>
            <p className={styles.date}>{post.date}</p>
            <p>{post.excerpt}</p>
            <a href="#" className={styles.readMore}>Read More →</a>
          </article>
        ))}
      </div>
    </div>
  );
}
