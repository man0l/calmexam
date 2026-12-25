import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Txt } from '../../../components/Txt';
import { colors, layout, night, radii, spacing } from '../../../theme';

export function LiftedCard({ children, style, testID }: { children: ReactNode; style?: StyleProp<ViewStyle>; testID?: string }) {
  return (
    <View testID={testID} style={[styles.card, style]}>
      {children}
    </View>
  );
}

export interface StatItem {
  value: string;
  label: string;
  accent?: boolean;
}

export function StatPanel({ items, style }: { items: StatItem[]; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.panel, style]}>
      {items.map((item, i) => (
        <View key={item.label} style={[styles.stat, i > 0 && styles.divided]}>
          <Txt variant="title" style={[styles.num, { color: item.accent ? colors.mint : night.white }]}>
            {item.value}
          </Txt>
          <Txt variant="small" style={{ color: night.muted }}>
            {item.label}
          </Txt>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: night.lifted,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: night.liftedLine,
    borderTopColor: night.liftedTop,
    borderBottomWidth: layout.edge,
    borderBottomColor: night.liftedEdge,
    padding: spacing.xl,
  },
  panel: {
    flexDirection: 'row',
    paddingVertical: spacing.lg,
    borderRadius: radii.card,
    backgroundColor: night.raised,
    borderWidth: 1,
    borderColor: night.liftedLine,
  },
  stat: { flex: 1, alignItems: 'center' },
  divided: { borderLeftWidth: 1, borderLeftColor: night.liftedLine },
  num: { fontVariant: ['tabular-nums'] },
});
