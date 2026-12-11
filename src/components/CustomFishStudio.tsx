import React, { useEffect, useRef, useState } from 'react';
import {
  Eraser,
  FlipHorizontal2,
  Paintbrush,
  Sparkles,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react';
import { CustomCreature } from '../types/aquarium';
import { COLORING_TEMPLATES, processUploadedDrawing } from '../utils/fishTemplates';

interface CustomFishStudioProps {
  customCreatures: CustomCreature[];
  onAddCreature: (creature: CustomCreature) => void;
  onDeleteCreature: (id: string) => void;
  onGoToAquarium: () => void;
}

const MARKER_COLORS = [
  '#EF4444', // Rood
  '#F97316', // Oranje
  '#FACC15', // Geel
  '#22C55E', // Groen
  '#06B6D4', // Turquoise
  '#2563EB', // Blauw
  '#8B5CF6', // Paars
  '#EC4899', // Roze
  '#78350F', // Bruin
  '#0F172A', // Zwart
  '#FFFFFF', // Wit
];

export const CustomFishStudio: React.FC<CustomFishStudioProps> = ({
  customCreatures,
  onAddCreature,
  onDeleteCreature,
  onGoToAquarium,
}) => {
  const [mode, setMode] = useState<'tekenen' | 'upload'>('tekenen');

  // Shared creature metadata
  const [studentName, setStudentName] = useState('');
  const [creatureSize, setCreatureSize] = useState<'klein' | 'normaal' | 'groot'>('normaal');
  const [creatureSpeed, setCreatureSpeed] = useState<'rustig' | 'normaal' | 'vlot'>('normaal');
  const [facingLeft, setFacingLeft] = useState(false);

  // Drawing canvas state
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('tropische-vis');
  const [brushColor, setBrushColor] = useState<string>('#F97316');
  const [brushSize, setBrushSize] = useState<number>(14);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [historyCount, setHistoryCount] = useState<number>(0);

  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  // Upload photo state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [whiteThreshold, setWhiteThreshold] = useState<number>(48);
  const [processedPreview, setProcessedPreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Success feedback
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const activeTemplate = COLORING_TEMPLATES.find((t) => t.id === selectedTemplateId) || null;

  // Re-process uploaded photo whenever file or white-removal threshold changes
  useEffect(() => {
    if (!uploadedFile) return;
    let cancelled = false;
    setIsProcessing(true);
    setUploadError(null);

    processUploadedDrawing(uploadedFile, whiteThreshold)
      .then((dataUrl) => {
        if (!cancelled) {
          setProcessedPreview(dataUrl);
          setIsProcessing(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUploadError('Kon de afbeelding niet verwerken. Kies een JPG of PNG foto.');
          setIsProcessing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [uploadedFile, whiteThreshold]);

  // Clear drawing canvas cleanly
  const clearDrawing = () => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    historyRef.current = [];
    setHistoryCount(0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const pushHistory = () => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current.push(snap);
    if (historyRef.current.length > 20) {
      historyRef.current.shift();
    }
    setHistoryCount(historyRef.current.length);
  };

  const handleUndo = () => {
    const canvas = drawCanvasRef.current;
    if (!canvas || historyRef.current.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const prev = historyRef.current.pop();
    if (prev) {
      ctx.putImageData(prev, 0, 0);
      setHistoryCount(historyRef.current.length);
    }
  };

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = drawCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pushHistory();
    isDrawingRef.current = true;
    const pos = getPointerPos(e);
    lastPosRef.current = pos;

    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.fillStyle = brushColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPosRef.current) return;
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;

    const pos = getPointerPos(e);
    ctx.save();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.restore();

    lastPosRef.current = pos;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPosRef.current = null;
  };

  /**
   * Composites the painted color layer together with the crisp template line art
   * (if a template is active) and tightly crops transparent edges.
   */
  const buildDrawnCreatureDataUrl = (): string | null => {
    const paintCanvas = drawCanvasRef.current;
    if (!paintCanvas) return null;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = paintCanvas.width;
    exportCanvas.height = paintCanvas.height;
    const ectx = exportCanvas.getContext('2d');
    if (!ectx) return null;

    // 1. Draw the pupil's painted strokes
    ectx.drawImage(paintCanvas, 0, 0);

    // 2. Overlay crisp template lines on top so outlines stay super clear
    if (activeTemplate) {
      ectx.save();
      const scaleX = exportCanvas.width / 360;
      const scaleY = exportCanvas.height / 240;
      ectx.scale(scaleX, scaleY);
      ectx.strokeStyle = '#0F172A';
      ectx.lineWidth = 3.2;
      ectx.lineCap = 'round';
      ectx.lineJoin = 'round';
      activeTemplate.svgPaths.forEach((d) => {
        const path = new Path2D(d);
        ectx.stroke(path);
      });
      ectx.restore();
    }

    // Tight crop around non-transparent pixels
    const imgData = ectx.getImageData(0, 0, exportCanvas.width, exportCanvas.height);
    const { data, width, height } = imgData;
    let minX = width;
    let minY = height;
    let maxX = 0;
    let maxY = 0;
    let found = false;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] > 20) {
          found = true;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (!found) return null;

    const pad = 8;
    const cx = Math.max(0, minX - pad);
    const cy = Math.max(0, minY - pad);
    const cw = Math.min(width - cx, maxX - minX + pad * 2);
    const ch = Math.min(height - cy, maxY - minY + pad * 2);

    const cropped = document.createElement('canvas');
    cropped.width = cw;
    cropped.height = ch;
    const cctx = cropped.getContext('2d');
    if (!cctx) return exportCanvas.toDataURL('image/png');
    cctx.drawImage(exportCanvas, cx, cy, cw, ch, 0, 0, cw, ch);
    return cropped.toDataURL('image/png');
  };

  const handleSubmitCreature = () => {
    const cleanName = studentName.trim() || `Zeedier ${customCreatures.length + 1}`;
    let imageDataUrl: string | null = null;

    if (mode === 'tekenen') {
      imageDataUrl = buildDrawnCreatureDataUrl();
      if (!imageDataUrl) return;
    } else {
      imageDataUrl = processedPreview;
      if (!imageDataUrl) return;
    }

    const creature: CustomCreature = {
      id: `fish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      imageDataUrl,
      size: creatureSize,
      speed: creatureSpeed,
      facingLeft,
      createdAt: Date.now(),
    };

    onAddCreature(creature);
    setAddedFeedback(`${cleanName} zwemt nu in het aquarium!`);
    setStudentName('');
    if (mode === 'tekenen') {
      clearDrawing();
    } else {
      setUploadedFile(null);
      setProcessedPreview(null);
    }
    window.setTimeout(() => setAddedFeedback(null), 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
  };

  return (
    <div className="space-y-8">
      {/* Studio Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Eigen zeedier toevoegen
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Laat leerlingen direct op het digibord een zeedier inkleuren of upload een foto van een ingekleurde kleurplaat. Het zeedier zwemt meteen mee in het aquarium.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode('tekenen')}
            className={`min-h-[40px] px-4 py-2 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              mode === 'tekenen'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Paintbrush className="w-4 h-4" />
            Tekenen & inkleuren
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`min-h-[40px] px-4 py-2 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              mode === 'upload'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4" />
            Foto uploaden
          </button>
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Canvas or Photo Upload Area */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          {mode === 'tekenen' ? (
            <>
              {/* Template selector */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLORING_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTemplateId(tpl.id)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        selectedTemplateId === tpl.id
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {tpl.title}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedTemplateId('vrij')}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      selectedTemplateId === 'vrij'
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Vrij tekenen
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={historyCount === 0}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    Ongedaan maken
                  </button>
                  <button
                    type="button"
                    onClick={clearDrawing}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Wissen
                  </button>
                </div>
              </div>

              {/* Interactive Drawing Surface with Template Line-Art Overlay */}
              <div className="relative aspect-[3/2] w-full rounded-xl border border-slate-200 bg-white overflow-hidden touch-none">
                <canvas
                  ref={drawCanvasRef}
                  width={720}
                  height={480}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className="w-full h-full block cursor-crosshair"
                />
                {activeTemplate && (
                  <svg
                    viewBox={activeTemplate.viewBox}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                  >
                    {activeTemplate.svgPaths.map((d, idx) => (
                      <path
                        key={idx}
                        d={d}
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth={3.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </svg>
                )}
              </div>

              {/* Colors & Brush Size Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {MARKER_COLORS.map((color) => {
                    const active = !isEraser && brushColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        aria-label={`Kleur ${color}`}
                        onClick={() => {
                          setIsEraser(false);
                          setBrushColor(color);
                        }}
                        className={`w-8 h-8 rounded-full border transition-transform ${
                          color === '#FFFFFF' ? 'border-slate-300' : 'border-black/10'
                        } ${active ? 'scale-115 ring-2 ring-offset-2 ring-sky-600' : 'hover:scale-105'}`}
                        style={{ backgroundColor: color }}
                      />
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setIsEraser((prev) => !prev)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      isEraser
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    Gum
                  </button>
                </div>

                <div className="flex items-center gap-2.5 min-w-[180px]">
                  <label
                    htmlFor="brush-size"
                    className="text-xs font-medium text-slate-600 whitespace-nowrap"
                  >
                    Dikte: <span className="font-mono tabular-nums text-slate-900">{brushSize}px</span>
                  </label>
                  <input
                    id="brush-size"
                    type="range"
                    min={4}
                    max={36}
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="aquarium-slider flex-1"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {/* File drop / upload zone */}
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:bg-sky-50/50 hover:border-sky-400 transition-colors p-8 text-center cursor-pointer">
                <Upload className="w-7 h-7 text-sky-600" />
                <span className="text-sm font-semibold text-slate-900">
                  {uploadedFile ? uploadedFile.name : 'Kies een foto van een ingekleurd zeedier'}
                </span>
                <span className="text-xs text-slate-500">
                  JPG of PNG — het witte papier wordt automatisch weggehaald
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {uploadError && <p className="text-xs text-red-600 font-medium">{uploadError}</p>}

              {/* Underwater Preview & Background Removal Slider */}
              {processedPreview && (
                <div className="space-y-4">
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-b from-sky-400 via-sky-600 to-sky-900 flex items-center justify-center p-6">
                    <img
                      src={processedPreview}
                      alt="Voorbeeld van geüpload zeedier in het water"
                      referrerPolicy="no-referrer"
                      className={`max-h-full max-w-full object-contain drop-shadow-md transition-transform ${
                        facingLeft ? '-scale-x-100' : ''
                      }`}
                    />
                    {isProcessing && (
                      <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center text-xs font-semibold text-white">
                        Verwerken...
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <label
                        htmlFor="bg-threshold"
                        className="text-xs font-medium text-slate-700 whitespace-nowrap"
                      >
                        Papier weghalen:{' '}
                        <span className="font-mono tabular-nums text-slate-900">
                          {whiteThreshold}%
                        </span>
                      </label>
                      <input
                        id="bg-threshold"
                        type="range"
                        min={0}
                        max={90}
                        value={whiteThreshold}
                        onChange={(e) => setWhiteThreshold(Number(e.target.value))}
                        className="aquarium-slider flex-1"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setFacingLeft((prev) => !prev)}
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <FlipHorizontal2 className="w-4 h-4" />
                      Spiegel richting
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Creature Settings & Launch Action */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Eigenschappen van het zeedier
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Geef de naam van de leerling op en plaats het zeedier in het aquarium.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Naam van leerling of zeedier
              </label>
              <input
                id="student-name"
                type="text"
                maxLength={24}
                placeholder="Bijv. Lotte of Blub"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">Grootte</span>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                {(['klein', 'normaal', 'groot'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setCreatureSize(sz)}
                    className={`flex-1 min-h-[36px] text-xs font-semibold capitalize rounded-lg transition-colors ${
                      creatureSize === sz
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Zwemsnelheid
              </span>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                {(['rustig', 'normaal', 'vlot'] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setCreatureSpeed(sp)}
                    className={`flex-1 min-h-[36px] text-xs font-semibold capitalize rounded-lg transition-colors ${
                      creatureSpeed === sp
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={handleSubmitCreature}
              disabled={mode === 'upload' && !processedPreview}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              Zet in het aquarium
            </button>

            {addedFeedback && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-emerald-800">{addedFeedback}</span>
                <button
                  type="button"
                  onClick={onGoToAquarium}
                  className="text-xs font-semibold text-emerald-900 underline underline-offset-2 whitespace-nowrap shrink-0"
                >
                  Bekijk nu
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Custom Student Creatures List */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Zeedieren van de klas
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {customCreatures.length} {customCreatures.length === 1 ? 'zeedier' : 'zeedieren'}
          </span>
        </div>

        {customCreatures.length === 0 ? (
          <p className="text-sm text-slate-500 py-6">
            Er zijn nog geen eigen zeedieren toegevoegd. Kleur hierboven een sjabloon in of upload een foto van een leerlingtekening.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {customCreatures.map((creature) => (
              <div
                key={creature.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-gradient-to-b from-sky-400 to-sky-700 p-3 flex items-center justify-center">
                  <img
                    src={creature.imageDataUrl}
                    alt={`Zeedier van ${creature.name}`}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain drop-shadow-xs"
                  />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {creature.name}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">
                      {creature.size} · {creature.speed}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCreature(creature.id)}
                    aria-label={`Verwijder ${creature.name}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
