import { ArrowLeft, Search, Plus, Minus, MapPin, Phone, MessageSquare, Star, Car } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../types';

interface TrackProps {
  setScreen: (screen: Screen) => void;
}

export default function Track({ setScreen }: TrackProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative flex h-screen w-full flex-col overflow-hidden bg-[#f6f6f8] dark:bg-[#101522]"
    >
      {/* Header */}
      <div className="flex items-center bg-[#f6f6f8] dark:bg-[#101522] p-4 justify-between border-b border-slate-200 dark:border-slate-800 z-10">
        <button onClick={() => setScreen('home')} className="text-slate-900 dark:text-slate-100 flex size-10 items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Track Technician</h2>
      </div>

      {/* Map Container */}
      <div className="relative flex-1 w-full bg-slate-200 dark:bg-slate-900">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhLKJw8Ct-m1RMhNqlJt0Wld9Qi7dq02ockViXWj5FH-iwKocXrnrnxrpK9bnJ0I2_7PNUoQ6TcYso-RTR8zeFjkZLTnqiF1l1U7s1j9F5NOZi33Q-n2kN8g0DY9qGcatptF4PYpxo38rzdRLH8S6X062dta6vK2u_Vs1XERfPzj8Hc26Welq9XvPBP_ZS1bLg5qnEJOUgXdhEW-yS7Ive3DJrfGdSjXJMUyClVGPGv143NN0_fts0a3zmmhr6iInO1feioeLg_BuI" 
          alt="Map" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <div className="flex flex-col rounded-xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
            <button className="bg-white dark:bg-slate-800 p-3 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700">
              <Plus size={20} />
            </button>
            <button className="bg-white dark:bg-slate-800 p-3 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100">
              <Minus size={20} />
            </button>
          </div>
          <button className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-[#1142d4]">
            <MapPin size={20} />
          </button>
        </div>

        {/* Search Bar Overlay */}
        <div className="absolute top-4 left-4 right-16">
          <div className="relative flex items-center">
            <Search size={20} className="absolute left-4 text-slate-400" />
            <input 
              className="w-full bg-white dark:bg-slate-800 border-none rounded-xl py-3 pl-12 pr-4 shadow-lg focus:ring-2 focus:ring-[#1142d4] text-slate-900 dark:text-slate-100" 
              placeholder="Search location" 
              type="text" 
            />
          </div>
        </div>

        {/* Technician Marker Placeholder */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="bg-[#1142d4] text-white p-2 rounded-full shadow-xl animate-bounce">
            <Car size={24} />
          </div>
          <div className="mt-1 bg-white dark:bg-slate-800 px-2 py-1 rounded text-xs font-bold shadow-md">Technician</div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.12)] border-t border-slate-200 dark:border-slate-800 z-20 pb-24">
        <div className="flex flex-col items-center py-3">
          <div className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-700 mb-4"></div>
          <div className="w-full px-6">
            {/* Status & Time */}
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-[#1142d4] font-bold text-sm uppercase tracking-widest">En Route</p>
                <h3 className="text-2xl font-bold">8 mins away</h3>
              </div>
              <div className="text-right">
                <p className="text-slate-500 text-sm">Est. Arrival</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">10:45 AM</p>
              </div>
            </div>

            {/* Technician Details */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 mb-6">
              <div className="relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3N763CncKVGbakc1lBGCRR6rmeIXMaMQG_AzSXjDdYxDXp_g2yHAGT6P0h5Der8QIOdYOI9DP9yxg1wtdBNpNyJQ3ec9q-7-E1GCtNc9Wj0NuJ0wNIFVRsk3vShG_IN9RoqHVeyy2ACdMBGH23wuwlixy5--lsCBQ0cZuoWUv_LlErdJYUnZMAg9N17ob7K6r0su6O2XQj_DNzb3d6INh8kJ6bah8T8OZWxBRUI-qG760IVvhV0bGWnBWVF8jsg30RGLbU81g-Gw0" 
                  alt="Technician" 
                  className="w-14 h-14 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 border-2 border-white dark:border-slate-900 w-4 h-4 rounded-full"></div>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">Marcus Wright</h4>
                <p className="text-sm text-slate-500 flex items-center gap-1">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  4.9 (240+ jobs)
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Silver Toyota Prius • XYZ-1234</p>
              </div>
              <button className="bg-[#1142d4]/10 text-[#1142d4] p-3 rounded-full hover:bg-[#1142d4]/20 transition-colors">
                <Phone size={20} />
              </button>
              <button onClick={() => setScreen('chat')} className="bg-[#1142d4]/10 text-[#1142d4] p-3 rounded-full hover:bg-[#1142d4]/20 transition-colors">
                <MessageSquare size={20} />
              </button>
            </div>

            {/* Action Button */}
            <button className="w-full bg-[#1142d4] hover:bg-[#1142d4]/90 text-white font-bold py-4 rounded-2xl mb-4 transition-all flex items-center justify-center gap-2">
              <Phone size={20} />
              Call Technician
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
