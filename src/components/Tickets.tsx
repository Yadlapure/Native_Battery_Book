import React from 'react';
import { ArrowLeft, Search, Calendar, ChevronRight, Plus, Ticket as TicketIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen, Ticket } from '../types';
import { TICKETS } from '../constants';

interface TicketsProps {
  setScreen: (screen: Screen) => void;
}

export default function Tickets({ setScreen }: TicketsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-1 flex flex-col h-full bg-[#f6f6f8] dark:bg-[#101522] overflow-hidden"
    >
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#f6f6f8]/80 dark:bg-[#101522]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setScreen('home')} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <ArrowLeft size={24} className="text-slate-700 dark:text-slate-300" />
          </button>
          <h1 className="text-xl font-bold tracking-tight">Support Tickets</h1>
          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <Search size={24} className="text-slate-700 dark:text-slate-300" />
          </button>
        </div>
        {/* Tabs */}
        <nav className="flex gap-4 overflow-x-auto no-scrollbar">
          <Tab label="All Tickets" active />
          <Tab label="Open" />
          <Tab label="In Progress" />
          <Tab label="Closed" />
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {TICKETS.map((ticket) => (
          <TicketItem key={ticket.id} ticket={ticket} onClick={() => setScreen('chat')} />
        ))}
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-4 z-30 bg-[#1142d4] text-white p-4 rounded-full shadow-lg shadow-[#1142d4]/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
        <Plus size={28} />
      </button>
    </motion.div>
  );
}

const Tab: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => {
  return (
    <button className={`px-4 py-2 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
      active ? 'border-[#1142d4] text-[#1142d4]' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
    }`}>
      {label}
    </button>
  );
}

const TicketItem: React.FC<{ ticket: Ticket; onClick: () => void }> = ({ ticket, onClick }) => {
  const statusColors = {
    'Open': 'bg-orange-500/10 text-orange-500',
    'In Progress': 'bg-blue-500/10 text-blue-500',
    'Closed': 'bg-green-500/10 text-green-500',
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-4 hover:border-[#1142d4]/50 transition-colors cursor-pointer group ${ticket.status === 'Closed' ? 'opacity-70' : ''}`}
    >
      <div className={`p-3 rounded-lg ${ticket.status === 'Closed' ? 'bg-slate-500/10 text-slate-500' : 'bg-[#1142d4]/10 text-[#1142d4]'}`}>
        <TicketIcon size={24} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#1142d4] transition-colors">#{ticket.id}: {ticket.title}</h3>
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${statusColors[ticket.status]}`}>{ticket.status}</span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1 mb-2">{ticket.description}</p>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-500">
          <Calendar size={14} />
          <span>{ticket.date}</span>
          <span className="mx-1">•</span>
          <span>{ticket.team}</span>
        </div>
      </div>
      <div className="self-center">
        <ChevronRight size={20} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
}
