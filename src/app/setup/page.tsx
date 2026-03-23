"use client";

import { useFinanceStore } from '@/store/useFinanceStore';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SetupPage() {
  const { user, setUser } = useFinanceStore();
  const [nickname, setNickname] = useState('');
  const [initialBalance, setInitialBalance] = useState('');
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const balance = parseInt(initialBalance);
    if (isNaN(balance)) return alert('Saldo tidak valid! Harus angka.');

    try {
      const ref = doc(db, 'users', user.uid);
      await setDoc(ref, { nickname, initialBalance: balance, email: user.email });
      setUser({ ...user, nickname, initialBalance: balance });
      router.push('/'); 
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan data.');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-300 p-4 md:p-6 font-comic border-x-4 md:border-x-8 border-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#000_3px,transparent_3px)] [background-size:16px_16px] md:[background-size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="p-8 md:p-12 bg-white border-4 md:border-8 border-black shadow-[8px_8px_0_0_#000] md:shadow-[16px_16px_0_0_#000] max-w-sm md:max-w-xl w-full transform rotate-1 relative z-10 transition-transform hover:rotate-0">
        <h1 className="text-4xl md:text-6xl font-bangers uppercase mb-8 text-center bg-black text-white px-2 py-2 transform -rotate-2 inline-block shadow-[4px_4px_0_0_#ccc]">Setup Karakter</h1>
        <form onSubmit={handleSave} className="space-y-6 md:space-y-8">
          <div>
            <label className="block text-lg md:text-2xl font-bold mb-3 border-l-4 border-black pl-2">Nama Panggilan</label>
            <input 
              required
              value={nickname}
              onChange={e => setNickname(e.target.value)}
              className="w-full border-4 md:border-8 border-black p-3 md:p-4 text-xl md:text-2xl shadow-[4px_4px_0_0_#000] md:shadow-[6px_6px_0_0_#000] focus:outline-none focus:bg-cyan-100"
              placeholder="Jagoan Keuangan..."
            />
          </div>
          <div>
            <label className="block text-lg md:text-2xl font-bold mb-3 border-l-4 border-black pl-2">Saldo Awal</label>
            <input 
              required
              type="number"
              value={initialBalance}
              onChange={e => setInitialBalance(e.target.value)}
              className="w-full border-4 md:border-8 border-black p-3 md:p-4 text-xl md:text-2xl shadow-[4px_4px_0_0_#000] md:shadow-[6px_6px_0_0_#000] focus:outline-none focus:bg-rose-100"
              placeholder="Contoh: 15000000"
            />
          </div>
          <button type="submit" className="w-full py-4 md:py-5 text-3xl md:text-4xl font-bangers uppercase bg-cyan-400 border-4 md:border-8 border-black hover:bg-black hover:text-white transition-all shadow-[6px_6px_0_0_#000] md:shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-x-2 hover:translate-y-2 mt-4">
            Mulai Petualangan!
          </button>
        </form>
      </div>
    </div>
  );
}
