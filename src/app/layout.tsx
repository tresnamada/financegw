"use client";

import { Bangers, Comic_Neue } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import AuthProvider from '@/components/providers/AuthProvider';
import { usePathname } from 'next/navigation';

const bangers = Bangers({ subsets: ['latin'], weight: '400', variable: '--font-bangers' });
const comicNeue = Comic_Neue({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-comic' });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/setup';

  return (
    <html lang="id" className={`${bangers.variable} ${comicNeue.variable}`}>
       <title>MyDuitGuwa</title>
      <body className="flex min-h-screen text-black bg-white overflow-x-hidden">
        <AuthProvider>
          {!isAuthPage && <Sidebar />}
          <main className={`flex-1 min-h-screen transition-all ${!isAuthPage ? 'md:ml-64 p-4 md:p-8 border-l-0 md:border-l-8 border-black pt-20 md:pt-8' : ''}`}>
             {!isAuthPage && <div className="fixed inset-0 bg-[radial-gradient(circle,#000_3px,transparent_3px)] [background-size:24px_24px] opacity-5 pointer-events-none z-0"></div>}
            <div className="relative z-10 w-full">
              {children}
            </div>
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
