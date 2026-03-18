import { ArrowLeft, Phone, MoreVertical, PlusCircle, Smile, Send, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Screen, Message } from '../types';
import { CHAT_HISTORY } from '../constants';

interface ChatProps {
  setScreen: (screen: Screen) => void;
}

export default function Chat({ setScreen }: ChatProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative flex h-full w-full flex-col bg-[#f6f6f8] dark:bg-[#101522] overflow-hidden"
    >
      {/* Header */}
      <header className="flex flex-col border-b border-slate-200 dark:border-slate-800 bg-[#f6f6f8] dark:bg-[#101522] sticky top-0 z-10">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => setScreen('tickets')} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 px-4 text-center sm:text-left">BatteryCare Support</h2>
          <div className="flex items-center justify-end">
            <button onClick={() => setScreen('request')} className="bg-[#1142d4] hover:bg-[#1142d4]/90 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors">
              Create Ticket
            </button>
          </div>
        </div>
        {/* Agent Status Area */}
        <div className="flex items-center gap-4 px-4 h-20 justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border-2 border-[#1142d4]/20" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAKUbwKV-44PMTMOu3p8diJ-_qy5DkD4dynWIu6wElNYlmj1uJctWvJOZFDtIjqs8-f0mNgC9ihTirKVN2Ty5hgx17g4_ea2iJw5rdeqR8xj8PvWQevhAfwWK_QCvMxIqCPRS5X_CSCD3idiiwKEqioNa9nklSl2R8AMR_QvKF0qc43miX268rzvzJB3cPqxDeiGajBypMYjwCxV_XeZL3lxf6vQ5cjsAntrSN-WdioiL83q_urfDMk6Eicq_vvUAmNTVIZosQbULYc")' }}
              ></div>
              <div className="absolute bottom-0 right-0 size-3.5 rounded-full bg-emerald-500 border-2 border-[#f6f6f8] dark:border-[#101522]"></div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-none">Agent Sarah</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mt-1 uppercase tracking-wider">Active Now</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-500 hover:text-[#1142d4] transition-colors">
              <Phone size={20} />
            </button>
            <button className="p-2 text-slate-500 hover:text-[#1142d4] transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Message History Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="flex justify-center my-4">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">Today</span>
        </div>

        {CHAT_HISTORY.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end ml-auto max-w-[85%] sm:max-w-[70%]' : 'max-w-[85%] sm:max-w-[70%]'}`}>
            {msg.sender === 'agent' && (
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-9 h-9 shrink-0 border border-slate-200 dark:border-slate-700" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBO6qT0Scm6g229LCsv294c5D9p8NfDiWjh9fv4qNU5OKb8rcIaTU2uf1GBf9r5esZ1IrChNQvZXNlVkTMEKTDGDrymICNyELWvQY93-DKsEI3JV5i0Oky07jC09vDss3Wxx73IwAyaJSzJFJM9TCaTb8hnMrcoDt4Wh-uLoey8-LpXaTY0LXMX_oCDu2qMYnU8QPfROQoHc7kMxI7V-vIKTmsumV62JHbP9dPPhE6QqYJu482vRC3-W8t0oPk0h448L7efT3kziRKO")' }}
              ></div>
            )}
            <div className={`flex flex-col gap-1 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className="flex items-baseline gap-2">
                {msg.sender === 'agent' && <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Agent Sarah</p>}
                <span className="text-[10px] text-slate-400">{msg.time}</span>
                {msg.sender === 'user' && <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">You</p>}
              </div>
              <div className={`text-sm sm:text-base font-normal leading-relaxed rounded-2xl px-4 py-3 shadow-sm ${
                msg.sender === 'user' 
                  ? 'rounded-br-none bg-[#1142d4] text-white shadow-lg shadow-[#1142d4]/20' 
                  : 'rounded-bl-none bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
              }`}>
                {msg.text}
              </div>
            </div>
            {msg.sender === 'user' && (
              <div className="bg-[#1142d4]/10 rounded-full w-9 h-9 shrink-0 flex items-center justify-center border border-[#1142d4]/20">
                <User size={20} className="text-[#1142d4]" />
              </div>
            )}
          </div>
        ))}

        {/* Agent Typing Indicator */}
        <div className="flex items-center gap-2 px-2">
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse delay-75"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse delay-150"></div>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Sarah is typing...</span>
        </div>
      </main>

      {/* Bottom Input Field */}
      <footer className="p-4 bg-[#f6f6f8] dark:bg-[#101522] border-t border-slate-200 dark:border-slate-800 pb-24">
        <div className="flex items-center gap-2 max-w-5xl mx-auto">
          <button className="flex size-10 items-center justify-center text-slate-500 hover:text-[#1142d4] transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full shrink-0">
            <PlusCircle size={24} />
          </button>
          <div className="relative flex-1 group">
            <input 
              className="w-full bg-slate-100 dark:bg-slate-900 border-transparent focus:border-[#1142d4] focus:ring-1 focus:ring-[#1142d4] rounded-xl px-4 py-3 text-sm transition-all text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400" 
              placeholder="Type your message..." 
              type="text"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                <Smile size={20} />
              </button>
            </div>
          </div>
          <button className="bg-[#1142d4] text-white size-10 rounded-xl flex items-center justify-center shadow-lg shadow-[#1142d4]/25 hover:bg-[#1142d4]/90 transition-all active:scale-95 shrink-0">
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-2">End-to-end encrypted support chat</p>
      </footer>
    </motion.div>
  );
}
