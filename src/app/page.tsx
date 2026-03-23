"use client";

import { useFinanceStore } from '@/store/useFinanceStore';
import { PlusCircle, TrendingUp, TrendingDown, DollarSign, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import AddTransactionModal from '@/components/modals/AddTransactionModal';

export default function DashboardPage() {
  const { user, transactions, deleteTransaction } = useFinanceStore();
  const [isModalOpen, setModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted || !user) return null;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthlyTxs = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const allTotalIn = transactions.filter(t => t.type === 'in').reduce((acc, t) => acc + t.amount, 0);
  const allTotalOut = transactions.filter(t => t.type === 'out').reduce((acc, t) => acc + t.amount, 0);
  const currentBalance = (user.initialBalance || 0) + allTotalIn - allTotalOut;

  const monthlyIn = monthlyTxs.filter(t => t.type === 'in').reduce((acc, t) => acc + t.amount, 0);
  const monthlyOut = monthlyTxs.filter(t => t.type === 'out').reduce((acc, t) => acc + t.amount, 0);

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Hapus aktivitas "${name}" dari catatan?`)) {
      await deleteTransaction(id);
    }
  };

  return (
    <div className="space-y-10 font-comic max-w-6xl mx-auto pb-10">
      
      <div className="p-6 md:p-8 bg-cyan-300 border-8 border-black shadow-[8px_8px_0_0_#000] flex flex-col md:flex-row justify-between items-start md:items-center transform md:-rotate-1 relative z-10 hover:rotate-0 transition-transform gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-bangers uppercase tracking-widest bg-white border-4 border-black text-black inline-block px-4 py-2 shadow-[4px_4px_0_0_#000] -rotate-1 md:-rotate-2">Markas Utama</h1>
          <br/>
          <p className="text-xl md:text-2xl font-bold mt-4 md:mt-6 ml-2 bg-black text-white px-3 py-1 inline-block transform rotate-1 border-2 border-white border-dashed">Halo, Hero {user.nickname}! Ini petamu bulan ini. 💥</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="w-full md:w-auto px-6 py-4 bg-yellow-400 border-8 border-black shadow-[6px_6px_0_0_#000] flex justify-center items-center gap-3 text-2xl md:text-3xl font-bangers uppercase hover:bg-black hover:text-white transition-all transform md:hover:-translate-y-2 active:shadow-none active:translate-y-2"
        >
          <PlusCircle size={32} strokeWidth={3} />
          Catat Transaksi
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 md:p-8 bg-white border-8 border-black shadow-[8px_8px_0_0_#000] transform md:rotate-1 hover:-translate-y-2 transition-transform relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-black text-white font-bangers px-3 py-1 text-lg md:text-xl border-b-4 border-l-4 border-black">SELURUH WAKTU</div>
          <div className="flex items-center gap-3 mb-6 bg-yellow-400 text-black border-4 border-black inline-flex p-2 shadow-[4px_4px_0_0_#000] transform -rotate-1">
            <DollarSign size={28} strokeWidth={3} />
            <span className="text-2xl md:text-3xl font-bangers mt-1 px-2">Saldo Terkini</span>
          </div>
          <div className="text-4xl md:text-5xl font-black text-emerald-600 drop-shadow-[2px_2px_0_#000] break-words">Rp {currentBalance.toLocaleString('id-ID')}</div>
        </div>

        <div className="p-6 md:p-8 bg-white border-8 border-black shadow-[8px_8px_0_0_#000] transform md:-rotate-1 hover:-translate-y-2 transition-transform relative">
          <div className="absolute top-0 right-0 bg-black text-white font-bangers px-3 py-1 text-lg md:text-xl border-b-4 border-l-4 border-black">BULAN INI</div>
          <div className="flex items-center gap-3 mb-6 bg-cyan-300 border-4 border-black inline-flex p-2 shadow-[4px_4px_0_0_#000] transform rotate-1">
            <TrendingUp size={28} strokeWidth={3} />
            <span className="text-2xl md:text-3xl font-bangers mt-1 px-2">Loot Masuk</span>
          </div>
          <div className="text-3xl md:text-4xl font-black drop-shadow-[2px_2px_0_#000] text-blue-600 break-words">Rp {monthlyIn.toLocaleString('id-ID')}</div>
        </div>

        <div className="p-6 md:p-8 bg-black text-white border-8 border-black shadow-[8px_8px_0_0_#000] transform md:rotate-2 hover:-translate-y-2 transition-transform relative">
           <div className="absolute top-0 right-0 bg-rose-400 text-black font-bangers px-3 py-1 text-lg md:text-xl border-b-4 border-l-4 border-black">BULAN INI</div>
          <div className="flex items-center gap-3 mb-6 bg-rose-400 text-black border-4 border-white inline-flex p-2 border-dashed transform -rotate-1">
            <TrendingDown size={28} strokeWidth={3} />
            <span className="text-2xl md:text-3xl font-bangers mt-1 px-2">Keluar</span>
          </div>
          <div className="text-3xl md:text-4xl font-black text-white break-words">Rp {monthlyOut.toLocaleString('id-ID')}</div>
        </div>
      </div>
      
      <div className="p-6 md:p-8 bg-white border-8 border-black shadow-[8px_8px_0_0_#000] mt-16 relative">
        <div className="absolute top-[-20px] left-[-10px] md:top-[-30px] md:left-[-20px] bg-rose-400 text-black font-bangers text-2xl md:text-4xl px-4 md:px-8 py-2 md:py-3 border-4 md:border-8 border-black transform -rotate-3 shadow-[4px_4px_0_0_#000] md:shadow-[8px_8px_0_0_#000] z-10 w-max">
          LOG AKTIVITAS
        </div>
        
        <div className="space-y-4 md:space-y-6 mt-12 md:mt-16">
          {transactions.length === 0 ? (
            <div className="p-6 md:p-10 text-center text-xl md:text-3xl font-bangers uppercase border-4 border-black border-dashed bg-gray-100 transform rotate-1 shadow-inner">
              Kosong! Catat transaksi pertamamu!
            </div>
          ) : (
            transactions.slice(0, 10).map(t => (
              <div key={t.id} className="flex flex-col md:flex-row md:justify-between items-start md:items-center p-4 md:p-6 border-4 border-black bg-white hover:bg-black hover:text-white transition-colors group shadow-[4px_4px_0_0_#000] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000] gap-4">
                <div className="w-full md:w-auto">
                  <div className="text-xl md:text-3xl font-bold uppercase tracking-wider">{t.name}</div>
                  <div className="text-sm md:text-xl font-bold opacity-70 border-b-2 md:border-b-4 border-current inline-block pb-1 mt-1">{t.category} • {new Date(t.date).toLocaleDateString('id-ID')}</div>
                </div>
                <div className="flex flex-col items-end md:items-center md:flex-row gap-3 w-full md:w-auto">
                  <div className={`w-full md:w-auto text-center md:text-right text-2xl md:text-3xl font-bangers tracking-wider px-4 py-2 border-4 border-black ${t.type === 'in' ? 'bg-cyan-100 text-black group-hover:bg-cyan-300' : 'bg-rose-100 text-black group-hover:bg-rose-400'} shadow-[4px_4px_0_0_#000] md:transform md:rotate-1`}>
                    {t.type === 'in' ? '+' : '-'} Rp {t.amount.toLocaleString('id-ID')}
                  </div>
                  <button 
                    onClick={() => handleDelete(t.id, t.name)} 
                    className="p-3 border-4 border-black bg-white text-black hover:bg-rose-500 hover:text-white shadow-[4px_4px_0_0_#000] transition-colors self-end md:-mt-8 md:-mr-4 md:absolute" 
                    title="Hapus"
                  >
                    <Trash2 size={24} strokeWidth={3} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {isModalOpen && <AddTransactionModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
