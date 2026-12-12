import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const OFFLINE_CACHE_NAME = 'stil-werken-offline-v1';
const OFFLINE_FLAG_KEY = 'stil-werken-offline-ready';

// Collect every generated artwork/sprite URL at build time so offline caching
// guarantees all four worlds & sprites load immediately without internet.
const ALL_IMAGE_URLS = Object.values(
  import.meta.glob('../assets/images/*.{jpg,jpeg,png,svg,webp}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>
);

const CORE_PWA_URLS = [
  '/',
  '/index.html',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/icon.svg',
  '/favicon.ico',
];

export type PlatformInstallHint = 'chromium' | 'safari-mac' | 'ios' | 'other';

function detectPlatformHint(): PlatformInstallHint {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR/i.test(ua);
  if (isSafari) return 'safari-mac';
  if (/Chrome|Chromium|Edg/i.test(ua)) return 'chromium';
  return 'other';
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [platformHint] = useState<PlatformInstallHint>(() => detectPlatformHint());

  useEffect(() => {
    const checkStandalone = () => {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(standalone);
    };

    checkStandalone();

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    const mq = window.matchMedia('(display-mode: standalone)');
    mq.addEventListener?.('change', checkStandalone);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      mq.removeEventListener?.('change', checkStandalone);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
    return outcome;
  }, [deferredPrompt]);

  return {
    isInstallable: !!deferredPrompt && !isInstalled,
    isInstalled,
    platformHint,
    promptInstall,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

export function useOfflineCache() {
  const [isOfflineReady, setIsOfflineReady] = useState(() => {
    try {
      return window.localStorage.getItem(OFFLINE_FLAG_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isCaching, setIsCaching] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 0,
  });
  const [lastError, setLastError] = useState<string | null>(null);

  useEffect(() => {
    const handleReady = () => setIsOfflineReady(true);
    window.addEventListener('stil-werken-offline-ready', handleReady);

    // Also inspect CacheStorage in case files were already saved
    if ('caches' in window) {
      caches
        .open(OFFLINE_CACHE_NAME)
        .then((cache) => cache.keys())
        .then((keys) => {
          if (keys.length >= 10) {
            setIsOfflineReady(true);
          }
        })
        .catch(() => {
          // Ignore cache inspection error
        });
    }

    return () => window.removeEventListener('stil-werken-offline-ready', handleReady);
  }, []);

  const cacheAllForOffline = useCallback(async () => {
    if (typeof window === 'undefined' || !('caches' in window)) {
      setLastError('CacheStorage not available in this browser');
      return false;
    }

    setIsCaching(true);
    setLastError(null);

    const uniqueUrls = Array.from(new Set([...CORE_PWA_URLS, ...ALL_IMAGE_URLS]));
    setProgress({ done: 0, total: uniqueUrls.length });

    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      let completed = 0;
      let succeeded = 0;

      // Batch requests gently (4 at a time) so digiboard browsers stay smooth
      const batchSize = 4;
      for (let i = 0; i < uniqueUrls.length; i += batchSize) {
        const batch = uniqueUrls.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const req = new Request(url, { cache: 'reload' });
              const res = await fetch(req);
              if (res && res.ok) {
                await cache.put(url, res.clone());
                succeeded += 1;
              }
            } catch {
              // Individual file fallback — ignore transient error
            } finally {
              completed += 1;
              setProgress({ done: completed, total: uniqueUrls.length });
            }
          })
        );
      }

      // Also ask active service worker registration to update if available
      if ('serviceWorker' in navigator) {
        try {
          const reg = await navigator.serviceWorker.getRegistration();
          await reg?.update();
        } catch {
          // Ignore SW update issues in preview
        }
      }

      if (succeeded > 0) {
        try {
          window.localStorage.setItem(OFFLINE_FLAG_KEY, 'true');
        } catch {
          // Ignore storage error
        }
        setIsOfflineReady(true);
        return true;
      }

      setLastError('No assets could be saved');
      return false;
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Offline save failed');
      return false;
    } finally {
      setIsCaching(false);
    }
  }, []);

  return {
    isOfflineReady,
    isCaching,
    progress,
    lastError,
    totalAssetsCount: CORE_PWA_URLS.length + ALL_IMAGE_URLS.length,
    cacheAllForOffline,
  };
}
