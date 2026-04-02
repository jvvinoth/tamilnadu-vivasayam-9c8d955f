import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tamilnadu Vivasayam - Premium Agricultural Products & Rice Export',
  description: 'Your trusted partner for import-export of premium rice and agricultural products, serving farmers and businesses across Tamil Nadu. Quality seeds, paddy, and rice varieties from Chennai, Kumbakonam, Thanjavur, and Madurai.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
