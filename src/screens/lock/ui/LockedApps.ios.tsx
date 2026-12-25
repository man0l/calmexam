import { requireNativeViewManager } from 'expo-modules-core';
import { useMemo, type ComponentType } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';
import { Txt } from '../../../components/Txt';
import type { LockedItem } from '../../../services/blockerCommon';
import { lockedItems } from '../../../services/blocker';
import { useUnlock } from '../../../store/UnlockContext';
import { appTiles, night, spacing } from '../../../theme';
import { AppTile, LockedTile } from './Art';

interface NativeProps {
  tokens: LockedItem[];
  iconSize: number;
  showNames: boolean;
  limit: number;
  style?: StyleProp<ViewStyle>;
}

const TILE_ICON = 48;
const TILE_LIMIT = 5;
const NAME_HEIGHT = 24;

let NativeLockedApps: ComponentType<NativeProps> | null = null;
try {
  NativeLockedApps = requireNativeViewManager<NativeProps>('LockedApps');
} catch {
  NativeLockedApps = null;
}

function useTokens(): LockedItem[] {
  const { state } = useUnlock();
  return useMemo(() => (state.appSelection === null && state.lockedCount === 0 ? [] : lockedItems().map(({ type, token }) => ({ type, token }))), [state.appSelection, state.lockedCount]);
}

export function LockedApps({ names, size }: { names: string[]; size?: number }) {
  const tokens = useTokens();
  if (names.length || !NativeLockedApps || !tokens.length) {
    return (
      <View style={[styles.tiles, size !== undefined && styles.wide]}>
        {names.map((a) => (
          <LockedTile key={a} app={a} size={size} />
        ))}
      </View>
    );
  }
  const more = tokens.length - TILE_LIMIT;
  return (
    <View style={styles.row}>
      <NativeLockedApps tokens={tokens} iconSize={TILE_ICON} showNames limit={TILE_LIMIT} style={styles.native} />
      {more > 0 ? (
        <Txt variant="label" style={{ color: night.muted }}>
          {`+${more} more`}
        </Txt>
      ) : null}
    </View>
  );
}

export function AppMark({ app, size }: { app: string; size: number }) {
  const tokens = useTokens();
  if (app in appTiles || !NativeLockedApps || !tokens.length) return <AppTile app={app} size={size} />;
  return <NativeLockedApps tokens={tokens} iconSize={size} showNames={false} limit={1} style={{ width: size, height: size }} />;
}

const styles = StyleSheet.create({
  wide: { marginHorizontal: -spacing.sm },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
  row: { gap: spacing.sm },
  native: { width: '100%', height: TILE_ICON + NAME_HEIGHT },
});
