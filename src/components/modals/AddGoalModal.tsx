import { useState } from 'react';
import { useFinanceStore } from '@/store/useFinanceStore';
import { XCircle } from 'lucide-react';

export default function AddGoalModal({ onClose }: { onClose: () => void }) {
  const { addGoal } = useFinanceStore();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await addGoal({
      name,
      target: Number(target),
      current: 0,
      date: new Date().toISOString()
    });
    setLoading(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 font-comic bg-black/60 backdrop-blur-sm">
      <div className="bg-white border-8 border-black p-10 w-full max-w-lg shadow-[16px_16px_0_0_#000] relative transform rotate-1">
        <button onClick={onClose} disabled={loading} className="absolute -top-6 -right-6 bg-rose-400 text-black border-4 border-black rounded-full p-2 hover:scale-110 transition-transform shadow-[4px_4px_0_0_#000]">
          <XCircle size={40} />
        </button>
        
        <h2 className="text-5xl font-bangers mb-8 border-b-8 border-black pb-4 inline-block transform -rotate-2">Buat Misi Baru!</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
           <div>
            <label className="block text-2xl font-bold mb-2">Item Impian / Misi</label>
            <input required value={name} onChange={e => setName(e.target.value)} className="w-full border-4 border-black p-4 text-xl focus:bg-yellow-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="Beli Gadget Legend..." />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-2">Berapa Kuota Dibutuhkan? (Rp)</label>
            <input required type="number" value={target} onChange={e => setTarget(e.target.value)} className="w-full border-4 border-black p-4 text-xl focus:bg-cyan-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="15000000" />
          </div>
          
          <button disabled={loading} type="submit" className="w-full py-5 mt-8 bg-cyan-400 text-black border-8 border-black text-4xl font-bangers uppercase hover:bg-black hover:text-white transition-all shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-y-2 hover:translate-x-2">
            {loading ? 'MENYUSUN...' : 'Mulai Tuntaskan!'}
          </button>
        </form>
      </div>
    </div>
  )
}
