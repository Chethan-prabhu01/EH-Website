'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const pathname = usePathname();
  const [showBanner, setShowBanner] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<HTMLElement[]>([]);
  const [currentResultIndex, setCurrentResultIndex] = useState(0);

  // Adaptive links
const navLinks =
  pathname.startsWith('/products')
    ? [
        { href: '/products', label: 'Products' },
        { href: '/solutions', label: 'Solutions' },
        { href: '/resources', label: 'Resources' },
        { href: '/who-we-are', label: 'Who We Are' }
      ]
    : [
        { href: '/products', label: 'Products' },
        { href: '/services', label: 'Services' },
        { href: '/specialities', label: 'Specialities' },
        { href: '/resources', label: 'Resources' },
        { href: '/who-we-are', label: 'Who We Are' },
        { href: '/contact', label: 'Contact' }
      ];

  const handleCloseBanner = () => {
    setShowBanner(false);
  };

  const handleSearchToggle = () => {
    setShowSearch(!showSearch);
    setSearchQuery('');
    clearHighlights();
    setSearchResults([]);
  };

  const clearHighlights = () => {
    const highlights = document.querySelectorAll('.search-highlight');
    highlights.forEach((highlight) => {
      const parent = highlight.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(highlight.textContent || ''), highlight);
        parent.normalize();
      }
    });
  };

  const highlightText = (node: Node, searchTerm: string): HTMLElement[] => {
    const matches: HTMLElement[] = [];
    const regex = new RegExp(`(${searchTerm})`, 'gi');

    const walk = (node: Node) => {
      if (node.nodeType === 3) {
        const text = node.textContent || '';
        if (regex.test(text)) {
          const span = document.createElement('span');
          span.innerHTML = text.replace(regex, '<mark class="search-highlight">$1</mark>');
          const parent = node.parentNode;
          if (parent) {
            parent.replaceChild(span, node);
            span.querySelectorAll('mark.search-highlight').forEach((mark) => matches.push(mark as HTMLElement));
          }
        }
      } else if (node.nodeType === 1 && node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
        Array.from(node.childNodes).forEach(walk);
      }
    };

    walk(node);
    return matches;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      clearHighlights();
      const mainContent = document.querySelector('main');
      if (mainContent) {
        const matches = highlightText(mainContent, searchQuery.trim());
        setSearchResults(matches);
        setCurrentResultIndex(0);

        if (matches.length > 0) {
          matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
          matches[0].style.backgroundColor = '#ff7a00';
        }
      }
    }
  };

  const navigateToResult = (direction: 'next' | 'prev') => {
    if (searchResults.length === 0) return;

    searchResults[currentResultIndex].style.backgroundColor = '#ffeb3b';
    let newIndex = currentResultIndex;
    if (direction === 'next') {
      newIndex = (currentResultIndex + 1) % searchResults.length;
    } else {
      newIndex = currentResultIndex === 0 ? searchResults.length - 1 : currentResultIndex - 1;
    }
    setCurrentResultIndex(newIndex);
    searchResults[newIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchResults[newIndex].style.backgroundColor = '#ff7a00';
  };

  return (
    <>
      {showBanner && (
        <div className={styles.banner}>
          <p>
            Free webinar: Digitize your Healthcare Infrastructure with Eterna Health.{' '}
            <Link href="/registernow">REGISTER NOW</Link>
          </p>
          <button className={styles.closeBtn} onClick={handleCloseBanner}>
            ✕
          </button>
        </div>
      )}

      <nav className={styles.navbar}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <img src="/logo.png" alt="Eterna Health Logo" width="149" height="67" />
          </Link>

          <ul className={styles.navLinks}>
            {navLinks.map(link => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className={styles.navActions}>
            {pathname !== '/products' && (
          <button className={styles.searchBtn} onClick={handleSearchToggle}></button>
          )}
          <Link href="/scheduleademo">
          <button className={styles.ctaButton}>Schedule a Demo</button>
        </Link>
          </div>
        </div>
        {showSearch && (
          <div className={styles.searchOverlay}>
            <div className={styles.searchContainer}>
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                  type="text"
                  placeholder="Search in current page..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                  autoFocus
                />
                <button type="submit" className={styles.searchSubmitBtn}>
                  Find
                </button>
                <button
                  type="button"
                  className={styles.searchCloseBtn}
                  onClick={handleSearchToggle}
                >
                  ✕
                </button>
              </form>
              {searchResults.length > 0 && (
                <div className={styles.searchInfo}>
                  <p>
                    Found {searchResults.length} match{searchResults.length !== 1 ? 'es' : ''}{' '}
                    ({currentResultIndex + 1} of {searchResults.length})
                  </p>
                  <div className={styles.navigationBtns}>
                    <button
                      onClick={() => navigateToResult('prev')}
                      className={styles.navBtn}
                      disabled={searchResults.length === 0}
                    >
                      ↑ Previous
                    </button>
                    <button
                      onClick={() => navigateToResult('next')}
                      className={styles.navBtn}
                      disabled={searchResults.length === 0}
                    >
                      ↓ Next
                    </button>
                  </div>
                </div>
              )}
              {searchQuery.trim() && searchResults.length === 0 && (
                <div className={styles.noResults}>
                  No matches found for "{searchQuery}" on this page
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
