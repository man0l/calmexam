import { useEffect } from 'react';
import { useUnlock } from '../../../store/UnlockContext';
import type { AppChooserProps } from './appChoice';
import { AppGrid } from './Controls';

export const nativeChooser = false;

export function AppChooser({ max, onChoice, onFull }: AppChooserProps) {
  const { state, update } = useUnlock();
  const count = state.blockedApps.length;
  useEffect(() => {
    onChoice({ apps: count, categories: 0, over: false, save: async () => true });
  }, [count, onChoice]);
  return <AppGrid selected={state.blockedApps} max={max} onChange={(blockedApps) => update({ blockedApps })} onFull={onFull} />;
}
