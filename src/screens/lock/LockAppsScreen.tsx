import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { useSubscription } from '../../store/SubscriptionContext';
import { useUnlock } from '../../store/UnlockContext';
import { AppsStep } from './AppsStep';
import { NightTop } from './ui/Night';

type Props = NativeStackScreenProps<RootStackParamList, 'LockApps'>;

export function LockAppsScreen({ navigation }: Props) {
  const { openPaywall } = useSubscription();
  const { state } = useUnlock();
  return (
    <AppsStep
      header={<NightTop onBack={() => navigation.goBack()} />}
      teen={state.audience === 'teen'}
      testID="apps-save"
      onFull={() => openPaywall('lock_apps')}
      onSaved={() => navigation.goBack()}
    />
  );
}
