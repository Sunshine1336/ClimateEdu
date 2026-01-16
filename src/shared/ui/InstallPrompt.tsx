import React, { useState, useEffect } from 'react';
import { Download, X, Share, PlusSquare } from 'lucide-react';

const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    // Capture Browser Event
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Force Show after 3 seconds for Demo
    const timer = setTimeout(() => {
       setShowModal(true); 
    }, 3000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    // 1. Close the modal IMMEDIATELY so it feels fast
    setShowModal(false);

    // 2. Trigger the browser install flow
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      // Fallback
      alert("To install: Click the three dots (⋮) in your browser menu and select 'Install App' or 'Add to Home Screen'.");
    }
  };

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative">
        <button 
          onClick={() => setShowModal(false)}
          className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-sunshine-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sunshine-500/30">
            <Download className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Install Sunshine App</h3>
          <p className="text-slate-500 text-sm mb-6">
            Get the full experience. Works offline, faster load times, and instant notifications.
          </p>

          {isIOS ? (
            <div className="bg-slate-50 p-4 rounded-xl text-left text-sm text-slate-600 space-y-3">
              <p className="flex items-center gap-2"><span className="font-bold bg-white w-6 h-6 rounded flex items-center justify-center border">1</span> Tap the <Share className="w-4 h-4 inline" /> Share button below.</p>
              <p className="flex items-center gap-2"><span className="font-bold bg-white w-6 h-6 rounded flex items-center justify-center border">2</span> Select <PlusSquare className="w-4 h-4 inline" /> Add to Home Screen.</p>
            </div>
          ) : (
            <button 
              onClick={handleInstallClick}
              className="w-full bg-ocean-900 text-white py-3 rounded-xl font-bold hover:bg-ocean-800 transition shadow-lg shadow-ocean-900/20 active:scale-95"
            >
              Install Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;