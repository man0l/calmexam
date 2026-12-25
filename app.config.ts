import type { ConfigContext, ExpoConfig } from 'expo/config';
import { withAndroidManifest, withPodfile, type ConfigPlugin } from 'expo/config-plugins';

type Variant = 'calmexam' | 'calmlock';

const VARIANT: Variant = process.env.APP_VARIANT === 'calmlock' ? 'calmlock' : 'calmexam';

process.env.EXPO_PUBLIC_APP_VARIANT = VARIANT;

const LOCK_ID = 'com.balkanbit.calmlock';
const LOCK_VERSION = '1.0.0';
const LOCK_BG = '#F4F7F5';
const LOCK_TEAL = '#147A6E';
const LOCK_NIGHT = '#061E1C';
const LOCK_WHITE = '#FFFFFF';
const LOCK_MUTED = '#9CC9C0';
const APPLE_TEAM = 'UTVHQM5W5U';
const LOCK_IOS_TARGET = '16.4';
const LOCK_GROUP = `group.${LOCK_ID}`;
const LOCK_EXTENSIONS = ['DeviceActivityMonitor', 'ShieldAction', 'ShieldConfiguration'];
const SCREEN_TIME_ENTITLEMENTS = {
  'com.apple.developer.family-controls': true,
  'com.apple.security.application-groups': [LOCK_GROUP],
};
const BLOCKER_ANDROID_PERMISSIONS = [
  'android.permission.PACKAGE_USAGE_STATS',
  'android.permission.QUERY_ALL_PACKAGES',
  'android.permission.SYSTEM_ALERT_WINDOW',
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.FOREGROUND_SERVICE_SPECIAL_USE',
  'android.permission.RECEIVE_BOOT_COMPLETED',
];

const TRACKING_PLUGINS = ['react-native-appsflyer', 'expo-tracking-transparency'];
const SCREEN_TIME_MODULES = ['expo-app-blocker', 'locked-apps'];
const LOCK_PRIVACY: NonNullable<NonNullable<ExpoConfig['ios']>['privacyManifests']> = {
  NSPrivacyTracking: false,
  NSPrivacyAccessedAPITypes: [
    { NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryUserDefaults', NSPrivacyAccessedAPITypeReasons: ['CA92.1'] },
  ],
  NSPrivacyCollectedDataTypes: [
    {
      NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypePurchaseHistory',
      NSPrivacyCollectedDataTypeLinked: true,
      NSPrivacyCollectedDataTypeTracking: false,
      NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
    },
    {
      NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeUserID',
      NSPrivacyCollectedDataTypeLinked: true,
      NSPrivacyCollectedDataTypeTracking: false,
      NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
    },
    {
      NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeProductInteraction',
      NSPrivacyCollectedDataTypeLinked: true,
      NSPrivacyCollectedDataTypeTracking: false,
      NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAnalytics'],
    },
    {
      NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeAdvertisingData',
      NSPrivacyCollectedDataTypeLinked: true,
      NSPrivacyCollectedDataTypeTracking: false,
      NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeDeveloperAdvertising'],
    },
  ],
};

type Plugin = NonNullable<ExpoConfig['plugins']>[number];

const pluginName = (p: Plugin): string => (Array.isArray(p) ? (p[0] as string) : (p as string));

const quoted = (names: string[]): string => names.map((n) => `'${n}'`).join(', ');

const withoutIosModules = (names: string[]): ConfigPlugin => (config) =>
  withPodfile(config, (c) => {
    const expoExclude = `use_expo_modules!({ exclude: [${quoted(names)}] })`;
    const nativeExclude = `'--exclude', ${quoted(names)}`;
    const podfile = c.modResults.contents
      .replace(/use_expo_modules!\s*$/m, expoExclude)
      .replace(/('--platform',\s*'ios')(\s*\])/, `$1, ${nativeExclude}$2`);
    if (!podfile.includes(expoExclude) || !podfile.includes(nativeExclude)) {
      throw new Error(`${config.name}: could not exclude ${names.join(', ')} from the Podfile`);
    }
    c.modResults.contents = podfile;
    return c;
  });

const withoutBlockerOnAndroid: ConfigPlugin = (config) =>
  withAndroidManifest(config, (c) => {
    const app = c.modResults.manifest.application?.[0];
    if (app) {
      app.service = app.service?.filter((s) => !s.$['android:name'].startsWith('expo.modules.appblocker'));
      app.receiver = app.receiver?.filter((r) => !r.$['android:name'].startsWith('expo.modules.appblocker'));
    }
    return c;
  });

const blockerPlugin: Plugin = [
  'expo-app-blocker',
  {
    ios: {
      appGroup: LOCK_GROUP,
      shield: {
        title: 'Locked for now',
        subtitle: 'Answer one SAT Math question to open {appName}.',
        primaryButtonLabel: 'Earn time',
        secondaryButtonLabel: 'Not now',
        primaryButtonColor: LOCK_TEAL,
        titleColor: LOCK_WHITE,
        subtitleColor: LOCK_MUTED,
        backgroundColor: LOCK_NIGHT,
        backgroundBlurStyle: 'systemThickMaterialDark',
        icon: './assets/calmlock/splash-icon.png',
        tempUnlockTitle: 'Your minutes are on the way',
        tempUnlockSubtitle: 'Give it a moment, then open the app again.',
        countSuffix: '',
      },
      notification: {
        title: 'Your question is ready',
        body: 'Tap to answer it and open the app.',
        attachIcon: false,
      },
    },
  },
];

function lockPlugins(plugins: Plugin[]): Plugin[] {
  const base = plugins.filter((p) => !TRACKING_PLUGINS.includes(pluginName(p))).map((p): Plugin => {
    if (Array.isArray(p) && p[0] === 'expo-splash-screen') {
      return ['expo-splash-screen', { ...(p[1] as object), image: './assets/calmlock/splash-icon.png', backgroundColor: LOCK_BG }];
    }
    return p;
  });
  return [...base, blockerPlugin];
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const base = config as ExpoConfig;
  if (VARIANT === 'calmexam') {
    return withoutIosModules(SCREEN_TIME_MODULES)({ ...base, extra: { ...base.extra, variant: VARIANT } });
  }
  return withoutIosModules(TRACKING_PLUGINS)(withoutBlockerOnAndroid({
    ...base,
    name: 'CalmLock',
    version: LOCK_VERSION,
    slug: 'calmlock',
    scheme: 'calmlock',
    icon: './assets/calmlock/icon.png',
    ios: {
      ...base.ios,
      bundleIdentifier: LOCK_ID,
      appleTeamId: APPLE_TEAM,
      deploymentTarget: LOCK_IOS_TARGET,
      privacyManifests: LOCK_PRIVACY,
      entitlements: { ...base.ios?.entitlements, ...SCREEN_TIME_ENTITLEMENTS },
    },
    android: {
      ...base.android,
      package: LOCK_ID,
      adaptiveIcon: { foregroundImage: './assets/calmlock/adaptive-icon.png', backgroundColor: LOCK_TEAL },
      blockedPermissions: [...(base.android?.blockedPermissions ?? []), ...BLOCKER_ANDROID_PERMISSIONS],
    },
    web: { ...base.web, name: 'CalmLock', shortName: 'CalmLock', favicon: './assets/calmlock/favicon.png' },
    plugins: lockPlugins(base.plugins ?? []),
    extra: {
      ...base.extra,
      variant: VARIANT,
      eas: {
        ...base.extra?.eas,
        build: {
          experimental: {
            ios: {
              appExtensions: LOCK_EXTENSIONS.map((targetName) => ({
                targetName,
                bundleIdentifier: `${LOCK_ID}.${targetName}`,
                entitlements: SCREEN_TIME_ENTITLEMENTS,
              })),
            },
          },
        },
      },
    },
  }));
};
