import { Home, Ticket, BookOpen, User, MapPin, History, Wrench, Lightbulb } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
}

export default function BottomNav({ currentScreen, setScreen }: BottomNavProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
    { id: 'profile', label: 'Profile', icon: User },
  ] as const;

  // Some screens might have different nav bars based on the mockups, 
  // but for simplicity we'll use a consistent one or adapt.
  // The mockups show Home, Tickets, Knowledge, Profile for some, 
  // and Home, Map, History, Profile for others.
  
  // Let's stick to a primary one for the main app flow.
  const mainNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
    { id: 'catalog', label: 'Catalog', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#101522]/80 backdrop-blur-lg px-4 pb-6 pt-3 flex items-center justify-between z-50">
      {mainNav.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id as Screen)}
          className={`flex flex-1 flex-col items-center gap-1 transition-colors ${
            currentScreen === item.id ? 'text-[#1142d4]' : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          <item.icon size={24} fill={currentScreen === item.id ? 'currentColor' : 'none'} />
          <p className="text-[10px] font-bold uppercase tracking-wider">{item.label}</p>
        </button>
      ))}
    </nav>
  );
}
