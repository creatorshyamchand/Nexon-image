
import React, { useState } from 'react';

interface SettingsProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export const Settings: React.FC<SettingsProps> = ({ darkMode, setDarkMode, addToast }) => {
  const [notifs, setNotifs] = useState(true);

  const toggleNotifs = () => {
    setNotifs(!notifs);
    addToast(notifs ? 'Notifications disabled' : 'Notifications enabled', 'info');
  };

  const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-2 mb-3 mt-8">{children}</h3>
  );

  const SettingRow: React.FC<{ icon: string; label: string; action?: () => void; value?: React.ReactNode }> = ({ icon, label, action, value }) => (
    <div 
      onClick={action}
      className={`flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl mb-2 transition-all active:scale-[0.98] ${action ? 'cursor-pointer hover:bg-zinc-800' : ''}`}
    >
      <div className="flex items-center gap-3">
        <span className="material-symbols-rounded text-zinc-400">{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {value}
    </div>
  );

  const Toggle: React.FC<{ active: boolean; onToggle: () => void }> = ({ active, onToggle }) => (
    <button 
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      className={`w-12 h-6 rounded-full relative transition-all duration-300 ${active ? 'bg-purple-500' : 'bg-zinc-700'}`}
    >
      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${active ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen pb-24 pt-16 px-4">
      <header className="fixed top-0 left-0 right-0 h-16 glass-dark border-b border-zinc-800 flex items-center px-6 z-40">
        <h2 className="font-display font-bold text-lg tracking-tight uppercase">Settings</h2>
      </header>

      <div className="flex flex-col">
        <SectionTitle>Preferences</SectionTitle>
        <SettingRow 
          icon="dark_mode" 
          label="Dark Mode" 
          value={<Toggle active={darkMode} onToggle={() => setDarkMode(!darkMode)} />} 
        />
        <SettingRow 
          icon="notifications" 
          label="Notifications" 
          value={<Toggle active={notifs} onToggle={toggleNotifs} />} 
        />

        <SectionTitle>Support & About</SectionTitle>
        <SettingRow 
          icon="help" 
          label="Help Center" 
          action={() => addToast('Opening Help Center...', 'info')} 
          value={<span className="material-symbols-rounded text-zinc-600">open_in_new</span>}
        />
        <SettingRow 
          icon="bug_report" 
          label="Report Bug" 
          action={() => addToast('Feedback form opened', 'info')} 
        />
        <SettingRow 
          icon="policy" 
          label="Privacy Policy" 
          action={() => addToast('Redirecting...', 'info')} 
        />

        <div className="mt-16 text-center">
          <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Founder: CreatorDev. Team</p>
          <p className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest">Version 2.0.4 - Premium</p>
        </div>
      </div>
    </div>
  );
};
