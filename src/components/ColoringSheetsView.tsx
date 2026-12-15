import React, { useEffect, useState } from 'react';
import { Cat, Fish, Gift, Paintbrush, Printer, Trees } from 'lucide-react';
import { AppLanguage, EnvironmentId } from '../types/aquarium';
import { ColoringTemplate, getTemplatesForEnvironment } from '../utils/fishTemplates';
import { getT } from '../utils/i18n';

interface ColoringSheetsViewProps {
  language?: AppLanguage;
  activeEnvironment: EnvironmentId;
  onEnvironmentChange: (env: EnvironmentId) => void;
  onOpenStudioWithTemplate: (env: EnvironmentId, templateId: string) => void;
}

const ENV_TABS: {
  id: EnvironmentId;
  label: string;
  description: string;
  printPrompt: string;
  Icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}[] = [
  {
    id: 'aquarium',
    label: 'Aquarium',
    description:
      'Print onderstaande zeedieren uit voor je leerlingen. Na het inkleuren upload je een foto onder ‘Eigen tekening’ zodat het zeedier echt meezwemt.',
    printPrompt:
      'Kleur het zeedier mooi in met felle kleuren. Zo zwemt jouw tekening straks op het digibord!',
    Icon: Fish,
    accentClass: 'text-sky-600',
  },
  {
    id: 'pakjeshuis',
    label: 'Pakjeshuis',
    description:
      'Print kerstballen, sterren, klokjes, cadeautjes of een sneeuwpop uit. Upload een foto om ze in de kerstboom te hangen of op de vloer te zetten.',
    printPrompt:
      'Kleur jouw kerstversiering mooi in. Straks hangt of staat jouw tekening in het pakjeshuis van de kerstman!',
    Icon: Gift,
    accentClass: 'text-red-600',
  },
  {
    id: 'betoverd-bos',
    label: 'Betoverd Bos',
    description:
      'Print bosdieren, vlinders of een sprookjes-paddenstoel uit. Na het uploaden huppelen of fladderen de tekeningen van de klas door het bos.',
    printPrompt:
      'Kleur jouw bosdier of paddenstoel mooi in. Straks komt jouw tekening tot leven in het Betoverde Bos!',
    Icon: Trees,
    accentClass: 'text-emerald-600',
  },
  {
    id: 'kattencafe',
    label: 'Kattencafé',
    description:
      'Print katten, slapende kittens, wolbollen of kattencupcakes uit. Upload een foto om ze gezellig in het kattencafé te plaatsen.',
    printPrompt:
      'Kleur jouw kat of lekkernij mooi in. Straks krijgt jouw tekening een gezellig plekje in het Kattencafé!',
    Icon: Cat,
    accentClass: 'text-amber-600',
  },
];

export const ColoringSheetsView: React.FC<ColoringSheetsViewProps> = ({
  language = 'nl',
  activeEnvironment,
  onEnvironmentChange,
  onOpenStudioWithTemplate,
}) => {
  const t = getT(language);
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentId>(activeEnvironment);
  const [printTarget, setPrintTarget] = useState<ColoringTemplate | 'all'>('all');

  useEffect(() => {
    setSelectedEnv(activeEnvironment);
  }, [activeEnvironment]);

  const templates = getTemplatesForEnvironment(selectedEnv);
  const envInfo = ENV_TABS.find((tab) => tab.id === selectedEnv) || ENV_TABS[0];

  const handleSelectEnv = (env: EnvironmentId) => {
    setSelectedEnv(env);
    onEnvironmentChange(env);
  };

  const triggerPrint = (target: ColoringTemplate | 'all') => {
    setPrintTarget(target);
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const sheetsToPrint = printTarget === 'all' ? templates : [printTarget];

  return (
    <div className="space-y-6">
      {/* Screen UI */}
      <div className="no-print space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {t.coloring.title}
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              {t.coloring.descriptions[selectedEnv]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => triggerPrint('all')}
            className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {t.coloring.printAllPrefix} {t.environments[selectedEnv].shortLabel}
            </span>
          </button>
        </div>

        {/* Clean 4-Environment Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.coloring.title}
          className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-xl w-full sm:w-auto"
        >
          {ENV_TABS.map((tab) => {
            const TabIcon = tab.Icon;
            const active = selectedEnv === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectEnv(tab.id)}
                className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 transition-colors whitespace-nowrap min-w-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TabIcon className={`w-4 h-4 shrink-0 ${tab.accentClass}`} />
                <span className="truncate">{t.environments[tab.id].shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((tpl) => (
            <article
              key={tpl.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 bg-amber-50/35 border-b border-slate-100">
                <svg
                  viewBox={tpl.viewBox}
                  aria-label={`Kleurplaat ${tpl.title}`}
                  className="w-full h-44 drop-shadow-xs"
                >
                  {tpl.svgPaths.map((d, idx) => (
                    <path
                      key={`out-${idx}`}
                      d={d}
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth={3.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {(tpl.detailPaths || []).map((d, idx) => (
                    <path
                      key={`det-${idx}`}
                      d={d}
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {(tpl.fillPaths || []).map((d, idx) => (
                    <path key={`fill-${idx}`} d={d} fill="#0F172A" stroke="none" />
                  ))}
                  {(tpl.shinePaths || []).map((d, idx) => (
                    <path key={`shine-${idx}`} d={d} fill="#FFFFFF" stroke="none" />
                  ))}
                </svg>
              </div>

              <div className="p-4 space-y-3">
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-slate-900 truncate">{tpl.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{tpl.subtitle}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => triggerPrint(tpl)}
                    className="min-h-[38px] px-2.5 sm:px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap min-w-0"
                  >
                    <Printer className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t.coloring.printOne}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenStudioWithTemplate(selectedEnv, tpl.id)}
                    className="min-h-[38px] px-2.5 sm:px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-800 hover:bg-sky-100 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap min-w-0"
                  >
                    <Paintbrush className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t.coloring.colorDigitally}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dedicated clean A4 print layout (hidden on screen, shown only when printing) */}
      <div className="hidden print:block">
        {sheetsToPrint.map((tpl) => {
          const tplEnvLabel = t.environments[tpl.environment]?.label || envInfo.label;
          return (
            <div
              key={tpl.id}
              className="print-only-sheet p-10 flex flex-col justify-between min-h-[92vh]"
            >
              <div className="flex items-baseline justify-between border-b border-slate-300 pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    {tplEnvLabel} — {tpl.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {t.coloring.printPrompts[tpl.environment]}
                  </p>
                </div>
                <div className="text-sm text-slate-700 whitespace-nowrap">
                  {t.coloring.nameField}
                </div>
              </div>

              <div className="my-8 flex-1 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-8">
                <svg viewBox={tpl.viewBox} className="w-full max-w-2xl">
                  {tpl.svgPaths.map((d, idx) => (
                    <path
                      key={`p-out-${idx}`}
                      d={d}
                      fill="none"
                      stroke="#000000"
                      strokeWidth={3.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {(tpl.detailPaths || []).map((d, idx) => (
                    <path
                      key={`p-det-${idx}`}
                      d={d}
                      fill="none"
                      stroke="#000000"
                      strokeWidth={2.1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {(tpl.fillPaths || []).map((d, idx) => (
                    <path key={`p-fill-${idx}`} d={d} fill="#000000" stroke="none" />
                  ))}
                  {(tpl.shinePaths || []).map((d, idx) => (
                    <path key={`p-shine-${idx}`} d={d} fill="#FFFFFF" stroke="none" />
                  ))}
                </svg>
              </div>

              <p className="text-xs text-slate-500 text-center border-t border-slate-200 pt-3">
                {t.coloring.printTip} ({tplEnvLabel})
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
