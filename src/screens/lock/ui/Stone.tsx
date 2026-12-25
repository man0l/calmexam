import { useId, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { night } from '../../../theme';

interface Props {
  size?: number;
  glow?: number;
  ripples?: number;
  locked?: boolean;
  hero?: boolean;
  children?: ReactNode;
}

const STONE = 'M100 52c30 0 54 16 56 44 2 30-24 52-58 52s-56-18-55-48c1-28 27-48 57-48z';

export function Stone({ size = 240, glow = 0.6, ripples = 3, locked, hero, children }: Props) {
  const g = Math.max(0, Math.min(1, glow));
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <View style={{ width: size, height: size }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
          <RadialGradient id={`halo${id}`} cx="50%" cy="52%" r="50%">
            <Stop offset="0" stopColor={night.glow} stopOpacity={0.18 + g * 0.32} />
            <Stop offset="0.6" stopColor={night.glow} stopOpacity={0.04 + g * 0.08} />
            <Stop offset="1" stopColor={night.glow} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id={`body${id}`} cx="40%" cy="30%" r="80%">
            <Stop offset="0" stopColor={night.stoneTop} />
            <Stop offset="0.45" stopColor={night.stoneMid} />
            <Stop offset="1" stopColor={night.stoneLow} />
          </RadialGradient>
          <RadialGradient id={`shine${id}`} cx="38%" cy="30%" r="30%">
            <Stop offset="0" stopColor={night.white} stopOpacity={0.9} />
            <Stop offset="1" stopColor={night.white} stopOpacity={0} />
          </RadialGradient>
          {hero ? (
            <>
              <RadialGradient id={`aura${id}`} cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={night.stoneMid} stopOpacity={0.75 * g} />
                <Stop offset="0.6" stopColor={night.stoneMid} stopOpacity={0.4 * g} />
                <Stop offset="1" stopColor={night.stoneMid} stopOpacity={0} />
              </RadialGradient>
              <LinearGradient id={`rim${id}`} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={night.white} stopOpacity={0.95} />
                <Stop offset="0.45" stopColor={night.white} stopOpacity={0.1} />
                <Stop offset="1" stopColor={night.stoneTop} stopOpacity={0.45} />
              </LinearGradient>
            </>
          ) : null}
        </Defs>
        <Ellipse cx="100" cy="104" rx="100" ry="96" fill={`url(#halo${id})`} />
        {hero ? <Ellipse cx="100" cy="98" rx="92" ry="88" fill={`url(#aura${id})`} /> : null}
        <G opacity={hero ? 1 : 0.55}>
          {Array.from({ length: ripples }, (_, i) => (
            <Ellipse
              key={i}
              cx="100"
              cy="150"
              rx={64 + i * 18}
              ry={12 + i * 5}
              fill="none"
              stroke={night.glow}
              strokeOpacity={0.35 - i * 0.09}
              strokeWidth={1.2}
            />
          ))}
        </G>
        <Ellipse cx="100" cy="150" rx="54" ry="9" fill={night.stoneShadow} />
        <Path d={STONE} fill={`url(#body${id})`} />
        <Path d={STONE} fill={`url(#shine${id})`} />
        {hero ? <Path d={STONE} fill="none" stroke={`url(#rim${id})`} strokeWidth={1.4} /> : null}
        {locked ? (
          <G>
            <Path d="M88 98v-8a12 12 0 0 1 24 0v8" fill="none" stroke={night.bg} strokeWidth={5} strokeLinecap="round" />
            <Path d="M82 98h36a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H82a4 4 0 0 1-4-4v-20a4 4 0 0 1 4-4z" fill={night.bg} />
            <Ellipse cx="100" cy="111" rx="3.5" ry="3.5" fill={night.glow} />
          </G>
        ) : null}
      </Svg>
      {children ? <View style={styles.center}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', paddingTop: 8 },
});
