import { useState } from 'react';
import { useFinanceStore, TransactionType } from '@/store/useFinanceStore';
import { XCircle } from 'lucide-react';

export default function AddTransactionModal({ onClose }: { onClose: () => void }) {
  const { addTransaction } = useFinanceStore();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>('out');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await addTransaction({
      name,
      amount: Number(amount),
      category,
      type,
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
        
        <h2 className="text-5xl font-bangers mb-8 border-b-8 border-black pb-4 inline-block transform -rotate-2">Catat Aksimu!</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
           <div>
            <label className="block text-2xl font-bold mb-2">Nama Kegiatan</label>
            <input required value={name} onChange={e => setName(e.target.value)} className="w-full border-4 border-black p-4 text-xl focus:bg-yellow-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="Isi Amunisi..." />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-2">Nominal (Rp)</label>
            <input required type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full border-4 border-black p-4 text-xl focus:bg-cyan-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="50000" />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-2">Jenis Serangan</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input type="radio" className="peer sr-only" checked={type === 'in'} onChange={() => setType('in')} />
                <div className="p-4 text-center border-4 border-black font-bangers text-3xl peer-checked:bg-cyan-300 peer-checked:text-black peer-checked:shadow-[6px_6px_0_0_#000] transition-all bg-gray-100 text-gray-400">Pemasukan</div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" className="peer sr-only" checked={type === 'out'} onChange={() => setType('out')} />
                <div className="p-4 text-center border-4 border-black font-bangers text-3xl peer-checked:bg-rose-400 peer-checked:text-black peer-checked:shadow-[6px_6px_0_0_#000] transition-all bg-gray-100 text-gray-400">Pengeluaran</div>
              </label>
            </div>
          </div>
          <div>
             <label className="block text-2xl font-bold mb-2">Kategori Target</label>
             <input required value={category} onChange={e => setCategory(e.target.value)} className="w-full border-4 border-black p-4 text-xl focus:bg-pink-100 shadow-[4px_4px_0_0_#000] focus:outline-none" placeholder="Makanan / Gaji" />
          </div>
          
          <button disabled={loading} type="submit" className="w-full py-5 mt-8 bg-yellow-400 text-black border-8 border-black text-4xl font-bangers uppercase hover:bg-black hover:text-white transition-all shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-y-2 hover:translate-x-2">
            {loading ? 'MENYIMPAN...' : 'Simpan Data!'}
          </button>
        </form>
      </div>
    </div>
  )
}
