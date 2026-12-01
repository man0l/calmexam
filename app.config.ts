import type { ConfigContext, ExpoConfig } from 'expo/config';

type Variant = 'calmexam' | 'calmlock';

const VARIANT: Variant = process.env.APP_VARIANT === 'calmlock' ? 'calmlock' : 'calmexam';

process.env.EXPO_PUBLIC_APP_VARIANT = VARIANT;

const LOCK_ID = 'com.balkanbit.calmlock';
const LOCK_VERSION = '1.0.0';
const LOCK_BG = '#F4F7F5';
const LOCK_TEAL = '#147A6E';

type Plugin = NonNullable<ExpoConfig['plugins']>[number];

function lockPlugins(plugins: Plugin[]): Plugin[] {
  return plugins.map((p) => {
    if (Array.isArray(p) && p[0] === 'expo-splash-screen') {
      return ['expo-splash-screen', { ...(p[1] as object), image: './assets/calmlock/splash-icon.png', backgroundColor: LOCK_BG }];
    }
    return p;
  });
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const base = config as ExpoConfig;
  if (VARIANT === 'calmexam') {
    return { ...base, extra: { ...base.extra, variant: VARIANT } };
  }
  return {
    ...base,
    name: 'CalmLock',
    version: LOCK_VERSION,
    slug: 'calmlock',
    scheme: 'calmlock',
    icon: './assets/calmlock/icon.png',
    ios: { ...base.ios, bundleIdentifier: LOCK_ID },
    android: {
      ...base.android,
      package: LOCK_ID,
      adaptiveIcon: { foregroundImage: './assets/calmlock/adaptive-icon.png', backgroundColor: LOCK_TEAL },
    },
    web: { ...base.web, name: 'CalmLock', shortName: 'CalmLock', favicon: './assets/calmlock/favicon.png' },
    plugins: lockPlugins(base.plugins ?? []),
    extra: { ...base.extra, variant: VARIANT },
  };
};
