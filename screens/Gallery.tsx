
import React from 'react';
import { GALLERY_SAMPLES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen pb-24 pt-16 px-4">
      <header className="fixed top-0 left-0 right-0 h-16 glass-dark border-b border-zinc-800 flex items-center px-6 z-40">
        <h2 className="font-display font-bold text-lg tracking-tight uppercase">Discover</h2>
      </header>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {GALLERY_SAMPLES.map((item, idx) => (
          <div 
            key={idx} 
            className={`relative rounded-3xl overflow-hidden shadow-lg group active:scale-[0.98] transition-all cursor-pointer ${
              idx % 3 === 0 ? 'h-64' : 'h-48'
            }`}
          >
            <img src={item.url} alt={item.prompt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <p className="text-[10px] text-white/80 line-clamp-2 leading-tight">{item.prompt}</p>
            </div>
          </div>
        ))}
        {/* Infinite scroll placeholders */}
        {[...Array(6)].map((_, idx) => (
          <div key={`p-${idx}`} className={`bg-zinc-900 rounded-3xl animate-pulse ${idx % 2 === 0 ? 'h-48' : 'h-64'}`} />
        ))}
      </div>
    </div>
  );
};
