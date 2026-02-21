import type { Metadata } from 'next';
import './globals.css';
import { InsforgeProvider } from '@/providers/InsforgeProvider';
import { Header } from '@/components/landing/Header';

export const metadata: Metadata = {
  title: 'CyberShield AI | Neural Threat Defense',
  description: 'India\'s most advanced AI-powered scam detection and incident recovery platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-darkBg text-white">
        <InsforgeProvider>
          {children}
        </InsforgeProvider>
      </body>
    </html>
  );
}
