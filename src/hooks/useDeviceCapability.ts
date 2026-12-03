import { useEffect, useState } from 'react';

export interface DeviceCapability {
  isFinePointer: boolean;
  canHover: boolean;
  isDesktop: boolean;
  isLowPower: boolean;
}

function getCapability(): DeviceCapability {
  if (typeof window === 'undefined') {
    return {
      isFinePointer: true,
      canHover: true,
      isDesktop: true,
      isLowPower: false,
    };
  }

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const isDesktop = window.matchMedia('(min-width: 860px)').matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  const saveData = Boolean(nav.connection?.saveData);
  const isLowPower = saveData || (!isFinePointer && cores <= 4);

  return { isFinePointer, canHover, isDesktop, isLowPower };
}

export function useDeviceCapability(): DeviceCapability {
  const [cap, setCap] = useState<DeviceCapability>(getCapability);

  useEffect(() => {
    const mqFine = window.matchMedia('(pointer: fine)');
    const mqHover = window.matchMedia('(hover: hover)');
    const mqDesktop = window.matchMedia('(min-width: 860px)');

    const update = () => setCap(getCapability());
    mqFine.addEventListener('change', update);
    mqHover.addEventListener('change', update);
    mqDesktop.addEventListener('change', update);

    return () => {
      mqFine.removeEventListener('change', update);
      mqHover.removeEventListener('change', update);
      mqDesktop.removeEventListener('change', update);
    };
  }, []);

  return cap;
}
