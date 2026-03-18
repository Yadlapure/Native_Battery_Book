import React from 'react';
import { ArrowLeft, Search, SlidersHorizontal, ShoppingCart, Info, Battery } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen, Battery as BatteryType } from '../types';
import { BATTERIES } from '../constants';

interface CatalogProps {
  setScreen: (screen: Screen) => void;
}

export default function Catalog({ setScreen }: CatalogProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative flex min-h-screen flex-col max-w-md mx-auto bg-[#f6f6f8] dark:bg-[#101522] overflow-x-hidden"
    >
      <header className="sticky top-0 z-10 flex flex-col bg-[#f6f6f8]/80 dark:bg-[#101522]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setScreen('home')} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h2 className="text-lg font-bold leading-tight tracking-tight">Compatible Batteries</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">For your 2022 Tesla Model 3</p>
            </div>
          </div>
          <div className="flex items-center">
            <button className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <Search size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">3 MATCHES FOUND</p>
            <button className="flex items-center gap-1 text-[#1142d4] text-sm font-medium">
              <SlidersHorizontal size={16} />
              Filter
            </button>
          </div>

          {BATTERIES.map((battery) => (
            <BatteryCard key={battery.id} battery={battery} />
          ))}

          <div className="mt-4 p-4 rounded-lg bg-[#1142d4]/5 border border-[#1142d4]/20">
            <div className="flex gap-3">
              <Info size={20} className="text-[#1142d4] shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Need help choosing?</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Our experts can recommend the perfect battery for your driving habits.</p>
                <button onClick={() => setScreen('chat')} className="mt-2 text-[#1142d4] text-xs font-bold uppercase tracking-wider">Chat with expert</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
}

const BatteryCard: React.FC<{ battery: BatteryType }> = ({ battery }) => {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-200 dark:border-slate-800">
      <div className="flex gap-4">
        <div className="flex flex-[2_2_0px] flex-col gap-3">
          <div className="flex flex-col gap-1">
            {battery.tag && (
              <span className="w-fit bg-[#1142d4]/10 text-[#1142d4] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                {battery.tag}
              </span>
            )}
            <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold">{battery.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-[#1142d4] text-lg font-bold">{battery.price}</span>
              <span className="text-slate-400 dark:text-slate-500 text-sm">• {battery.warranty}</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-1">{battery.description}</p>
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1142d4] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#1142d4]/20 hover:bg-[#1142d4]/90 transition-all">
            <ShoppingCart size={16} />
            Buy & Install
          </button>
        </div>
        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-lg flex-shrink-0 overflow-hidden border border-slate-200 dark:border-slate-700">
          <img 
            src={battery.image} 
            alt={battery.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}
