import { StyleSheet, View } from 'react-native';
import { spacing } from '../../../theme';
import { AppTile, LockedTile } from './Art';

export function LockedApps({ names }: { names: string[] }) {
  return (
    <View style={styles.tiles}>
      {names.map((a) => (
        <LockedTile key={a} app={a} />
      ))}
    </View>
  );
}

export function AppMark({ app, size }: { app: string; size: number }) {
  return <AppTile app={app} size={size} />;
}

const styles = StyleSheet.create({
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});
