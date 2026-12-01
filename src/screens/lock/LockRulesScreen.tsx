import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { Txt } from '../../components/Txt';
import type { RootStackParamList } from '../../navigation/types';
import { FREE_APP_LIMIT, unlockMinutesFor } from '../../services/unlock';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { night, spacing } from '../../theme';
import { AppGrid, NightRules } from './ui/Controls';
import { NightButton, NightHeading, NightShell, NightTop } from './ui/Night';

type Props = NativeStackScreenProps<RootStackParamList, 'LockRules'>;

export function LockRulesScreen({ navigation }: Props) {
  const { state, update } = useUnlock();
  const { subscribed, openPaywall } = useSubscription();
  return (
    <NightShell header={<NightTop onBack={() => navigation.goBack()} />} footer={<NightButton label="Done" onPress={() => navigation.goBack()} />}>
      <NightHeading title="Unlock rules" />
      <NightRules
        app={state.blockedApps[0] ?? 'Instagram'}
        questions={state.questionsPerUnlock}
        minutes={unlockMinutesFor(subscribed, state.unlockMinutes)}
        pro={subscribed}
        onQuestions={(questionsPerUnlock) => update({ questionsPerUnlock })}
        onMinutes={(unlockMinutes) => update({ unlockMinutes })}
        onLocked={openPaywall}
      />
      <View style={styles.apps}>
        <Txt variant="h3" style={{ color: night.white }}>
          Locked apps
        </Txt>
        {!subscribed ? (
          <Txt variant="small" style={{ color: night.faint }}>
            Free locks one app. Pro locks them all.
          </Txt>
        ) : null}
        <AppGrid
          selected={state.blockedApps}
          max={subscribed ? undefined : FREE_APP_LIMIT}
          onChange={(blockedApps) => update({ blockedApps })}
          onFull={openPaywall}
        />
      </View>
    </NightShell>
  );
}

const styles = StyleSheet.create({
  apps: { gap: spacing.md, marginTop: spacing.xxl },
});
