import {CheckCircle2, Eraser, RotateCcw} from 'lucide-react';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {playChime} from '../lib/audio';

interface TracingCanvasProps {
  guideText?: string;
  height?: number;
  showRuledLines?: boolean;
  onComplete?: (coverage: number) => void;
  requireCoverage?: number;
  label?: string;
  freeDraw?: boolean;
}

const PEN_COLORS = [
  {name: 'ఆకుపచ్చ', hex: '#0d734c'},
  {name: 'నీలం', hex: '#1c5ea8'},
  {name: 'గులాబీ', hex: '#c93b63'},
  {name: 'బంగారు', hex: '#d98800'},
];

export const TracingCanvas: React.FC<TracingCanvasProps> = ({
  guideText,
  height = 210,
  showRuledLines = true,
  onComplete,
  requireCoverage = 0.25,
  label,
  freeDraw = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const guideCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const hasDrawnRef = useRef(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [penSize, setPenSize] = useState(freeDraw ? 8 : 12);
  const [isEraser, setIsEraser] = useState(false);
  const [status, setStatus] = useState<'idle' | 'good' | 'more'>('idle');
  const [strokeCount, setStrokeCount] = useState(0);

  const setupCanvases = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const guideCanvas = guideCanvasRef.current;
    if (!container || !canvas || !guideCanvas) return;

    const width = Math.max(260, Math.floor(container.clientWidth));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }

    guideCanvas.width = width * dpr;
    guideCanvas.height = height * dpr;
    guideCanvas.style.width = `${width}px`;
    guideCanvas.style.height = `${height}px`;
    const gctx = guideCanvas.getContext('2d');
    if (gctx) {
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.clearRect(0, 0, width, height);

      if (showRuledLines) {
        gctx.strokeStyle = '#d3e5da';
        gctx.lineWidth = 1.5;
        [0.24, 0.5, 0.76].forEach((ratio, idx) => {
          const y = Math.round(height * ratio);
          gctx.beginPath();
          gctx.setLineDash(idx === 1 ? [6, 6] : []);
          gctx.moveTo(16, y);
          gctx.lineTo(width - 16, y);
          gctx.stroke();
        });
        gctx.setLineDash([]);
      }

      if (guideText) {
        const len = guideText.length;
        const fontSize = Math.min(height * 0.58, Math.max(46, width / (len * 0.85 + 1.2)));
        gctx.font = `700 ${fontSize}px "Noto Sans Telugu", "Outfit", sans-serif`;
        gctx.textAlign = 'center';
        gctx.textBaseline = 'middle';
        gctx.fillStyle = 'rgba(13, 115, 76, 0.14)';
        gctx.fillText(guideText, width / 2, height / 2 + 4);
        gctx.strokeStyle = 'rgba(13, 115, 76, 0.42)';
        gctx.lineWidth = 2;
        gctx.setLineDash([5, 5]);
        gctx.strokeText(guideText, width / 2, height / 2 + 4);
        gctx.setLineDash([]);
      }
    }
    hasDrawnRef.current = false;
    setStrokeCount(0);
    setStatus('idle');
  }, [guideText, height, showRuledLines]);

  useEffect(() => {
    setupCanvases();
    const handleResize = () => {
      if (!hasDrawnRef.current) setupCanvases();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setupCanvases]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    hasDrawnRef.current = true;
    setStatus('idle');
    const pt = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = isEraser ? 'rgba(0,0,0,1)' : penColor;
    ctx.lineWidth = isEraser ? penSize * 2 : penSize;
    ctx.stroke();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setStrokeCount((c) => c + 1);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    hasDrawnRef.current = false;
    setStrokeCount(0);
    setStatus('idle');
    playChime('tap');
  };

  const handleCheck = () => {
    if (!hasDrawnRef.current || strokeCount === 0) {
      setStatus('more');
      playChime('retry');
      return;
    }

    const canvas = canvasRef.current;
    const guideCanvas = guideCanvasRef.current;
    if (!canvas || !guideCanvas) return;

    if (!guideText || freeDraw) {
      setStatus('good');
      playChime('success');
      if (onComplete) onComplete(1);
      return;
    }

    // Compare user stroke coverage against guide glyph pixels
    const w = 160;
    const h = Math.round((height / Math.max(1, canvas.clientWidth)) * w) || 90;
    const offGuide = document.createElement('canvas');
    offGuide.width = w;
    offGuide.height = h;
    const og = offGuide.getContext('2d');

    const offDraw = document.createElement('canvas');
    offDraw.width = w;
    offDraw.height = h;
    const od = offDraw.getContext('2d');

    if (!og || !od) return;
    const fontSize = Math.min(h * 0.62, Math.max(24, w / (guideText.length * 0.85 + 1.2)));
    og.font = `700 ${fontSize}px "Noto Sans Telugu", "Outfit", sans-serif`;
    og.textAlign = 'center';
    og.textBaseline = 'middle';
    og.fillStyle = '#000';
    og.fillText(guideText, w / 2, h / 2 + 2);

    od.drawImage(canvas, 0, 0, w, h);

    const gData = og.getImageData(0, 0, w, h).data;
    const dData = od.getImageData(0, 0, w, h).data;

    let targetPixels = 0;
    let hitPixels = 0;
    for (let i = 0; i < gData.length; i += 4) {
      if (gData[i + 3] > 60) {
        targetPixels++;
        if (dData[i + 3] > 30) hitPixels++;
      }
    }

    const coverage = targetPixels > 0 ? hitPixels / targetPixels : strokeCount > 0 ? 1 : 0;
    if (coverage >= requireCoverage) {
      setStatus('good');
      playChime('success');
      if (onComplete) onComplete(coverage);
    } else {
      setStatus('more');
      playChime('retry');
    }
  };

  return (
    <div className="space-y-3">
      {label && <p className="text-sm font-semibold text-[#132a20]">{label}</p>}

      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl border-2 border-dashed border-[#b8dac6] bg-white select-none"
        style={{height}}
      >
        <canvas
          ref={guideCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 h-full w-full touch-none cursor-crosshair"
          aria-label={guideText ? `${guideText} అక్షరాన్ని దిద్దండి` : 'డ్రాయింగ్ బోర్డు'}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {PEN_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => {
                setPenColor(c.hex);
                setIsEraser(false);
              }}
              aria-label={`రంగు: ${c.name}`}
              className={`h-9 w-9 rounded-full border-2 transition cursor-pointer ${
                !isEraser && penColor === c.hex ? 'border-[#132a20] scale-105' : 'border-white shadow-sm'
              }`}
              style={{backgroundColor: c.hex}}
            />
          ))}
          <button
            type="button"
            onClick={() => setIsEraser((prev) => !prev)}
            aria-label="రబ్బరు"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
              isEraser
                ? 'border-[#0d734c] bg-[#e4f3eb] text-[#0d734c]'
                : 'border-[#d3e2d9] bg-white text-[#4b6659] hover:bg-[#f4f9f5]'
            }`}
          >
            <Eraser className="h-4 w-4" />
          </button>
          {freeDraw && (
            <div className="ml-1 flex items-center gap-1 rounded-lg bg-[#eaf2ed] p-0.5">
              {[5, 10, 16].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    setPenSize(sz);
                    setIsEraser(false);
                  }}
                  aria-label={`బ్రష్ పరిమాణం ${sz}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-md cursor-pointer ${
                    penSize === sz && !isEraser ? 'bg-white shadow-sm' : ''
                  }`}
                >
                  <span
                    className="rounded-full bg-[#132a20]"
                    style={{width: Math.min(14, sz * 0.8), height: Math.min(14, sz * 0.8)}}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#c9dbd1] bg-white px-3.5 py-2 text-sm font-semibold text-[#314c3f] hover:bg-[#f4f9f5] min-h-[42px] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>తుడుపు</span>
          </button>
          {onComplete && (
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fff3cc] border border-[#e6b422] px-4 py-2 text-sm font-bold text-[#5a3b00] hover:bg-[#ffe89e] min-h-[42px] whitespace-nowrap cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{freeDraw ? 'పూర్తయింది' : 'తనిఖీ చేయి'}</span>
            </button>
          )}
        </div>
      </div>

      {status === 'good' && (
        <p className="text-sm font-semibold text-[#0d734c]">
          శభాష్! చాలా చక్కగా రాశావు.
        </p>
      )}
      {status === 'more' && (
        <p className="text-sm font-medium text-[#a35a00]">
          ఇంకొంచెం బాగా చుక్కలపై దిద్ది మళ్ళీ తనిఖీ చేయి.
        </p>
      )}
    </div>
  );
};
