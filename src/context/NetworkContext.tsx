import type { ReactNode } from 'react';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { NetworkContext } from './networkStore';

export function NetworkProvider({ children }: { children: ReactNode }) {
  const status = useNetworkStatus();
  return <NetworkContext.Provider value={status}>{children}</NetworkContext.Provider>;
}
