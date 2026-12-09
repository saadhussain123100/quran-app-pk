'use client';

import React, { useEffect, useState } from 'react';
import { Download, Check, Loader2 } from 'lucide-react';

export default function InstallBtn() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalling, setIsInstalling] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Check if app is already running as installed PWA
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      setIsInstalled(true);
      return;
    }

    // Check if global listener already caught the event
    if (window.deferredPwaPrompt) {
      setDeferredPrompt(window.deferredPwaPrompt);
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      window.deferredPwaPrompt = e;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setIsInstalling(false);
      setDeferredPrompt(null);
      window.deferredPwaPrompt = null;
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    const promptToUse = deferredPrompt || window.deferredPwaPrompt;

    if (!promptToUse) {
      // No install prompt available (e.g. iOS Safari / already dismissed):
      // show manual instructions instead of doing nothing.
      if ('serviceWorker' in navigator) {
        try { await navigator.serviceWorker.register('/sw.js'); } catch (e) {}
      }
      setShowFallback(true);
      setTimeout(() => setShowFallback(false), 6000);
      return;
    }

    setIsInstalling(true);
    try {
      await promptToUse.prompt();
      const { outcome } = await promptToUse.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
    } catch (err) {
      console.error('PWA Direct Trigger Error:', err);
    } finally {
      setIsInstalling(false);
    }
  };

  if (isInstalled) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
        <Check className="w-4 h-4 text-emerald-400" />
        <span>Installed</span>
      </div>
    );
  }

  return (
    <>
    {showFallback && (
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[140] px-5 py-3 rounded-2xl bg-[#1a2e1a] text-white text-xs font-bold shadow-2xl border border-amber-500/40 max-w-[92vw] text-center">
        Install prompt available nahi hai — browser menu (⋮) se &quot;Add to Home Screen&quot; / &quot;Install App&quot; select karein.
      </div>
    )}
    <button
      onClick={handleInstallClick}
      disabled={isInstalling}
      className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-medium transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-80"
    >
      {isInstalling ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
          <span>Installing...</span>
        </>
      ) : (
        <>
          <Download className="w-3.5 h-3.5 text-white" />
          <span>Install App</span>
        </>
      )}
    </button>
    </>
  );
}
