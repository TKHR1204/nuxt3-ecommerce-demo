import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MSWProvider } from '@/components/MSWProvider';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EC Demo',
  description: 'Next.js + TypeScript + Zustand + MSW で構築した EC サイトデモ',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <MSWProvider>
          <Header />
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </MSWProvider>
      </body>
    </html>
  );
}
