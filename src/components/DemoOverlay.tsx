import { useState, useEffect } from 'react';
import type { DemoStep } from '../types';

interface DemoOverlayProps {
  frameName: string;
  frameDescription: string;
  demoSteps?: DemoStep[];
  onComplete: () => void;
}

/** Frame icon mapping */
const FRAME_ICONS: Record<string, string> = {
  coordination: '=',
  distinction: '\u2260',
  comparison: '>',
  opposition: '\u2194',
  hierarchy: '\u2283',
  spatial: '\u2197',
  temporal: '\u23F1',
  conditional: '\u2192',
  causal: '\u26A1',
  deictic: '\uD83D\uDC41',
};

export default function DemoOverlay({
  frameName,
  frameDescription: _frameDescription,
  demoSteps: _demoSteps,
  onComplete,
}: DemoOverlayProps) {
  const [showReady, setShowReady] = useState(false);
  const [progress, setProgress] = useState(0);

  const PAUSE_DURATION = 2000;

  useEffect(() => {
    // Animate the progress bar over the pause duration
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(elapsed / PAUSE_DURATION, 1);
      setProgress(pct);
      if (pct >= 1) {
        clearInterval(interval);
        setShowReady(true);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  // Derive the icon from the frameName by normalizing it to a FrameType key
  const normalizedKey = frameName.toLowerCase().replace(/\s+/g, '-');
  const icon = FRAME_ICONS[normalizedKey] ?? '?';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/95 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-10 px-8 py-12 max-w-md w-full">
        {/* Frame icon */}
        <div className="flex items-center justify-center w-32 h-32 rounded-full bg-white shadow-lg border border-gray-200">
          <span className="text-6xl leading-none select-none" aria-hidden="true">
            {icon}
          </span>
        </div>

        {/* Frame name */}
        <h2 className="text-2xl font-semibold text-gray-800 tracking-wide text-center capitalize">
          {frameName}
        </h2>

        {/* Progress bar */}
        <div className="w-full max-w-xs">
          <div className="h-1.5 w-full rounded-full bg-gray-300 overflow-hidden">
            <div
              className="h-full rounded-full bg-gray-600 transition-none"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        {/* Ready button (non-verbal: checkmark in a circle) */}
        {showReady && (
          <button
            onClick={onComplete}
            className="mt-4 flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500 text-white shadow-md hover:bg-emerald-600 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-emerald-300"
            aria-label="Ready"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
