import { createContext, useContext } from 'react';
import type { NetworkStatusState } from '../hooks/useNetworkStatus';

export const NetworkContext = createContext<NetworkStatusState | undefined>(undefined);

export function useNetwork(): NetworkStatusState {
  const ctx = useContext(NetworkContext);
  if (!ctx) {
    throw new Error('useNetwork must be used within a NetworkProvider');
  }
  return ctx;
}
