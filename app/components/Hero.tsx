'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
  const services = [
    { name: 'Consultation', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/consultation' },
    { name: 'Finance', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/finance' },
    { name: 'Lab', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/lab' },
    { name: 'Pharmacy', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/pharmacy' },
    { name: 'Inventory', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/inventory' },
    { name: 'Administration', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/administration' },
    { name: 'Smart AI', icon: '/icon-4.svg', hoverIcon: '/icon-3.svg', path: '/smartai' },
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Digitizing Healthcare: <br />
          From <span className={styles.highlight}>Manual Records</span> to{' '}
          <span className={styles.highlight}>Smart Care</span>
        </h1>

        <Link href="/scheduleademo">
          <button className={styles.ctaButton}>Schedule a Demo</button>
        </Link>

        <div className={styles.services}>
          {services.map((service, index) => (
            <Link
              href={service.path}
              key={service.name}
              className={styles.serviceItem}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={styles.icon}>
                <Image
                  src={hoveredIndex === index ? service.hoverIcon : service.icon}
                  alt={service.name}
                  width={48}
                  height={48}
                />
              </div>
              <p>{service.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
