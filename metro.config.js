const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const isLock = process.env.APP_VARIANT === 'calmlock';
const LOCK_SCREENS = path.join(__dirname, 'src', 'screens', 'lock') + path.sep;
const BLOCKER_PACKAGE = path.join(__dirname, 'node_modules', 'expo-app-blocker') + path.sep;
const BLOCKER_IOS = path.join(__dirname, 'src', 'services', 'blocker.ios.ts');
const BLOCKER_STUB = path.join(__dirname, 'src', 'services', 'blocker.ts');

const upstream = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = upstream ?? context.resolveRequest;
  const result = resolve(context, moduleName, platform);
  if (isLock || platform !== 'ios' || result.type !== 'sourceFile') return result;
  if (result.filePath.startsWith(LOCK_SCREENS) || result.filePath.startsWith(BLOCKER_PACKAGE)) return { type: 'empty' };
  if (result.filePath === BLOCKER_IOS) return { type: 'sourceFile', filePath: BLOCKER_STUB };
  return result;
};

module.exports = config;
