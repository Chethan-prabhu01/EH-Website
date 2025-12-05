'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductsSections.module.scss';

// App Card Component with hover icon support
function AppCard({ 
  name, 
  icon, 
  hoverIcon, 
  description, 
  href 
}: { 
  name: string; 
  icon: string; 
  hoverIcon: string; 
  description: string; 
  href: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      href={href} 
      className={styles.appCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={styles.icon}>
        <Image
          src={isHovered ? hoverIcon : icon}
          alt={name}
          width={40}
          height={40}
        />
      </span>
      <div>
        <div className={styles.appName}>{name}</div>
        <div className={styles.appDesc}>{description}</div>
      </div>
    </Link>
  );
}

// Arrow Icon Component with hover
function ArrowIcon() {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link 
      href="/resources" 
      className={styles.arrowIcon}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image 
        src={isHovered ? '/icon-3.svg' : '/icon-4.svg'} 
        alt="Arrow" 
        width={20} 
        height={20} 
      />
    </Link>
  );
}

export default function ProductsPage() {
  const [activeSection, setActiveSection] = useState('Featured');

  // Define apps with icons
  const apps = {
    consultation: {
      name: 'Consultation',
      icon: '/icon-4.svg',
      hoverIcon: '/icon-3.svg',
      description: 'Comprehensive Accounting Platform designed for Hospital Operations',
      href: '/consultation'
    },
    finance: {
      name: 'Finance',
      icon: '/icon-4.svg',
      hoverIcon: '/icon-3.svg',
      description: 'Comprehensive Accounting Platform designed for Hospital Operations',
      href: '/finance'
    },
    lab: {
      name: 'Lab',
      icon: '/icon-4.svg',
      hoverIcon: '/icon-3.svg',
      description: 'Comprehensive Accounting Platform designed for Hospital Operations',
      href: '/lab'
    },
    aiSmartAssist: {
      name: 'AI Smart Assist',
      icon: '/icon-4.svg',
      hoverIcon: '/icon-3.svg',
      description: 'Comprehensive Accounting Platform designed for Hospital Operations',
      href: '/ai-smart-assist'
    }
  };

  return (
    <div className={styles.productsPage}>
      <div className={styles.menuAndContent}>
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <ul>
            <li
              className={activeSection === 'Featured' ? styles.active : ''}
              onClick={() => setActiveSection('Featured')}
            >
              Featured
            </li>
            <li
              className={activeSection === 'Multi-Speciality' ? styles.active : ''}
              onClick={() => setActiveSection('Multi-Speciality')}
            >
              Multi-Speciality
            </li>
            <li
              className={activeSection === 'General Practice' ? styles.active : ''}
              onClick={() => setActiveSection('General Practice')}
            >
              General Practice
            </li>
            <li
              className={activeSection === 'Ophthalmology' ? styles.active : ''}
              onClick={() => setActiveSection('Ophthalmology')}
            >
              Ophthalmology
            </li>
            <li
              className={activeSection === 'Dentistry' ? styles.active : ''}
              onClick={() => setActiveSection('Dentistry')}
            >
              Dentistry
            </li>
            <li
              className={activeSection === 'Orthopedics' ? styles.active : ''}
              onClick={() => setActiveSection('Orthopedics')}
            >
              Orthopedics
            </li>
            <li
              className={activeSection === 'Radiology' ? styles.active : ''}
              onClick={() => setActiveSection('Radiology')}
            >
              Radiology
            </li>
            <li
              className={activeSection === 'Psychiatry & Psychology' ? styles.active : ''}
              onClick={() => setActiveSection('Psychiatry & Psychology')}
            >
              Psychiatry & Psychology
            </li>
            <li
              className={activeSection === 'ENT' ? styles.active : ''}
              onClick={() => setActiveSection('ENT')}
            >
              ENT
            </li>
            <li
              className={activeSection === 'Dermatology' ? styles.active : ''}
              onClick={() => setActiveSection('Dermatology')}
            >
              Dermatology
            </li>
            <li
              className={activeSection === 'Pharmacy' ? styles.active : ''}
              onClick={() => setActiveSection('Pharmacy')}
            >
              Pharmacy
            </li>
          </ul>
                <Link href="/products/ophthalmology">
                 <button className={styles.exploreBtn}>
                  {activeSection === 'Multi-Speciality' ? 'Explore Our Solutions' : 'Explore All Products'}
                </button>
                </Link>
        </aside>

        {/* Main Content Area */}
        <main className={styles.content}>
          {activeSection === 'Featured' && (
            <>
              <h2 className={styles.sectionTitle}>Featured Apps</h2>
              <div className={styles.featuredRow}>
                <div className={styles.featuredGrid}>
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.finance} />
                  <AppCard {...apps.lab} />
                  <AppCard {...apps.aiSmartAssist} />
                </div>
                <div className={styles.featuredInfoCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.customerStory}>Customer Story</div>
                    <ArrowIcon />
                  </div>
                  <div className={styles.infoTitle}>
                    Innovative & Custom Solutions for your Healthcare Infrastructure
                  </div>
                  <div className={styles.infoDesc}>
                    Learn how Ati Lym Hospital digitised their healthcare infrastructure with IT
                    Partnership with Eterna Health
                  </div>
                  <Link href="/resources" className={styles.learnMoreLink}>
                    Learn More
                  </Link>
                </div>
              </div>
              <h2 className={styles.sectionTitle}>Latest Apps</h2>
              <div className={styles.latestRow}>
                <div className={styles.latestGrid}>
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                </div>
                <div className={styles.latestInfoCard}>
                  <h3 className={styles.latestCardTitle}>
                    See how our full suite of products can help you find exactly what you need.
                  </h3>
                  <p className={styles.latestCardText}>
                    Click here to discover the full range of products we offer and find the perfect one to help you achieve your goals.
                  </p>
                  <Link href="/products" className={styles.exploreAllLink}>
                    Explore All Products
                  </Link>
                </div>
              </div>
            </>
          )}

          {activeSection === 'Multi-Speciality' && (
            <>
              <div className={styles.multiSpecialityHeader}>
                <h2 className={styles.multiSpecialityTitle}>Multi-Speciality</h2>
                <p className={styles.multiSpecialitySubtitle}>
                  Explore how we help your multi-specialty hospital with our smart software solutions.{' '}
                  <button className={styles.learnMoreBtn}>Learn More</button>
                </p>
              </div>
              <div className={styles.featuredRow}>
                <div className={styles.featuredGrid}>
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.finance} />
                  <AppCard {...apps.lab} />
                  <AppCard {...apps.aiSmartAssist} />
                </div>
                <div className={styles.featuredInfoCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.customerStory}>Customer Story</div>
                    <ArrowIcon />
                  </div>
                  <div className={styles.infoTitle}>
                    Innovative & Custom Solutions for your Healthcare Infrastructure
                  </div>
                  <div className={styles.infoDesc}>
                    Learn how Ati Lym Hospital digitised their healthcare infrastructure with IT
                    Partnership with Eterna Health
                  </div>
                  <Link href="/resources" className={styles.learnMoreLink}>
                    Learn More
                  </Link>
                </div>
              </div>
              <div className={styles.latestRow}>
                <div className={styles.latestGrid}>
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                  <AppCard {...apps.consultation} />
                </div>
                <div className={styles.latestInfoCard}>
                  <h3 className={styles.latestCardTitle}>
                    See how we help your multi-specialty hospital with our smart software solutions.
                  </h3>
                  <p className={styles.latestCardText}>
                    Click here to discover the full range of products we offer and find the perfect one to help you achieve your goals.
                  </p>
                  <Link href="/products" className={styles.exploreAllLink}>
                    Learn More
                  </Link>
                </div>
              </div>
            </>
          )}

          {activeSection !== 'Featured' && activeSection !== 'Multi-Speciality' && (
            <div className={styles.defaultSection}>
              <h2 className={styles.sectionTitle}>{activeSection}</h2>
              <p className={styles.defaultText}>Content for {activeSection} will be displayed here.</p>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Banner */}
      <div className={styles.bannerBottom}>
        <div className={styles.heroTitle}>
          Digitizing Healthcare:
          <br />
          From <span className={styles.blueText}>Manual Records</span> to{' '}
          <span className={styles.blueText}>Smart Care</span>
        </div>
        <Link href="/scheduleademo">
          <button className={styles.ctaButton}>Schedule a Demo</button>
        </Link>
      </div>
    </div>
  );
}