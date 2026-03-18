import { useState } from 'react';
import { Screen } from './types';
import Home from './components/Home';
import Tickets from './components/Tickets';
import Chat from './components/Chat';
import Profile from './components/Profile';
import RequestService from './components/RequestService';
import Catalog from './components/Catalog';
import Track from './components/Track';
import BottomNav from './components/BottomNav';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <Home setScreen={setScreen} />;
      case 'tickets':
        return <Tickets setScreen={setScreen} />;
      case 'chat':
        return <Chat setScreen={setScreen} />;
      case 'profile':
        return <Profile setScreen={setScreen} />;
      case 'request':
        return <RequestService setScreen={setScreen} />;
      case 'catalog':
        return <Catalog setScreen={setScreen} />;
      case 'track':
        return <Track setScreen={setScreen} />;
      default:
        return <Home setScreen={setScreen} />;
    }
  };

  // Hide bottom nav on some screens for a cleaner look
  const hideNav = ['chat', 'request', 'track'].includes(screen);

  return (
    <div className="min-h-screen bg-[#f6f6f8] dark:bg-[#101522] text-slate-900 dark:text-slate-100 font-sans antialiased flex flex-col">
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full relative shadow-2xl overflow-hidden bg-[#f6f6f8] dark:bg-[#101522]">
        {renderScreen()}
        {!hideNav && <BottomNav currentScreen={screen} setScreen={setScreen} />}
      </div>
    </div>
  );
}
