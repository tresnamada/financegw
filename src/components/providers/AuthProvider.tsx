"use client";

import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useFinanceStore } from '@/store/useFinanceStore';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, fetchTransactions, fetchGoals } = useFinanceStore();
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (userDoc) => {
      if (userDoc) {
        try {
          const ref = doc(db, 'users', userDoc.uid);
          const snap = await getDoc(ref);
          
          if (snap.exists()) {
            const data = snap.data();
            setUser({ uid: userDoc.uid, email: userDoc.email!, nickname: data.nickname, initialBalance: data.initialBalance });
            await Promise.all([
              fetchTransactions(userDoc.uid),
              fetchGoals(userDoc.uid)
            ]);
            
            if (pathname === '/login' || pathname === '/setup') {
              router.push('/');
            }
          } else {
            setUser({ uid: userDoc.uid, email: userDoc.email!, nickname: '', initialBalance: 0 });
            if (pathname !== '/setup') router.push('/setup');
          }
        } catch (error: any) {
          console.error("🚨 Firestore Error:", error);
          if (error.message?.includes('not found')) {
            setErrorMsg("Database Firestore di Firebase Console Anda BELUM DIBUAT secara nyata! Harap buka tab Cloud Firestore di Firebase Console dan klik 'Create Database'.");
          } else if (error.code === 'permission-denied') {
             setErrorMsg("Akses ditolak (Permission Denied). UBAH TAB RULES FIRESTORE sesuai instruksi di chat.");
          } else {
            setErrorMsg("Terjadi Error Database: " + error.message);
          }
          await signOut(auth); 
        }
      } else {
        setUser(null);
        if (pathname !== '/login') router.push('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [pathname, router, setUser, fetchTransactions, fetchGoals]);

  if (errorMsg) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-rose-200 border-8 border-black p-8 text-center font-comic">
        <div className="absolute inset-0 bg-[radial-gradient(circle,#000_2px,transparent_2px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
        <div className="relative z-10 bg-white p-10 border-8 border-black shadow-[16px_16px_0_0_#000] rotate-1 max-w-2xl">
          <h1 className="text-6xl font-bangers text-rose-600 mb-6 border-b-8 border-black pb-2">CRITICAL ERROR!</h1>
          <p className="text-2xl font-bold mb-8 leading-relaxed">{errorMsg}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-8 py-4 bg-yellow-400 text-black font-bangers text-3xl border-8 border-black shadow-[8px_8px_0_0_#000] hover:bg-black hover:text-white hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all uppercase"
          >
            Muat Ulang Halaman
          </button>
        </div>
      </div>
    );
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-300 border-8 border-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#000_2px,transparent_2px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
      <div className="bg-white p-10 border-8 border-black shadow-[16px_16px_0_0_#000] animate-bounce -rotate-3 relative z-10">
        <h1 className="font-bangers text-6xl uppercase tracking-wider bg-black text-white px-4 py-2 drop-shadow-[4px_4px_0_#000]">
          MEMUAT DATA SISTEM...
        </h1>
      </div>
    </div>
  );

  return <>{children}</>;
}
