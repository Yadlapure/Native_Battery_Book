import React from 'react';
import { ArrowLeft, Car, Bike, Home, Bolt, BatteryCharging, BarChart2, MapPin, Navigation, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../types';

interface RequestServiceProps {
  setScreen: (screen: Screen) => void;
}

export default function RequestService({ setScreen }: RequestServiceProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative flex h-auto min-h-screen w-full flex-col bg-[#f6f6f8] dark:bg-[#101522] overflow-x-hidden"
    >
      {/* Top Navigation */}
      <header className="flex items-center bg-[#f6f6f8] dark:bg-[#101522] p-4 border-b border-slate-200 dark:border-slate-800 justify-between sticky top-0 z-10">
        <button onClick={() => setScreen('home')} className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors">
          <ArrowLeft size={24} className="text-slate-900 dark:text-slate-100" />
        </button>
        <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight flex-1 text-center pr-10">Request Service</h1>
      </header>

      <main className="max-w-2xl mx-auto w-full p-4 space-y-8 pb-24">
        {/* Service Type Selection */}
        <section>
          <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight mb-4">What do you need?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <ServiceTypeCard icon={<Bolt size={24} />} label="Jumpstart" active />
            <ServiceTypeCard icon={<BatteryCharging size={24} />} label="Replacement" />
            <ServiceTypeCard icon={<BarChart2 size={24} />} label="Testing" />
          </div>
        </section>

        {/* Vehicle Details */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Car size={20} className="text-[#1142d4]" />
            <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight">Vehicle Details</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup label="Make" placeholder="e.g. Toyota" />
              <InputGroup label="Model" placeholder="e.g. Camry" />
            </div>
            <InputGroup label="Year" placeholder="e.g. 2022" />
          </div>
        </section>

        {/* Location Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={20} className="text-[#1142d4]" />
            <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight">Service Location</h2>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <div className="h-40 w-full relative bg-slate-200 dark:bg-slate-800">
              <img 
                className="w-full h-full object-cover opacity-60" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3Ektj5C1TBc8Rja-zqJEh-wQOdyL6cL4A-jTpEY41nSKS8OHtdM46LG9rLS9EVPs5CqjU1zuFXt6OqBzOU_JWQG3bpv8Hn9dp-5XHdczZm_FPS_mzX5SojCC3Oa9BG97JtcOW2m9UlHq49PAIFPCipQPiLCNbkxWDBae5ckrox_cDM3ga1VsWwtEAoh-4rSfBupE9-SWVoSN-GtST_Nt0gJa8nEacYJeCTNUc3e5OORbR4TSyeArajvby5LXhBx9fKrraFwm4Y4ZK" 
                alt="Map"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 bg-[#1142d4] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#1142d4]/40 animate-pulse">
                  <MapPin size={24} />
                </div>
              </div>
            </div>
            <div className="p-4 space-y-4">
              <div className="relative">
                <input 
                  className="flex w-full pr-12 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-0 focus:ring-2 focus:ring-[#1142d4] border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-sm font-normal" 
                  placeholder="Enter current address..." 
                  defaultValue="123 Battery Way, Tech City, TC 94103"
                />
                <button className="absolute right-2 top-2 w-8 h-8 flex items-center justify-center text-[#1142d4] hover:bg-[#1142d4]/10 rounded-full transition-colors">
                  <Navigation size={18} />
                </button>
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#1142d4]/10 text-[#1142d4] font-semibold hover:bg-[#1142d4]/20 transition-colors">
                <MapPin size={20} />
                Use Current Location
              </button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <div className="pt-4 pb-12">
          <button 
            onClick={() => setScreen('track')}
            className="w-full py-4 rounded-xl bg-[#1142d4] text-white font-bold text-lg shadow-xl shadow-[#1142d4]/20 hover:brightness-110 active:scale-[0.98] transition-all"
          >
            Find Nearby Technician
          </button>
          <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-4">
            Technicians usually arrive within 15-30 minutes.
          </p>
        </div>
      </main>
    </motion.div>
  );
}

function ServiceTypeCard({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all group ${
      active 
        ? 'border-[#1142d4] bg-[#1142d4]/5 dark:bg-[#1142d4]/10' 
        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1142d4]'
    }`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-colors ${
        active ? 'bg-[#1142d4] text-white' : 'bg-slate-100 dark:bg-slate-800 group-hover:bg-[#1142d4] group-hover:text-white'
      }`}>
        {icon}
      </div>
      <span className="font-semibold text-sm">{label}</span>
      {active && (
        <div className="absolute top-2 right-2 text-[#1142d4]">
          <CheckCircle size={16} />
        </div>
      )}
    </div>
  );
}

function InputGroup({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="flex flex-col flex-1">
      <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal pb-2">{label}</p>
      <input 
        className="flex w-full min-w-0 flex-1 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-0 focus:ring-2 focus:ring-[#1142d4] border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal" 
        placeholder={placeholder} 
      />
    </div>
  );
}
