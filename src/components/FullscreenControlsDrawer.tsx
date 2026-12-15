import React from 'react';
import {
  Cat,
  Eye,
  Fish,
  Gift,
  Leaf,
  Mic,
  MicOff,
  Minimize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trees,
  Utensils,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AquariumSettings,
  ENVIRONMENT_LIMITS,
  EnvironmentId,
  NoiseStatus,
} from '../types/aquarium';
import { getT } from '../utils/i18n';
import { formatTime } from './ControlDeck';

interface FullscreenControlsDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  activeEnvironment: EnvironmentId;
  onSelectEnvironment: (env: EnvironmentId) => void;
  settings: AquariumSettings;
  onUpdateSettings: (patch: Partial<AquariumSettings>) => void;

  // Timer
  remainingSeconds: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;

  // Mic & Noise
  micActive: boolean;
  isSoundMonitoringActive: boolean;
  noiseLevel: number;
  noiseStatus: NoiseStatus;
  onToggleMic: () => void;

  // Environment counts & actions
  builtInCount: number;
  giftsCount: number;
  forestAnimalsCount: number;
  catsCount: number;
  isHardFull: boolean;
  onSantaPeek: () => void;
  onAddGift: () => void;
  onFeedForest: () => void;
  onAddForestAnimal: () => void;
  onDropCatToy: () => void;
  onAddCat: () => void;
  onFeedAquarium: () => void;
  onSpawnAquarium: () => void;

  // Fullscreen exit
  onExitFullscreen: () => void;
}

const ENV_ITEMS: {
  id: EnvironmentId;
  Icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}[] = [
  { id: 'aquarium', Icon: Fish, accentClass: 'text-sky-400' },
  { id: 'pakjeshuis', Icon: Gift, accentClass: 'text-red-400' },
  { id: 'betoverd-bos', Icon: Trees, accentClass: 'text-emerald-400' },
  { id: 'kattencafe', Icon: Cat, accentClass: 'text-amber-400' },
];

export const FullscreenControlsDrawer: React.FC<FullscreenControlsDrawerProps> = ({
  isOpen,
  onOpen,
  onClose,
  activeEnvironment,
  onSelectEnvironment,
  settings,
  onUpdateSettings,
  remainingSeconds,
  isTimerRunning,
  onToggleTimer,
  onResetTimer,
  micActive,
  isSoundMonitoringActive,
  noiseLevel,
  noiseStatus,
  onToggleMic,
  builtInCount,
  giftsCount,
  forestAnimalsCount,
  catsCount,
  isHardFull,
  onSantaPeek,
  onAddGift,
  onFeedForest,
  onAddForestAnimal,
  onDropCatToy,
  onAddCat,
  onFeedAquarium,
  onSpawnAquarium,
  onExitFullscreen,
}) => {
  const t = getT(settings.language);
  const envCopy = t.environments[activeEnvironment];
  const maxEnvCount = ENVIRONMENT_LIMITS[activeEnvironment];
  const isSanta = activeEnvironment === 'pakjeshuis';
  const isForest = activeEnvironment === 'betoverd-bos';
  const isCatCafe = activeEnvironment === 'kattencafe';

  const themeConfig = isSanta
    ? {
        activeId: settings.santaTheme,
        activeBtnClass: 'bg-red-500 text-white',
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
        activeBtnClass: 'bg-emerald-500 text-slate-950',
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
        activeBtnClass: 'bg-amber-400 text-slate-950',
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
        activeBtnClass: 'bg-sky-500 text-slate-950',
        options: [
          { id: 'tropisch', label: t.themes.tropisch },
          { id: 'diepzee', label: t.themes.diepzee },
          { id: 'zonsondergang', label: t.themes.zonsondergang },
        ] as const,
        onSelect: (id: string) =>
          onUpdateSettings({ waterTheme: id as AquariumSettings['waterTheme'] }),
      };

  const noiseBarColor = !isSoundMonitoringActive
    ? 'bg-slate-500'
    : noiseStatus === 'te-luid'
    ? 'bg-red-500'
    : noiseStatus === 'rumoerig'
    ? 'bg-amber-400'
    : 'bg-emerald-400';

  return (
    <>
      {/* Unobtrusive Corner Handle when closed — keeps 99.5% of the scene completely clear */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={t.deck.settings}
          title={t.deck.settings}
          className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 min-h-[44px] min-w-[44px] px-3 rounded-2xl bg-slate-950/45 hover:bg-slate-950/85 active:scale-95 text-white/85 hover:text-white border border-white/15 backdrop-blur-sm shadow-lg inline-flex items-center justify-center gap-2 transition-[opacity,transform,background-color] duration-200 opacity-65 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <SlidersHorizontal className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline text-xs font-semibold">{t.deck.settings}</span>
        </button>
      )}

      {/* Subtle tap-outside backdrop when drawer is open */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 z-30 bg-slate-950/20 transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-out Right Edge Options Drawer (keeps the main scene visible on the left!) */}
      <aside
        aria-label={t.deck.settings}
        aria-hidden={!isOpen}
        className={`absolute top-0 right-0 bottom-0 z-40 w-[290px] sm:w-[330px] max-w-[86vw] bg-slate-950/92 backdrop-blur-md text-white border-l border-white/15 shadow-2xl flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="text-sm font-bold leading-tight truncate">{envCopy.label}</div>
            <div className="text-[11px] text-slate-400 mt-0.5 truncate">{t.deck.settings}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.deck.closeSettings}
            className="min-h-[38px] min-w-[38px] rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Options Body (fits landscape phones & tablets effortlessly) */}
        <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
          {/* 1. Timer & Playback */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-slate-300">{t.deck.workTime}</span>
              <span className="font-mono tabular-nums text-xl font-bold text-white">
                {formatTime(remainingSeconds)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTimer}
                className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                {isTimerRunning ? <Pause className="w-4 h-4 shrink-0" /> : <Play className="w-4 h-4 shrink-0" />}
                <span>{isTimerRunning ? t.deck.pause : t.deck.startQuietWork}</span>
              </button>
              <button
                type="button"
                onClick={onResetTimer}
                aria-label={t.deck.resetTooltip}
                title={t.deck.resetTooltip}
                className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2. Microphone & Silence Threshold */}
          <div className="pt-3 border-t border-white/10 space-y-2.5">
            <button
              type="button"
              onClick={onToggleMic}
              className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                micActive
                  ? 'bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/35'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {micActive ? <Mic className="w-4 h-4 shrink-0" /> : <MicOff className="w-4 h-4 shrink-0" />}
              <span>{micActive ? t.deck.micActive : t.deck.micOff}</span>
            </button>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span>
                  {t.deck.silenceThreshold}{' '}
                  <strong className="font-mono tabular-nums text-white">{settings.threshold}%</strong>
                </span>
                <span className="font-mono tabular-nums text-slate-300">
                  {isSoundMonitoringActive ? `${noiseLevel}%` : t.deck.off}
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width,background-color] duration-100 ${noiseBarColor}`}
                  style={{
                    width: isSoundMonitoringActive ? `${Math.min(100, Math.max(2, noiseLevel))}%` : '0%',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-white"
                  style={{ left: `${settings.threshold}%` }}
                />
              </div>
              <input
                type="range"
                aria-label={t.deck.silenceThreshold}
                min={20}
                max={85}
                step={1}
                value={settings.threshold}
                onChange={(e) => onUpdateSettings({ threshold: Number(e.target.value) })}
                className="aquarium-slider w-full"
              />
            </div>
          </div>

          {/* 3. Scene-Specific Quick Actions */}
          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
            {isSanta && (
              <>
                <button
                  type="button"
                  onClick={onSantaPeek}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span className="truncate">{t.deck.corner}</span>
                </button>
                <button
                  type="button"
                  onClick={onAddGift}
                  disabled={isHardFull}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="truncate">
                    {isHardFull
                      ? `${giftsCount}/${maxEnvCount}`
                      : `${t.deck.addItemPrefix} ${envCopy.singular}`}
                  </span>
                </button>
              </>
            )}

            {isForest && (
              <>
                <button
                  type="button"
                  onClick={onFeedForest}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>🌰</span>
                </button>
                <button
                  type="button"
                  onClick={onAddForestAnimal}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Leaf className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span className="truncate">
                    {t.deck.addItemPrefix} {envCopy.singular}
                  </span>
                </button>
              </>
            )}

            {isCatCafe && (
              <>
                <button
                  type="button"
                  onClick={onDropCatToy}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>🧶</span>
                </button>
                <button
                  type="button"
                  onClick={onAddCat}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Cat className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="truncate">
                    {t.deck.addItemPrefix} {envCopy.singular}
                  </span>
                </button>
              </>
            )}

            {activeEnvironment === 'aquarium' && (
              <>
                <button
                  type="button"
                  onClick={onFeedAquarium}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Utensils className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>🐟</span>
                </button>
                <button
                  type="button"
                  onClick={onSpawnAquarium}
                  className="min-h-[38px] px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span className="truncate">
                    {t.deck.addItemPrefix} {envCopy.singular}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* 4. Quick Environment Switcher */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <span className="block text-xs font-semibold text-slate-300">{t.tabs.omgeving}</span>
            <div className="grid grid-cols-2 gap-1.5">
              {ENV_ITEMS.map(({ id, Icon, accentClass }) => {
                const selected = activeEnvironment === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectEnvironment(id)}
                    className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors min-w-0 ${
                      selected
                        ? 'bg-white text-slate-950'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${selected ? 'text-slate-900' : accentClass}`} />
                    <span className="truncate">{t.environments[id].shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Theme / Lighting Mood */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <span className="block text-xs font-semibold text-slate-300">{t.deck.themeLabel}</span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-xl">
              {themeConfig.options.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => themeConfig.onSelect(th.id)}
                  className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold transition-colors truncate ${
                    themeConfig.activeId === th.id
                      ? themeConfig.activeBtnClass
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          {/* 6. Ambient Audio & Mode & Scene-Specific Count */}
          <div className="pt-3 border-t border-white/10 space-y-3">
            <button
              type="button"
              onClick={() => onUpdateSettings({ ambientSound: !settings.ambientSound })}
              className={`w-full min-h-[38px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                settings.ambientSound
                  ? 'bg-sky-500/25 border border-sky-400/40 text-sky-200 hover:bg-sky-500/35'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200'
              }`}
            >
              {settings.ambientSound ? (
                <Volume2 className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">
                {settings.ambientSound ? t.deck.ambientOn : t.deck.ambientOff}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-1 p-1 bg-white/10 rounded-xl">
              <button
                type="button"
                onClick={() => onUpdateSettings({ progressMode: 'groeien' })}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors truncate ${
                  settings.progressMode === 'groeien'
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.deck.modeGrowLabel.split(' ')[0]}
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ progressMode: 'rustig' })}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors truncate ${
                  settings.progressMode === 'rustig'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.deck.calmModeShort}
              </button>
            </div>

            {isSanta ? (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.showElves}
                    onChange={(e) => onUpdateSettings({ showElves: e.target.checked })}
                    className="w-4 h-4 rounded accent-red-500"
                  />
                  <span>{t.deck.elvesShow}</span>
                </label>
                <div
                  className={`flex items-center justify-between gap-2 ${
                    settings.showElves ? '' : 'opacity-40 pointer-events-none'
                  }`}
                >
                  <span className="text-[11px] text-slate-300">{t.deck.elvesCount}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        disabled={!settings.showElves}
                        onClick={() => onUpdateSettings({ elfCount: count })}
                        className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${
                          settings.elfCount === count
                            ? 'bg-red-500 text-white'
                            : 'bg-white/10 text-slate-200 hover:bg-white/20'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : isForest ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>{t.deck.forestCountLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-emerald-300">
                    {forestAnimalsCount}/{ENVIRONMENT_LIMITS['betoverd-bos']}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label={t.deck.forestCountLabel}
                  min={1}
                  max={ENVIRONMENT_LIMITS['betoverd-bos']}
                  step={1}
                  value={forestAnimalsCount}
                  onChange={(e) =>
                    onUpdateSettings({ startingForestCount: Number(e.target.value) })
                  }
                  className="aquarium-slider w-full"
                />
              </div>
            ) : isCatCafe ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>{t.deck.catCountLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-amber-300">
                    {catsCount}/{ENVIRONMENT_LIMITS.kattencafe}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label={t.deck.catCountLabel}
                  min={1}
                  max={ENVIRONMENT_LIMITS.kattencafe}
                  step={1}
                  value={catsCount}
                  onChange={(e) =>
                    onUpdateSettings({ startingCatCount: Number(e.target.value) })
                  }
                  className="aquarium-slider w-full"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>{t.deck.fishCountLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-sky-300">
                    {builtInCount}/{ENVIRONMENT_LIMITS.aquarium}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label={t.deck.fishCountLabel}
                  min={1}
                  max={ENVIRONMENT_LIMITS.aquarium}
                  step={1}
                  value={builtInCount}
                  onChange={(e) =>
                    onUpdateSettings({ startingFishCount: Number(e.target.value) })
                  }
                  className="aquarium-slider w-full"
                />
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer: Exit Fullscreen */}
        <div className="p-3.5 border-t border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onExitFullscreen();
            }}
            className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Minimize2 className="w-4 h-4 shrink-0" />
            <span>{t.exitFullscreen}</span>
          </button>
        </div>
      </aside>
    </>
  );
};
