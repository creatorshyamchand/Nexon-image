
import React, { useState, useEffect, useCallback } from 'react';
import { Screen, GeneratedImage, ToastMessage } from './types';
import { Onboarding } from './screens/Onboarding';
import { Create } from './screens/Create';
import { Gallery } from './screens/Gallery';
import { History } from './screens/History';
import { Settings } from './screens/Settings';
import { Result } from './screens/Result';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';

// Firebase Imports
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, signOut } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBop4WNSl3pIiTtJCX3g9vpwaIv6jJ_HQ0",
    authDomain: "creatorgpt-9bab0.firebaseapp.com",
    projectId: "creatorgpt-9bab0",
    storageBucket: "creatorgpt-9bab0.appspot.com",
    messagingSenderId: "99863796648",
    appId: "1:99863796648:web:2c3587af0cdee4fbe65b9d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [selectedResult, setSelectedResult] = useState<GeneratedImage | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [darkMode, setDarkMode] = useState(true);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u && currentScreen === 'onboarding') {
        setCurrentScreen('create');
      }
    });
    return () => unsubscribe();
  }, [currentScreen]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('nexon_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history
  useEffect(() => {
    localStorage.setItem('nexon_history', JSON.stringify(history));
  }, [history]);

  // Handle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.className = 'bg-zinc-950 text-zinc-100 min-h-screen selection:bg-purple-500/30';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.className = 'bg-zinc-50 text-zinc-900 min-h-screen selection:bg-purple-500/30';
    }
  }, [darkMode]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
      addToast('Welcome to NEXON', 'success');
    } catch (error: any) {
      addToast('Sign in failed: ' + error.message, 'error');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setCurrentScreen('onboarding');
    addToast('Signed out', 'info');
  };

  const handleNavigate = (screen: Screen) => {
    if (!user && screen !== 'onboarding') {
        setCurrentScreen('onboarding');
        return;
    }
    if ('vibrate' in navigator) navigator.vibrate(5);
    setCurrentScreen(screen);
  };

  const handleGenerated = (img: GeneratedImage) => {
    setHistory(prev => [...prev, img]);
    setSelectedResult(img);
    setCurrentScreen('result');
  };

  const togglePermanent = (id: string) => {
    setHistory(prev => prev.map(item => {
      if (item.id === id) {
        const newState = !item.isPermanent;
        addToast(newState ? 'Saved to collection always' : 'Removed from permanent collection', 'info');
        return { ...item, isPermanent: newState };
      }
      return item;
    }));
  };

  const clearHistory = () => {
    if (confirm('Clear all your saved creations?')) {
      setHistory([]);
      addToast('History cleared', 'success');
    }
  };

  const renderScreen = () => {
    if (!user) return <Onboarding onComplete={handleSignIn} />;
    
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onComplete={handleSignIn} />;
      case 'create':
        return <Create onGenerated={handleGenerated} addToast={addToast} />;
      case 'gallery':
        return <Gallery />;
      case 'history':
        return (
          <History 
            history={history} 
            onSelectItem={(img) => { setSelectedResult(img); setCurrentScreen('result'); }} 
            onTogglePermanent={togglePermanent}
            onClear={clearHistory}
          />
        );
      case 'settings':
        return (
            <div className="flex flex-col h-full">
                <Settings darkMode={darkMode} setDarkMode={setDarkMode} addToast={addToast} />
                <div className="px-4 pb-32">
                    <button 
                        onClick={handleSignOut}
                        className="w-full p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-500 font-bold flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                        <span className="material-symbols-rounded">logout</span>
                        Sign Out
                    </button>
                </div>
            </div>
        );
      case 'result':
        return selectedResult ? (
          <Result 
            image={selectedResult} 
            onBack={() => setCurrentScreen('create')} 
            onNew={() => setCurrentScreen('create')}
          />
        ) : null;
      default:
        return <Create onGenerated={handleGenerated} addToast={addToast} />;
    }
  };

  const hideNav = !user || currentScreen === 'onboarding' || currentScreen === 'result';

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <Toast toasts={toasts} removeToast={removeToast} />
      
      <main className="max-w-md mx-auto relative transition-all duration-500 ease-in-out">
        {renderScreen()}
      </main>

      {!hideNav && (
        <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export default App;
