import { useState } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import { XCircle, Zap } from 'lucide-react';

interface ChargeGoalModalProps {
  goalId: string;
  goalName: string;
  onClose: () => void;
}

export default function ChargeGoalModal({ goalId, goalName, onClose }: ChargeGoalModalProps) {
  const { updateGoalAmount } = useFinanceStore();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) return alert("Nominal tidak valid!");
    
    setLoading(true);
    await updateGoalAmount(goalId, numAmount);
    setLoading(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 font-comic bg-black/60 backdrop-blur-sm">
      <div className="bg-white border-8 border-black p-8 w-full max-w-md shadow-[16px_16px_0_0_#000] relative transform -rotate-1">
        <button onClick={onClose} disabled={loading} className="absolute -top-6 -right-6 bg-rose-400 text-black border-4 border-black rounded-full p-2 hover:scale-110 transition-transform shadow-[4px_4px_0_0_#000]">
          <XCircle size={40} />
        </button>
        
        <div className="flex items-center gap-3 mb-6 border-b-4 border-black pb-4">
          <div className="bg-yellow-400 p-2 border-4 border-black inline-flex">
            <Zap size={32} />
          </div>
          <h2 className="text-4xl font-bangers tracking-wide mt-1 uppercase">Isi Daya Misi</h2>
        </div>
        
        <p className="text-2xl font-bold bg-black text-white px-4 py-2 inline-block mb-8 transform rotate-2">{goalName}</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-2xl font-bold mb-2">Tambahan Amunisi (Rp)</label>
            <input required type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full border-4 border-black p-4 text-2xl focus:bg-cyan-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="Masukkan Nominal..." />
          </div>
          
          <button disabled={loading} type="submit" className="w-full py-5 mt-4 bg-yellow-400 text-black border-8 border-black text-4xl font-bangers uppercase hover:bg-black hover:text-white transition-all shadow-[6px_6px_0_0_#000] hover:shadow-none hover:translate-y-2 hover:translate-x-2">
            {loading ? 'MENGISI...' : 'Tembakkan!'}
          </button>
        </form>
      </div>
    </div>
  )
}
