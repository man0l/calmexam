import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useWeakTopics } from '../../hooks/useWeakTopics';
import type { RootStackParamList } from '../../navigation/types';
import { randomSeed } from '../../services/practice';
import { EMERGENCY_MINUTES, unlockMinutesFor } from '../../services/unlock';
import { useProfile } from '../../store/ProfileContext';
import { useProgress } from '../../store/ProgressContext';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { UnlockChallenge } from './UnlockChallenge';

type Props = NativeStackScreenProps<RootStackParamList, 'Unlock'>;

const DEFAULT_APP = 'Instagram';

export function UnlockChallengeScreen({ navigation, route }: Props) {
  const params = route.params ?? {};
  const { profile } = useProfile();
  const { recordAnswer } = useProgress();
  const { subscribed } = useSubscription();
  const { state, emergencyLeft, recordUnlock, recordEmergency } = useUnlock();
  const weak = useWeakTopics();
  const [seed] = useState(() => params.seed ?? randomSeed());
  const app = params.app || state.blockedApps[0] || DEFAULT_APP;
  const leave = () => (navigation.canGoBack() ? navigation.goBack() : navigation.replace('Tabs'));

  return (
    <UnlockChallenge
      app={app}
      exam={profile.exam}
      weak={weak}
      count={state.questionsPerUnlock}
      baseMinutes={unlockMinutesFor(subscribed, state.unlockMinutes)}
      seed={seed}
      emergencyLeft={emergencyLeft}
      demo={params.demo}
      onAnswer={recordAnswer}
      onUnlocked={(earned, questions) => recordUnlock(app, earned.total, questions)}
      onEmergency={() => {
        recordEmergency(app, EMERGENCY_MINUTES);
        leave();
      }}
      onClose={leave}
      onDone={leave}
    />
  );
}
