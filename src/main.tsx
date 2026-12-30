import {Component, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {LanguageProvider} from './i18n/LanguageContext';
import {translateStatic} from './i18n/translations';
import './index.css';

if (typeof window !== 'undefined') {
  const win = window as Window & {__deferredPwaPrompt?: Event | null};
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    win.__deferredPwaPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    win.__deferredPwaPrompt = null;
  });
}

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    navigator.serviceWorker.register('/sw.js', {scope: '/'}).catch(() => {
      // Ignore service worker registration errors in unsupported contexts
    });
  } else {
    // In dev/preview mode, clean up any previously registered SW & caches so stale dev modules never cause white screens
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          void registration.unregister();
        }
      })
      .catch(() => {});
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) => {
          for (const key of keys) {
            if (key.startsWith('paper-glimmer-')) {
              void caches.delete(key);
            }
          }
        })
        .catch(() => {});
    }
  }
}

interface ErrorBoundaryState {
  errorMessage: string | null;
}

class AppErrorBoundary extends Component<
  {children: ReactNode},
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {errorMessage: null};

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      errorMessage:
        error instanceof Error
          ? error.message
          : translateStatic('errorBoundary.fallbackMessage'),
    };
  }

  render() {
    if (this.state.errorMessage) {
      return (
        <div className="min-h-screen bg-[#202A4E] flex items-center justify-center p-4">
          <div className="w-full max-w-[400px] bg-[#1C2547] border border-[#33406E] rounded-[12px] p-6 text-center space-y-3 shadow-[0_4px_20px_rgba(2,6,20,0.08)]">
            <h1 className="font-serif text-[18px] font-semibold text-[#F4EFE0]">
              {translateStatic('errorBoundary.title')}
            </h1>
            <p className="text-xs text-[#A9B2D0] leading-relaxed break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[40px] px-4 rounded-[8px] bg-[#93A7DE] text-[#1A1408] text-xs font-medium cursor-pointer"
            >
              {translateStatic('errorBoundary.reloadBtn')}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </AppErrorBoundary>,
);
