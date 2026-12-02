import type { NavigationContainerRefWithCurrent } from '@react-navigation/native';
import { useCallback, useEffect } from 'react';
import { AppState } from 'react-native';
import type { RootStackParamList } from '../navigation/types';
import { canBlock, onShieldTap, takeShieldTap } from '../services/blocker';

export function useShieldTaps(nav: NavigationContainerRefWithCurrent<RootStackParamList>, enabled: boolean) {
  const open = useCallback(() => {
    if (!nav.isReady()) return;
    if (nav.getCurrentRoute()?.name === 'Unlock') return;
    nav.navigate('Unlock', undefined);
  }, [nav]);

  const drain = useCallback(() => {
    if (takeShieldTap()) open();
  }, [open]);

  useEffect(() => {
    if (!canBlock || !enabled) return;
    const stop = onShieldTap(drain);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') drain();
    });
    return () => {
      stop();
      sub.remove();
    };
  }, [drain, enabled]);

  return drain;
}
