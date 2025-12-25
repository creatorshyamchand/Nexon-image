
import React from 'react';
import { GeneratedImage } from '../types';

interface HistoryProps {
  history: GeneratedImage[];
  onSelectItem: (img: GeneratedImage) => void;
  onTogglePermanent: (id: string) => void;
  onClear: () => void;
}

export const History: React.FC<HistoryProps> = ({ history, onSelectItem, onTogglePermanent, onClear }) => {
  const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
  
  const filteredHistory = history.filter(item => {
    if (item.isPermanent) return true;
    return (Date.now() - item.timestamp) < SEVEN_DAYS_MS;
  });

  return (
    <div className="flex flex-col min-h-screen pb-24 pt-16">
      <header className="fixed top-0 left-0 right-0 h-16 glass-dark border-b border-zinc-800 flex items-center justify-between px-6 z-40">
        <div className="flex flex-col">
            <h2 className="font-display font-bold text-lg tracking-tight uppercase text-zinc-100">History</h2>
            <span className="text-[10px] text-zinc-500 font-bold uppercase">Unsaved items clear after 7 days</span>
        </div>
        {filteredHistory.length > 0 && (
          <button 
            onClick={onClear}
            className="text-xs font-bold text-rose-400 bg-rose-400/10 px-3 py-1.5 rounded-full"
          >
            Clear
          </button>
        )}
      </header>

      <div className="mt-6 px-4 flex flex-col gap-4">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 gap-4">
            <span className="material-symbols-rounded text-6xl">history</span>
            <p className="font-bold text-sm uppercase tracking-widest">No Creations Yet</p>
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-3 bg-zinc-900/50 border border-zinc-800 rounded-3xl group relative transition-all"
            >
              <div 
                onClick={() => onSelectItem(item)}
                className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer"
              >
                <img src={item.url} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0 pr-10 cursor-pointer" onClick={() => onSelectItem(item)}>
                <p className="text-sm font-medium text-zinc-300 line-clamp-2 mb-1">
                  {item.prompt}
                </p>
                <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                  <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                  <span className={item.isPermanent ? 'text-amber-500' : ''}>
                    {item.isPermanent ? 'Permanent' : 'Temporary'}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => onTogglePermanent(item.id)}
                className={`absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  item.isPermanent ? 'text-amber-500 bg-amber-500/10' : 'text-zinc-600 hover:text-zinc-300'
                }`}
                title={item.isPermanent ? 'Saved Forever' : 'Save Always'}
              >
                <span className={`material-symbols-rounded ${item.isPermanent ? 'filled' : ''}`}>
                  {item.isPermanent ? 'bookmark' : 'bookmark_add'}
                </span>
              </button>
            </div>
          )).reverse()
        )}
      </div>
    </div>
  );
};
