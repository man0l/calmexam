import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { relockNow, unlockFor } from '../services/blocker';
import { todayKey } from '../services/dates';
import { loadJson, saveJson, STORAGE_KEYS } from '../services/storage';
import { EMERGENCY_PER_DAY, FREE_UNLOCK_MINUTES, lockedAppName, type QuestionCount, type UnlockMinutes } from '../services/unlock';

export type Audience = 'me' | 'teen';
export type StudyPlanChoice = 'offer' | 'on' | 'dismissed';

export interface UnlockState {
  questionsPerUnlock: QuestionCount;
  unlockMinutes: UnlockMinutes;
  blockedApps: string[];
  appSelection: string | null;
  lockedCount: number;
  audience: Audience | null;
  dailyHours: number | null;
  goalScore: number | null;
  studyPlan: StudyPlanChoice;
  day: string;
  unlocksToday: number;
  emergencyToday: number;
  questionsToday: number;
  minutesToday: number;
  totalQuestions: number;
  totalUnlocks: number;
  unlockedUntil: number | null;
  unlockedApp: string | null;
}

export const EMPTY_UNLOCK: UnlockState = {
  questionsPerUnlock: 1,
  unlockMinutes: FREE_UNLOCK_MINUTES,
  blockedApps: [],
  appSelection: null,
  lockedCount: 0,
  audience: null,
  dailyHours: null,
  goalScore: null,
  studyPlan: 'offer',
  day: '',
  unlocksToday: 0,
  emergencyToday: 0,
  questionsToday: 0,
  minutesToday: 0,
  totalQuestions: 0,
  totalUnlocks: 0,
  unlockedUntil: null,
  unlockedApp: null,
};

type Settings = Pick<UnlockState, 'questionsPerUnlock' | 'unlockMinutes' | 'blockedApps' | 'appSelection' | 'lockedCount' | 'audience' | 'dailyHours' | 'goalScore' | 'studyPlan'>;

interface UnlockValue {
  ready: boolean;
  state: UnlockState;
  lockedApps: number;
  appName: string;
  unlocksToday: number;
  emergencyLeft: number;
  questionsToday: number;
  minutesToday: number;
  isUnlocked: boolean;
  update: (patch: Partial<Settings>) => void;
  recordUnlock: (app: string, minutes: number, questions: number) => void;
  recordEmergency: (app: string, minutes: number) => void;
  relock: () => void;
}

function rollover(s: UnlockState, day: string): UnlockState {
  if (s.day === day) return s;
  return { ...s, day, unlocksToday: 0, emergencyToday: 0, questionsToday: 0, minutesToday: 0 };
}

const UnlockContext = createContext<UnlockValue | null>(null);

export function UnlockProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<UnlockState>(EMPTY_UNLOCK);
  const [now, setNow] = useState(() => Date.now());

  const expire = useCallback(() => {
    const t = Date.now();
    setNow(t);
    setState((s) => (s.unlockedUntil && s.unlockedUntil <= t ? { ...s, unlockedUntil: null, unlockedApp: null } : s));
  }, []);

  useEffect(() => {
    loadJson<UnlockState>(STORAGE_KEYS.unlock).then((saved) => {
      if (saved) setState({ ...EMPTY_UNLOCK, ...saved });
      setReady(true);
      expire();
    });
  }, [expire]);

  useEffect(() => {
    if (ready) saveJson(STORAGE_KEYS.unlock, state);
  }, [state, ready]);

  useEffect(() => {
    if (ready && !state.unlockedUntil) relockNow();
  }, [ready, state.unlockedUntil]);

  useEffect(() => {
    if (!state.unlockedUntil) return;
    const wait = state.unlockedUntil - Date.now();
    if (wait <= 0) return;
    const id = setTimeout(expire, wait + 50);
    return () => clearTimeout(id);
  }, [state.unlockedUntil, expire]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') expire();
    });
    return () => sub.remove();
  }, [expire]);

  const update = useCallback((patch: Partial<Settings>) => setState((s) => ({ ...s, ...patch })), []);

  const recordUnlock = useCallback((app: string, minutes: number, questions: number) => {
    const t = Date.now();
    setNow(t);
    unlockFor(minutes);
    setState((prev) => {
      const s = rollover(prev, todayKey());
      return {
        ...s,
        unlocksToday: s.unlocksToday + 1,
        questionsToday: s.questionsToday + questions,
        minutesToday: s.minutesToday + minutes,
        totalQuestions: s.totalQuestions + questions,
        totalUnlocks: s.totalUnlocks + 1,
        unlockedUntil: t + minutes * 60000,
        unlockedApp: app,
      };
    });
  }, []);

  const recordEmergency = useCallback((app: string, minutes: number) => {
    const t = Date.now();
    setNow(t);
    unlockFor(minutes);
    setState((prev) => {
      const s = rollover(prev, todayKey());
      return {
        ...s,
        emergencyToday: s.emergencyToday + 1,
        minutesToday: s.minutesToday + minutes,
        unlockedUntil: t + minutes * 60000,
        unlockedApp: app,
      };
    });
  }, []);

  const relock = useCallback(() => {
    setNow(Date.now());
    setState((s) => ({ ...s, unlockedUntil: null, unlockedApp: null }));
  }, []);

  const value = useMemo(() => {
    const today = rollover(state, todayKey());
    const lockedApps = state.blockedApps.length || state.lockedCount;
    return {
      ready,
      state,
      lockedApps,
      appName: lockedAppName(state.blockedApps, lockedApps),
      unlocksToday: today.unlocksToday,
      emergencyLeft: Math.max(0, EMERGENCY_PER_DAY - today.emergencyToday),
      questionsToday: today.questionsToday,
      minutesToday: today.minutesToday,
      isUnlocked: !!state.unlockedUntil && state.unlockedUntil > now,
      update,
      recordUnlock,
      recordEmergency,
      relock,
    };
  }, [ready, state, now, update, recordUnlock, recordEmergency, relock]);

  return <UnlockContext.Provider value={value}>{children}</UnlockContext.Provider>;
}

export function useUnlock(): UnlockValue {
  const ctx = useContext(UnlockContext);
  if (!ctx) throw new Error('useUnlock outside UnlockProvider');
  return ctx;
}
