import React, { useState } from 'react';
import {
  AlertTriangle,
  Cat,
  CheckCircle2,
  Eye,
  Footprints,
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
} from 'lucide-react';
import {
  AquariumSettings,
  ENVIRONMENT_META,
  EnvironmentId,
  NoiseStatus,
} from '../types/aquarium';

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
  onSantaApproach: () => void;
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
  onSantaApproach,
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

  const envMeta = ENVIRONMENT_META[sceneMode];
  const isSanta = sceneMode === 'pakjeshuis';
  const isForest = sceneMode === 'betoverd-bos';
  const isCatCafe = sceneMode === 'kattencafe';
  const warnStart = Math.max(12, settings.threshold - 16);

  const currentCount = isSanta
    ? giftsCount
    : isForest
    ? forestAnimalsCount
    : isCatCafe
    ? catsCount
    : builtInCreaturesCount;

  const statusMeta = !isSoundMonitoringActive
    ? {
        label: 'Geluid staat uit',
        hint: 'Zet de microfoon aan om het geluid te meten',
        textClass: 'text-slate-700',
        boxClass: 'bg-slate-50 border-slate-200',
        barClass: 'bg-slate-300',
        Icon: MicOff,
      }
    : noiseStatus === 'te-luid'
    ? {
        label: 'Te luid!',
        hint: isSanta
          ? 'De kerstman schrikt en stopt met versieren'
          : isForest
          ? 'De bosdieren schrikken weg — de beer zegt ssst!'
          : isCatCafe
          ? 'De katten schrikken weg — Chef Snor zegt ssst!'
          : 'De vissen schrikken en verstoppen zich',
        textClass: 'text-red-700',
        boxClass: 'bg-red-50 border-red-200',
        barClass: 'bg-red-600',
        Icon: AlertTriangle,
      }
    : noiseStatus === 'rumoerig'
    ? {
        label: 'Rumoerig',
        hint: isSanta
          ? 'De kerstman luistert — iets zachter werken'
          : isForest
          ? 'De bosdieren spitsen hun oren — iets zachter'
          : isCatCafe
          ? 'De katten spitsen hun oren — iets zachter'
          : 'Bijna te luid — iets zachter werken',
        textClass: 'text-amber-800',
        boxClass: 'bg-amber-50 border-amber-200',
        barClass: 'bg-amber-500',
        Icon: Waves,
      }
    : {
        label: 'Stil',
        hint: isSanta
          ? 'Rustig in de klas — kerstman versiert de boom'
          : isForest
          ? 'Rustig in het bos — dieren komen tevoorschijn'
          : isCatCafe
          ? 'Rustig in het café — de katten spinnen tevreden'
          : 'Rustig in de klas — vissen zwemmen vrij rond',
        textClass: 'text-emerald-800',
        boxClass: 'bg-emerald-50/75 border-emerald-200',
        barClass: 'bg-emerald-600',
        Icon: CheckCircle2,
      };

  const StatusIcon = statusMeta.Icon;

  const hasSessionStarted =
    remainingSeconds < durationMinutes * 60 || nextRewardProgress > 0;
  const isManuallyPaused = !isTimerRunning && hasSessionStarted && remainingSeconds > 0;

  const progressCaption = isEnvironmentFull
    ? `Vol! Alle ${maxEnvironmentItems} ${envMeta.itemPlural} zijn er`
    : !isSoundMonitoringActive
    ? 'Zet microfoon aan om te meten'
    : !isTimerRunning
    ? isManuallyPaused
      ? 'Gepauzeerd'
      : 'Start stil werken om te beginnen'
    : noiseStatus === 'te-luid'
    ? 'Gestopt — te luid'
    : noiseStatus === 'rumoerig'
    ? 'Gepauzeerd — rumoerig'
    : isSanta
    ? 'Volgende versiering over'
    : isCatCafe
    ? 'Nieuwe kat over'
    : `Nieuw ${envMeta.itemSingular} over`;

  const progressRightText = isEnvironmentFull
    ? 'Vol'
    : !isSoundMonitoringActive
    ? 'Uit'
    : `${secondsUntilNextCreature} sec`;

  const progressBarWidth = isEnvironmentFull
    ? 100
    : !isSoundMonitoringActive
    ? 0
    : Math.min(100, Math.round(nextRewardProgress * 100));

  const progressBarColor = isEnvironmentFull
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

  return (
    <section
      aria-label="Digibord bedieningspaneel"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Main 3-column classroom control deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Column 1: Stil-werken Timer */}
        <div className="lg:col-span-4 px-4 py-3 flex flex-col justify-between gap-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Werktijd</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isPausedByNoise
                  ? 'Gepauzeerd — te veel geluid'
                  : isTimerRunning
                  ? 'Stil werken loopt'
                  : isManuallyPaused
                  ? 'Gepauzeerd'
                  : 'Klaar om te starten'}
              </p>
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              {formatTime(remainingSeconds)}
            </div>
          </div>

          {/* Preset durations (segmented buttons) */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {PRESET_MINUTES.map((m) => {
              const active = durationMinutes === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSelectDuration(m)}
                  className={`flex-1 min-h-[32px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m} min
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
                ? 'Pauzeren'
                : isManuallyPaused
                ? 'Hervatten'
                : 'Start stil werken'}
            </button>

            <button
              type="button"
              onClick={onResetTimer}
              aria-label="Reset timer"
              title="Timer opnieuw instellen"
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors inline-flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Column 2: Microfoon & Geluidsmeter */}
        <div className="lg:col-span-5 px-4 py-3 flex flex-col justify-between gap-2.5">
          {/* Top row: Mic button + prominent status box */}
          <div className="flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={onToggleMic}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                micActive
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {micActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              {micActive ? 'Microfoon aan' : 'Microfoon starten'}
            </button>

            <div
              className={`flex-1 min-w-0 px-2.5 py-1.5 rounded-xl border flex items-center justify-between gap-2 transition-colors ${statusMeta.boxClass}`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <StatusIcon className={`w-4 h-4 shrink-0 ${statusMeta.textClass}`} />
                <div className="min-w-0">
                  <span className={`block text-xs font-bold leading-tight ${statusMeta.textClass}`}>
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
                {isSoundMonitoringActive ? `${noiseLevel}%` : 'Uit'}
              </span>
            </div>
          </div>

          {/* Calibrated 3-Zone Noise Meter Bar */}
          <div>
            <div className="relative h-4 rounded-full overflow-hidden border border-slate-200 flex">
              {/* Quiet zone backdrop */}
              <div
                className="h-full bg-emerald-100/80"
                style={{ width: `${warnStart}%` }}
              />
              {/* Warning zone backdrop */}
              <div
                className="h-full bg-amber-100/90"
                style={{ width: `${Math.max(0, settings.threshold - warnStart)}%` }}
              />
              {/* Too loud zone backdrop */}
              <div className="h-full bg-red-100/90 flex-1" />

              {/* Live noise fill bar */}
              <div
                className={`absolute inset-y-0 left-0 rounded-r-full transition-[width,background-color] duration-100 ${statusMeta.barClass}`}
                style={{
                  width: isSoundMonitoringActive
                    ? `${Math.min(100, Math.max(2, noiseLevel))}%`
                    : '0%',
                }}
              />

              {/* Crisp Threshold Marker */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-1 bg-slate-900 shadow-xs"
                style={{ left: `calc(${settings.threshold}% - 2px)` }}
              />
            </div>

            <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span className="text-emerald-700">Stil</span>
              <span className="text-amber-700">Rumoerig</span>
              <span className="text-red-700">Te luid (vanaf {settings.threshold}%)</span>
            </div>

            {/* Sensitivity Slider */}
            <div className="mt-1.5 flex items-center gap-3">
              <label
                htmlFor="threshold-slider"
                className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
              >
                Stilte-drempel:{' '}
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

          {/* Demo / Test Geluid row with explicit Uit / Stil / Rumoerig / Te luid */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            {micError ? (
              <p className="text-xs text-red-600 truncate" title={micError}>
                {micError}
              </p>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-1 min-w-[140px]">
                  <label
                    htmlFor="test-noise-slider"
                    className="text-xs text-slate-500 whitespace-nowrap shrink-0"
                  >
                    Test:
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
                    className="aquarium-slider flex-1"
                  />
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(null)}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      simulatedNoise === null
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Uit
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(10)}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      simulatedNoise !== null && noiseStatus === 'stil'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Stil
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(Math.max(15, settings.threshold - 8))}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      simulatedNoise !== null && noiseStatus === 'rumoerig'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Rumoerig
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulatedNoiseChange(Math.min(95, settings.threshold + 22))}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      simulatedNoise !== null && noiseStatus === 'te-luid'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Te luid
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Column 3: Active Environment Progress & Actions */}
        <div className="lg:col-span-3 px-4 py-3 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">{envMeta.shortLabel}</h2>
              <div className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
                {currentCount} / {maxEnvironmentItems} {envMeta.itemPlural}
                {customCount > 0 ? ` (+${customCount})` : ''}
              </div>
            </div>

            {/* Quiet reward countdown & progress bar */}
            <div className="mt-1.5">
              <div className="flex items-center justify-between text-xs mb-1 gap-2">
                <span
                  className={
                    isEnvironmentFull
                      ? 'text-emerald-700 font-semibold truncate'
                      : !isSoundMonitoringActive || !isTimerRunning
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
            <div className="mt-1.5 flex items-center gap-2.5">
              <label
                htmlFor="quick-reward-interval"
                className="text-[11px] font-medium text-slate-500 whitespace-nowrap shrink-0"
              >
                Elke{' '}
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
                value={settings.rewardIntervalSeconds}
                onChange={(e) =>
                  onUpdateSettings({ rewardIntervalSeconds: Number(e.target.value) })
                }
                className="aquarium-slider flex-1"
              />
            </div>
          </div>

          {/* Environment-specific action buttons (2 compact rows for single-window fit) */}
          {isSanta ? (
            <div className="space-y-1.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={onSantaApproach}
                  title="Kerstman loopt naar het scherm"
                  className="min-h-[36px] px-2 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Footprints className="w-3.5 h-3.5 text-red-600 shrink-0" />
                  Scherm
                </button>

                <button
                  type="button"
                  onClick={onSantaPeek}
                  title="Kerstman gluurt om het hoekje"
                  className="min-h-[36px] px-2 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  Hoekje
                </button>

                <button
                  type="button"
                  onClick={onAddGift}
                  disabled={isEnvironmentFull}
                  title="Volgende versiering, lampje, stalletje of cadeau"
                  className={`min-h-[36px] px-2 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isEnvironmentFull
                      ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  {isEnvironmentFull ? 'Vol' : '+ Boom'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={onOpenCustomStudio}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  Eigen tekening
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
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Instellingen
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
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Nootjes
              </button>

              <button
                type="button"
                onClick={onAddForestAnimal}
                disabled={isEnvironmentFull}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isEnvironmentFull
                    ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                {isEnvironmentFull ? 'Vol' : '+ Bosdier'}
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                Eigen tekening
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
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Instellingen
              </button>
            </div>
          ) : isCatCafe ? (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onDropCatToy}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Bol wol
              </button>

              <button
                type="button"
                onClick={onAddCat}
                disabled={isEnvironmentFull}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isEnvironmentFull
                    ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Cat className="w-3.5 h-3.5 text-amber-600" />
                {isEnvironmentFull ? 'Vol' : '+ Kat'}
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                Eigen tekening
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
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Instellingen
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onFeed}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Utensils className="w-3.5 h-3.5 text-amber-600" />
                Voeren
              </button>

              <button
                type="button"
                onClick={onSpawnCreature}
                disabled={isEnvironmentFull}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isEnvironmentFull
                    ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Plus className="w-3.5 h-3.5 text-sky-600" />
                {isEnvironmentFull ? 'Vol' : 'Zeedier'}
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-sky-200 bg-sky-50/70 text-xs font-semibold text-sky-900 hover:bg-sky-100/80 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <Paintbrush className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                Eigen tekening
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
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Instellingen
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Expandable Classroom Settings Row */}
      {showSettings && (() => {
        const themeConfig = isSanta
          ? {
              heading: 'Sfeerthema (Pakjeshuis)',
              activeId: settings.santaTheme,
              activeBtnClass: 'bg-red-600 text-white',
              soundLabel: 'Haardvuur',
              volumeLabel: 'Volume haardvuur',
              soundBtnActiveClass: 'border-red-200 bg-red-50 text-red-800 hover:bg-red-100/70',
              soundIconActiveClass: 'text-red-600',
              options: [
                { id: 'haardvuur', label: 'Haardvuur' },
                { id: 'winternacht', label: 'Winternacht' },
                { id: 'kaarslicht', label: 'Kaarslicht' },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ santaTheme: id as AquariumSettings['santaTheme'] }),
            }
          : isForest
          ? {
              heading: 'Bosthema (Betoverd Bos)',
              activeId: settings.forestTheme,
              activeBtnClass: 'bg-emerald-600 text-white',
              soundLabel: 'Bosgeluiden',
              volumeLabel: 'Volume bosgeluiden',
              soundBtnActiveClass: 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70',
              soundIconActiveClass: 'text-emerald-600',
              options: [
                { id: 'ochtendzon', label: 'Ochtendzon' },
                { id: 'herfstgoud', label: 'Herfstgoud' },
                { id: 'maanlicht', label: 'Maanlicht' },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ forestTheme: id as AquariumSettings['forestTheme'] }),
            }
          : isCatCafe
          ? {
              heading: 'Cafésfeer (Kattencafé)',
              activeId: settings.catCafeTheme,
              activeBtnClass: 'bg-amber-600 text-white',
              soundLabel: 'Cafégeluid',
              volumeLabel: 'Volume cafégeluid',
              soundBtnActiveClass: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100/70',
              soundIconActiveClass: 'text-amber-600',
              options: [
                { id: 'ochtendlicht', label: 'Ochtend' },
                { id: 'regenmiddag', label: 'Regendag' },
                { id: 'avondgloed', label: 'Avond' },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ catCafeTheme: id as AquariumSettings['catCafeTheme'] }),
            }
          : {
              heading: 'Waterthema (Aquarium)',
              activeId: settings.waterTheme,
              activeBtnClass: 'bg-sky-600 text-white',
              soundLabel: 'Zeegeluid',
              volumeLabel: 'Volume zeegeluid',
              soundBtnActiveClass: 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100/70',
              soundIconActiveClass: 'text-sky-600',
              options: [
                { id: 'tropisch', label: 'Tropisch' },
                { id: 'diepzee', label: 'Diepzee' },
                { id: 'zonsondergang', label: 'Avond' },
              ] as const,
              onSelect: (id: string) =>
                onUpdateSettings({ waterTheme: id as AquariumSettings['waterTheme'] }),
            };

        return (
          <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
              {/* Environment Theme Selector */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  {themeConfig.heading}
                </span>
                <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
                  {themeConfig.options.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => themeConfig.onSelect(theme.id)}
                      className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                        themeConfig.activeId === theme.id
                          ? themeConfig.activeBtnClass
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
                {sceneMode === 'aquarium' ? (
                  <p className="text-[11px] text-slate-500 mt-2">
                    Verzamelde parels in de schatkist:{' '}
                    <span className="font-mono font-semibold text-slate-700">{pearlsCollected}</span>
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-500 mt-2">
                    Past licht, sfeer en achtergrondgeluid aan.
                  </p>
                )}
              </div>

              {/* Reward interval & ambient volume */}
              <div>
                <label
                  htmlFor="reward-interval"
                  className="block text-xs font-semibold text-slate-700 mb-2"
                >
                  {isSanta
                    ? 'Boom versieren na:'
                    : isCatCafe
                    ? 'Nieuwe kat na:'
                    : `Nieuw ${envMeta.itemSingular} na:`}{' '}
                  <span className="font-mono tabular-nums text-slate-900">
                    {settings.rewardIntervalSeconds} sec
                  </span>
                </label>
                <input
                  id="reward-interval"
                  type="range"
                  min={5}
                  max={180}
                  step={5}
                  value={settings.rewardIntervalSeconds}
                  onChange={(e) =>
                    onUpdateSettings({ rewardIntervalSeconds: Number(e.target.value) })
                  }
                  className="aquarium-slider w-full"
                />
                {settings.ambientSound && (
                  <div className="mt-3">
                    <label
                      htmlFor="ambient-vol"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      {themeConfig.volumeLabel}:{' '}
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
                  <span>Timer pauzeren bij te veel geluid</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableSharkWarning}
                    onChange={(e) => onUpdateSettings({ enableSharkWarning: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>Haai zwemt langs bij te luid (Aquarium)</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showStudentNames}
                    onChange={(e) => onUpdateSettings({ showStudentNames: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>Toon namen van leerlingen bij eigen tekeningen</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.soundEffects}
                    onChange={(e) => onUpdateSettings({ soundEffects: e.target.checked })}
                    className="w-4 h-4 rounded accent-sky-600"
                  />
                  <span>Zachte geluiden bij beloning en eindtijd</span>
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
                  {themeConfig.soundLabel}: {settings.ambientSound ? 'Aan' : 'Uit'}
                </button>

                <button
                  type="button"
                  onClick={onResetEnvironment}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50/50 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {envMeta.shortLabel} opnieuw starten
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
