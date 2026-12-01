import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { formatClock, PACE_SECONDS } from '../services/unlock';
import { colors } from '../theme';
import { Txt } from './Txt';

interface Props {
  seconds: number;
  pace?: number;
  size?: number;
}

export function PaceRing({ seconds, pace = PACE_SECONDS, size = 64 }: Props) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, seconds / pace);
  const over = seconds > pace;
  return (
    <View
      style={{ width: size, height: size }}
      accessibilityLabel={`${formatClock(seconds)} used, SAT pace is ${formatClock(pace)}`}
    >
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.inset} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={over ? colors.sandEdge : colors.primary}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`}
          strokeDashoffset={circ * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        <Txt variant="label" style={styles.num}>
          {formatClock(seconds)}
        </Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  num: { fontVariant: ['tabular-nums'] },
});
