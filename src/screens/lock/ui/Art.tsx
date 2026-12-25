import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, RadialGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { Icon } from '../../../components/Icon';
import { Txt } from '../../../components/Txt';
import { appTiles, colors, fonts, night, nightType, radii, spacing } from '../../../theme';
import { APP_LOGOS } from './appLogos';
import { Stone } from './Stone';

export const SOCIAL_APPS = ['Instagram', 'TikTok', 'Snapchat', 'WhatsApp', 'Facebook'];

const ACCENT_SHIFT = 0.7;

const GENERIC_MARK = 0.54;

export function AppTile({ app, size = 48, dim }: { app: string; size?: number; dim?: boolean }) {
  const known = app in appTiles;
  const tile = appTiles[app] ?? { bg: night.raised, fg: night.white, glyph: app.slice(0, 1) };
  const logo = APP_LOGOS[app];
  const radius = size * 0.26;
  const mark = logo ? size * logo.scale : 0;
  return (
    <View
      accessibilityLabel={app}
      style={[styles.tile, { width: size, height: size, borderRadius: radius, backgroundColor: tile.bg }, dim && styles.dim]}
    >
      {tile.gradient ? (
        <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
          <Defs>
            <RadialGradient id={`tile-${app}`} cx="30%" cy="107%" r="150%" fx="30%" fy="107%">
              {tile.gradient.map((s) => (
                <Stop key={s.offset} offset={s.offset} stopColor={s.color} />
              ))}
            </RadialGradient>
          </Defs>
          <Rect width={size} height={size} rx={radius} fill={`url(#tile-${app})`} />
        </Svg>
      ) : null}
      {logo ? (
        <Svg width={mark} height={mark} viewBox="-1 -1 26 26">
          {(tile.accents ?? []).map((color, i) => (
            <Path key={color} d={logo.d} fill={color} transform={`translate(${i ? ACCENT_SHIFT : -ACCENT_SHIFT} ${i ? ACCENT_SHIFT : -ACCENT_SHIFT})`} />
          ))}
          <Path d={logo.d} fill={tile.fg} stroke={tile.outline} strokeWidth={tile.outline ? 1.4 : 0} strokeLinejoin="round" />
        </Svg>
      ) : known ? (
        <Txt variant="label" style={{ color: tile.fg, fontSize: size * 0.34, lineHeight: size * 0.42, fontFamily: fonts.bold }}>
          {tile.glyph}
        </Txt>
      ) : (
        <Icon name="lock" color="mint" size={size * GENERIC_MARK} />
      )}
    </View>
  );
}

export function AppRow({ apps, size = 44 }: { apps: string[]; size?: number }) {
  return (
    <View style={styles.row} accessibilityLabel={apps.join(', ')}>
      {apps.map((a) => (
        <AppTile key={a} app={a} size={size} />
      ))}
    </View>
  );
}

export function LockedTile({ app, size = 56 }: { app: string; size?: number }) {
  return (
    <View style={{ width: size + spacing.xl, alignItems: 'center', gap: spacing.xs }}>
      <View>
        <AppTile app={app} size={size} dim />
        <View style={styles.badge}>
          <Icon name="lock" color="lagoon" size={12} />
        </View>
      </View>
      <Txt variant="caption" numberOfLines={1} style={{ color: night.muted }}>
        {app}
      </Txt>
    </View>
  );
}

export function ShieldMock({ app, minutes }: { app: string; minutes: number }) {
  return (
    <View style={styles.phone}>
      <View style={styles.notch} />
      <View style={styles.shieldTop}>
        <AppTile app={app} size={30} />
        <Txt variant="label" style={{ color: night.muted }}>
          {app}
        </Txt>
      </View>
      <Stone size={150} glow={0.7} ripples={2} locked />
      <Txt variant="h2" align="center" style={{ color: night.white }}>
        {`${app} is resting`}
      </Txt>
      <Txt variant="small" align="center" style={{ color: night.muted }}>
        {`One SAT question opens it for ${minutes} minutes`}
      </Txt>
      <View style={styles.shieldBtn}>
        <Txt variant="label" style={{ color: colors.lagoonEdge }}>
          Answer to unlock
        </Txt>
      </View>
    </View>
  );
}

interface ChartProps {
  width: number;
  goal: number;
}

export function PracticeChart({ width, goal }: ChartProps) {
  const h = 210;
  const padX = 8;
  const top = 52;
  const bottom = h - 28;
  const w = width - padX * 2;
  const with_ = `M${padX} ${bottom} C ${padX + w * 0.35} ${bottom - 6}, ${padX + w * 0.55} ${top + 50}, ${padX + w} ${top}`;
  const without = `M${padX} ${bottom} C ${padX + w * 0.4} ${bottom - 2}, ${padX + w * 0.7} ${bottom - 10}, ${padX + w} ${bottom - 14}`;
  const area = `${with_} L ${padX + w} ${bottom} L ${padX} ${bottom} Z`;
  return (
    <Svg width={width} height={h}>
      <Defs>
        <LinearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={night.glow} stopOpacity={0.35} />
          <Stop offset="1" stopColor={night.glow} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <Line key={f} x1={padX} x2={padX + w} y1={top + (bottom - top) * f} y2={top + (bottom - top) * f} stroke={night.line} strokeDasharray="3 5" />
      ))}
      <Line x1={padX} x2={padX + w} y1={bottom} y2={bottom} stroke={night.line} />
      <Path d={area} fill="url(#chartArea)" />
      <Path d={without} stroke={night.faint} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d={with_} stroke={night.glow} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Circle cx={padX + w} cy={top} r={7} fill={night.glow} />
      <Circle cx={padX + w} cy={top} r={13} fill={night.glow} opacity={0.2} />
      <SvgText x={padX + w - 14} y={top - 12} fill={night.white} fontSize={nightType.chartStrong.fontSize} fontFamily={fonts.semibold} textAnchor="end">
        {`${goal} goal`}
      </SvgText>
      <Circle cx={padX + 6} cy={10} r={5} fill={night.glow} />
      <SvgText x={padX + 16} y={14} fill={night.muted} fontSize={nightType.chart.fontSize} fontFamily={fonts.medium}>
        With CalmLock
      </SvgText>
      <Circle cx={padX + 6} cy={30} r={5} fill={night.faint} />
      <SvgText x={padX + 16} y={34} fill={night.faint} fontSize={nightType.chart.fontSize} fontFamily={fonts.medium}>
        Scrolling alone
      </SvgText>
      <SvgText x={padX} y={h - 6} fill={night.faint} fontSize={nightType.chart.fontSize} fontFamily={fonts.regular}>
        Today
      </SvgText>
      <SvgText x={padX + w} y={h - 6} fill={night.faint} fontSize={nightType.chart.fontSize} fontFamily={fonts.regular} textAnchor="end">
        Test day
      </SvgText>
    </Svg>
  );
}

export function PermissionMock() {
  return (
    <View style={styles.sheet} accessibilityLabel="Preview of the iPhone Screen Time permission prompt">
      <View style={styles.sheetBody}>
        <Txt variant="h3" align="center" style={{ color: night.sheetInk }}>
          “CalmLock” Would Like to Access Screen Time
        </Txt>
        <Txt variant="caption" align="center" style={{ color: night.sheetInk }}>
          Providing CalmLock access to Screen Time may allow it to see your activity data, restrict content, and limit the usage of
          apps and websites.
        </Txt>
      </View>
      <View style={styles.sheetRow}>
        <View style={[styles.sheetBtn, styles.sheetBtnOn]}>
          <Txt variant="bodyStrong" style={{ color: night.sheetBlue }}>
            Continue
          </Txt>
        </View>
        <View style={styles.sheetDivider} />
        <View style={styles.sheetBtn}>
          <Txt variant="body" style={{ color: night.sheetBlue }}>
            Don’t Allow
          </Txt>
        </View>
      </View>
      <View style={styles.pointer}>
        <Svg width={34} height={34} viewBox="0 0 24 24">
          <Path d="M12 20V5M6 11l6-6 6 6" stroke={night.glow} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
  dim: { opacity: 0.55 },
  badge: {
    position: 'absolute',
    right: -6,
    bottom: -6,
    width: 24,
    height: 24,
    borderRadius: radii.chip,
    backgroundColor: colors.mint,
    borderWidth: 2,
    borderColor: night.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phone: {
    width: 248,
    alignSelf: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    borderRadius: radii.phone,
    backgroundColor: night.bgDeep,
    borderWidth: 6,
    borderColor: night.raised,
  },
  notch: { width: 72, height: 18, borderRadius: radii.chip, backgroundColor: night.raised, marginBottom: spacing.xs },
  shieldTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, alignSelf: 'flex-start' },
  shieldBtn: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
    borderRadius: radii.button,
    backgroundColor: colors.mint,
  },
  sheet: { alignSelf: 'center', width: 280, borderRadius: radii.input, backgroundColor: night.sheet, overflow: 'visible' },
  sheetBody: { padding: spacing.lg, gap: spacing.xs },
  sheetRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: night.sheetLine },
  sheetBtn: { flex: 1, alignItems: 'center', paddingVertical: spacing.md },
  sheetBtnOn: { borderRadius: 0 },
  sheetDivider: { width: 1, backgroundColor: night.sheetLine },
  pointer: { position: 'absolute', left: 53, bottom: -44 },
});
