"use client";

import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function LoginPage() {
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (e) {
      console.error(e);
      alert('Gagal Login! Periksa perizinan Google Auth.');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-300 p-4 md:p-6 font-comic border-x-4 md:border-x-8 border-black overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#000_3px,transparent_3px)] [background-size:16px_16px] md:[background-size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="p-8 md:p-16 bg-white border-4 md:border-8 border-black shadow-[8px_8px_0_0_#000] md:shadow-[16px_16px_0_0_#000] text-center max-w-sm md:max-w-xl w-full transform -rotate-2 relative z-10 transition-transform hover:rotate-0">
        <h1 className="text-5xl md:text-6xl font-bangers uppercase mb-6 drop-shadow-[4px_4px_0_#000] text-yellow-400 leading-tight">MYDUITGUWA</h1>
        <p className="text-xl md:text-3xl font-bold mb-8 md:mb-12">Pintu Masuk Markas Rahasia</p>
        <button 
          onClick={handleLogin}
          className="w-full py-4 md:py-5 text-2xl md:text-4xl font-bangers uppercase bg-white border-4 md:border-8 border-black hover:bg-black hover:text-white transition-all shadow-[6px_6px_0_0_#000] md:shadow-[8px_8px_0_0_#000] hover:shadow-none hover:translate-x-2 hover:translate-y-2"
        >
          Masuk <span className="hidden md:inline">dengan</span> Google!
        </button>
      </div>
    </div>
  );
}
