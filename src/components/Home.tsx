import React from 'react';
import { Search, BatteryCharging, ChevronRight, Lightbulb, Snowflake, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../types';

interface HomeProps {
  setScreen: (screen: Screen) => void;
}

export default function Home({ setScreen }: HomeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 overflow-y-auto pb-24"
    >
      {/* Header */}
      <header className="flex items-center bg-[#f6f6f8] dark:bg-[#101522] p-4 sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 justify-between">
        <div className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-2xl">menu</span>
        </div>
        <h1 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight flex-1 text-center">BatteryCare</h1>
        <div className="flex w-10 items-center justify-end">
          <button onClick={() => setScreen('profile')} className="flex items-center justify-center rounded-lg h-10 w-10 bg-transparent text-slate-900 dark:text-slate-100">
            <span className="material-symbols-outlined text-2xl">account_circle</span>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-6">
        <label className="flex flex-col w-full group">
          <div className="flex w-full items-stretch rounded-xl h-14 bg-slate-200/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 focus-within:border-[#1142d4] transition-colors">
            <div className="text-slate-500 dark:text-slate-400 flex items-center justify-center pl-4">
              <Search size={20} />
            </div>
            <input 
              className="flex w-full min-w-0 flex-1 border-none bg-transparent focus:ring-0 px-4 text-base font-normal placeholder:text-slate-500 dark:placeholder:text-slate-400" 
              placeholder="Search vehicle model (e.g. Toyota Camry)" 
            />
          </div>
        </label>
      </div>

      {/* Quick Action Hero */}
      <div className="px-4 pb-8">
        <div className="bg-[#1142d4] rounded-xl p-6 text-white shadow-xl shadow-[#1142d4]/20 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold">Stuck with a dead battery?</h2>
            <p className="text-[#1142d4]-100 opacity-90">Expert assistance arrives in 30 minutes or less.</p>
          </div>
          <button 
            onClick={() => setScreen('request')}
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-white text-[#1142d4] gap-3 px-6 text-lg font-bold shadow-lg active:scale-95 transition-transform"
          >
            <BatteryCharging size={24} />
            <span>Request Service Now</span>
          </button>
        </div>
      </div>

      {/* Promotions Section */}
      <div className="flex flex-col gap-4">
        <div className="px-4 flex justify-between items-end">
          <h3 className="text-lg font-bold tracking-tight">Active Promotions</h3>
          <button onClick={() => setScreen('catalog')} className="text-[#1142d4] text-sm font-semibold">View All</button>
        </div>
        <div className="flex overflow-x-auto pb-4 px-4 gap-4 scrollbar-hide">
          <div className="flex-none w-72 flex flex-col gap-3">
            <div className="w-full aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1142d4]/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1 rounded-full text-xs font-bold text-[#1142d4]">OFFER</div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFNJQJ7bhMb6wikPKBZIR1SA__ApRqYoO2T0h2yBZmnjjCWyBSQnC7Kv2ijs7yUx_4aPsnAhkma4O4SDyS8ttv_eSIFbYyCGRjjF5rJVpLEJbJ51xYuNrjA9DxZRX0TWVGzRlHDhYNXjE-9tt1ir2Vfrs_z6jogft2aRsOC5oKpeb2thNFg8pLvhSRmJhQOys-Dqifk60mNe6iGnuLzgbWTmunqYR6oMd4Ufw8Ttlkz-fVXiyg3FgsHbT3kJKXxvaquC3lXWL9AqWK" 
                alt="Battery" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold">20% off New Batteries</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Discount valid on all premium brands until Sunday.</p>
            </div>
          </div>
          <div className="flex-none w-72 flex flex-col gap-3">
            <div className="w-full aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1 rounded-full text-xs font-bold text-emerald-600">FREE</div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3doj72YfqPfd8SihXOPbUCRpiB341KBvaXPWIEYHNQSuwJxiESIHak7XE6KCq1C0hvvqeltht9LC6lh9MMGJPmeny6vmYTqZ5q-mexyAea7UyvC4FaZ-fdTm9XQTG5Nay7-kJPmC2PQZp_dDrwiW1gt7zTG5t8p-Y_zJW77OSIJVXWDy7OpNIO6TIcjKgWkJYKKoywUZfmeCZtNS4H1g6XVMhIfPJCZ35la2bvlDveWiV7ZXEbFXnFhXpalvQnhMz1kBjn9q6uIqA" 
                alt="Inspection" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-slate-900 dark:text-slate-100 text-base font-bold">Free Battery Inspection</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Professional health check at no cost this month.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="px-4 py-8 flex flex-col gap-4">
        <h3 className="text-lg font-bold tracking-tight">Battery Health Tips</h3>
        <div className="grid grid-cols-1 gap-4">
          <TipItem icon={<Lightbulb size={20} />} title="How to extend battery life" desc="Regular maintenance and terminal cleaning." />
          <TipItem icon={<Snowflake size={20} />} title="Winter Care Guide" desc="Protecting your battery from freezing temperatures." />
          <TipItem icon={<AlertTriangle size={20} />} title="Warning Signs" desc="When it's time to consider a replacement." />
        </div>
      </div>
    </motion.div>
  );
}

function TipItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
      <div className="flex-shrink-0 size-12 rounded-lg bg-[#1142d4]/10 flex items-center justify-center text-[#1142d4]">
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-bold text-sm">{title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
      <ChevronRight size={20} className="text-slate-400" />
    </div>
  );
}
