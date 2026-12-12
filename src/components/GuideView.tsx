import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLanguage } from '../types/aquarium';
import { getT } from '../utils/i18n';

interface GuideViewProps {
  language?: AppLanguage;
  onOpenAquarium: () => void;
  onOpenCustomStudio: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({
  language = 'nl',
  onOpenAquarium,
  onOpenCustomStudio,
}) => {
  const t = getT(language);

  return (
    <div className="max-w-4xl space-y-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {t.guide.title}
        </h1>
        <p className="text-base text-slate-600 mt-2 leading-relaxed">{t.guide.intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">{t.guide.s1Title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.guide.s1Body}</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">{t.guide.s2Title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.guide.s2Body}</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">{t.guide.s3Title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.guide.s3Body}</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">{t.guide.s4Title}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.guide.s4Body}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenAquarium}
          className="min-h-[42px] px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          {t.guide.backBtn}
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="min-h-[42px] px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          {t.guide.drawBtn}
        </button>
      </div>
    </div>
  );
};
