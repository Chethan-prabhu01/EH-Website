// app/layout.tsx
'use client';

import './globals.scss';
import { Inter } from 'next/font/google';
import { usePathname } from 'next/navigation';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Hide footer on products page
  const showFooter = !pathname.startsWith('/products') && !pathname.startsWith('/resources') && !pathname.startsWith('/services') && !pathname.startsWith('/who-we-are') && !pathname.startsWith('/specialities') && !pathname.startsWith('/contact');

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        {showFooter && <Footer />}
      </body>
    </html>
  );
}
