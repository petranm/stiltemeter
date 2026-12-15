import React, { useEffect, useRef, useState } from 'react';
import {
  Cat,
  Eraser,
  Fish,
  FlipHorizontal2,
  Gift,
  Paintbrush,
  Sparkles,
  Trash2,
  Trees,
  Undo2,
  Upload,
} from 'lucide-react';
import {
  AppLanguage,
  CustomCreature,
  CustomPlacement,
  EnvironmentId,
} from '../types/aquarium';
import {
  drawTemplateLines,
  getTemplatesForEnvironment,
  processUploadedDrawing,
  renderAltPoseDataUrl,
  tightCropCanvasDataUrl,
} from '../utils/fishTemplates';
import { getT } from '../utils/i18n';

interface CustomFishStudioProps {
  language?: AppLanguage;
  activeEnvironment: EnvironmentId;
  initialTemplateId?: string | null;
  customCreatures: CustomCreature[];
  onEnvironmentChange: (env: EnvironmentId) => void;
  onAddCreature: (creature: CustomCreature) => void;
  onDeleteCreature: (id: string) => void;
  onGoToEnvironment: (env: EnvironmentId) => void;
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

const ENV_STUDIO_CONFIG: Record<
  EnvironmentId,
  {
    label: string;
    heading: string;
    subtitle: string;
    placeholder: string;
    defaultNamePrefix: string;
    ctaLabel: string;
    addedSuffix: string;
    listTitle: string;
    itemSingular: string;
    itemPlural: string;
    previewBgClass: string;
    accentClass: string;
    defaultPlacement: CustomPlacement;
    placementOptions?: { value: CustomPlacement; label: string }[];
    showSpeedControl: boolean;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  aquarium: {
    label: 'Aquarium',
    heading: 'Eigen zeedier toevoegen',
    subtitle:
      'Laat leerlingen direct op het digibord een zeedier inkleuren of upload een foto van een kleurplaat. Het zeedier zwemt meteen mee in het aquarium.',
    placeholder: 'Bijv. Lotte of Blub',
    defaultNamePrefix: 'Zeedier',
    ctaLabel: 'Zet in het aquarium',
    addedSuffix: 'zwemt nu in het aquarium!',
    listTitle: 'Eigen tekeningen in het Aquarium',
    itemSingular: 'tekening',
    itemPlural: 'tekeningen',
    previewBgClass: 'bg-gradient-to-b from-sky-400 via-sky-600 to-sky-900',
    accentClass: 'text-sky-600',
    defaultPlacement: 'swim',
    showSpeedControl: true,
    Icon: Fish,
  },
  pakjeshuis: {
    label: 'Pakjeshuis',
    heading: 'Eigen kerstversiering toevoegen',
    subtitle:
      'Kleur een kerstbal, ster, klokje, cadeautje of sneeuwpop in — of upload een foto van papier. Jouw tekening hangt straks in de kerstboom of staat bij de pakjes!',
    placeholder: 'Bijv. Sem of Gouden Bal',
    defaultNamePrefix: 'Kerstversiering',
    ctaLabel: 'Zet in het pakjeshuis',
    addedSuffix: 'hangt of staat nu in het pakjeshuis!',
    listTitle: 'Eigen tekeningen in het Pakjeshuis',
    itemSingular: 'tekening',
    itemPlural: 'tekeningen',
    previewBgClass: 'bg-gradient-to-b from-emerald-900 via-emerald-950 to-amber-950',
    accentClass: 'text-red-600',
    defaultPlacement: 'tree',
    placementOptions: [
      { value: 'tree', label: 'In de kerstboom' },
      { value: 'floor', label: 'Op de vloer' },
    ],
    showSpeedControl: false,
    Icon: Gift,
  },
  'betoverd-bos': {
    label: 'Betoverd Bos',
    heading: 'Eigen bosdier toevoegen',
    subtitle:
      'Kleur een konijntje, egeltje, bosuil, vlinder of paddenstoel in — of upload een foto van papier. Jouw tekening komt meteen tot leven in het Betoverde Bos.',
    placeholder: 'Bijv. Mila of Pluisje',
    defaultNamePrefix: 'Bosdier',
    ctaLabel: 'Zet in het betoverde bos',
    addedSuffix: 'leeft nu in het Betoverde Bos!',
    listTitle: 'Eigen tekeningen in het Betoverde Bos',
    itemSingular: 'tekening',
    itemPlural: 'tekeningen',
    previewBgClass: 'bg-gradient-to-b from-emerald-400 via-emerald-700 to-emerald-950',
    accentClass: 'text-emerald-600',
    defaultPlacement: 'floor',
    placementOptions: [
      { value: 'floor', label: 'Op de open plek' },
      { value: 'air', label: 'In de lucht / boom' },
    ],
    showSpeedControl: true,
    Icon: Trees,
  },
  kattencafe: {
    label: 'Kattencafé',
    heading: 'Eigen kat of traktatie toevoegen',
    subtitle:
      'Kleur een kat, slapende kitten, bol wol of kattencupcake in — of upload een foto van papier. Jouw tekening krijgt direct een plekje in het Kattencafé.',
    placeholder: 'Bijv. Noah of Poes',
    defaultNamePrefix: 'Café-tekening',
    ctaLabel: 'Zet in het kattencafé',
    addedSuffix: 'zit nu gezellig in het Kattencafé!',
    listTitle: 'Eigen tekeningen in het Kattencafé',
    itemSingular: 'tekening',
    itemPlural: 'tekeningen',
    previewBgClass: 'bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900',
    accentClass: 'text-amber-600',
    defaultPlacement: 'floor',
    placementOptions: [
      { value: 'floor', label: 'Op het vloerkleed' },
      { value: 'perch', label: 'Op bank / plank' },
    ],
    showSpeedControl: true,
    Icon: Cat,
  },
};

const ENV_ORDER: EnvironmentId[] = ['aquarium', 'pakjeshuis', 'betoverd-bos', 'kattencafe'];

export const CustomFishStudio: React.FC<CustomFishStudioProps> = ({
  language = 'nl',
  activeEnvironment,
  initialTemplateId,
  customCreatures,
  onEnvironmentChange,
  onAddCreature,
  onDeleteCreature,
  onGoToEnvironment,
}) => {
  const t = getT(language);
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentId>(activeEnvironment);
  const [mode, setMode] = useState<'tekenen' | 'upload'>('tekenen');

  const envConfig = ENV_STUDIO_CONFIG[selectedEnv];
  const envLabel = t.environments[selectedEnv].label;
  const envTemplates = getTemplatesForEnvironment(selectedEnv);

  // Shared creature metadata
  const [studentName, setStudentName] = useState('');
  const [creatureSize, setCreatureSize] = useState<'klein' | 'normaal' | 'groot'>('normaal');
  const [creatureSpeed, setCreatureSpeed] = useState<'rustig' | 'normaal' | 'vlot'>('normaal');
  const [placement, setPlacement] = useState<CustomPlacement>(envConfig.defaultPlacement);
  const [facingLeft, setFacingLeft] = useState(false);

  // Drawing canvas state
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    initialTemplateId && envTemplates.some((tpl) => tpl.id === initialTemplateId)
      ? initialTemplateId
      : envTemplates[0]?.id || 'vrij'
  );
  const [brushColor, setBrushColor] = useState<string>('#F97316');
  const [brushSize, setBrushSize] = useState<number>(14);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [historyCount, setHistoryCount] = useState<number>(0);
  const [posePreviewMode, setPosePreviewMode] = useState<'rest' | 'move'>('rest');
  const [altPreviewUrl, setAltPreviewUrl] = useState<string | null>(null);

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

  // Sync if activeEnvironment or initialTemplateId changes from ColoringSheetsView
  useEffect(() => {
    setSelectedEnv(activeEnvironment);
    const list = getTemplatesForEnvironment(activeEnvironment);
    if (initialTemplateId && list.some((t) => t.id === initialTemplateId)) {
      const tpl = list.find((t) => t.id === initialTemplateId)!;
      setSelectedTemplateId(tpl.id);
      setPlacement(tpl.placement);
      setMode('tekenen');
    } else if (list[0]) {
      setSelectedTemplateId(list[0].id);
      setPlacement(list[0].placement);
    }
  }, [activeEnvironment, initialTemplateId]);

  const activeTemplate = envTemplates.find((tpl) => tpl.id === selectedTemplateId) || null;

  const refreshAltPreview = (tpl = activeTemplate) => {
    const paintCanvas = drawCanvasRef.current;
    if (!paintCanvas || !tpl?.altPose) {
      setAltPreviewUrl(null);
      return;
    }
    setAltPreviewUrl(renderAltPoseDataUrl(paintCanvas, tpl, 280));
  };

  useEffect(() => {
    setPosePreviewMode('rest');
    refreshAltPreview(activeTemplate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTemplateId, selectedEnv]);

  const handleSelectEnvironment = (env: EnvironmentId) => {
    setSelectedEnv(env);
    onEnvironmentChange(env);
    const list = getTemplatesForEnvironment(env);
    if (list[0]) {
      setSelectedTemplateId(list[0].id);
      setPlacement(list[0].placement);
    } else {
      setSelectedTemplateId('vrij');
      setPlacement(ENV_STUDIO_CONFIG[env].defaultPlacement);
    }
    clearDrawing();
  };

  const handleSelectTemplate = (tplId: string) => {
    setSelectedTemplateId(tplId);
    const found = envTemplates.find((tpl) => tpl.id === tplId);
    if (found) {
      setPlacement(found.placement);
    }
  };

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
          setUploadError('JPG / PNG error');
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
    setAltPreviewUrl(null);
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
      refreshAltPreview();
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
    if (posePreviewMode !== 'rest') setPosePreviewMode('rest');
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
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    refreshAltPreview();
  };

  /**
   * Composites Pose 1 (painted strokes + crisp template line art) AND optionally generates Pose 2
   * preserving the exact student-painted colors in every moving body region.
   */
  const buildDrawnCreatureDataUrl = (): { imageDataUrl: string | null; altImageDataUrl?: string } => {
    const paintCanvas = drawCanvasRef.current;
    if (!paintCanvas) return { imageDataUrl: null };

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = paintCanvas.width;
    exportCanvas.height = paintCanvas.height;
    const ectx = exportCanvas.getContext('2d');
    if (!ectx) return { imageDataUrl: null };

    ectx.drawImage(paintCanvas, 0, 0);
    if (activeTemplate) {
      drawTemplateLines(ectx, activeTemplate, exportCanvas.width, exportCanvas.height);
    }

    const imageDataUrl = tightCropCanvasDataUrl(exportCanvas, 280);
    if (!imageDataUrl) return { imageDataUrl: null };

    const altImageDataUrl =
      activeTemplate?.altPose ? (renderAltPoseDataUrl(paintCanvas, activeTemplate, 280) ?? undefined) : undefined;
    return { imageDataUrl, altImageDataUrl };
  };

  const envCreatures = customCreatures.filter(
    (c) => (c.environment || 'aquarium') === selectedEnv
  );

  const handleSubmitCreature = () => {
    const cleanName =
      studentName.trim() || `${t.environments[selectedEnv].singular} ${envCreatures.length + 1}`;
    let imageDataUrl: string | null = null;
    let altImageDataUrl: string | undefined;

    if (mode === 'tekenen') {
      const built = buildDrawnCreatureDataUrl();
      imageDataUrl = built.imageDataUrl;
      altImageDataUrl = built.altImageDataUrl;
      if (!imageDataUrl) return;
    } else {
      imageDataUrl = processedPreview;
      if (!imageDataUrl) return;
    }

    const creature: CustomCreature = {
      id: `custom-${selectedEnv}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      imageDataUrl,
      altImageDataUrl,
      size: creatureSize,
      speed: creatureSpeed,
      facingLeft,
      createdAt: Date.now(),
      environment: selectedEnv,
      placement,
    };

    onAddCreature(creature);
    setAddedFeedback(`${cleanName} (${envLabel})`);
    setStudentName('');
    if (mode === 'tekenen') {
      clearDrawing();
    } else {
      setUploadedFile(null);
      setProcessedPreview(null);
    }
    window.setTimeout(() => setAddedFeedback(null), 4500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
  };

  return (
    <div className="space-y-6">
      {/* Studio Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.studio.title} — {envLabel}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t.studio.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-full sm:w-auto sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('tekenen')}
            className={`min-h-[40px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              mode === 'tekenen'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Paintbrush className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.studio.brush}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`min-h-[40px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              mode === 'upload'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.studio.uploadPhoto}</span>
          </button>
        </div>
      </div>

      {/* Environment Selector Tabs */}
      <div
        role="tablist"
        aria-label={t.studio.step1Env}
        className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-xl w-full sm:w-auto"
      >
        {ENV_ORDER.map((envId) => {
          const cfg = ENV_STUDIO_CONFIG[envId];
          const TabIcon = cfg.Icon;
          const active = selectedEnv === envId;
          const count = customCreatures.filter(
            (c) => (c.environment || 'aquarium') === envId
          ).length;
          return (
            <button
              key={envId}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectEnvironment(envId)}
              className={`min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 transition-colors whitespace-nowrap min-w-0 ${
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TabIcon className={`w-4 h-4 shrink-0 ${cfg.accentClass}`} />
              <span className="truncate">{t.environments[envId].shortLabel}</span>
              {count > 0 && (
                <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">({count})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left: Canvas or Photo Upload Area */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 space-y-4">
          {mode === 'tekenen' ? (
            <>
              {/* Template selector */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {envTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl.id)}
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
                    {t.studio.freeDrawName}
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
                    ↺
                  </button>
                  <button
                    type="button"
                    onClick={clearDrawing}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {t.studio.clear}
                  </button>
                </div>
              </div>

              {/* Interactive Drawing Surface with Template Line-Art Overlay (plus Pose 2 preview) */}
              <div className="relative aspect-[3/2] w-full rounded-xl border border-slate-200 bg-white overflow-hidden touch-none">
                <canvas
                  ref={drawCanvasRef}
                  width={720}
                  height={480}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  className={`w-full h-full block cursor-crosshair ${
                    posePreviewMode === 'move' && activeTemplate?.altPose ? 'opacity-0 pointer-events-none' : ''
                  }`}
                />
                {posePreviewMode === 'move' && activeTemplate?.altPose && altPreviewUrl && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 bg-white">
                    <img
                      src={altPreviewUrl}
                      alt={t.studio.poseMove}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                )}
                {activeTemplate && !(posePreviewMode === 'move' && activeTemplate.altPose && altPreviewUrl) && (
                  <svg
                    viewBox={activeTemplate.viewBox}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                  >
                    {(posePreviewMode === 'move' && activeTemplate.altPose
                      ? activeTemplate.altPose.svgPaths
                      : activeTemplate.svgPaths
                    ).map((d, idx) => (
                      <path
                        key={`s-out-${idx}`}
                        d={d}
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth={3.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                    {((posePreviewMode === 'move' && activeTemplate.altPose
                      ? activeTemplate.altPose.detailPaths
                      : activeTemplate.detailPaths) || []
                    ).map((d, idx) => (
                      <path
                        key={`s-det-${idx}`}
                        d={d}
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                    {((posePreviewMode === 'move' && activeTemplate.altPose
                      ? activeTemplate.altPose.fillPaths
                      : activeTemplate.fillPaths) || []
                    ).map((d, idx) => (
                      <path key={`s-fill-${idx}`} d={d} fill="#0F172A" stroke="none" />
                    ))}
                    {((posePreviewMode === 'move' && activeTemplate.altPose
                      ? activeTemplate.altPose.shinePaths
                      : activeTemplate.shinePaths) || []
                    ).map((d, idx) => (
                      <path key={`s-shine-${idx}`} d={d} fill="#FFFFFF" stroke="none" />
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
                        aria-label={`Color ${color}`}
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
                    {t.studio.eraser}
                  </button>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto sm:min-w-[180px]">
                  <label
                    htmlFor="brush-size"
                    className="text-xs font-medium text-slate-600 whitespace-nowrap"
                  >
                    {t.studio.pencil}:{' '}
                    <span className="font-mono tabular-nums text-slate-900">{brushSize}px</span>
                  </label>
                  <input
                    id="brush-size"
                    type="range"
                    min={4}
                    max={36}
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="aquarium-slider flex-1 min-w-0"
                  />
                </div>
              </div>

              {activeTemplate?.altPose && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800">{t.studio.poseLabel}</p>
                    <p className="text-[11px] text-slate-500">{t.studio.poseAutoTip}</p>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setPosePreviewMode('rest')}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                        posePreviewMode === 'rest'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.studio.poseRest}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        refreshAltPreview(activeTemplate);
                        setPosePreviewMode('move');
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                        posePreviewMode === 'move'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.studio.poseMove}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              {/* File drop / upload zone */}
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 hover:bg-sky-50/50 hover:border-sky-400 transition-colors p-8 text-center cursor-pointer">
                <Upload className="w-7 h-7 text-sky-600" />
                <span className="text-sm font-semibold text-slate-900">
                  {uploadedFile ? uploadedFile.name : `${t.studio.uploadPhoto} (${envLabel})`}
                </span>
                <span className="text-xs text-slate-500">{t.studio.uploadHint}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {uploadError && <p className="text-xs text-red-600 font-medium">{uploadError}</p>}

              {/* Environment Preview & Background Removal Slider */}
              {processedPreview && (
                <div className="space-y-4">
                  <div
                    className={`relative aspect-[16/9] rounded-xl overflow-hidden ${envConfig.previewBgClass} flex items-center justify-center p-6`}
                  >
                    <img
                      src={processedPreview}
                      alt={`Voorbeeld van geüploade tekening voor ${envConfig.label}`}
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

        {/* Right: Creation Settings & Launch Action */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 space-y-4 sm:space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">{envLabel}</h2>
            <p className="text-xs text-slate-500 mt-1">{t.studio.subtitle}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t.studio.nameLabel}
              </label>
              <input
                id="student-name"
                type="text"
                maxLength={24}
                placeholder={t.studio.namePlaceholder}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>

            {envConfig.placementOptions && (
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.studio.step2Placement}
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  {envConfig.placementOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPlacement(opt.value)}
                      className={`flex-1 min-h-[36px] px-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        placement === opt.value
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.studio.placements[opt.value]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.studio.sizeLabel}
              </span>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                {(['klein', 'normaal', 'groot'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setCreatureSize(sz)}
                    className={`flex-1 min-h-[36px] text-xs font-semibold rounded-lg transition-colors ${
                      creatureSize === sz
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.studio.sizes[sz]}
                  </button>
                ))}
              </div>
            </div>

            {envConfig.showSpeedControl && (
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.studio.speedLabel}
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  {(['rustig', 'normaal', 'vlot'] as const).map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setCreatureSpeed(sp)}
                      className={`flex-1 min-h-[36px] text-xs font-semibold rounded-lg transition-colors ${
                        creatureSpeed === sp
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.studio.speeds[sp]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedEnv !== 'pakjeshuis' && (
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.studio.facingLabel}
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setFacingLeft(false)}
                    className={`flex-1 min-h-[36px] text-xs font-semibold rounded-lg transition-colors ${
                      !facingLeft ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.studio.facingRight}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacingLeft(true)}
                    className={`flex-1 min-h-[36px] text-xs font-semibold rounded-lg transition-colors ${
                      facingLeft ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.studio.facingLeft}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={handleSubmitCreature}
              disabled={mode === 'upload' && !processedPreview}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              {t.studio.saveBtn}
            </button>

            {addedFeedback && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-emerald-800">{addedFeedback}</span>
                <button
                  type="button"
                  onClick={() => onGoToEnvironment(selectedEnv)}
                  className="text-xs font-semibold text-emerald-900 underline underline-offset-2 whitespace-nowrap shrink-0"
                >
                  {t.studio.backBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Custom Student Creations for the Selected Environment */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            {t.studio.galleryTitle} — {envLabel}
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">{envCreatures.length}</span>
        </div>

        {envCreatures.length === 0 ? (
          <p className="text-sm text-slate-500 py-6">{t.studio.emptyGallery}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {envCreatures.map((creature) => (
              <div
                key={creature.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div
                  className={`aspect-[4/3] ${envConfig.previewBgClass} p-3 flex items-center justify-center`}
                >
                  <img
                    src={creature.imageDataUrl}
                    alt={creature.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain drop-shadow-xs"
                  />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{creature.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.studio.sizes[creature.size]}
                      {creature.placement && t.studio.placements[creature.placement]
                        ? ` · ${t.studio.placements[creature.placement]}`
                        : envConfig.showSpeedControl
                          ? ` · ${t.studio.speeds[creature.speed]}`
                          : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCreature(creature.id)}
                    aria-label={`${t.studio.deleteBtn} ${creature.name}`}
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
