import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'SENTINEL — Protect Kids. Stand Against Exploitation.',
    template: '%s | SENTINEL',
  },
  description:
    'Premium streetwear for those who stand against child exploitation. Awareness. Action. Protection. 10% of every purchase donated to child protection organizations.',
  keywords: ['sentinel', 'child protection', 'streetwear', 'advocacy', 'awareness', 'premium merch'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'SENTINEL Brand',
    title: 'SENTINEL — Protect Kids. Stand Against Exploitation.',
    description: 'Premium streetwear for those who stand against child exploitation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SENTINEL Brand',
    description: 'Premium streetwear for those who stand against child exploitation.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-brand-black">
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
