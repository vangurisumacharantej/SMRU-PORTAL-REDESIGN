import { useEffect, useRef, useState } from 'react';

export interface NetworkStatusState {
  isOnline: boolean;
  showBackOnline: boolean;
  dismissBackOnline: () => void;
}

/**
 * Monitors browser connectivity via navigator.onLine and window online/offline events.
 * Note: Browser connectivity status does not guarantee that external backend servers are reachable.
 */
export function useNetworkStatus(): NetworkStatusState {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [showBackOnline, setShowBackOnline] = useState(false);
  const wasOfflineRef = useRef<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearTimer = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const handleOffline = () => {
      clearTimer();
      wasOfflineRef.current = true;
      setShowBackOnline(false);
      setIsOnline(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      if (wasOfflineRef.current) {
        wasOfflineRef.current = false;
        clearTimer();
        setShowBackOnline(true);
        timerRef.current = window.setTimeout(() => {
          setShowBackOnline(false);
          timerRef.current = null;
        }, 3000);
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      clearTimer();
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  const dismissBackOnline = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setShowBackOnline(false);
  };

  return { isOnline, showBackOnline, dismissBackOnline };
}
