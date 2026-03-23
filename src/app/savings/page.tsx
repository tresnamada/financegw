"use client";

import { PlusCircle, Target, Award, Zap, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import AddGoalModal from '@/components/modals/AddGoalModal';
import ChargeGoalModal from '@/components/modals/ChargeGoalModal';

export default function SavingsPage() {
  const { goals, deleteGoal } = useFinanceStore();
  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [chargingGoal, setChargingGoal] = useState<{id: string, name: string} | null>(null);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;


  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Gugurkan pencapaian "${name}"? Data target akan dihapus abadi.`)) {
      await deleteGoal(id);
    }
  };

  return (
    <div className="space-y-8 md:space-y-10 font-comic max-w-5xl mx-auto pb-12">
      <div className="p-6 md:p-8 bg-white border-4 md:border-8 border-black shadow-[6px_6px_0_0_#000] md:shadow-[8px_8px_0_0_#000] flex flex-col md:flex-row justify-between items-start md:items-center transform md:rotate-1 relative gap-6">
        <div className="absolute top-2 left-2 bg-black text-white px-2 py-1 font-bangers text-lg md:text-xl transform -rotate-12 border-2 border-white shadow-[2px_2px_0_0_#000]">MISI</div>
        <div className="pl-4 md:pl-6 pt-4">
          <h1 className="text-4xl md:text-5xl font-bangers uppercase tracking-widest leading-none">Pencapaian</h1>
          <p className="text-lg md:text-xl font-bold mt-2 ml-1">Kumpulkan resource untuk menyelesaikan misi!</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="w-full md:w-auto px-6 py-4 bg-black text-white border-4 border-black shadow-[-4px_4px_0_0_#fff,-4px_4px_0_4px_#000] flex justify-center items-center gap-3 text-2xl md:text-3xl font-bangers uppercase hover:bg-white hover:text-black hover:shadow-[4px_4px_0_0_#000] transition-all group"
        >
          <PlusCircle size={28} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          <span className="mt-1">Buat Target</span>
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="p-10 md:p-20 bg-white border-4 md:border-8 border-black border-dashed flex flex-col items-center text-center shadow-[6px_6px_0_0_#000] transform -rotate-1">
          <Target size={80} className="mb-6 opacity-30" strokeWidth={3} />
          <h2 className="text-3xl md:text-5xl font-bangers text-gray-400 uppercase">Belum Ada Misi Rahasia!</h2>
          <p className="text-xl font-bold text-gray-500 mt-4">Tekan tombol "Buat Target" untuk memulai misimu hari ini.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {goals.map((goal, index) => {
            const progress = Math.min((goal.current / goal.target) * 100, 100);
            const isCompleted = progress >= 100;
            return (
              <div key={goal.id} className={`p-8 bg-white border-4 border-black shadow-[8px_8px_0_0_#000] relative transition-transform hover:-translate-y-2 flex flex-col ${isCompleted ? 'bg-cyan-100 shadow-[8px_8px_0_0_#06b6d4]' : ''}`}>
                {isCompleted && (
                  <div className="absolute -top-6 -right-6 p-4 bg-yellow-300 border-4 border-black shadow-[4px_4px_0_0_#000] transform rotate-12 z-20 animate-pulse">
                    <Award size={48} className="text-black" strokeWidth={3} />
                  </div>
                )}

                <button 
                  onClick={() => handleDelete(goal.id, goal.name)}
                  className="absolute -top-4 -left-4 p-2 bg-white text-rose-500 hover:bg-rose-500 hover:text-white border-4 border-black shadow-[4px_4px_0_0_#000] transform -rotate-6 z-20 transition-all font-bold" title="Hapus Misi">
                  <Trash2 size={24} />
                </button>
                
                <div className="border-b-4 border-black pb-4 mb-6 relative mt-4">
                  <div className="absolute -left-10 top-0 bg-black text-white font-bangers text-2xl h-10 w-10 flex items-center justify-center border-4 border-white shadow-[2px_2px_0_0_#000] transform -rotate-12">#{index + 1}</div>
                  <h3 className="text-3xl md:text-4xl font-bangers uppercase leading-tight ml-6">{goal.name}</h3>
                </div>
                
                <div className="space-y-6 flex-1 text-xl md:text-2xl font-bold mb-8 relative z-10 text-black">
                  <div className="flex justify-between items-center bg-white border-4 border-black p-3 shadow-[4px_4px_0_0_#000] transform -rotate-1">
                    <span>Terkumpul</span>
                    <span className="font-bangers tracking-wider text-blue-600">Rp {goal.current.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center bg-black text-white border-4 border-black p-3 shadow-[4px_4px_0_0_#000] transform rotate-1">
                    <span>Target</span>
                    <span className="font-bangers tracking-wider text-rose-300">Rp {goal.target.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="h-10 w-full border-4 border-black bg-white relative mt-8 overflow-hidden shadow-[4px_4px_0_0_#000]">
                    <div 
                      className={`h-full flex items-center border-r-4 border-black transition-all duration-1000 ${isCompleted ? 'bg-cyan-400' : 'bg-black'}`}
                      style={{ width: `${progress}%` }}
                    >
                    </div>
                  </div>
                  <div className="text-right text-3xl font-bangers uppercase mt-2 transform rotate-2">{progress.toFixed(0)}% <span className="text-xl font-bold">selesai!</span></div>
                </div>

                <div className="flex gap-4 relative z-10 w-full">
                  {!isCompleted ? (
                    <button onClick={() => setChargingGoal({ id: goal.id, name: goal.name })} className="flex-1 py-4 bg-yellow-400 flex justify-center items-center gap-2 border-4 border-black font-bangers text-3xl uppercase shadow-[6px_6px_0_0_#000] hover:bg-black hover:text-white transition-all transform active:translate-y-1 active:shadow-[2px_2px_0_0_#000]">
                      <Zap size={28} /> ISI DAYA
                    </button>
                  ) : (
                    <button disabled className="flex-1 py-4 bg-white border-4 border-black font-bangers text-3xl uppercase shadow-[4px_4px_0_0_#000] opacity-80 decoration-dashed">
                      ✨ TARGET TERCAPAI ✨
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {isModalOpen && <AddGoalModal onClose={() => setModalOpen(false)} />}
      {chargingGoal && <ChargeGoalModal goalId={chargingGoal.id} goalName={chargingGoal.name} onClose={() => setChargingGoal(null)} />}
    </div>
  );
}
