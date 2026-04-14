import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'IITCG - International IT Consulting Group | AI-First Digital Transformation',
  description: 'Expert technology professionals delivering AI-first digital transformation, enterprise platforms, and scalable systems. AI consulting, DevOps, cloud, and travel technology solutions.',
  keywords: 'AI consulting company, digital transformation consulting, DevOps consulting, travel technology solutions, education technology solutions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
