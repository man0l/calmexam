import type { FamilyActivityPickerSelectionEvent } from 'expo-app-blocker';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Txt } from '../../../components/Txt';
import { canBlock, hasBlockAccess, requestBlockAccess, saveLockedApps } from '../../../services/blocker';
import { overFreeLimit } from '../../../services/unlock';
import { useUnlock } from '../../../store/UnlockContext';
import { night, radii, spacing } from '../../../theme';
import type { AppChooserProps } from './appChoice';
import { NightButton, NightCard } from './Night';

const Picker = canBlock ? (require('expo-app-blocker') as typeof import('expo-app-blocker')).FamilyActivityPickerView : null;

export const nativeChooser = true;

export function AppChooser({ max, onChoice }: AppChooserProps) {
  const { state, update } = useUnlock();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [initial] = useState(state.appSelection ?? '');
  const [initialCount] = useState(state.lockedCount);

  useEffect(() => {
    hasBlockAccess().then(setAllowed);
  }, []);

  useEffect(() => {
    onChoice({ apps: initialCount, categories: 0, over: false, save: async () => true });
  }, [initialCount, onChoice]);

  const change = (e: FamilyActivityPickerSelectionEvent) => {
    const count = e.totalApps + e.totalCategories;
    onChoice({
      apps: e.totalApps,
      categories: e.totalCategories,
      over: max !== undefined && overFreeLimit(e.totalApps, e.totalCategories),
      save: async () => {
        const items = e.items.filter((i) => i.type === 'app' || i.type === 'category');
        const saved = await saveLockedApps(items);
        if (saved) update({ appSelection: e.selectionData, lockedCount: count, blockedApps: [] });
        return saved;
      },
    });
  };

  if (allowed === false) {
    return (
      <NightCard style={styles.notice}>
        <Txt variant="small" style={{ color: night.muted }}>
          Screen Time isn’t connected yet, so Apple can’t show your apps.
        </Txt>
        <NightButton testID="apps-connect" variant="quiet" label="Connect Screen Time" onPress={() => requestBlockAccess().then(setAllowed)} />
      </NightCard>
    );
  }

  return (
    <View style={styles.frame}>
      {allowed && Picker ? <Picker initialSelection={initial} theme="dark" onSelectionChange={change} style={styles.picker} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    minHeight: 360,
    borderRadius: radii.option,
    overflow: 'hidden',
    backgroundColor: night.bgDeep,
    borderWidth: 1,
    borderColor: night.line,
  },
  picker: { flex: 1 },
  notice: { gap: spacing.md },
});
