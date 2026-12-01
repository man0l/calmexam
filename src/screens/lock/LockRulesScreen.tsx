import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { Button } from '../../components/Button';
import { ScreenShell } from '../../components/ScreenShell';
import { TopBar } from '../../components/TopBar';
import { Txt } from '../../components/Txt';
import type { RootStackParamList } from '../../navigation/types';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { spacing } from '../../theme';
import { AppPicker, RulesEditor } from './LockControls';

type Props = NativeStackScreenProps<RootStackParamList, 'LockRules'>;

export function LockRulesScreen({ navigation }: Props) {
  const { state, update } = useUnlock();
  const { subscribed, openPaywall } = useSubscription();
  return (
    <ScreenShell
      header={<TopBar onBack={() => navigation.goBack()} />}
      footer={<Button label="Done" onPress={() => navigation.goBack()} />}
    >
      <View style={styles.head}>
        <Txt variant="title">Unlock rules</Txt>
      </View>
      <RulesEditor
        questions={state.questionsPerUnlock}
        minutes={state.unlockMinutes}
        pro={subscribed}
        onQuestions={(questionsPerUnlock) => update({ questionsPerUnlock })}
        onMinutes={(unlockMinutes) => update({ unlockMinutes })}
        onLocked={openPaywall}
      />
      <View style={styles.apps}>
        <Txt variant="h3">Locked apps</Txt>
        <AppPicker selected={state.blockedApps} onChange={(blockedApps) => update({ blockedApps })} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  head: { marginBottom: spacing.xxl },
  apps: { gap: spacing.md, marginTop: spacing.xxl },
});
