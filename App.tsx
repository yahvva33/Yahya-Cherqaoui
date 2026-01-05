import React, { useState } from 'react';
import { MessageSquare, Eye, Mic, Box, Github } from 'lucide-react';
import ChatView from './components/ChatView';
import VisionView from './components/VisionView';
import SpeechView from './components/SpeechView';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.CHAT);

  const renderView = () => {
    switch (currentView) {
      case AppView.CHAT:
        return <ChatView />;
      case AppView.VISION:
        return <VisionView />;
      case AppView.SPEECH:
        return <SpeechView />;
      default:
        return <ChatView />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        currentView === view
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
          : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
      }`}
    >
      <Icon size={20} className={currentView === view ? 'text-white' : 'text-zinc-400 group-hover:text-white'} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-200 overflow-hidden selection:bg-indigo-500/30">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-zinc-800 bg-zinc-900/30 flex flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-3 px-2 mb-8 mt-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Box size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-white">Nexus</h1>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500">AI Workbench</p>
            </div>
          </div>

          <nav className="space-y-2">
            <NavItem view={AppView.CHAT} icon={MessageSquare} label="Chat Assistant" />
            <NavItem view={AppView.VISION} icon={Eye} label="Vision Analysis" />
            <NavItem view={AppView.SPEECH} icon={Mic} label="Speech Studio" />
          </nav>
        </div>

        <div className="px-4 py-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            System Online
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full p-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/10 via-transparent to-zinc-900/50 pointer-events-none" />
        <div className="h-full relative z-10">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;