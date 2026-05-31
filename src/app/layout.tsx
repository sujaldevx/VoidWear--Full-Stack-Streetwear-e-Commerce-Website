import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from '@/hooks/useCart';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title:       { default: 'VOID WEAR — Streetwear Essentials', template: '%s | VOID WEAR' },
  description: 'Premium heavyweight streetwear. Minimal branding. Maximum presence.',
  keywords:    ['streetwear', 'hoodie', 'cargo pants', 'graphic tee', 'urban fashion'],
  openGraph: {
    type:        'website',
    siteName:    'VOID WEAR',
    title:       'VOID WEAR — Streetwear Essentials',
    description: 'Premium heavyweight streetwear. Minimal branding. Maximum presence.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'VOID WEAR' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'VOID WEAR',
    description: 'Premium heavyweight streetwear.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#181818',
                color:      '#f0ede8',
                border:     '1px solid #2a2a2a',
                borderRadius: '0',
                fontFamily: 'var(--font-sans)',
                fontSize:   '13px',
              },
              success: { iconTheme: { primary: '#c8a96e', secondary: '#0a0a0a' } },
              error:   { iconTheme: { primary: '#e05c5c', secondary: '#0a0a0a' } },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
