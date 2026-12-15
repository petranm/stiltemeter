import React, { useState } from 'react';
import {
  AlertTriangle,
  Cat,
  CheckCircle2,
  Download,
  Eye,
  Globe,
  HardDriveDownload,
  Laptop,
  Leaf,
  Mic,
  MicOff,
  Paintbrush,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Volume2,
  VolumeX,
  Waves,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  AppLanguage,
  AquariumSettings,
  ENVIRONMENT_LIMITS,
  EnvironmentId,
  NoiseStatus,
} from '../types/aquarium';
import { getT, LANGUAGE_OPTIONS } from '../utils/i18n';
import { useOfflineCache, useOnlineStatus, usePWAInstall } from '../utils/pwaOffline';

interface ControlDeckProps {
  sceneMode: EnvironmentId;

  // Timer
  remainingSeconds: number;
  durationMinutes: number;
  isTimerRunning: boolean;
  isPausedByNoise: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSelectDuration: (minutes: number) => void;

  // Noise & Microphone
  micActive: boolean;
  micError: string | null;
  isSoundMonitoringActive: boolean;
  noiseLevel: number;
  noiseStatus: NoiseStatus;
  simulatedNoise: number | null;
  onToggleMic: () => void;
  onSimulatedNoiseChange: (val: number | null) => void;

  // Environment counts, caps & actions
  builtInCreaturesCount: number;
  customCount: number;
  pearlsCollected: number;
  giftsCount: number;
  forestAnimalsCount: number;
  catsCount: number;
  maxEnvironmentItems: number;
  isEnvironmentFull: boolean;
  nextRewardProgress: number; // 0..1
  secondsUntilNextCreature: number;
  onFeed: () => void;
  onSpawnCreature: () => void;
  onResetEnvironment: () => void;
  onOpenCustomStudio: () => void;
  onSantaPeek: () => void;
  onAddGift: () => void;
  onFeedForest: () => void;
  onAddForestAnimal: () => void;
  onDropCatToy: () => void;
  onAddCat: () => void;

  // Settings
  settings: AquariumSettings;
  onUpdateSettings: (patch: Partial<AquariumSettings>) => void;
}

const PRESET_MINUTES = [5, 10, 15, 20, 30];

export function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ControlDeck: React.FC<ControlDeckProps> = ({
  sceneMode,
  remainingSeconds,
  durationMinutes,
  isTimerRunning,
  isPausedByNoise,
  onToggleTimer,
  onResetTimer,
  onSelectDuration,
  micActive,
  micError,
  isSoundMonitoringActive,
  noiseLevel,
  noiseStatus,
  simulatedNoise,
  onToggleMic,
  onSimulatedNoiseChange,
  builtInCreaturesCount,
  customCount,
  pearlsCollected,
  giftsCount,
  forestAnimalsCount,
  catsCount,
  maxEnvironmentItems,
  isEnvironmentFull,
  nextRewardProgress,
  secondsUntilNextCreature,
  onFeed,
  onSpawnCreature,
  onResetEnvironment,
  onOpenCustomStudio,
  onSantaPeek,
  onAddGift,
  onFeedForest,
  onAddForestAnimal,
  onDropCatToy,
  onAddCat,
  settings,
  onUpdateSettings,
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  const t = getT(settings.language);
  const envCopy = t.environments[sceneMode];
  const isSanta = sceneMode === 'pakjeshuis';
  const isForest = sceneMode === 'betoverd-bos';
  const isCatCafe = sceneMode === 'kattencafe';
  const isCalmMode = settings.progressMode === 'rustig';
  const isHardFull = isEnvironmentFull && isSanta;
  const warnStart = Math.max(12, settings.threshold - 16);

  const { isInstallable, isInstalled, platformHint, promptInstall } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const {
    isOfflineReady,
    isCaching,
    progress: offlineProgress,
    lastError: offlineError,
    totalAssetsCount,
    cacheAllForOffline,
  } = useOfflineCache();

  const currentCount = isSanta
    ? giftsCount
    : isForest
    ? forestAnimalsCount
    : isCatCafe
    ? catsCount
    : builtInCreaturesCount;

  const statusMeta = !isSoundMonitoringActive
    ? {
        label: t.deck.ambientOff,
        hint: t.deck.turnOnMicToMeasure,
        textClass: 'text-slate-700',
        boxClass: 'bg-slate-50 border-slate-200',
        barClass: 'bg-slate-300',
        Icon: MicOff,
      }
    : noiseStatus === 'te-luid'
    ? {
        label: t.deck.tooLoud,
        hint: envCopy.noiseAlert,
        textClass: 'text-red-700',
        boxClass: 'bg-red-50 border-red-200',
        barClass: 'bg-red-600',
        Icon: AlertTriangle,
      }
    : noiseStatus === 'rumoerig'
    ? {
        label: t.deck.noisy,
        hint: envCopy.noiseAlert,
        textClass: 'text-amber-800',
        boxClass: 'bg-amber-50 border-amber-200',
        barClass: 'bg-amber-500',
        Icon: Waves,
      }
    : {
        label: t.deck.quiet,
        hint: t.deck.quietlyWorking,
        textClass: 'text-emerald-800',
        boxClass: 'bg-emerald-50/75 border-emerald-200',
        barClass: 'bg-emerald-600',
        Icon: CheckCircle2,
      };

  const StatusIcon = statusMeta.Icon;

  const hasSessionStarted =
    remainingSeconds < durationMinutes * 60 || nextRewardProgress > 0;
  const isManuallyPaused = !isTimerRunning && hasSessionStarted && remainingSeconds > 0;

  const progressCaption = isCalmMode
    ? t.deck.calmModeLabel
    : isHardFull
    ? `${envCopy.shortLabel} (${currentCount}/${maxEnvironmentItems})`
    : !isSoundMonitoringActive
    ? t.deck.turnOnMicToMeasure
    : !isTimerRunning
    ? isManuallyPaused
      ? t.deck.paused
      : t.deck.startMeterToCount
    : noiseStatus === 'te-luid'
    ? t.deck.pausedTooLoud
    : noiseStatus === 'rumoerig'
    ? `${t.deck.paused} — ${t.deck.noisy}`
    : t.deck.newItemIn;

  const progressRightText = isCalmMode
    ? t.deck.calmModeShort
    : isHardFull
    ? `${currentCount}/${maxEnvironmentItems}`
    : !isSoundMonitoringActive
    ? t.deck.off
    : !isTimerRunning
    ? isManuallyPaused
      ? t.deck.pausedShort
      : '—'
    : `${secondsUntilNextCreature}s`;

  const progressBarWidth = isCalmMode
    ? 0
    : isHardFull
    ? 100
    : !isSoundMonitoringActive || (!isTimerRunning && !isManuallyPaused)
    ? 0
    : Math.min(100, Math.round(nextRewardProgress * 100));

  const progressBarColor = isCalmMode
    ? 'bg-slate-200'
    : isHardFull
    ? 'bg-emerald-600'
    : !isSoundMonitoringActive || !isTimerRunning
    ? 'bg-slate-300'
    : noiseStatus === 'te-luid'
    ? 'bg-red-400'
    : noiseStatus === 'rumoerig'
    ? 'bg-amber-400'
    : isSanta
    ? 'bg-red-600'
    : isForest
    ? 'bg-emerald-600'
    : isCatCafe
    ? 'bg-amber-600'
    : 'bg-teal-600';

  const installHelpText =
    platformHint === 'chromium'
      ? t.deck.installHelpChromium
      : platformHint === 'safari-mac'
      ? t.deck.installHelpSafariMac
      : platformHint === 'ios'
      ? t.deck.installHelpIOS
      : t.deck.installHelpOther;

  return (
    <section
      aria-label={t.deck.settings}
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Main 3-column classroom control deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Column 1: Stil-werken Timer */}
        <div className="lg:col-span-4 px-3.5 sm:px-4 py-3 flex flex-col justify-between gap-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900">{t.deck.workTime}</h2>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {isPausedByNoise
                  ? t.deck.pausedTooLoud
                  : isTimerRunning
                  ? t.deck.quietlyWorking
                  : remainingSeconds <= 0
                  ? t.deck.timesUp
                  : isManuallyPaused
                  ? t.deck.paused
                  : t.deck.readyToStart}
              </p>
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 shrink-0">
              {formatTime(remainingSeconds)}
            </div>
          </div>

          {/* Preset durations (segmented buttons) */}
          <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 rounded-xl">
            {PRESET_MINUTES.map((m) => {
              const active = durationMinutes === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSelectDuration(m)}
                  className={`min-h-[34px] px-1 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m} {t.deck.min}
                </button>
              );
            })}
          </div>

          {/* Primary playback actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTimer}
              className={`flex-1 min-h-[38px] px-4 py-1.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isTimerRunning
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-sky-600 text-white hover:bg-sky-700'
              }`}
            >
              {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isTimerRunning
                ? t.deck.pause
                : isManuallyPaused
                ? t.deck.resume
                : t.deck.startQuietWork}
            </button>

            <button
              type="button"
              onClick={onResetTimer}
              aria-label={t.deck.resetTooltip}
              title={t.deck.resetTooltip}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors inline-flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Column 2: Microfoon & Geluidsmeter */}
        <div className="lg:col-span-5 px-3.5 sm:px-4 py-3 flex flex-col justify-between gap-2.5">
          {/* Top row: Mic button + prominent status box (stacks cleanly on narrow phones) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <button
              type="button"
              onClick={onToggleMic}
              className={`w-full sm:w-auto min-h-[40px] sm:min-h-[38px] px-3.5 py-2 sm:py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                micActive
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {micActive ? <Mic className="w-4 h-4 shrink-0" /> : <MicOff className="w-4 h-4 shrink-0" />}
              {micActive ? t.deck.micActive : t.deck.micOff}
            </button>

            <div
              className={`w-full sm:flex-1 min-w-0 px-3 py-1.5 rounded-xl border flex items-center justify-between gap-2 transition-colors ${statusMeta.boxClass}`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <StatusIcon className={`w-4 h-4 shrink-0 ${statusMeta.textClass}`} />
                <div className="min-w-0">
                  <span className={`block text-xs font-bold leading-tight truncate ${statusMeta.textClass}`}>
                    {statusMeta.label}
                  </span>
                  <span className="block text-[11px] text-slate-600 truncate">
                    {statusMeta.hint}
                  </span>
                </div>
              </div>
              <span
                className={`font-mono tabular-nums text-sm font-bold shrink-0 ${statusMeta.textClass}`}
              >
                {isSoundMonitoringActive ? `${noiseLevel}%` : t.deck.off}
              </span>
            </div>
          </div>

          {/* Calibrated 3-Zone Noise Meter Bar */}
          <div>
            <div className="relative h-4 rounded-full overflow-hidden border border-slate-200 flex">
              <div
                className="h-full bg-emerald-100/80"
                style={{ width: `${warnStart}%` }}
              />
              <div
                className="h-full bg-amber-100/90"
                style={{ width: `${Math.max(0, settings.threshold - warnStart)}%` }}
              />
              <div className="h-full bg-red-100/90 flex-1" />

              <div
                className={`absolute inset-y-0 left-0 rounded-r-full transition-[width,background-color] duration-100 ${statusMeta.barClass}`}
                style={{
                  width: isSoundMonitoringActive
                    ? `${Math.min(100, Math.max(2, noiseLevel))}%`
                    : '0%',
                }}
              />

              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-1 bg-slate-900 shadow-xs"
                style={{ left: `calc(${settings.threshold}% - 2px)` }}
              />
            </div>

            <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span className="text-emerald-700">{t.deck.quiet}</span>
              <span className="text-amber-700">{t.deck.noisy}</span>
              <span className="text-red-700">
                {t.deck.tooLoud} ({t.deck.fromPct} {settings.threshold}%)
              </span>
            </div>

            {/* Sensitivity Slider */}
            <div className="mt-1.5 flex items-center gap-3">
              <label
                htmlFor="threshold-slider"
                className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
              >
                {t.deck.silenceThreshold}{' '}
                <span className="font-mono tabular-nums text-slate-900 font-semibold">
                  {settings.threshold}%
                </span>
              </label>
              <input
                id="threshold-slider"
                type="range"
                min={20}
                max={85}
                step={1}
                value={settings.threshold}
                onChange={(e) => onUpdateSettings({ threshold: Number(e.target.value) })}
                className="aquarium-slider flex-1"
              />
            </div>
          </div>

          {/* Demo / Test Geluid row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-0.5">
            {micError ? (
              <p className="text-xs text-red-600 truncate" title={micError}>
                {micError}
              </p>
            ) : (
              <>
                <div className="flex items-center gap-2 w-full sm:flex-1 sm:min-w-[120px]">
                  <label
                    htmlFor="test-noise-slider"
                    className="text-xs text-slate-500 whitespace-nowrap shrink-0"
                  >
                    {t.deck.test}
                  </label>
                  <input
                    id="test-noise-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={simulatedNoise ?? 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      onSimulatedNoiseChange(val === 0 ? null : val);
                    }}
                    className="aquarium-slider flex-1 min-w-0"
                  />
                </div>

                <div className="grid grid-cols-4 sm:flex items-center gap-1 w-full sm:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(null)}
                    className={`min-h-[34px] sm:min-h-0 px-1.5 sm:px-2 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      simulatedNoise === null
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.deck.off}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(10)}
                    className={`min-h-[34px] sm:min-h-0 px-1.5 sm:px-2 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      simulatedNoise !== null && noiseStatus === 'stil'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.deck.quiet}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(Math.max(15, settings.threshold - 8))}
                    className={`min-h-[34px] sm:min-h-0 px-1.5 sm:px-2 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      simulatedNoise !== null && noiseStatus === 'rumoerig'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.deck.noisy}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(Math.min(95, settings.threshold + 22))}
                    className={`min-h-[34px] sm:min-h-0 px-1.5 sm:px-2 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                      simulatedNoise !== null && noiseStatus === 'te-luid'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.deck.tooLoud}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Column 3: Active Environment Progress & Actions */}
        <div className="lg:col-span-3 px-3.5 sm:px-4 py-3 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900 truncate">{envCopy.shortLabel}</h2>
              <div className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0">
                {currentCount} / {maxEnvironmentItems} {envCopy.plural}
                {customCount > 0 ? ` (+${customCount})` : ''}
              </div>
            </div>

            {/* Quiet reward countdown & progress bar */}
            <div className="mt-1.5">
              <div className="flex items-center justify-between text-xs mb-1 gap-2">
                <span
                  className={
                    isHardFull
                      ? 'text-emerald-700 font-semibold truncate'
                      : isCalmMode || !isSoundMonitoringActive || !isTimerRunning
                      ? 'text-slate-500 font-medium truncate'
                      : noiseStatus === 'te-luid'
                      ? 'text-red-700 font-medium truncate'
                      : noiseStatus === 'rumoerig'
                      ? 'text-amber-700 font-medium truncate'
                      : 'text-slate-600 truncate'
                  }
                >
                  {progressCaption}
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-800 shrink-0">
                  {progressRightText}
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width,background-color] duration-300 ${progressBarColor}`}
                  style={{ width: `${progressBarWidth}%` }}
                />
              </div>
            </div>

            {/* Direct interval slider right in Column 3 */}
            <div
              className={`mt-1.5 flex items-center gap-2.5 ${
                isCalmMode ? 'opacity-45 pointer-events-none' : ''
              }`}
            >
              <label
                htmlFor="quick-reward-interval"
                className="text-[11px] font-medium text-slate-500 whitespace-nowrap shrink-0"
              >
                {t.deck.everySec}{' '}
                <span className="font-mono tabular-nums text-slate-800 font-semibold">
                  {settings.rewardIntervalSeconds}s
                </span>
              </label>
              <input
                id="quick-reward-interval"
                type="range"
                min={5}
                max={180}
                step={5}
                disabled={isCalmMode}
                value={settings.rewardIntervalSeconds}
                onChange={(e) =>
                  onUpdateSettings({ rewardIntervalSeconds: Number(e.target.value) })
                }
                className="aquarium-slider flex-1"
              />
            </div>
          </div>

          {/* Environment-specific action buttons */}
          {isSanta ? (
            <div className="space-y-1.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={onSantaPeek}
                  className="min-h-[36px] px-2 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  {t.deck.corner}
                </button>

                <button
                  type="button"
                  onClick={onAddGift}
                  disabled={isHardFull}
                  className={`min-h-[36px] px-2 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isHardFull
                      ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="truncate">
                    {isHardFull
                      ? `${currentCount}/${maxEnvironmentItems}`
                      : `${t.deck.addItemPrefix} ${envCopy.singular}`}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={onOpenCustomStudio}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="truncate">{t.deck.customDrawing}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  aria-expanded={showSettings}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    showSettings
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t.deck.settings}</span>
                </button>
              </div>
            </div>
          ) : isForest ? (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onFeedForest}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{t.studio.placements.floor.split(' ')[0]}</span>
              </button>

              <button
                type="button"
                onClick={onAddForestAnimal}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">
                  {t.deck.addItemPrefix} {envCopy.singular}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="truncate">{t.deck.customDrawing}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                aria-expanded={showSettings}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  showSettings
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.deck.settings}</span>
              </button>
            </div>
          ) : isCatCafe ? (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onDropCatToy}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">🧶</span>
              </button>

              <button
                type="button"
                onClick={onAddCat}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Cat className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">
                  {t.deck.addItemPrefix} {envCopy.singular}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="truncate">{t.deck.customDrawing}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                aria-expanded={showSettings}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  showSettings
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.deck.settings}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onFeed}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Utensils className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">🐟</span>
              </button>

              <button
                type="button"
                onClick={onSpawnCreature}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Plus className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="truncate">
                  {t.deck.addItemPrefix} {envCopy.singular}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="truncate">{t.deck.customDrawing}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                aria-expanded={showSettings}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  showSettings
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.deck.settings}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Expandable Classroom Settings Row */}
      {showSettings && (() => {
        const themeConfig = isSanta
          ? {
              activeId: settings.santaTheme,
              activeBtnClass: 'bg-red-600 text-white',
              soundBtnActiveClass: 'border-red-200 bg-red-50 text-red-800 hover:bg-red-100/70',
              soundIconActiveClass: 'text-red-600',
              options: [
                { id: 'haardvuur', label: t.themes.haardvuur },
                { id: 'winternacht', label: t.themes.winternacht },
                { id: 'kaarslicht', label: t.themes.kaarslicht },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ santaTheme: id as AquariumSettings['santaTheme'] }),
            }
          : isForest
          ? {
              activeId: settings.forestTheme,
              activeBtnClass: 'bg-emerald-600 text-white',
              soundBtnActiveClass: 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70',
              soundIconActiveClass: 'text-emerald-600',
              options: [
                { id: 'ochtendzon', label: t.themes.ochtendzon },
                { id: 'herfstgoud', label: t.themes.herfstgoud },
                { id: 'maanlicht', label: t.themes.maanlicht },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ forestTheme: id as AquariumSettings['forestTheme'] }),
            }
          : isCatCafe
          ? {
              activeId: settings.catCafeTheme,
              activeBtnClass: 'bg-amber-600 text-white',
              soundBtnActiveClass: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100/70',
              soundIconActiveClass: 'text-amber-600',
              options: [
                { id: 'ochtendlicht', label: t.themes.ochtendlicht },
                { id: 'regenmiddag', label: t.themes.regenmiddag },
                { id: 'avondgloed', label: t.themes.avondgloed },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ catCafeTheme: id as AquariumSettings['catCafeTheme'] }),
            }
          : {
              activeId: settings.waterTheme,
              activeBtnClass: 'bg-sky-600 text-white',
              soundBtnActiveClass: 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100/70',
              soundIconActiveClass: 'text-sky-600',
              options: [
                { id: 'tropisch', label: t.themes.tropisch },
                { id: 'diepzee', label: t.themes.diepzee },
                { id: 'zonsondergang', label: t.themes.zonsondergang },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ waterTheme: id as AquariumSettings['waterTheme'] }),
            };

        return (
          <div className="border-t border-slate-200 bg-slate-50/70 px-3.5 sm:px-5 py-4 space-y-4">
            {/* Row 1: Theme, Interval/Volume, Behavior Toggles, Audio/Reset */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
              {/* Environment Theme Selector */}
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  {t.deck.themeLabel} ({envCopy.shortLabel})
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-white border border-slate-200 rounded-xl">
                  {themeConfig.options.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => themeConfig.onSelect(theme.id)}
                      className={`py-1.5 px-1.5 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap truncate ${
                        themeConfig.activeId === theme.id
                          ? themeConfig.activeBtnClass
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
                {sceneMode === 'aquarium' && (
                  <p className="text-[11px] text-slate-500 mt-2">
                    💎{' '}
                    <span className="font-mono font-semibold text-slate-700">{pearlsCollected}</span>
                  </p>
                )}
              </div>

              {/* Reward interval & ambient volume */}
              <div>
                <label
                  htmlFor="reward-interval"
                  className="block text-xs font-semibold text-slate-700 mb-2"
                >
                  {t.deck.ruleSecondsLabel}:{' '}
                  <span className="font-mono tabular-nums text-slate-900">
                    {settings.rewardIntervalSeconds}s
                  </span>
                </label>
                <input
                  id="reward-interval"
                  type="range"
                  min={5}
                  max={180}
                  step={5}
                  disabled={isCalmMode}
                  value={settings.rewardIntervalSeconds}
                  onChange={(e) =>
                    onUpdateSettings({ rewardIntervalSeconds: Number(e.target.value) })
                  }
                  className={`aquarium-slider w-full ${isCalmMode ? 'opacity-45' : ''}`}
                />
                {settings.ambientSound && (
                  <div className="mt-3">
                    <label
                      htmlFor="ambient-vol"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      {t.deck.ambientVolume}:{' '}
                      <span className="font-mono tabular-nums">
                        {Math.round(settings.ambientVolume * 100)}%
                      </span>
                    </label>
                    <input
                      id="ambient-vol"
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={settings.ambientVolume}
                      onChange={(e) =>
                        onUpdateSettings({ ambientVolume: Number(e.target.value) })
                      }
                      className="aquarium-slider w-full"
                    />
                  </div>
                )}
              </div>

              {/* Behavior toggles */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.pauseTimerOnNoise}
                    onChange={(e) => onUpdateSettings({ pauseTimerOnNoise: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>{t.deck.pauseOnNoise}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableSharkWarning}
                    onChange={(e) => onUpdateSettings({ enableSharkWarning: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>{t.deck.sharkWarning}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showStudentNames}
                    onChange={(e) => onUpdateSettings({ showStudentNames: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>{t.deck.showNames}</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.soundEffects}
                    onChange={(e) => onUpdateSettings({ soundEffects: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>{t.deck.soundEffects}</span>
                </label>
              </div>

              {/* Audio toggle & environment reset */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ ambientSound: !settings.ambientSound })}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                    settings.ambientSound
                      ? themeConfig.soundBtnActiveClass
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {settings.ambientSound ? (
                    <Volume2 className={`w-4 h-4 ${themeConfig.soundIconActiveClass}`} />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-500" />
                  )}
                  {settings.ambientSound ? t.deck.ambientOn : t.deck.ambientOff}
                </button>

                <button
                  type="button"
                  onClick={onResetEnvironment}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50/50 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {envCopy.shortLabel} — {t.deck.resetTooltip}
                </button>
              </div>
            </div>

            {/* Row 2: Werkmodus, Taal & Kerstelfen, Bureaublad & Offline */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
              {/* 1. Werkmodus (Groeien vs Sfeermodus) */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5">
                <span className="block text-xs font-semibold text-slate-800">
                  {t.deck.modeTitle}
                </span>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ progressMode: 'groeien' })}
                    className={`text-left px-3 py-2 rounded-lg border transition-colors ${
                      settings.progressMode === 'groeien'
                        ? 'border-sky-500 bg-sky-50/80 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.deck.modeGrowLabel}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {t.deck.modeGrowDesc}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ progressMode: 'rustig' })}
                    className={`text-left px-3 py-2 rounded-lg border transition-colors ${
                      settings.progressMode === 'rustig'
                        ? 'border-emerald-500 bg-emerald-50/80 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.deck.modeCalmLabel}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {t.deck.modeCalmDesc}
                    </div>
                  </button>
                </div>
              </div>

              {/* 2. Taal & Kerstelfen */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3.5">
                <div>
                  <label
                    htmlFor="language-select"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-600" />
                    {t.deck.languageTitle}
                  </label>
                  <select
                    id="language-select"
                    value={settings.language}
                    onChange={(e) =>
                      onUpdateSettings({ language: e.target.value as AppLanguage })
                    }
                    className="w-full min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.nativeLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Environment-specific character/creature count */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {isSanta ? (
                    <>
                      <span className="block text-xs font-semibold text-slate-800">
                        {t.deck.elvesTitle}
                      </span>
                      <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.showElves}
                          onChange={(e) => onUpdateSettings({ showElves: e.target.checked })}
                          className="w-4 h-4 rounded accent-red-600"
                        />
                        <span>{t.deck.elvesShow}</span>
                      </label>

                      <div
                        className={`flex items-center justify-between gap-2 ${
                          settings.showElves ? '' : 'opacity-45 pointer-events-none'
                        }`}
                      >
                        <span className="text-[11px] font-medium text-slate-600">
                          {t.deck.elvesCount}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4].map((count) => (
                            <button
                              key={count}
                              type="button"
                              disabled={!settings.showElves}
                              onClick={() => onUpdateSettings({ elfCount: count })}
                              className={`w-8 h-7 rounded-lg text-xs font-semibold transition-colors ${
                                settings.elfCount === count
                                  ? 'bg-red-600 text-white'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {count}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : isForest ? (
                    <>
                      <span className="block text-xs font-semibold text-slate-800">
                        {t.deck.forestCountTitle}
                      </span>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
                        <label htmlFor="forest-count-slider">{t.deck.forestCountLabel}</label>
                        <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                          {forestAnimalsCount} / {ENVIRONMENT_LIMITS['betoverd-bos']}
                        </span>
                      </div>
                      <input
                        id="forest-count-slider"
                        type="range"
                        min={1}
                        max={ENVIRONMENT_LIMITS['betoverd-bos']}
                        step={1}
                        value={forestAnimalsCount}
                        onChange={(e) =>
                          onUpdateSettings({ startingForestCount: Number(e.target.value) })
                        }
                        className="aquarium-slider w-full"
                      />
                    </>
                  ) : isCatCafe ? (
                    <>
                      <span className="block text-xs font-semibold text-slate-800">
                        {t.deck.catCountTitle}
                      </span>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
                        <label htmlFor="cat-count-slider">{t.deck.catCountLabel}</label>
                        <span className="font-mono tabular-nums text-xs font-semibold text-amber-700">
                          {catsCount} / {ENVIRONMENT_LIMITS.kattencafe}
                        </span>
                      </div>
                      <input
                        id="cat-count-slider"
                        type="range"
                        min={1}
                        max={ENVIRONMENT_LIMITS.kattencafe}
                        step={1}
                        value={catsCount}
                        onChange={(e) =>
                          onUpdateSettings({ startingCatCount: Number(e.target.value) })
                        }
                        className="aquarium-slider w-full"
                      />
                    </>
                  ) : (
                    <>
                      <span className="block text-xs font-semibold text-slate-800">
                        {t.deck.fishCountTitle}
                      </span>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
                        <label htmlFor="fish-count-slider">{t.deck.fishCountLabel}</label>
                        <span className="font-mono tabular-nums text-xs font-semibold text-sky-700">
                          {builtInCreaturesCount} / {ENVIRONMENT_LIMITS.aquarium}
                        </span>
                      </div>
                      <input
                        id="fish-count-slider"
                        type="range"
                        min={1}
                        max={ENVIRONMENT_LIMITS.aquarium}
                        step={1}
                        value={builtInCreaturesCount}
                        onChange={(e) =>
                          onUpdateSettings({ startingFishCount: Number(e.target.value) })
                        }
                        className="aquarium-slider w-full"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* 3. Bureaublad-icoon & Offline opslaan */}
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5 md:col-span-2 lg:col-span-1">
                <div className="flex items-start gap-2.5">
                  <img
                    src="/pwa-192x192.png"
                    alt={t.appName}
                    className="w-11 h-11 rounded-xl shrink-0 border border-slate-200 bg-sky-50"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-800 leading-tight">
                        {t.deck.desktopOfflineTitle}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ${
                          isOnline
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {isOnline ? (
                          <Wifi className="w-3 h-3" />
                        ) : (
                          <WifiOff className="w-3 h-3" />
                        )}
                        {isOnline ? t.deck.onlineLabel : t.deck.offlineLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {t.deck.desktopOfflineDesc}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-0.5">
                  {isInstalled ? (
                    <div className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{t.deck.installedLabel}</span>
                    </div>
                  ) : isInstallable ? (
                    <button
                      type="button"
                      onClick={() => void promptInstall()}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-sky-600 text-white hover:bg-sky-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Laptop className="w-4 h-4 shrink-0" />
                      <span>{t.deck.installDesktopBtn}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowInstallHelp((prev) => !prev)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50/70 text-sky-900 hover:bg-sky-100/80 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Download className="w-4 h-4 shrink-0 text-sky-600" />
                      <span>{t.deck.installDesktopBtn}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isCaching}
                    onClick={() => void cacheAllForOffline()}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      isOfflineReady && !isCaching
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70'
                        : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <HardDriveDownload className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {isCaching
                        ? `${t.deck.offlineSaving} (${offlineProgress.done}/${offlineProgress.total})`
                        : isOfflineReady
                        ? `${t.deck.offlineSavedLabel} (${totalAssetsCount} ${t.deck.offlineFilesLabel})`
                        : t.deck.offlineSaveBtn}
                    </span>
                  </button>
                </div>

                {showInstallHelp && !isInstalled && !isInstallable && (
                  <p className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2 leading-relaxed">
                    {installHelpText}
                  </p>
                )}

                {offlineError && (
                  <p className="text-[11px] text-red-600">{offlineError}</p>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};

