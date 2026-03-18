import React from 'react';
import { ArrowLeft, Settings, Edit2, Plus, ChevronRight, CheckCircle, Battery, Zap, History, Ticket, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen, ServiceHistoryItem } from '../types';
import { SERVICE_HISTORY } from '../constants';

interface ProfileProps {
  setScreen: (screen: Screen) => void;
}

export default function Profile({ setScreen }: ProfileProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 max-w-lg mx-auto w-full pb-24 bg-[#f6f6f8] dark:bg-[#101522] overflow-y-auto"
    >
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#f6f6f8]/80 dark:bg-[#101522]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-lg mx-auto w-full">
          <button onClick={() => setScreen('home')} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <ArrowLeft size={24} className="text-slate-900 dark:text-slate-100" />
          </button>
          <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold tracking-tight">Account</h1>
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <Settings size={24} className="text-slate-900 dark:text-slate-100" />
          </button>
        </div>
      </header>

      {/* User Profile Section */}
      <section className="p-6 flex flex-col items-center">
        <div className="relative">
          <div className="size-28 rounded-full bg-[#1142d4]/20 border-4 border-[#1142d4]/30 p-1">
            <div 
              className="size-full rounded-full bg-center bg-cover" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-p53VuZl9aj6BHPWWilS_8z9TtPiUug_Sy7AYKBb19w2pMR6zC4G9vFafeH0boagHH41bTEeZMZBAyaausGF0iL8b_ejkqh6-HXdmWYJ-G2KgE17OLynfy-J8rXmxF7pAruQzJ7cBTGzkw7BsHY8XfYx0bBScUndZ4q14x3H-DHO2LVPEBocBvpOpixrV1VlsAiI-PaQqey2SvML3dmtn-NN1iZqFJy_qpzasLUxwbgAf1nxppTTSasC5Ud_ogsgf5g8GMPJgvfcY")' }}
            ></div>
          </div>
          <button className="absolute bottom-0 right-0 bg-[#1142d4] text-white p-2 rounded-full shadow-lg border-2 border-[#101522] flex items-center justify-center">
            <Edit2 size={14} />
          </button>
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Alexander Wright</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">alex.wright@email.com</p>
          <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-[#1142d4]/10 text-[#1142d4] text-xs font-semibold">
            Premium Member
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="px-6 py-2 grid grid-cols-3 gap-4">
        <StatCard label="Services" value="12" />
        <StatCard label="Savings" value="$142" />
        <StatCard label="Points" value="850" />
      </section>

      {/* My Vehicles */}
      <section className="mt-8">
        <div className="px-6 flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">My Vehicles</h3>
          <button className="text-[#1142d4] text-sm font-semibold flex items-center gap-1">
            <Plus size={16} /> Add New
          </button>
        </div>
        <div className="px-6 space-y-3">
          <VehicleCard 
            name="Tesla Model 3" 
            license="KEV-8829 • 2022" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAimWA0_UR-uA88BrMIzC2_cry2iyx5A7eIVCNgpss6-UCmvGvE1t3lZHj9vOn0LN0jphMsbF22hxqvupQF6U1-N3kNTYtoqK84Ikq0PkjBaOc0jxcfwFM_A5ntKco8Q9HaFj5ZD31zJ57h6CH4aFAuv7X2MTlzeZkE_770o-1jsKn7eNtb1lo5c7vXdx70pQdBsu6osLQtWjdSgj7hBW4-ltLUudvxV2eMW9c3d9ikhTXfDDcju_JaePN1Kgrja1xWDqT1dkHVU09n" 
          />
          <VehicleCard 
            name="Ford Mustang Mach-E" 
            license="TXL-4410 • 2021" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuC2qDBDDpORSpP7T0dkw74Aj8smmEQLCoz4AiowUi_-cyIi6--VVWibJiLRpb6VLJY9OrMbRFP1HjjPVpsZWv9syhAYjKzq8vhlxHzUGALQjw4H6jf2WlIHRO9uUnuVAhc48_TIUvonGuwYqEirjjHfcwso8B_eEGabe13Hc-ukCOvdbGOXZw9NX-FhScoG_IEqkXk4ZREDZGyte47yDZF6aAYxX0iH-3mqZJsIG9GvWtNsE1jA7iXCAvXPWvnLBIyok5_SSMSMrDOT" 
            dimmed
          />
        </div>
      </section>

      {/* Service History */}
      <section className="mt-8 px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Service History</h3>
          <button className="text-slate-500 dark:text-slate-400 text-sm flex items-center gap-1">
            View All <History size={16} />
          </button>
        </div>
        <div className="space-y-4">
          {SERVICE_HISTORY.map((item) => (
            <HistoryItem key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Support & Feedback */}
      <section className="mt-8 px-6 pb-8">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">Support & Feedback</h3>
        <div className="space-y-3">
          <SupportOption 
            icon={<Ticket size={20} />} 
            title="Support Tickets" 
            desc="View and track your requests" 
            onClick={() => setScreen('tickets')}
          />
          <SupportOption 
            icon={<MessageSquare size={20} />} 
            title="Live Chat" 
            desc="Speak with a technician now" 
            onClick={() => setScreen('chat')}
          />
        </div>
      </section>
    </motion.div>
  );
}

const StatCard: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  return (
    <div className="bg-slate-100 dark:bg-slate-800/50 p-3 rounded-xl text-center border border-slate-200 dark:border-slate-800">
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-lg font-bold text-[#1142d4]">{value}</p>
    </div>
  );
}

const VehicleCard: React.FC<{ name: string; license: string; img: string; dimmed?: boolean }> = ({ name, license, img, dimmed }) => {
  return (
    <div className={`flex items-center gap-4 bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#1142d4]/50 transition-colors cursor-pointer group ${dimmed ? 'opacity-80' : ''}`}>
      <div className="size-14 bg-[#1142d4]/10 rounded-lg flex items-center justify-center overflow-hidden">
        <img src={img} alt={name} className="size-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="flex-1">
        <p className="text-slate-900 dark:text-slate-100 font-bold">{name}</p>
        <p className="text-slate-500 dark:text-slate-400 text-xs">License: {license}</p>
      </div>
      <ChevronRight size={20} className="text-slate-400 group-hover:text-[#1142d4]" />
    </div>
  );
}

const HistoryItem: React.FC<{ item: ServiceHistoryItem }> = ({ item }) => {
  const icons = {
    charge: <CheckCircle size={20} className="text-green-500" />,
    sync: <Battery size={20} className="text-[#1142d4]" />,
    jumpstart: <Zap size={20} className="text-amber-500" />,
  };

  const bgColors = {
    charge: 'bg-green-500/10',
    sync: 'bg-[#1142d4]/10',
    jumpstart: 'bg-amber-500/10',
  };

  return (
    <div className="flex items-start gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
      <div className={`size-10 rounded-full flex items-center justify-center shrink-0 ${bgColors[item.type]}`}>
        {icons[item.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 truncate">{item.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.vehicle} • {item.location}</p>
          </div>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.price}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-slate-400 dark:text-slate-500">{item.date}</p>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">ID: {item.id}</span>
        </div>
      </div>
    </div>
  );
}

const SupportOption: React.FC<{ icon: React.ReactNode; title: string; desc: string; onClick: () => void }> = ({ icon, title, desc, onClick }) => {
  return (
    <div onClick={onClick} className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#1142d4]/50 transition-colors cursor-pointer group">
      <div className="size-10 bg-[#1142d4]/10 rounded-full flex items-center justify-center text-[#1142d4]">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-slate-900 dark:text-slate-100 font-bold">{title}</p>
        <p className="text-slate-500 dark:text-slate-400 text-xs">{desc}</p>
      </div>
      <ChevronRight size={20} className="text-slate-400 group-hover:text-[#1142d4]" />
    </div>
  );
}
