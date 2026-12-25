import {RotateCcw, RotateCw, X, ZoomIn, ZoomOut} from 'lucide-react';
import React, {useCallback, useEffect, useRef, useState} from 'react';

interface PhotoCropModalProps {
  imageSrc: string;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => void;
}

const VIEW_SIZE = 240;
const OUTPUT_SIZE = 320;

function clampOffsets(
  x: number,
  y: number,
  natW: number,
  natH: number,
  rotation: number,
  zoom: number,
): {x: number; y: number} {
  if (!natW || !natH) return {x: 0, y: 0};
  const effW = rotation % 180 === 0 ? natW : natH;
  const effH = rotation % 180 === 0 ? natH : natW;
  const coverScale = Math.max(VIEW_SIZE / effW, VIEW_SIZE / effH);
  const drawScale = coverScale * zoom;
  const maxX = Math.max(0, (effW * drawScale) / 2 - VIEW_SIZE / 2);
  const maxY = Math.max(0, (effH * drawScale) / 2 - VIEW_SIZE / 2);
  return {
    x: Math.min(maxX, Math.max(-maxX, x)),
    y: Math.min(maxY, Math.max(-maxY, y)),
  };
}

function drawCroppedImage(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  size: number,
  offsetX: number,
  offsetY: number,
  rotation: number,
  zoom: number,
  dpr = 1,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  if (!natW || !natH) return;

  const effW = rotation % 180 === 0 ? natW : natH;
  const effH = rotation % 180 === 0 ? natH : natW;
  const coverScale = Math.max(VIEW_SIZE / effW, VIEW_SIZE / effH);
  const drawScale = coverScale * zoom;
  const ratio = size / VIEW_SIZE;

  canvas.width = Math.round(size * dpr);
  canvas.height = Math.round(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.translate(size / 2 + offsetX * ratio, size / 2 + offsetY * ratio);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(drawScale * ratio, drawScale * ratio);
  ctx.drawImage(img, -natW / 2, -natH / 2);
  ctx.restore();
}

export const PhotoCropModal: React.FC<PhotoCropModalProps> = ({imageSrc, onCancel, onSave}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{startX: number; startY: number; origX: number; origY: number} | null>(
    null,
  );

  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({x: 0, y: 0});

  useEffect(() => {
    setReady(false);
    setError(false);
    setZoom(1);
    setRotation(0);
    setOffset({x: 0, y: 0});

    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    img.onerror = () => {
      setError(true);
    };
    img.src = imageSrc;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [imageSrc]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !ready) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    drawCroppedImage(canvas, img, VIEW_SIZE, offset.x, offset.y, rotation, zoom, dpr);
  }, [ready, offset.x, offset.y, rotation, zoom]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const handleZoomChange = (nextZoom: number) => {
    const clampedZoom = Math.min(3, Math.max(1, Number(nextZoom.toFixed(2))));
    const img = imgRef.current;
    setZoom(clampedZoom);
    if (img) {
      setOffset((prev) =>
        clampOffsets(prev.x, prev.y, img.naturalWidth, img.naturalHeight, rotation, clampedZoom),
      );
    }
  };

  const handleRotate = () => {
    const nextRot = (rotation + 90) % 360;
    const img = imgRef.current;
    setRotation(nextRot);
    if (img) {
      setOffset((prev) =>
        clampOffsets(prev.x, prev.y, img.naturalWidth, img.naturalHeight, nextRot, zoom),
      );
    }
  };

  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setOffset({x: 0, y: 0});
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ready) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const img = imgRef.current;
    if (!drag || !img) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    setOffset(
      clampOffsets(
        drag.origX + dx,
        drag.origY + dy,
        img.naturalWidth,
        img.naturalHeight,
        rotation,
        zoom,
      ),
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleSave = () => {
    const img = imgRef.current;
    if (!img || !ready) return;
    const out = document.createElement('canvas');
    drawCroppedImage(out, img, OUTPUT_SIZE, offset.x, offset.y, rotation, zoom, 1);
    const dataUrl = out.toDataURL('image/jpeg', 0.82);
    onSave(dataUrl);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-crop-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#10241b]/65 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-3xl border-2 border-[#cbe4d4] bg-white p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 id="photo-crop-title" className="text-base font-extrabold text-[#17302b]">
            📷 ఫోటో సరిచేసి కట్ చేయండి
          </h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="మూసివేయి"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eef5f0] text-[#3c5949] hover:bg-[#dcebe1] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-center text-xs font-semibold text-[#4a6658]">
          వేలితో ఫోటోను జరిపి, జూమ్ చేసి మీ ముఖాన్ని మధ్యలో ఉంచండి.
        </p>

        {/* Interactive Circular Crop Viewport */}
        <div className="flex justify-center">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-[240px] w-[240px] overflow-hidden rounded-2xl border-2 border-[#1b7a45] bg-[#eef5f0] touch-none select-none cursor-grab active:cursor-grabbing"
          >
            <canvas ref={canvasRef} className="h-full w-full block" />
            {/* Soft vignette ring showing final circular crop area */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full ring-[60px] ring-[#10241b]/45 border-2 border-white/90"
            />
            {!ready && !error && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#f6fbf7]/90 text-xs font-bold text-[#1b7a45]">
                ఫోటో లోడ్ అవుతోంది...
              </div>
            )}
            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#fff5f8] p-4 text-center text-xs font-bold text-[#b42c5c]">
                ఈ ఫోటో తెరవలేకపోయాము. మరో ఫోటో ఎంచుకోండి.
              </div>
            )}
          </div>
        </div>

        {/* Zoom Slider */}
        <div className="flex items-center gap-2.5 px-1">
          <button
            type="button"
            onClick={() => handleZoomChange(zoom - 0.2)}
            aria-label="జూమ్ తగ్గించు"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbe4d4] bg-[#f4fbf6] text-[#1b7a45] cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => handleZoomChange(Number(e.target.value))}
            aria-label="జూమ్ స్థాయి"
            className="w-full accent-[#1b7a45] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => handleZoomChange(zoom + 0.2)}
            aria-label="జూమ్ పెంచు"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cbe4d4] bg-[#f4fbf6] text-[#1b7a45] cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>

        {/* Rotate & Reset Controls */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleRotate}
            disabled={!ready}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbe4d4] bg-[#f6fbf7] px-3.5 py-2 text-xs font-extrabold text-[#17302b] hover:bg-[#e6f4ea] disabled:opacity-50 cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>తిప్పు 90°</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={!ready}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbe4d4] bg-white px-3.5 py-2 text-xs font-extrabold text-[#4a6658] hover:bg-[#f6fbf7] disabled:opacity-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>రీసెట్</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border-2 border-[#cbe4d4] bg-white py-2.5 text-sm font-extrabold text-[#3c5949] hover:bg-[#f6fbf7] cursor-pointer"
          >
            రద్దు
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!ready || error}
            className="flex-1 rounded-xl bg-[#1b7a45] py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] disabled:opacity-50 cursor-pointer"
          >
            సేవ్ చేయి
          </button>
        </div>
      </div>
    </div>
  );
};
