import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform } from 'react-native';
import { EditPlanScreen } from '../screens/EditPlanScreen';
import { LockAppsScreen } from '../screens/lock/LockAppsScreen';
import { LockRulesScreen } from '../screens/lock/LockRulesScreen';
import { UnlockChallengeScreen } from '../screens/lock/UnlockChallengeScreen';
import { PracticeSessionScreen } from '../screens/PracticeSessionScreen';
import { ReminderScreen } from '../screens/ReminderScreen';
import { isLock } from '../services/variant';
import { colors } from '../theme';
import type { SessionParams } from '../types';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList, TabParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const LOCK_ROUTES = isLock || Platform.OS === 'web';

interface Props {
  initialTab?: keyof TabParamList;
  initialSession?: SessionParams;
  initialUnlock?: RootStackParamList['Unlock'];
}

export function RootNavigator({ initialTab, initialSession, initialUnlock }: Props) {
  return (
    <Stack.Navigator
      initialRouteName={initialUnlock ? 'Unlock' : initialSession ? 'Session' : 'Tabs'}
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}
    >
      <Stack.Screen name="Tabs">{() => <TabNavigator initialTab={initialTab} />}</Stack.Screen>
      <Stack.Screen
        name="Session"
        component={PracticeSessionScreen}
        initialParams={initialSession}
        options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
      />
      <Stack.Screen name="EditPlan" component={EditPlanScreen} />
      <Stack.Screen name="Reminder" component={ReminderScreen} options={{ animation: 'slide_from_bottom' }} />
      {LOCK_ROUTES ? (
        <Stack.Group>
          <Stack.Screen
            name="Unlock"
            component={UnlockChallengeScreen}
            initialParams={initialUnlock}
            options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
          />
          <Stack.Screen name="LockRules" component={LockRulesScreen} />
          <Stack.Screen name="LockApps" component={LockAppsScreen} />
        </Stack.Group>
      ) : null}
    </Stack.Navigator>
  );
}
