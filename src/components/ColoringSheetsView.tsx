import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { COLORING_TEMPLATES, ColoringTemplate } from '../utils/fishTemplates';

export const ColoringSheetsView: React.FC = () => {
  const [printTarget, setPrintTarget] = useState<ColoringTemplate | 'all'>('all');

  const triggerPrint = (target: ColoringTemplate | 'all') => {
    setPrintTarget(target);
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  const sheetsToPrint =
    printTarget === 'all' ? COLORING_TEMPLATES : [printTarget];

  return (
    <div className="space-y-8">
      {/* Screen UI */}
      <div className="no-print space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Kleurplaten voor de klas
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Print onderstaande zeedieren uit voor je leerlingen. Na het inkleuren maak je een foto en upload je de tekening onder ‘Eigen vis’ zodat deze tot leven komt in het aquarium.
            </p>
          </div>

          <button
            type="button"
            onClick={() => triggerPrint('all')}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" />
            Print alle kleurplaten
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COLORING_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 bg-white border-b border-slate-100">
                <svg
                  viewBox={tpl.viewBox}
                  aria-label={`Kleurplaat ${tpl.title}`}
                  className="w-full h-44"
                >
                  {tpl.svgPaths.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </svg>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-semibold text-slate-900 truncate">
                    {tpl.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {tpl.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => triggerPrint(tpl)}
                  className="min-h-[38px] px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Printen
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dedicated clean A4 print layout (hidden on screen, shown only when printing) */}
      <div className="hidden print:block">
        {sheetsToPrint.map((tpl) => (
          <div
            key={tpl.id}
            className="print-only-sheet p-10 flex flex-col justify-between min-h-[92vh]"
          >
            <div className="flex items-baseline justify-between border-b border-slate-300 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Stil Werken Aquarium — {tpl.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Kleur het zeedier mooi in met felle kleuren. Zo zwemt jouw tekening straks op het digibord!
                </p>
              </div>
              <div className="text-sm text-slate-700 whitespace-nowrap">
                Naam: ________________________
              </div>
            </div>

            <div className="my-10 flex-1 flex items-center justify-center">
              <svg viewBox={tpl.viewBox} className="w-full max-w-2xl">
                {tpl.svgPaths.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="#000000"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
            </div>

            <p className="text-xs text-slate-500 text-center border-t border-slate-200 pt-3">
              Tip voor de leerkracht: maak een duidelijke foto recht van boven bij goed licht en upload onder ‘Eigen vis’.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
