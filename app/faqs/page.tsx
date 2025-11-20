// app/faqs/page.tsx
import styles from './page.module.scss';

export default function FAQsPage() {
  const faqs = [
    {
      question: 'What is Eterna Health?',
      answer: 'Eterna Health is a comprehensive healthcare IT platform that digitizes healthcare operations including EHR, billing, lab management, and more.'
    },
    {
      question: 'Is the system cloud-based?',
      answer: 'Yes, our platform is fully cloud-based, ensuring accessibility, security, and scalability for healthcare providers of all sizes.'
    },
    {
      question: 'How secure is patient data?',
      answer: 'We implement industry-leading security measures including encryption, regular audits, and compliance with healthcare regulations like HIPAA.'
    },
    {
      question: 'Do you provide training?',
      answer: 'Yes, we provide comprehensive training and ongoing support to ensure smooth adoption of our platform by your team.'
    },
    {
      question: 'Can the system integrate with existing tools?',
      answer: 'Our platform supports integration with various third-party healthcare systems and tools through APIs and standard protocols.'
    }
  ];

  return (
    <div className={styles.page}>
      <h1>Frequently Asked Questions</h1>
      <p className={styles.subtitle}>
        Find answers to common questions about Eterna Health
      </p>

      <div className={styles.faqList}>
        {faqs.map((faq, index) => (
          <div key={index} className={styles.faqItem}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
