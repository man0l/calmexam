import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { Txt } from '../../components/Txt';
import type { RootStackParamList } from '../../navigation/types';
import { unlockMinutesFor } from '../../services/unlock';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { colors, night, spacing } from '../../theme';
import { NightRules } from './ui/Controls';
import { LockedApps } from './ui/LockedApps';
import { NightButton, NightHeading, NightShell, NightTop } from './ui/Night';

type Props = NativeStackScreenProps<RootStackParamList, 'LockRules'>;

export function LockRulesScreen({ navigation }: Props) {
  const { state, update, appName } = useUnlock();
  const { subscribed, openPaywall } = useSubscription();
  return (
    <NightShell header={<NightTop onBack={() => navigation.goBack()} />} footer={<NightButton label="Done" onPress={() => navigation.goBack()} />}>
      <NightHeading title="Unlock rules" />
      <NightRules
        app={appName}
        questions={state.questionsPerUnlock}
        minutes={unlockMinutesFor(subscribed, state.unlockMinutes)}
        pro={subscribed}
        onQuestions={(questionsPerUnlock) => update({ questionsPerUnlock })}
        onMinutes={(unlockMinutes) => update({ unlockMinutes })}
        onLocked={() => openPaywall('lock_rules')}
      />
      <View style={styles.apps}>
        <View style={styles.head}>
          <Txt variant="h3" style={{ color: night.white }}>
            Locked apps
          </Txt>
          <Txt testID="apps-change" variant="label" style={{ color: colors.mint }} onPress={() => navigation.navigate('LockApps')}>
            Change
          </Txt>
        </View>
        {!subscribed ? (
          <Txt variant="small" style={{ color: night.faint }}>
            Free locks one app. Pro locks them all.
          </Txt>
        ) : null}
        <LockedApps names={state.blockedApps} />
      </View>
    </NightShell>
  );
}

const styles = StyleSheet.create({
  apps: { gap: spacing.md, marginTop: spacing.xxl },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
