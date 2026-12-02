import { useState, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Txt } from '../../components/Txt';
import { FREE_APP_LIMIT } from '../../services/unlock';
import { useSubscription } from '../../store/SubscriptionContext';
import { night, spacing } from '../../theme';
import { AppChooser, nativeChooser } from './ui/AppChooser';
import { NO_CHOICE, type AppChoice } from './ui/appChoice';
import { NightButton, NightCard, NightHeading, NightShell } from './ui/Night';

interface Props {
  header: ReactNode;
  teen?: boolean;
  testID?: string;
  onFull?: () => void;
  onSaved: () => void;
}

export function AppsStep({ header, teen, testID, onFull, onSaved }: Props) {
  const { subscribed, openPaywall } = useSubscription();
  const [choice, setChoice] = useState<AppChoice>(NO_CHOICE);
  const [busy, setBusy] = useState(false);
  const max = subscribed ? undefined : FREE_APP_LIMIT;
  const total = choice.apps + choice.categories;
  const confirm = async () => {
    setBusy(true);
    try {
      if (await choice.save()) onSaved();
    } finally {
      setBusy(false);
    }
  };
  return (
    <NightShell
      header={header}
      scroll={!nativeChooser}
      footer={<NightButton testID={testID} label={lockLabel(choice)} onPress={confirm} disabled={total === 0 || choice.over || busy} />}
    >
      <NightHeading title={teen ? 'Which apps pull them in?' : 'Which apps pull you in?'} subtitle={appsSubtitle(!!max)} />
      <AppChooser max={max} onChoice={setChoice} onFull={onFull} />
      {choice.over ? (
        <NightCard style={styles.notice}>
          <Txt variant="small" style={{ color: night.muted }}>
            {choice.categories > 0 ? 'Free locks one app, not a whole category. Tick a single app, or start Pro to lock them all.' : 'Free locks one app. Untick the rest, or start Pro to lock them all.'}
          </Txt>
          <NightButton testID="apps-pro" variant="link" label="See Pro" onPress={() => openPaywall('lock_apps')} />
        </NightCard>
      ) : null}
    </NightShell>
  );
}

function lockLabel({ apps, categories }: AppChoice): string {
  if (categories > 0) return 'Lock these apps';
  if (apps === 0) return 'Pick at least one';
  return `Lock ${apps} ${apps === 1 ? 'app' : 'apps'}`;
}

function appsSubtitle(free: boolean): string {
  if (nativeChooser) return free ? 'Free locks one app. Tick it in the list below.' : 'Tick every app or category that pulls you in.';
  return free ? 'Free locks one app. Pro locks them all.' : 'These are the apps CalmLock will lock.';
}

const styles = StyleSheet.create({
  notice: { gap: spacing.sm, marginTop: spacing.lg },
});
