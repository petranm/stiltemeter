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
          Kies uit het Aquarium, het Kerstman Pakjeshuis, het Betoverde Bos of het Kattencafé. Hoe stiller de klas werkt, hoe levendiger en voller de omgeving op het digibord wordt.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            01. Geluidsmeter afstellen
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Klik onder het scherm op <strong>Microfoon starten</strong> en geef de browser toestemming. Met de schuifregelaar <strong>Stilte-drempel</strong> stel je in hoe streng de meter is. Boven de drempel schrikken de dieren of stopt de kerstman met versieren tot het weer rustig is.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            02. Stap voor stap belonen
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Kies een werktijd en druk op <strong>Start stil werken</strong>. Zolang het stil blijft, komen er steeds nieuwe vissen, bosdieren of katten bij — en in het Pakjeshuis verschijnen er kerstballen, lampjes, cadeautjes, een kerststalletje en uiteindelijk de gouden piek.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            03. Kleurplaten & eigen tekeningen voor elke omgeving
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Print onder <strong>Kleurplaten</strong> passende kleurplaten uit voor het Aquarium, Pakjeshuis, Betoverde Bos of Kattencafé. Via <strong>Eigen tekening</strong> (bovenin of rechtsonder op het paneel) kleur je digitaal in of upload je een foto van papier; de witte achtergrond verdwijnt automatisch en de tekening verschijnt direct in de gekozen omgeving.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900">
            04. Handig op het digibord
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Gebruik <strong>Volledig scherm</strong> rechtsboven (of druk op <kbd className="font-mono text-xs bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">F</kbd>) voor een rustig beeld zonder afleiding. Met de <kbd className="font-mono text-xs bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5">Spatiebalk</kbd> start of pauzeer je de timer. Tik in het scherm om vissen te voeren, nootjes te strooien of een bol wol te gooien.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenAquarium}
          className="min-h-[42px] px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 inline-flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          Terug naar de omgeving
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="min-h-[42px] px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          Eigen tekening maken
        </button>
      </div>
    </div>
  );
};
