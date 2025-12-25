
import React from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-end overflow-hidden bg-black">
      {/* Animated Background Tiles */}
      <div className="absolute inset-0 grid grid-cols-3 gap-2 opacity-30 -rotate-12 scale-110 pointer-events-none">
        {[...Array(9)].map((_, i) => (
          <div 
            key={i} 
            className="w-full h-48 rounded-2xl bg-cover bg-center animated-bg-tile shadow-2xl"
            style={{ 
              backgroundImage: `url(https://picsum.photos/seed/ob${i}/400/600)`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${15 + i}s`
            }}
          />
        ))}
      </div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full px-8 pb-16 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-[28px] flex items-center justify-center shadow-2xl shadow-purple-500/20 mb-6">
          <span className="material-symbols-rounded text-white text-5xl filled">bolt</span>
        </div>
        
        <h2 className="text-sm font-bold tracking-[0.2em] text-purple-400 uppercase mb-3">AR PIXELS</h2>
        <h1 className="text-5xl font-bold leading-tight mb-4 font-display">
          Imagine.<br />Type. Create.
        </h1>
        <p className="text-zinc-400 text-lg max-w-xs mb-10 font-light leading-relaxed">
          Generate stunning AI art directly from your phone in seconds.
        </p>

        <button 
          onClick={onComplete}
          className="w-full py-5 rounded-2xl btn-gradient text-white font-bold text-lg shadow-xl shadow-purple-500/20 flex items-center justify-center gap-3 shine-effect"
        >
          Get Started
          <span className="material-symbols-rounded">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
