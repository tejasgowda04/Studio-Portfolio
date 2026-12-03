import React, { createContext, useCallback, useContext, useState } from 'react';
import { useDeviceCapability } from '../hooks/useDeviceCapability';

interface PreviewQueueContextValue {
  activeIds: string[];
  requestSlot: (id: string) => void;
  releaseSlot: (id: string) => void;
}

const PreviewQueueContext = createContext<PreviewQueueContextValue>({
  activeIds: [],
  requestSlot: () => {},
  releaseSlot: () => {},
});

export const PreviewQueueProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isDesktop, isLowPower } = useDeviceCapability();
  const limit = isLowPower ? 1 : isDesktop ? 2 : 1;
  const [activeIds, setActiveIds] = useState<string[]>([]);

  const requestSlot = useCallback(
    (id: string) => {
      setActiveIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        if (next.length > limit) {
          return next.slice(next.length - limit);
        }
        return next;
      });
    },
    [limit]
  );

  const releaseSlot = useCallback((id: string) => {
    setActiveIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : prev));
  }, []);

  return (
    <PreviewQueueContext.Provider value={{ activeIds, requestSlot, releaseSlot }}>
      {children}
    </PreviewQueueContext.Provider>
  );
};

export function usePreviewQueue() {
  return useContext(PreviewQueueContext);
}
