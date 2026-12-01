import {useEffect, useState} from 'react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

type WindowWithPwaPrompt = Window & {
  __deferredPwaPrompt?: BeforeInstallPromptEvent | null;
};

export type PWAInstallOutcome = 'accepted' | 'dismissed' | 'unavailable';

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() => {
      if (typeof window === 'undefined') return null;
      return (window as WindowWithPwaPrompt).__deferredPwaPrompt ?? null;
    });
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const checkStandalone = () => {
      const isStandalone =
        mediaQuery.matches ||
        (window.navigator as unknown as {standalone?: boolean}).standalone ===
          true;
      setIsInstalled(isStandalone);
    };

    checkStandalone();

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice =
      /iphone|ipad|ipod/.test(userAgent) ||
      (window.navigator.platform === 'MacIntel' &&
        window.navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);

    const win = window as WindowWithPwaPrompt;
    if (win.__deferredPwaPrompt) {
      setDeferredPrompt(win.__deferredPwaPrompt);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      win.__deferredPwaPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      win.__deferredPwaPrompt = null;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    mediaQuery.addEventListener?.('change', checkStandalone);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt,
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
      mediaQuery.removeEventListener?.('change', checkStandalone);
    };
  }, []);

  const install = async (): Promise<PWAInstallOutcome> => {
    const activePrompt =
      deferredPrompt ??
      (typeof window !== 'undefined'
        ? (window as WindowWithPwaPrompt).__deferredPwaPrompt
        : null);

    if (!activePrompt) return 'unavailable';

    try {
      await activePrompt.prompt();
      const {outcome} = await activePrompt.userChoice;
      setDeferredPrompt(null);
      if (typeof window !== 'undefined') {
        (window as WindowWithPwaPrompt).__deferredPwaPrompt = null;
      }
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      setDeferredPrompt(null);
      if (typeof window !== 'undefined') {
        (window as WindowWithPwaPrompt).__deferredPwaPrompt = null;
      }
      return 'unavailable';
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}
