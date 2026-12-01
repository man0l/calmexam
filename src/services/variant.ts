import Constants from 'expo-constants';

export type AppVariant = 'calmexam' | 'calmlock';

const declared = Constants.expoConfig?.extra?.variant ?? process.env.EXPO_PUBLIC_APP_VARIANT;

export const APP_VARIANT: AppVariant = declared === 'calmlock' ? 'calmlock' : 'calmexam';

export const isLock = APP_VARIANT === 'calmlock';
