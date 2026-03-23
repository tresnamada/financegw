"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Wallet, LogOut, Zap, Menu, X } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Markas Utama', href: '/', icon: LayoutDashboard },
    { name: 'Misi (Nabung)', href: '/savings', icon: Wallet },
  ];

  const handleLogout = async () => {
    await signOut(auth);
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-[60] bg-yellow-400 p-3 border-4 border-black shadow-[4px_4px_0_0_#000] hover:bg-black hover:text-white transition-all focus:outline-none"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-[45] backdrop-blur-sm"
        />
      )}

      <aside className={`w-64 h-screen bg-white flex flex-col fixed left-0 top-0 z-50 shadow-[8px_0_0_0_#000] transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 border-b-8 border-black bg-yellow-400 text-black relative flex justify-center items-center h-40 shrink-0">
          <h2 className="text-3xl font-bangers tracking-widest uppercase text-center transform -rotate-3 z-10 drop-shadow-[2px_2px_0_#fff]">
            MYDUITGUWA<br/>
          </h2>
          <div className="absolute bottom-2 right-4 opacity-70 pointer-events-none">
            <Zap size={48} className="fill-white" />
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-6 overflow-y-auto bg-white">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 px-4 py-4 border-4 border-black text-xl font-bold font-comic transition-all uppercase ${
                  isActive 
                    ? 'bg-cyan-300 text-black translate-x-1 translate-y-1 shadow-[2px_2px_0_0_#000]' 
                    : 'bg-white text-black shadow-[6px_6px_0_0_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0_0_#000]'
                }`}
              >
                <Icon size={28} strokeWidth={3} className="shrink-0" />
                <span className="leading-tight">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t-8 border-black bg-rose-400 shrink-0">
          <button 
            onClick={handleLogout}
            className="w-full flex justify-center items-center gap-3 px-5 py-4 border-4 border-black bg-white text-black font-bangers text-2xl shadow-[6px_6px_0_0_#000] hover:bg-black hover:text-white transition-all uppercase hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#000]"
          >
            <LogOut size={28} strokeWidth={3} />
            Keluar
          </button>
        </div>
      </aside>
    </>
  );
}
