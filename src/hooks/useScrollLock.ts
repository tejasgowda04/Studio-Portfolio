import { useEffect } from 'react';

let activeLocks = 0;

function syncBodyOverflow() {
  if (typeof document === 'undefined') return;
  if (activeLocks > 0) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }
}

export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) {
      syncBodyOverflow();
      return;
    }

    activeLocks += 1;
    syncBodyOverflow();

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      syncBodyOverflow();
    };
  }, [locked]);
}
