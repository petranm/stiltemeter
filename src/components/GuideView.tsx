import React from 'react';
import { ArrowRight } from 'lucide-react';

interface GuideViewProps {
  onOpenAquarium: () => void;
  onOpenCustomStudio: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({
  onOpenAquarium,
  onOpenCustomStudio,
}) => {
  return (
    <div className="max-w-4xl space-y-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Zo gebruik je het Stil Werken Aquarium in de klas
        </h1>
        <p className="text-base text-slate-600 mt-2 leading-relaxed">
          Het Stil Werken Aquarium helpt leerlingen tijdens zelfstandig werk om samen rust in de klas te bewaren. Hoe stiller de klas werkt, hoe levendiger het aquarium wordt.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            01. Geluidsmeter afstellen
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Klik onder het aquarium op <strong>Microfoon starten</strong> en geef de browser toestemming. Met de schuifregelaar <strong>Stilte-drempel</strong> stel je in hoe streng de meter is. Bij zacht geroezemoes wordt het water wat onrustiger; boven de drempel schrikken de vissen en verstoppen ze zich tussen het koraal.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            02. Belonen bij stil werken
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Kies een werktijd (bijvoorbeeld 15 minuten) en druk op <strong>Start stil werken</strong>. Zolang het rustig blijft, vult de balk zich en zwemt er vanzelf een nieuw zeedier het aquarium binnen terwijl de schatkist zich vult met parels. Aan het einde van de werktijd gaat de schatkist open met een zachte bel.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            03. Eigen zeedieren van leerlingen
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Print de kleurplaten uit of laat leerlingen op het digibord zelf een zeedier inkleuren onder <strong>Eigen vis</strong>. Upload je een foto van papier, dan haalt de tool de witte achtergrond automatisch weg. Alle eigen zeedieren blijven op dit apparaat bewaard.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            04. Handig op het digibord
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Gebruik <strong>Volledig scherm</strong> rechtsboven (of druk op <kbd className="font-mono text-xs bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">F</kbd>) voor een rustig beeld zonder afleiding. Met de <kbd className="font-mono text-xs bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">Spatiebalk</kbd> start of pauzeer je de timer. Tik ergens in het water om de vissen tussendoor te voeren.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenAquarium}
          className="min-h-[42px] px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          Naar het aquarium
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="min-h-[42px] px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          Eigen zeedier maken
        </button>
      </div>
    </div>
  );
};
