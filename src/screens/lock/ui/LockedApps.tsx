import { StyleSheet, View } from 'react-native';
import { spacing } from '../../../theme';
import { AppTile, LockedTile } from './Art';

export function LockedApps({ names, size }: { names: string[]; size?: number }) {
  return (
    <View style={[styles.tiles, size !== undefined && styles.wide]}>
      {names.map((a) => (
        <LockedTile key={a} app={a} size={size} />
      ))}
    </View>
  );
}

export function AppMark({ app, size }: { app: string; size: number }) {
  return <AppTile app={app} size={size} />;
}

const styles = StyleSheet.create({
  wide: { marginHorizontal: -spacing.sm },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});
