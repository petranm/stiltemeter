import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Cat,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  Fish,
  Gift,
  Leaf,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Paintbrush,
  Pause,
  Play,
  Plus,
  Printer,
  Sparkles,
  Trees,
  Utensils,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react';
import { AquariumCanvas } from './components/AquariumCanvas';
import { CatCafeCanvas, CAT_SLOTS } from './components/CatCafeCanvas';
import { ColoringSheetsView } from './components/ColoringSheetsView';
import { ControlDeck, formatTime } from './components/ControlDeck';
import { CustomFishStudio } from './components/CustomFishStudio';
import { EnchantedForestCanvas, WOODLAND_SLOTS } from './components/EnchantedForestCanvas';
import { GuideView } from './components/GuideView';
import { SANTA_MILESTONES, SantaWorkshopCanvas } from './components/SantaWorkshopCanvas';
import {
  AppTab,
  AquariumSettings,
  CustomCreature,
  DEFAULT_SETTINGS,
  ENVIRONMENT_LIMITS,
  EnvironmentId,
  NoiseStatus,
  SessionStats,
} from './types/aquarium';
import { audioEngine } from './utils/audioEngine';
import { getT } from './utils/i18n';

const SETTINGS_STORAGE_KEY = 'stil_werken_aquarium_settings_v2';
const CREATURES_STORAGE_KEY = 'stil_werken_aquarium_custom_fish_v1';

function loadStoredSettings(): AquariumSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadStoredCreatures(): CustomCreature[] {
  try {
    const raw = localStorage.getItem(CREATURES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const ENVIRONMENT_ICONS: Record<
  EnvironmentId,
  { accentClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  aquarium: { accentClass: 'text-sky-600', Icon: Fish },
  pakjeshuis: { accentClass: 'text-red-600', Icon: Gift },
  'betoverd-bos': { accentClass: 'text-emerald-600', Icon: Trees },
  kattencafe: { accentClass: 'text-amber-600', Icon: Cat },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('omgeving');
  const [activeEnvironment, setActiveEnvironment] = useState<EnvironmentId>('aquarium');
  const [envMenuOpen, setEnvMenuOpen] = useState<boolean>(false);
  const [settings, setSettings] = useState<AquariumSettings>(loadStoredSettings);
  const [customCreatures, setCustomCreatures] = useState<CustomCreature[]>(loadStoredCreatures);

  const t = getT(settings.language);

  // Timer state
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(15 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isSessionComplete, setIsSessionComplete] = useState<boolean>(false);

  // Microphone & Noise state
  const [micActive, setMicActive] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [liveMicLevel, setLiveMicLevel] = useState<number>(0);
  const [simulatedNoise, setSimulatedNoise] = useState<number | null>(null);

  // Environment counts & interactive signals
  const [builtInCount, setBuiltInCount] = useState<number>(() =>
    Math.min(
      ENVIRONMENT_LIMITS.aquarium,
      Math.max(settings.progressMode === 'rustig' ? 5 : 1, settings.startingFishCount)
    )
  );
  const [feedSignal, setFeedSignal] = useState<number>(0);
  const [spawnSignal, setSpawnSignal] = useState<number>(0);
  const [resetSignal, setResetSignal] = useState<number>(0);

  const [giftsCount, setGiftsCount] = useState<number>(0);
  const [santaPeekSignal, setSantaPeekSignal] = useState<number>(0);
  const [studioTemplateId, setStudioTemplateId] = useState<string | null>(null);

  const [forestAnimalsCount, setForestAnimalsCount] = useState<number>(() =>
    Math.min(
      ENVIRONMENT_LIMITS['betoverd-bos'],
      Math.max(settings.progressMode === 'rustig' ? 5 : 1, settings.startingForestCount)
    )
  );
  const [forestFeedSignal, setForestFeedSignal] = useState<number>(0);
  const [forestRotateSignal, setForestRotateSignal] = useState<number>(0);

  const [catsCount, setCatsCount] = useState<number>(() =>
    Math.min(
      ENVIRONMENT_LIMITS.kattencafe,
      Math.max(settings.progressMode === 'rustig' ? 5 : 1, settings.startingCatCount)
    )
  );
  const [catToySignal, setCatToySignal] = useState<number>(0);
  const [cafeRotateSignal, setCafeRotateSignal] = useState<number>(0);

  const [quietStreakSeconds, setQuietStreakSeconds] = useState<number>(0);
  const [stats, setStats] = useState<SessionStats>({
    quietSeconds: 0,
    totalElapsedSeconds: 0,
    loudWarnings: 0,
    creaturesEarned: 0,
    pearlsCollected: 0,
  });

  // Fullscreen, hearth closeup, dropdown & toast refs
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isHearthFullscreen, setIsHearthFullscreen] = useState<boolean>(false);
  const [hearthAudioEnabled, setHearthAudioEnabled] = useState<boolean>(settings.ambientSound);
  const hearthMutedByUserRef = useRef<boolean>(false);
  const [stageNotice, setStageNotice] = useState<string | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const envDropdownRef = useRef<HTMLDivElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const lastStatusRef = useRef<NoiseStatus>('stil');

  // Sync HTML title and lang attribute with selected language
  useEffect(() => {
    document.title = t.pageTitle;
    document.documentElement.lang = settings.language;
  }, [t.pageTitle, settings.language]);

  // Persist settings & custom creatures locally
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota issues
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(CREATURES_STORAGE_KEY, JSON.stringify(customCreatures));
    } catch {
      // Ignore storage quota issues
    }
  }, [customCreatures]);

  // Close environment dropdown on outside click or Escape
  useEffect(() => {
    if (!envMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (envDropdownRef.current && !envDropdownRef.current.contains(e.target as Node)) {
        setEnvMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnvMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [envMenuOpen]);

  const activeTheme =
    activeEnvironment === 'pakjeshuis'
      ? settings.santaTheme
      : activeEnvironment === 'betoverd-bos'
      ? settings.forestTheme
      : activeEnvironment === 'kattencafe'
      ? settings.catCafeTheme
      : settings.waterTheme;

  const shouldPlayAmbient =
    activeEnvironment === 'pakjeshuis' && isHearthFullscreen
      ? hearthAudioEnabled
      : settings.ambientSound;

  // Ambient soundscape lifecycle adapted to every environment and its selected theme
  useEffect(() => {
    if (shouldPlayAmbient) {
      const vol =
        activeEnvironment === 'pakjeshuis' && isHearthFullscreen
          ? Math.max(0.55, settings.ambientVolume)
          : settings.ambientVolume;
      audioEngine.startAmbient(vol, activeEnvironment, activeTheme);
    } else {
      audioEngine.stopAmbient();
    }
  }, [
    shouldPlayAmbient,
    settings.ambientVolume,
    activeEnvironment,
    activeTheme,
    isHearthFullscreen,
  ]);

  useEffect(() => {
    return () => {
      audioEngine.stopAmbient();
      audioEngine.stopMicrophone();
    };
  }, []);

  // Poll microphone level cleanly at ~15fps
  useEffect(() => {
    if (!micActive) {
      setLiveMicLevel(0);
      return;
    }
    const interval = window.setInterval(() => {
      setLiveMicLevel(audioEngine.getMicrophoneLevel());
    }, 65);
    return () => window.clearInterval(interval);
  }, [micActive]);

  // Strict sound monitoring gate: NO automatic spawning unless mic OR test noise is active
  const isSoundMonitoringActive = micActive || simulatedNoise !== null;

  const effectiveNoiseLevel =
    simulatedNoise !== null ? simulatedNoise : micActive ? liveMicLevel : 0;

  const noiseStatus: NoiseStatus = !isSoundMonitoringActive
    ? 'stil'
    : effectiveNoiseLevel >= settings.threshold
    ? 'te-luid'
    : effectiveNoiseLevel >= Math.max(12, settings.threshold - 16)
    ? 'rumoerig'
    : 'stil';

  const isPausedByNoise =
    isTimerRunning &&
    isSoundMonitoringActive &&
    settings.pauseTimerOnNoise &&
    noiseStatus === 'te-luid';

  const currentEnvCount =
    activeEnvironment === 'aquarium'
      ? builtInCount
      : activeEnvironment === 'pakjeshuis'
      ? giftsCount
      : activeEnvironment === 'betoverd-bos'
      ? forestAnimalsCount
      : catsCount;

  const maxEnvCount = ENVIRONMENT_LIMITS[activeEnvironment];
  const isEnvironmentFull = currentEnvCount >= maxEnvCount;

  const showNotice = useCallback((text: string) => {
    setStageNotice(text);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setStageNotice(null);
    }, 3600);
  }, []);

  // Track loud warning transitions
  useEffect(() => {
    if (
      isSoundMonitoringActive &&
      noiseStatus === 'te-luid' &&
      lastStatusRef.current !== 'te-luid' &&
      isTimerRunning
    ) {
      setStats((prev) => ({ ...prev, loudWarnings: prev.loudWarnings + 1 }));
    }
    lastStatusRef.current = noiseStatus;
  }, [noiseStatus, isTimerRunning, isSoundMonitoringActive]);

  // Continuous quiet-streak loop:
  // ONLY runs in 'groeien' mode when timer is running (not paused), monitoring is ON,
  // and (for pakjeshuis) before reaching max gifts.
  // Aquarium, Betoverd Bos, and Kattencafé smoothly cycle older animals out when full.
  const isHardFull =
    activeEnvironment === 'pakjeshuis' && giftsCount >= ENVIRONMENT_LIMITS.pakjeshuis;

  useEffect(() => {
    if (
      settings.progressMode === 'rustig' ||
      activeTab !== 'omgeving' ||
      !isTimerRunning ||
      isSessionComplete ||
      !isSoundMonitoringActive ||
      isHardFull
    ) {
      return;
    }

    const quietTick = window.setInterval(() => {
      if (noiseStatus === 'stil') {
        setQuietStreakSeconds((prev) => {
          const next = prev + 1;
          if (next >= settings.rewardIntervalSeconds) {
            if (activeEnvironment === 'pakjeshuis') {
              setGiftsCount((g) => {
                if (g >= ENVIRONMENT_LIMITS.pakjeshuis) return g;
                const updated = g + 1;
                const milestone = SANTA_MILESTONES[updated - 1];
                if (settings.language === 'nl' && milestone?.notice) {
                  showNotice(milestone.notice);
                }
                return updated;
              });
              if (settings.soundEffects) {
                audioEngine.playGiftWrappedChime();
              }
            } else if (activeEnvironment === 'betoverd-bos') {
              if (forestAnimalsCount >= ENVIRONMENT_LIMITS['betoverd-bos']) {
                setForestRotateSignal((s) => s + 1);
              } else {
                const updated = forestAnimalsCount + 1;
                setForestAnimalsCount(updated);
                const nextSlot = WOODLAND_SLOTS[updated - 1];
                if (settings.language === 'nl' && nextSlot) {
                  showNotice(
                    updated >= ENVIRONMENT_LIMITS['betoverd-bos']
                      ? `Het betoverde bos is vol (${ENVIRONMENT_LIMITS['betoverd-bos']}) — hierna wisselen de dieren rustig door!`
                      : `Een ${nextSlot.label.toLowerCase()} komt nieuwsgierig het bos in!`
                  );
                }
              }
              if (settings.soundEffects) {
                audioEngine.playForestArriveChime();
              }
            } else if (activeEnvironment === 'kattencafe') {
              if (catsCount >= ENVIRONMENT_LIMITS.kattencafe) {
                setCafeRotateSignal((s) => s + 1);
              } else {
                const updated = catsCount + 1;
                setCatsCount(updated);
                const nextCat = CAT_SLOTS[updated - 1];
                if (settings.language === 'nl' && nextCat) {
                  showNotice(
                    updated >= ENVIRONMENT_LIMITS.kattencafe
                      ? `Het kattencafé is vol (${ENVIRONMENT_LIMITS.kattencafe}) — hierna lopen katten rustig door!`
                      : `${nextCat.name} komt gezellig in het kattencafé liggen!`
                  );
                }
              }
              if (settings.soundEffects) {
                audioEngine.playCatArriveChime();
              }
            } else {
              setSpawnSignal((s) => s + 1);
              if (settings.soundEffects) {
                audioEngine.playNewCreatureChime();
              }
            }

            setStats((st) => ({
              ...st,
              creaturesEarned: st.creaturesEarned + 1,
              pearlsCollected: st.pearlsCollected + 1,
            }));
            return 0;
          }
          return next;
        });
      } else if (noiseStatus === 'te-luid') {
        setQuietStreakSeconds((prev) => Math.max(0, prev - 4));
      }
    }, 1000);

    return () => window.clearInterval(quietTick);
  }, [
    settings.progressMode,
    settings.language,
    settings.rewardIntervalSeconds,
    settings.soundEffects,
    activeTab,
    activeEnvironment,
    isTimerRunning,
    isSessionComplete,
    isSoundMonitoringActive,
    isHardFull,
    forestAnimalsCount,
    catsCount,
    noiseStatus,
    showNotice,
  ]);

  // Session countdown timer loop (runs when teacher starts Werktijd)
  useEffect(() => {
    if (!isTimerRunning) return;

    const tick = window.setInterval(() => {
      setStats((prev) => ({
        ...prev,
        quietSeconds: noiseStatus === 'stil' ? prev.quietSeconds + 1 : prev.quietSeconds,
        totalElapsedSeconds: prev.totalElapsedSeconds + 1,
      }));

      // Countdown timer (respecting optional pauseTimerOnNoise)
      if (!(isSoundMonitoringActive && settings.pauseTimerOnNoise && noiseStatus === 'te-luid')) {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            setIsSessionComplete(true);
            if (settings.soundEffects) {
              audioEngine.playSessionCompleteChime();
            }
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(tick);
  }, [
    isTimerRunning,
    isSoundMonitoringActive,
    noiseStatus,
    settings.pauseTimerOnNoise,
    settings.soundEffects,
  ]);

  // Sync browser fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (activeTab !== 'omgeving') {
      setActiveTab('omgeving');
    }
    try {
      if (!document.fullscreenElement) {
        const target = stageWrapperRef.current || document.documentElement;
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, [activeTab]);

  // Keyboard shortcuts for classroom digibord convenience
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space' && activeTab === 'omgeving') {
        e.preventDefault();
        setIsSessionComplete(false);
        setIsTimerRunning((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f' && activeTab === 'omgeving') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (isHearthFullscreen) {
          setIsHearthFullscreen(false);
        } else if (isFullscreen && !document.fullscreenElement) {
          setIsFullscreen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, isFullscreen, isHearthFullscreen, toggleFullscreen]);

  const handleSelectEnvironment = (envId: EnvironmentId) => {
    setActiveEnvironment(envId);
    setActiveTab('omgeving');
    setEnvMenuOpen(false);
    setQuietStreakSeconds(0);
    setIsHearthFullscreen(false);
    setStageNotice(null);
  };

  const handleToggleMic = async () => {
    if (micActive) {
      audioEngine.stopMicrophone();
      setMicActive(false);
      setMicError(null);
      return;
    }
    setMicError(null);
    const result = await audioEngine.startMicrophone();
    if (result.ok) {
      setMicActive(true);
      setSimulatedNoise(null);
    } else {
      setMicError(result.error || 'Microfoon kon niet worden gestart.');
    }
  };

  const handleSelectDuration = (minutes: number) => {
    setDurationMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setIsTimerRunning(false);
    setIsSessionComplete(false);
    setQuietStreakSeconds(0);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setIsSessionComplete(false);
    setRemainingSeconds(durationMinutes * 60);
    setQuietStreakSeconds(0);
    setStats({
      quietSeconds: 0,
      totalElapsedSeconds: 0,
      loudWarnings: 0,
      creaturesEarned: 0,
      pearlsCollected: 0,
    });
  };

  const handleToggleTimer = () => {
    if (remainingSeconds <= 0) {
      setRemainingSeconds(durationMinutes * 60);
    }
    setIsSessionComplete(false);
    setIsTimerRunning((prev) => !prev);
  };

  const handleFeed = () => {
    setFeedSignal((s) => s + 1);
    if (settings.soundEffects) {
      audioEngine.playFeedPop();
    }
  };

  const handleManualSpawn = () => {
    setSpawnSignal((s) => s + 1);
    if (settings.soundEffects) {
      audioEngine.playNewCreatureChime();
    }
  };

  const handleAddGift = () => {
    if (giftsCount >= ENVIRONMENT_LIMITS.pakjeshuis) {
      return;
    }
    const next = giftsCount + 1;
    setGiftsCount(next);
    const milestone = SANTA_MILESTONES[next - 1];
    if (settings.language === 'nl' && milestone?.notice) {
      showNotice(milestone.notice);
    }
    if (settings.soundEffects) {
      audioEngine.playGiftWrappedChime();
    }
  };

  const handleFeedForest = () => {
    setForestFeedSignal((s) => s + 1);
    if (settings.soundEffects) {
      audioEngine.playForestTreatSound();
    }
  };

  const handleAddForestAnimal = () => {
    if (forestAnimalsCount >= ENVIRONMENT_LIMITS['betoverd-bos']) {
      setForestRotateSignal((s) => s + 1);
      if (settings.soundEffects) {
        audioEngine.playForestArriveChime();
      }
      return;
    }
    const next = forestAnimalsCount + 1;
    const slot = WOODLAND_SLOTS[next - 1];
    setForestAnimalsCount(next);
    if (settings.language === 'nl' && slot) {
      showNotice(`${slot.label} is aangekomen in het bos!`);
    }
    if (settings.soundEffects) {
      audioEngine.playForestArriveChime();
    }
  };

  const handleDropCatToy = () => {
    setCatToySignal((s) => s + 1);
    if (settings.soundEffects) {
      audioEngine.playCatToySound();
    }
  };

  const handleAddCat = () => {
    if (catsCount >= ENVIRONMENT_LIMITS.kattencafe) {
      setCafeRotateSignal((s) => s + 1);
      if (settings.soundEffects) {
        audioEngine.playCatArriveChime();
      }
      return;
    }
    const next = catsCount + 1;
    const slot = CAT_SLOTS[next - 1];
    setCatsCount(next);
    if (settings.language === 'nl' && slot) {
      showNotice(`${slot.name} is binnengewandeld in het kattencafé!`);
    }
    if (settings.soundEffects) {
      audioEngine.playCatArriveChime();
    }
  };

  const handleResetEnvironment = () => {
    setQuietStreakSeconds(0);
    setStats((prev) => ({ ...prev, creaturesEarned: 0, pearlsCollected: 0 }));

    if (activeEnvironment === 'pakjeshuis') {
      setGiftsCount(0);
    } else if (activeEnvironment === 'betoverd-bos') {
      setForestAnimalsCount(
        settings.progressMode === 'rustig'
          ? Math.max(5, settings.startingForestCount)
          : settings.startingForestCount
      );
    } else if (activeEnvironment === 'kattencafe') {
      setCatsCount(
        settings.progressMode === 'rustig'
          ? Math.max(5, settings.startingCatCount)
          : settings.startingCatCount
      );
    } else {
      setBuiltInCount(
        settings.progressMode === 'rustig'
          ? Math.max(5, settings.startingFishCount)
          : settings.startingFishCount
      );
      setResetSignal((s) => s + 1);
    }
  };

  const handleUpdateSettings = (patch: Partial<AquariumSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
    if (typeof patch.startingFishCount === 'number') {
      setBuiltInCount(
        Math.min(ENVIRONMENT_LIMITS.aquarium, Math.max(1, patch.startingFishCount))
      );
    }
    if (typeof patch.startingForestCount === 'number') {
      setForestAnimalsCount(
        Math.min(ENVIRONMENT_LIMITS['betoverd-bos'], Math.max(1, patch.startingForestCount))
      );
    }
    if (typeof patch.startingCatCount === 'number') {
      setCatsCount(
        Math.min(ENVIRONMENT_LIMITS.kattencafe, Math.max(1, patch.startingCatCount))
      );
    }
    if ('progressMode' in patch) {
      setQuietStreakSeconds(0);
      if (patch.progressMode === 'rustig') {
        setBuiltInCount((c) => Math.max(c, 5));
        setForestAnimalsCount((c) => Math.max(c, 5));
        setCatsCount((c) => Math.max(c, 5));
      }
    }
    if ('ambientSound' in patch) {
      const enabled = Boolean(patch.ambientSound);
      setHearthAudioEnabled(enabled);
      hearthMutedByUserRef.current = !enabled;
      if (!enabled) {
        audioEngine.stopAmbient();
      }
    }
  };

  const handleAddCustomCreature = (creature: CustomCreature) => {
    setCustomCreatures((prev) => [creature, ...prev]);
    if (settings.soundEffects) {
      const targetEnv = creature.environment || activeEnvironment;
      if (targetEnv === 'pakjeshuis') {
        audioEngine.playGiftWrappedChime();
      } else if (targetEnv === 'betoverd-bos') {
        audioEngine.playForestArriveChime();
      } else if (targetEnv === 'kattencafe') {
        audioEngine.playCatArriveChime();
      } else {
        audioEngine.playNewCreatureChime();
      }
    }
  };

  const handleDeleteCustomCreature = (id: string) => {
    setCustomCreatures((prev) => prev.filter((c) => c.id !== id));
  };

  const quietPercentage =
    stats.totalElapsedSeconds > 0
      ? Math.round((stats.quietSeconds / stats.totalElapsedSeconds) * 100)
      : 100;

  const secondaryTabs: { id: Exclude<AppTab, 'omgeving'>; label: string }[] = [
    { id: 'eigen-vis', label: t.tabs.eigenVis },
    { id: 'kleurplaten', label: t.tabs.kleurplaten },
    { id: 'uitleg', label: t.tabs.uitleg },
  ];

  const aquariumCustomCreatures = customCreatures.filter(
    (c) => (c.environment || 'aquarium') === 'aquarium'
  );
  const santaCustomCreatures = customCreatures.filter((c) => c.environment === 'pakjeshuis');
  const forestCustomCreatures = customCreatures.filter((c) => c.environment === 'betoverd-bos');
  const catCafeCustomCreatures = customCreatures.filter((c) => c.environment === 'kattencafe');

  const activeCustomCount =
    activeEnvironment === 'aquarium'
      ? aquariumCustomCreatures.length
      : activeEnvironment === 'pakjeshuis'
      ? santaCustomCreatures.length
      : activeEnvironment === 'betoverd-bos'
      ? forestCustomCreatures.length
      : catCafeCustomCreatures.length;

  const environmentIds: EnvironmentId[] = [
    'aquarium',
    'pakjeshuis',
    'betoverd-bos',
    'kattencafe',
  ];
  const activeEnvIconMeta = ENVIRONMENT_ICONS[activeEnvironment];
  const ActiveEnvIcon = activeEnvIconMeta.Icon;
  const activeEnvCopy = t.environments[activeEnvironment];

  const nextRewardProgress = Math.min(1, quietStreakSeconds / settings.rewardIntervalSeconds);

  const stageBgClass =
    activeEnvironment === 'pakjeshuis' || activeEnvironment === 'kattencafe'
      ? 'bg-amber-950'
      : activeEnvironment === 'betoverd-bos'
      ? 'bg-emerald-950'
      : 'bg-sky-900';

  const stageFullscreenBgClass =
    activeEnvironment === 'pakjeshuis' || activeEnvironment === 'kattencafe'
      ? 'bg-amber-950'
      : activeEnvironment === 'betoverd-bos'
      ? 'bg-emerald-950'
      : 'bg-sky-950';

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F4F7FA] text-slate-900">
      {/* Top Bar: Brand — Environment Dropdown + Desktop Tabs — Fullscreen CTA */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-12 md:h-14 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('omgeving')}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap min-w-0 shrink sm:shrink-0 inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
          >
            <img
              src="/pwa-192x192.png"
              alt=""
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg border border-slate-200 bg-sky-50 shrink-0"
            />
            <span className="truncate">{t.appName}</span>
          </button>

          <nav aria-label={t.tabs.omgeving} className="flex items-center gap-3 sm:gap-5 md:gap-7 min-w-0">
            {/* Environment Selector Dropdown (placed in header, never inside the stage) */}
            <div ref={envDropdownRef} className="relative min-w-0">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={envMenuOpen}
                onClick={() => setEnvMenuOpen((open) => !open)}
                className={`min-h-[36px] md:min-h-[40px] px-2.5 sm:px-3.5 py-1.5 md:py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors whitespace-nowrap max-w-[165px] sm:max-w-none shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  activeTab === 'omgeving'
                    ? 'border-sky-200 bg-sky-50/80 text-slate-900 hover:bg-sky-50'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <ActiveEnvIcon className={`w-4 h-4 shrink-0 ${activeEnvIconMeta.accentClass}`} />
                <span className="truncate sm:hidden">{activeEnvCopy.shortLabel}</span>
                <span className="hidden sm:inline">{activeEnvCopy.label}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                    envMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {envMenuOpen && (
                <div
                  role="menu"
                  aria-label={t.tabs.omgeving}
                  className="fixed sm:absolute left-3 right-3 sm:left-0 sm:right-auto top-[54px] sm:top-full sm:mt-2 sm:w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-1.5 z-50"
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.tabs.omgeving}
                  </div>
                  {environmentIds.map((envId) => {
                    const iconMeta = ENVIRONMENT_ICONS[envId];
                    const OptIcon = iconMeta.Icon;
                    const envCopy = t.environments[envId];
                    const selected = activeEnvironment === envId && activeTab === 'omgeving';
                    return (
                      <button
                        key={envId}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => handleSelectEnvironment(envId)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                          selected
                            ? 'bg-sky-50 text-slate-900'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                              selected ? 'bg-white shadow-2xs border border-sky-100' : 'bg-slate-100'
                            }`}
                          >
                            <OptIcon className={`w-4 h-4 ${iconMeta.accentClass}`} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-900 leading-tight truncate">
                              {envCopy.label}
                            </div>
                            <div className="text-xs text-slate-500 truncate mt-0.5">
                              {ENVIRONMENT_LIMITS[envId]} {envCopy.plural}
                            </div>
                          </div>
                        </div>
                        {selected && <Check className="w-4 h-4 text-sky-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {secondaryTabs.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'eigen-vis') setStudioTemplateId(null);
                    setIsHearthFullscreen(false);
                    setActiveTab(item.id);
                    setEnvMenuOpen(false);
                  }}
                  className={`hidden md:inline-block relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'text-sky-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-sky-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={t.fullscreen}
              title={t.fullscreen}
              className="min-h-[36px] min-w-[36px] md:min-h-[40px] px-2.5 md:px-4 py-1.5 md:py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Maximize2 className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">{t.fullscreen}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 pt-2.5 sm:pt-3 pb-20 md:pb-4 flex flex-col gap-3">
        {activeTab === 'omgeving' && (
          <>
            {/* Interactive Classroom Stage (Aquarium, Kerstman Pakjeshuis, Betoverd Bos, or Kattencafé) */}
            <div
              ref={stageWrapperRef}
              className={
                isFullscreen || (activeEnvironment === 'pakjeshuis' && isHearthFullscreen)
                  ? `fixed inset-0 z-50 ${stageFullscreenBgClass} flex flex-col transition-shadow duration-200 ${
                      noiseStatus === 'te-luid'
                        ? 'ring-8 ring-inset ring-red-500'
                        : noiseStatus === 'rumoerig'
                        ? 'ring-4 ring-inset ring-amber-400'
                        : ''
                    }`
                  : `relative w-full aspect-[16/10] max-h-[44dvh] min-h-[195px] sm:aspect-[16/9] sm:max-h-[48dvh] md:aspect-auto md:h-[46dvh] lg:h-[calc(100dvh-18rem)] lg:min-h-[260px] lg:max-h-[640px] rounded-2xl overflow-hidden shadow-xs ${stageBgClass} transition-[box-shadow,border-color] duration-200 ${
                      noiseStatus === 'te-luid'
                        ? 'border-4 border-red-500 ring-4 ring-red-500/25'
                        : noiseStatus === 'rumoerig'
                        ? 'border-2 border-amber-400 ring-4 ring-amber-400/20'
                        : 'border border-slate-200'
                    }`
              }
            >
              {activeEnvironment === 'pakjeshuis' && (
                <SantaWorkshopCanvas
                  noiseStatus={noiseStatus}
                  giftsCount={giftsCount}
                  isSessionComplete={isSessionComplete}
                  peekSignal={santaPeekSignal}
                  isHearthFullscreen={isHearthFullscreen}
                  theme={settings.santaTheme}
                  customCreatures={santaCustomCreatures}
                  showStudentNames={settings.showStudentNames}
                  showElves={settings.showElves}
                  elfCount={settings.elfCount}
                  onNoseBump={() => {
                    if (settings.soundEffects) audioEngine.playNoseBumpBoink();
                  }}
                  onSantaAction={(msg) => {
                    if (settings.language === 'nl') showNotice(msg);
                  }}
                  onOpenHearthFullscreen={() => {
                    setIsHearthFullscreen(true);
                    if (!hearthMutedByUserRef.current) {
                      setHearthAudioEnabled(true);
                      audioEngine.playHearthCrackleBurst();
                    } else {
                      setHearthAudioEnabled(false);
                      audioEngine.stopAmbient();
                    }
                  }}
                />
              )}

              {activeEnvironment === 'betoverd-bos' && (
                <EnchantedForestCanvas
                  noiseStatus={noiseStatus}
                  animalsCount={forestAnimalsCount}
                  isSessionComplete={isSessionComplete}
                  feedSignal={forestFeedSignal}
                  rotateSignal={forestRotateSignal}
                  theme={settings.forestTheme}
                  customCreatures={forestCustomCreatures}
                  showStudentNames={settings.showStudentNames}
                  onAnimalFed={() => {
                    if (settings.soundEffects) audioEngine.playForestTreatSound();
                  }}
                />
              )}

              {activeEnvironment === 'kattencafe' && (
                <CatCafeCanvas
                  noiseStatus={noiseStatus}
                  catsCount={catsCount}
                  isSessionComplete={isSessionComplete}
                  toySignal={catToySignal}
                  rotateSignal={cafeRotateSignal}
                  theme={settings.catCafeTheme}
                  customCreatures={catCafeCustomCreatures}
                  showStudentNames={settings.showStudentNames}
                  onToyDropped={() => {
                    if (settings.soundEffects) audioEngine.playCatToySound();
                  }}
                />
              )}

              {activeEnvironment === 'aquarium' && (
                <AquariumCanvas
                  noiseLevel={effectiveNoiseLevel}
                  noiseStatus={noiseStatus}
                  settings={settings}
                  customCreatures={aquariumCustomCreatures}
                  builtInCount={builtInCount}
                  pearlsCollected={stats.pearlsCollected}
                  isSessionComplete={isSessionComplete}
                  feedSignal={feedSignal}
                  spawnSignal={spawnSignal}
                  resetSignal={resetSignal}
                  onCreatureCountChange={setBuiltInCount}
                  onFoodDropped={() => {
                    if (settings.soundEffects) audioEngine.playFeedPop();
                  }}
                  onNewSpeciesSpawned={(label) => {
                    if (settings.language === 'nl') {
                      const nextCount = builtInCount + 1;
                      showNotice(
                        nextCount >= ENVIRONMENT_LIMITS.aquarium
                          ? `${label} zwemt naar binnen — vissen wisselen rustig door!`
                          : `Nieuw zeedier in het aquarium: ${label}`
                      );
                    }
                  }}
                />
              )}

              {/* Unmistakable Center-Top Classroom Alert Banner when Te luid or Rumoerig */}
              {isSoundMonitoringActive && noiseStatus === 'te-luid' && (
                <div className="pointer-events-none absolute top-11 sm:top-5 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-1.5rem)] sm:w-auto max-w-md sm:max-w-[92%]">
                  <div className="bg-red-600/95 backdrop-blur-xs text-white px-3.5 py-2 sm:px-6 sm:py-3.5 rounded-2xl shadow-xl border-2 border-red-200/70 flex items-center gap-2.5 sm:gap-3.5">
                    <AlertTriangle className="w-5 h-5 sm:w-7 sm:h-7 shrink-0 text-amber-200" />
                    <div className="text-left min-w-0">
                      <div className="font-display text-sm sm:text-xl font-bold leading-tight tracking-tight">
                        {t.deck.tooLoud}
                      </div>
                      <div className="text-[11px] sm:text-sm text-red-100 font-medium line-clamp-2">
                        {activeEnvCopy.noiseAlert}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {isSoundMonitoringActive && noiseStatus === 'rumoerig' && (
                <div className="pointer-events-none absolute top-11 sm:top-5 left-1/2 -translate-x-1/2 z-10 max-w-[calc(100%-1.5rem)]">
                  <div className="bg-amber-500/95 backdrop-blur-xs text-slate-950 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-2xl shadow-lg border border-amber-200 flex items-center gap-2 sm:gap-3">
                    <Waves className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <div className="text-left min-w-0 truncate">
                      <span className="font-display text-xs sm:text-base font-bold">
                        {t.deck.noisy}
                      </span>
                      <span className="text-xs sm:text-sm font-medium ml-2 hidden sm:inline">
                        — {activeEnvCopy.noiseAlert}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Top-Right Status & Timer Overlay on Stage */}
              <div className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 flex items-center gap-1.5 sm:gap-2.5">
                {isSoundMonitoringActive && noiseStatus === 'stil' && (
                  <div className="bg-emerald-600/90 backdrop-blur-xs text-white px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-semibold inline-flex items-center gap-1.5 sm:gap-2 shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="hidden xs:inline sm:inline">{t.deck.quietlyWorking}</span>
                  </div>
                )}

                {(isFullscreen || isHearthFullscreen || isTimerRunning) && (
                  <div className="bg-slate-950/70 backdrop-blur-xs text-white px-2.5 py-1 sm:px-4 sm:py-2 rounded-xl flex items-center gap-2 sm:gap-3 shadow-sm">
                    <span className="font-mono tabular-nums text-sm sm:text-xl font-semibold tracking-tight">
                      {formatTime(remainingSeconds)}
                    </span>
                  </div>
                )}
              </div>

              {/* Gentle Notification Banner */}
              {stageNotice && (
                <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 max-w-[62%] sm:max-w-md truncate bg-slate-950/75 backdrop-blur-xs text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-sm font-medium shadow-sm">
                  {stageNotice}
                </div>
              )}

              {/* Subtle Bottom-Left Tip with measured contrast scrim */}
              {!isFullscreen && !isHearthFullscreen && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pt-6 pb-2.5 px-3 sm:px-4 bg-gradient-to-t from-slate-950/65 via-slate-950/25 to-transparent">
                  <p className="text-[11px] sm:text-xs font-medium text-white/95 truncate">
                    {activeEnvCopy.hint}
                  </p>
                </div>
              )}

              {/* Cozy Fireplace Fullscreen Controls */}
              {activeEnvironment === 'pakjeshuis' && isHearthFullscreen && (
                <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 max-w-[calc(100vw-1.5rem)] bg-stone-950/80 backdrop-blur-md text-amber-50 px-2.5 sm:px-3.5 py-2 rounded-2xl flex items-center gap-2 sm:gap-2.5 shadow-xl border border-amber-300/25">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !hearthAudioEnabled;
                      setHearthAudioEnabled(next);
                      hearthMutedByUserRef.current = !next;
                      handleUpdateSettings({ ambientSound: next });
                      if (next) {
                        audioEngine.playHearthCrackleBurst();
                      } else {
                        audioEngine.stopAmbient();
                      }
                    }}
                    className={`min-h-[40px] px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      hearthAudioEnabled
                        ? 'bg-amber-500/25 text-amber-200 hover:bg-amber-500/35'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {hearthAudioEnabled ? (
                      <Volume2 className="w-4 h-4 text-amber-300 shrink-0" />
                    ) : (
                      <VolumeX className="w-4 h-4 shrink-0" />
                    )}
                    <span className="truncate">
                      {hearthAudioEnabled ? t.deck.ambientOn : t.deck.ambientOff}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsHearthFullscreen(false)}
                    className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Minimize2 className="w-4 h-4 shrink-0" />
                    <span>{t.exitQuietCorner}</span>
                  </button>
                </div>
              )}

              {/* Fullscreen Digibord / Mobile Floating Control Strip */}
              {isFullscreen && !isHearthFullscreen && (
                <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 max-w-[calc(100vw-1rem)] bg-slate-950/80 backdrop-blur-md text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-2xl flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 shadow-lg border border-white/15">
                  <button
                    type="button"
                    onClick={handleToggleTimer}
                    aria-label={isTimerRunning ? t.deck.pause : t.deck.startQuietWork}
                    className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    {isTimerRunning ? <Pause className="w-4 h-4 shrink-0" /> : <Play className="w-4 h-4 shrink-0" />}
                    <span className="hidden sm:inline">
                      {isTimerRunning ? t.deck.pause : t.deck.startQuietWork}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleToggleMic()}
                    aria-label={micActive ? t.deck.micActive : t.deck.micOff}
                    className={`min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      micActive
                        ? 'bg-emerald-500/25 text-emerald-200 hover:bg-emerald-500/35'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {micActive ? <Mic className="w-4 h-4 shrink-0" /> : <MicOff className="w-4 h-4 shrink-0" />}
                    <span className="hidden sm:inline">
                      {micActive ? t.deck.micActive : t.deck.micOff}
                    </span>
                  </button>

                  {activeEnvironment === 'pakjeshuis' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setSantaPeekSignal((s) => s + 1)}
                        aria-label={t.deck.corner}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Eye className="w-4 h-4 text-emerald-300 shrink-0" />
                        <span className="hidden sm:inline">{t.deck.corner}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleAddGift}
                        disabled={isHardFull}
                        aria-label={`${t.deck.addItemPrefix} ${activeEnvCopy.singular}`}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                        <span>
                          {isHardFull
                            ? `${giftsCount}/${maxEnvCount}`
                            : `${t.deck.addItemPrefix} ${activeEnvCopy.singular}`}
                        </span>
                      </button>
                    </>
                  )}

                  {activeEnvironment === 'betoverd-bos' && (
                    <>
                      <button
                        type="button"
                        onClick={handleFeedForest}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                        🌰
                      </button>

                      <button
                        type="button"
                        onClick={handleAddForestAnimal}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Leaf className="w-4 h-4 text-emerald-300 shrink-0" />
                        <span>
                          {t.deck.addItemPrefix} {activeEnvCopy.singular}
                        </span>
                      </button>
                    </>
                  )}

                  {activeEnvironment === 'kattencafe' && (
                    <>
                      <button
                        type="button"
                        onClick={handleDropCatToy}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                        🧶
                      </button>

                      <button
                        type="button"
                        onClick={handleAddCat}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Cat className="w-4 h-4 text-amber-300 shrink-0" />
                        <span>
                          {t.deck.addItemPrefix} {activeEnvCopy.singular}
                        </span>
                      </button>
                    </>
                  )}

                  {activeEnvironment === 'aquarium' && (
                    <>
                      <button
                        type="button"
                        onClick={handleFeed}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Utensils className="w-4 h-4 text-amber-300 shrink-0" />
                        🐟
                      </button>

                      <button
                        type="button"
                        onClick={handleManualSpawn}
                        className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4 text-sky-300 shrink-0" />
                        <span>
                          {t.deck.addItemPrefix} {activeEnvCopy.singular}
                        </span>
                      </button>
                    </>
                  )}

                  <div className="hidden sm:block w-px h-6 bg-white/20 mx-1" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => void toggleFullscreen()}
                    aria-label={t.exitFullscreen}
                    className="min-h-[38px] sm:min-h-[40px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Minimize2 className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">{t.exitFullscreen}</span>
                  </button>
                </div>
              )}

              {/* Session Complete Celebration Overlay */}
              {isSessionComplete && (
                <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] flex items-center justify-center p-4 z-20">
                  <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-slate-900">
                            {activeEnvCopy.celebrationTitle}
                          </h2>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {activeEnvCopy.celebrationBody}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsSessionComplete(false)}
                        aria-label={t.celebration.keepWatching}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-3.5 text-center">
                      <div>
                        <div className="font-mono tabular-nums text-xl font-bold text-slate-900">
                          {quietPercentage}%
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{t.deck.quiet}</div>
                      </div>
                      <div>
                        <div className="font-mono tabular-nums text-xl font-bold text-slate-900">
                          +{stats.creaturesEarned}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 capitalize">
                          {t.celebration.earnedWord}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono tabular-nums text-xl font-bold text-slate-900">
                          {currentEnvCount}/{maxEnvCount}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 capitalize">
                          {activeEnvCopy.plural}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          handleResetTimer();
                          setIsTimerRunning(true);
                        }}
                        className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
                      >
                        {t.celebration.newPeriod}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSessionComplete(false)}
                        className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                      >
                        {t.celebration.keepWatching}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Digibord Classroom Control Deck */}
            <ControlDeck
              sceneMode={activeEnvironment}
              remainingSeconds={remainingSeconds}
              durationMinutes={durationMinutes}
              isTimerRunning={isTimerRunning}
              isPausedByNoise={isPausedByNoise}
              onToggleTimer={handleToggleTimer}
              onResetTimer={handleResetTimer}
              onSelectDuration={handleSelectDuration}
              micActive={micActive}
              micError={micError}
              isSoundMonitoringActive={isSoundMonitoringActive}
              noiseLevel={effectiveNoiseLevel}
              noiseStatus={noiseStatus}
              simulatedNoise={simulatedNoise}
              onToggleMic={() => void handleToggleMic()}
              onSimulatedNoiseChange={setSimulatedNoise}
              builtInCreaturesCount={builtInCount}
              customCount={activeCustomCount}
              pearlsCollected={stats.pearlsCollected}
              giftsCount={giftsCount}
              forestAnimalsCount={forestAnimalsCount}
              catsCount={catsCount}
              maxEnvironmentItems={maxEnvCount}
              isEnvironmentFull={isEnvironmentFull}
              nextRewardProgress={nextRewardProgress}
              secondsUntilNextCreature={Math.max(
                0,
                settings.rewardIntervalSeconds - quietStreakSeconds
              )}
              onFeed={handleFeed}
              onSpawnCreature={handleManualSpawn}
              onResetEnvironment={handleResetEnvironment}
              onOpenCustomStudio={() => {
                setStudioTemplateId(null);
                setActiveTab('eigen-vis');
              }}
              onSantaPeek={() => setSantaPeekSignal((s) => s + 1)}
              onAddGift={handleAddGift}
              onFeedForest={handleFeedForest}
              onAddForestAnimal={handleAddForestAnimal}
              onDropCatToy={handleDropCatToy}
              onAddCat={handleAddCat}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
            />
          </>
        )}

        {activeTab === 'eigen-vis' && (
          <CustomFishStudio
            activeEnvironment={activeEnvironment}
            initialTemplateId={studioTemplateId}
            customCreatures={customCreatures}
            language={settings.language}
            onEnvironmentChange={setActiveEnvironment}
            onAddCreature={handleAddCustomCreature}
            onDeleteCreature={handleDeleteCustomCreature}
            onGoToEnvironment={(env) => {
              setActiveEnvironment(env);
              setActiveTab('omgeving');
            }}
          />
        )}

        {activeTab === 'kleurplaten' && (
          <ColoringSheetsView
            activeEnvironment={activeEnvironment}
            language={settings.language}
            onEnvironmentChange={setActiveEnvironment}
            onOpenStudioWithTemplate={(env, templateId) => {
              setActiveEnvironment(env);
              setStudioTemplateId(templateId);
              setActiveTab('eigen-vis');
            }}
          />
        )}

        {activeTab === 'uitleg' && (
          <GuideView
            language={settings.language}
            onOpenAquarium={() => setActiveTab('omgeving')}
            onOpenCustomStudio={() => {
              setStudioTemplateId(null);
              setActiveTab('eigen-vis');
            }}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (< md) so every tab fits cleanly with thumb ergonomics */}
      {!isFullscreen && !isHearthFullscreen && (
        <nav
          aria-label={t.tabs.omgeving}
          className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-4 h-14 max-w-lg mx-auto px-1">
            {(
              [
                { id: 'omgeving' as AppTab, label: t.tabs.omgeving, Icon: ActiveEnvIcon },
                { id: 'eigen-vis' as AppTab, label: t.tabs.eigenVis, Icon: Paintbrush },
                { id: 'kleurplaten' as AppTab, label: t.tabs.kleurplaten, Icon: Printer },
                { id: 'uitleg' as AppTab, label: t.tabs.uitleg, Icon: BookOpen },
              ]
            ).map((item) => {
              const TabIcon = item.Icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'eigen-vis') setStudioTemplateId(null);
                    setIsHearthFullscreen(false);
                    setEnvMenuOpen(false);
                    setActiveTab(item.id);
                  }}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 text-[10px] font-semibold transition-colors ${
                    isActive ? 'text-sky-700' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <TabIcon className="w-[18px] h-[18px] shrink-0" />
                  <span className="truncate max-w-full leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
