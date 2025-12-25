
import React, { useState } from 'react';
import { AspectRatio, GeneratedImage } from '../types';
import { SURPRISE_PROMPTS } from '../constants';
import { enhancePrompt, generateImage } from '../services/ai';

interface CreateProps {
  onGenerated: (img: GeneratedImage) => void;
  addToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export const Create: React.FC<CreateProps> = ({ onGenerated, addToast }) => {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState<AspectRatio>('9:16');
  const [guidance, setGuidance] = useState(7.5);
  const [loading, setLoading] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [loadingText, setLoadingText] = useState('Dreaming...');

  const handleSurprise = () => {
    const random = SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)];
    setPrompt(random);
    if ('vibrate' in navigator) navigator.vibrate(20);
  };

  const handleMagicEnhance = async () => {
    if (!prompt.trim()) {
      addToast('Enter something to enhance', 'info');
      return;
    }
    setIsEnhancing(true);
    addToast('Analyzing & professionalizing prompt...', 'info');
    try {
      const enhanced = await enhancePrompt(prompt);
      setPrompt(enhanced);
      addToast('Prompt professionalized!', 'success');
    } catch (e) {
      addToast('Enhancement failed', 'error');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      addToast('Please enter a prompt first', 'info');
      return;
    }

    setLoading(true);
    setLoadingText('Connecting to engine...');
    if ('vibrate' in navigator) navigator.vibrate(50);

    try {
      setLoadingText('Generating high-res art...');
      const imageUrl = await generateImage(prompt, ratio, guidance);
      
      const newImg: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt: prompt,
        timestamp: Date.now(),
        aspectRatio: ratio,
        guidance,
        isPermanent: false
      };

      onGenerated(newImg);
      addToast('Artwork created!', 'success');
    } catch (err) {
      addToast('Failed to generate image', 'error');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-32 pt-16 px-6">
      <header className="fixed top-0 left-0 right-0 h-16 glass-dark border-b border-zinc-800 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center">
            <span className="material-symbols-rounded text-white text-lg filled">bolt</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight uppercase text-zinc-100">NEXON</span>
        </div>
        <div className="flex items-center gap-2">
           <button className="text-zinc-400 p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <span className="material-symbols-rounded">account_circle</span>
          </button>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Your Prompt</label>
            <div className="flex gap-2">
               <button 
                onClick={handleMagicEnhance}
                disabled={isEnhancing}
                className={`text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full flex items-center gap-1 transition-all active:scale-95 ${isEnhancing ? 'opacity-50' : 'hover:bg-amber-400/20'}`}
                title="Professionalize with AI"
              >
                <span className={`material-symbols-rounded text-sm ${isEnhancing ? 'animate-spin' : 'filled'}`}>auto_fix_high</span>
                Magic
              </button>
              <button 
                onClick={handleSurprise}
                className="text-xs font-bold text-purple-400 bg-purple-400/10 px-3 py-1.5 rounded-full hover:bg-purple-400/20 transition-all active:scale-95"
              >
                Surprise
              </button>
            </div>
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A futuristic cybernetic tiger prowling..."
            className="w-full h-32 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/50 transition-all resize-none shadow-inner"
          />
        </div>

        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Aspect Ratio</label>
          <div className="flex gap-3">
            {(['9:16', '1:1', '16:9'] as AspectRatio[]).map((r) => (
              <button
                key={r}
                onClick={() => setRatio(r)}
                className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border transition-all duration-300 ${
                  ratio === r 
                  ? 'bg-purple-500/10 border-purple-500/50 text-purple-400' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                }`}
              >
                <div className={`border-2 rounded-sm ${
                  r === '9:16' ? 'w-4 h-7' : r === '1:1' ? 'w-5 h-5' : 'w-7 h-4'
                } ${ratio === r ? 'border-purple-400' : 'border-zinc-500'}`} />
                <span className="text-xs font-bold">{r}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Guidance Scale</label>
            <span className="text-purple-400 font-display font-bold">{guidance}</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="20" 
            step="0.5"
            value={guidance}
            onChange={(e) => setGuidance(parseFloat(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>
      </div>

      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto z-40">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`w-full py-5 rounded-2xl text-white font-bold text-lg shadow-2xl transition-all flex items-center justify-center gap-3 shine-effect ${
            loading ? 'opacity-70 bg-zinc-800 cursor-not-allowed' : 'btn-gradient shadow-purple-500/20 active:scale-95'
          }`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>{loadingText}</span>
            </>
          ) : (
            <>
              <span className="material-symbols-rounded">rocket_launch</span>
              <span>Generate Art</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
