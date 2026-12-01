import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import xcode from 'xcode';

const TEAM = process.env.APPLE_TEAM_ID ?? 'UTVHQM5W5U';
const IDENTITY = 'Apple Distribution';
const map = JSON.parse(await readFile(process.env.PROFILES_JSON ?? 'build/calmlock-profiles.json', 'utf8'));
const projDir = (await readdir('ios')).find((f) => f.endsWith('.xcodeproj'));
if (!projDir) throw new Error('No .xcodeproj in ios/');
const file = join('ios', projDir, 'project.pbxproj');
const project = xcode.project(file).parseSync();

const unquote = (v) => String(v ?? '').replace(/^"|"$/g, '');
const configs = project.pbxXCBuildConfigurationSection();
const seen = new Set();
for (const [key, config] of Object.entries(configs)) {
  if (key.endsWith('_comment') || !config.buildSettings) continue;
  const s = config.buildSettings;
  const id = unquote(s.PRODUCT_BUNDLE_IDENTIFIER);
  if (!map[id]) continue;
  s.CODE_SIGN_STYLE = 'Manual';
  s.DEVELOPMENT_TEAM = TEAM;
  s.CODE_SIGN_IDENTITY = `"${IDENTITY}"`;
  s['"CODE_SIGN_IDENTITY[sdk=iphoneos*]"'] = `"${IDENTITY}"`;
  s.PROVISIONING_PROFILE_SPECIFIER = `"${map[id]}"`;
  seen.add(id);
  console.log(`${config.name}: ${id} -> ${map[id]}`);
}

const missing = Object.keys(map).filter((id) => !seen.has(id));
if (missing.length) throw new Error(`No Xcode build configuration for ${missing.join(', ')}`);
await writeFile(file, project.writeSync());
