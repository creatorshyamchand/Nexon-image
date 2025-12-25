
import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const tabs: { screen: Screen; icon: string; label: string }[] = [
    { screen: 'create', icon: 'add_photo_alternate', label: 'Create' },
    { screen: 'gallery', icon: 'explore', label: 'Gallery' },
    { screen: 'history', icon: 'history', label: 'History' },
    { screen: 'settings', icon: 'settings', label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-dark border-t border-zinc-800 pb-safe px-4 pt-2 shadow-2xl">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.screen;
          return (
            <button
              key={tab.screen}
              onClick={() => onNavigate(tab.screen)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-purple-400' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <span className={`material-symbols-rounded text-2xl ${isActive ? 'filled' : ''}`}>
                {tab.icon}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
              {isActive && <div className="w-1 h-1 bg-purple-400 rounded-full mt-0.5"></div>}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
