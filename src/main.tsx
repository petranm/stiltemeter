import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      try {
        window.localStorage.setItem('stil-werken-offline-ready', 'true');
        window.dispatchEvent(new CustomEvent('stil-werken-offline-ready'));
      } catch {
        // Ignore storage errors
      }
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
