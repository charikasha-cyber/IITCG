import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'IITCG - AI-Driven Platforms for Travel, BFSI & Digital Commerce',
  description: 'We design and build scalable digital systems, AI-driven platforms, and enterprise applications for Travel, BFSI, and Digital Commerce companies.',
  keywords: 'AI consulting, travel technology solutions, BFSI solutions, digital commerce, digital transformation consulting, DevOps consulting',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
