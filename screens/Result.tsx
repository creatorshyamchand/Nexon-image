
import React from 'react';
import { GeneratedImage } from '../types';

interface ResultProps {
  image: GeneratedImage;
  onBack: () => void;
  onNew: () => void;
}

export const Result: React.FC<ResultProps> = ({ image, onBack, onNew }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `nexon-${image.id}.png`;
    link.click();
    if ('vibrate' in navigator) navigator.vibrate(30);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
      <div className="relative flex-1 overflow-hidden flex items-center justify-center">
        <img 
          src={image.url} 
          alt="Generated" 
          className="w-full h-full object-contain"
        />
        
        {/* Overlays */}
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 w-12 h-12 glass rounded-full flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <span className="material-symbols-rounded">close</span>
        </button>

        <button 
          onClick={downloadImage}
          className="absolute top-12 right-6 w-12 h-12 glass rounded-full flex items-center justify-center text-white active:scale-90 transition-transform"
        >
          <span className="material-symbols-rounded">download</span>
        </button>
      </div>

      <div className="glass-dark border-t border-white/10 p-8 flex flex-col gap-6 animate-in slide-in-from-bottom-full duration-500">
        <div>
          <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Final Prompt</h3>
          <p className="text-zinc-300 text-sm leading-relaxed max-h-24 overflow-y-auto pr-2">
            {image.prompt}
          </p>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onNew}
            className="flex-1 py-4 rounded-2xl btn-gradient text-white font-bold flex items-center justify-center gap-2 shine-effect active:scale-95 transition-transform"
          >
            <span className="material-symbols-rounded">add</span>
            Generate Another
          </button>
        </div>
      </div>
    </div>
  );
};
