import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Icon } from '../../../components/Icon';
import { Txt } from '../../../components/Txt';
import { tapHaptic } from '../../../services/haptics';
import { useMarkReady } from '../../../store/DemoReadyContext';
import { colors, layout, night, radii, spacing } from '../../../theme';

interface ShellProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  edges?: Edge[];
  contentStyle?: ViewStyle;
  glow?: 'top' | 'center' | 'none';
  scroll?: boolean;
  startAt?: number;
}

export function NightGlow({ position }: { position: 'top' | 'center' }) {
  const cy = position === 'top' ? '18%' : '42%';
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <RadialGradient id="nightGlow" cx="50%" cy={cy} rx="75%" ry="45%" fx="50%" fy={cy}>
            <Stop offset="0" stopColor={night.glow} stopOpacity={0.22} />
            <Stop offset="0.55" stopColor={night.glow} stopOpacity={0.04} />
            <Stop offset="1" stopColor={night.bg} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#nightGlow)" />
      </Svg>
    </View>
  );
}

export function NightShell({ children, header, footer, edges = ['top', 'bottom'], contentStyle, glow = 'top', scroll = true, startAt }: ShellProps) {
  const scrollRef = useRef<ScrollView>(null);
  const [scrolled, setScrolled] = useState(startAt === undefined);
  useMarkReady(scrolled);
  useEffect(() => {
    if (startAt === undefined) return;
    scrollRef.current?.scrollTo({ y: startAt, animated: false });
    const id = requestAnimationFrame(() => setScrolled(true));
    return () => cancelAnimationFrame(id);
  }, [startAt]);
  const body = (
    <View style={[styles.inner, !scroll && styles.flex]}>{children}</View>
  );
  return (
    <SafeAreaView style={styles.shell} edges={[...edges, 'left', 'right']}>
      {glow !== 'none' ? <NightGlow position={glow} /> : null}
      {header ? <View style={styles.header}>{header}</View> : null}
      {scroll ? (
        <ScrollView ref={scrollRef} style={styles.flex} contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>
          {body}
        </ScrollView>
      ) : (
        <View style={[styles.flex, styles.content, contentStyle]}>{body}</View>
      )}
      {footer ? (
        <View style={styles.footer}>
          <View style={styles.inner}>{footer}</View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

export function NightTop({ onBack, progress, right, icon = 'back' }: { onBack?: () => void; progress?: number; right?: ReactNode; icon?: 'back' | 'close' }) {
  return (
    <View style={styles.top}>
      <View style={styles.topSide}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={icon === 'close' ? 'Close' : 'Back'}
            onPress={onBack}
            hitSlop={8}
            style={({ pressed }) => [styles.round, pressed && { backgroundColor: night.raisedPressed }]}
          >
            <Icon name={icon} color="lagoonMuted" />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.flex}>
        {progress !== undefined ? (
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${Math.max(0.04, Math.min(1, progress)) * 100}%` }]} />
          </View>
        ) : null}
      </View>
      <View style={[styles.topSide, styles.topEnd]}>{right}</View>
    </View>
  );
}

type ButtonVariant = 'mint' | 'quiet' | 'link';

export function NightButton({
  label,
  onPress,
  variant = 'mint',
  disabled,
  testID,
}: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  testID?: string;
}) {
  const tactile = variant !== 'link';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
      style={[styles.btnWrap, disabled && styles.disabled]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.btn,
            variant === 'mint' && { backgroundColor: pressed ? night.mintPressed : colors.mint, borderBottomColor: night.mintEdge },
            variant === 'quiet' && { backgroundColor: pressed ? night.raisedPressed : night.raised, borderBottomColor: night.raisedEdge, borderWidth: 1, borderColor: night.line },
            variant === 'link' && styles.link,
            tactile && { borderBottomWidth: pressed ? 0 : layout.edge, marginTop: pressed ? layout.edge : 0 },
          ]}
        >
          <Txt variant="button" style={{ color: variant === 'mint' ? colors.lagoonEdge : variant === 'quiet' ? night.white : colors.mint }}>
            {label}
          </Txt>
        </View>
      )}
    </Pressable>
  );
}

export function NightCard({ children, style, glow, testID }: { children: ReactNode; style?: StyleProp<ViewStyle>; glow?: boolean; testID?: string }) {
  return (
    <View testID={testID} style={[styles.card, glow && styles.cardGlow, style]}>
      {children}
    </View>
  );
}

export function NightOption({
  title,
  caption,
  selected,
  onPress,
  leading,
  testID,
}: {
  title: string;
  caption?: string;
  selected?: boolean;
  onPress: () => void;
  leading?: ReactNode;
  testID?: string;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      onPress={() => {
        tapHaptic();
        onPress();
      }}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.option,
            selected && styles.optionOn,
            { borderBottomWidth: pressed ? 1 : layout.edge, marginTop: pressed ? layout.edge - 1 : 0 },
          ]}
        >
          {leading}
          <View style={styles.flex}>
            <Txt variant="bodyStrong" style={{ color: night.white }}>
              {title}
            </Txt>
            {caption ? (
              <Txt variant="small" style={{ color: night.muted }}>
                {caption}
              </Txt>
            ) : null}
          </View>
          <View style={[styles.radio, selected && styles.radioOn]}>{selected ? <Icon name="check" color="lagoon" size={14} /> : null}</View>
        </View>
      )}
    </Pressable>
  );
}

export function NightHeading({ title, subtitle, align = 'left', kicker }: { title: string; subtitle?: string; align?: 'left' | 'center'; kicker?: string }) {
  return (
    <View style={[styles.heading, align === 'center' && styles.center]}>
      {kicker ? (
        <Txt variant="captionStrong" align={align} style={{ color: colors.mint }}>
          {kicker}
        </Txt>
      ) : null}
      <Txt variant="title" align={align} style={{ color: night.white }}>
        {title}
      </Txt>
      {subtitle ? (
        <Txt variant="body" align={align} style={{ color: night.muted }}>
          {subtitle}
        </Txt>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: 'center' },
  shell: { flex: 1, backgroundColor: night.bg },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, width: '100%', maxWidth: layout.maxContentWidth + spacing.xl * 2, alignSelf: 'center' },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.xxxl, flexGrow: 1 },
  inner: { width: '100%', maxWidth: layout.maxContentWidth, alignSelf: 'center' },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.lg },
  top: { flexDirection: 'row', alignItems: 'center', minHeight: layout.closeSize + spacing.sm, gap: spacing.md },
  topSide: { width: layout.closeSize },
  topEnd: { alignItems: 'flex-end', width: 'auto', minWidth: layout.closeSize },
  round: {
    width: layout.closeSize,
    height: layout.closeSize,
    borderRadius: radii.chip,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: night.raised,
  },
  track: { height: 6, borderRadius: radii.chip, backgroundColor: night.line, overflow: 'hidden' },
  fill: { height: 6, borderRadius: radii.chip, backgroundColor: colors.mint },
  btnWrap: { width: '100%', minHeight: layout.buttonHeight + layout.edge },
  btn: { minHeight: layout.buttonHeight, borderRadius: radii.button, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  link: { backgroundColor: 'transparent', minHeight: 44 },
  disabled: { opacity: 0.4 },
  card: {
    backgroundColor: night.raised,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: night.line,
    borderBottomWidth: layout.edge,
    borderBottomColor: night.raisedEdge,
    padding: spacing.xl,
  },
  cardGlow: { borderColor: night.lineStrong },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: layout.optionMinHeight + spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.option,
    backgroundColor: night.raised,
    borderWidth: 1.5,
    borderColor: night.line,
    borderBottomColor: night.raisedEdge,
  },
  optionOn: { borderColor: colors.mint, borderBottomColor: night.mintEdge, backgroundColor: night.raisedPressed },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radii.chip,
    borderWidth: 2,
    borderColor: night.faint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { backgroundColor: colors.mint, borderColor: colors.mint },
  heading: { gap: spacing.sm, marginBottom: spacing.xxl },
});
