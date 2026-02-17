import { useMemo } from 'react';
import type { PlacedStimulus, AvatarConfig } from '../types';
import Stimulus from './Stimulus';

// ============================================================
// StimulusGrid - Renders a positioned grid of stimuli
// ============================================================

interface StimulusGridProps {
  stimuli: PlacedStimulus[];
  gridSize: { rows: number; cols: number };
  onStimulusClick: (stimulusId: string) => void;
  selectedId?: string | null;
  correctId?: string | null;
  incorrectId?: string | null;
  highlightedIds?: string[];
  referenceStimulus?: PlacedStimulus | null;
  disabled?: boolean;
  avatarConfig?: AvatarConfig;
}

// ============================================================
// Avatar SVG - Gender-neutral person silhouette
// ============================================================

function AvatarFigure({
  facing,
  gesture,
  swapAnimation,
}: {
  facing: AvatarConfig['facing'];
  gesture?: AvatarConfig['gesture'];
  swapAnimation?: boolean;
}) {
  // Determine rotation based on facing direction
  // Default orientation: facing downward (toward bottom of screen)
  const rotation = useMemo(() => {
    switch (facing) {
      case 'toward-taker':
        return 0; // face down (default SVG orientation)
      case 'same-as-taker':
        return 180; // face up
      case 'away-from-taker':
        return 180; // face up (away from person at bottom)
      default:
        return 0;
    }
  }, [facing]);

  // Gesture arm extension coordinates
  const gestureArm = useMemo(() => {
    if (!gesture || gesture === 'none') return null;

    // Arm starts from shoulder area (center-ish of torso)
    // These are in the SVG's local coordinate space BEFORE rotation
    switch (gesture) {
      case 'point-left':
        return { x1: 20, y1: 40, x2: 2, y2: 35 };
      case 'point-right':
        return { x1: 40, y1: 40, x2: 58, y2: 35 };
      case 'point-up':
        return { x1: 30, y1: 38, x2: 30, y2: 15 };
      case 'point-down':
        return { x1: 30, y1: 42, x2: 30, y2: 62 };
      default:
        return null;
    }
  }, [gesture]);

  return (
    <div
      className={`flex items-center justify-center ${
        swapAnimation ? 'animate-avatar-swap' : ''
      }`}
    >
      <svg
        viewBox="0 0 60 70"
        width="56"
        height="66"
        className="drop-shadow-sm"
        style={{ transform: `rotate(${rotation}deg)` }}
        aria-hidden="true"
      >
        {/* Head */}
        <circle cx="30" cy="16" r="10" fill="#94A3B8" />
        {/* Body */}
        <ellipse cx="30" cy="40" rx="12" ry="14" fill="#94A3B8" />
        {/* Left arm (default resting) */}
        <line
          x1="18"
          y1="34"
          x2="10"
          y2="50"
          stroke="#94A3B8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Right arm (default resting) */}
        <line
          x1="42"
          y1="34"
          x2="50"
          y2="50"
          stroke="#94A3B8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Gesture arm override */}
        {gestureArm && (
          <line
            x1={gestureArm.x1}
            y1={gestureArm.y1}
            x2={gestureArm.x2}
            y2={gestureArm.y2}
            stroke="#64748B"
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}
        {/* Gesture hand dot */}
        {gestureArm && (
          <circle cx={gestureArm.x2} cy={gestureArm.y2} r="4" fill="#64748B" />
        )}
        {/* Left leg */}
        <line
          x1="24"
          y1="52"
          x2="20"
          y2="68"
          stroke="#94A3B8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Right leg */}
        <line
          x1="36"
          y1="52"
          x2="40"
          y2="68"
          stroke="#94A3B8"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// ============================================================
// Reference Stimulus Banner (shown above grid)
// ============================================================

function ReferenceBanner({
  stimulus,
  onStimulusClick,
}: {
  stimulus: PlacedStimulus;
  onStimulusClick: (id: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-3 mb-4">
      {/* Reference stimulus centered above */}
      <div className="p-3 rounded-xl bg-white/80 border-2 border-dashed border-[var(--color-accent)] shadow-sm">
        <Stimulus
          stimulus={stimulus}
          onClick={() => onStimulusClick(stimulus.id)}
          disabled
        />
      </div>

      {/* Downward arrow icon (non-verbal "match this") */}
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-70"
        aria-hidden="true"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <polyline points="19 12 12 19 5 12" />
      </svg>

      {/* Divider line */}
      <div className="w-full max-w-xs h-px bg-[var(--color-border)]" />
    </div>
  );
}

// ============================================================
// Main StimulusGrid Component
// ============================================================

function StimulusGrid({
  stimuli,
  gridSize,
  onStimulusClick,
  selectedId,
  correctId,
  incorrectId,
  highlightedIds,
  referenceStimulus,
  disabled = false,
  avatarConfig,
}: StimulusGridProps) {
  const { rows, cols } = gridSize;

  // Build a lookup map: "row-col" -> PlacedStimulus
  const positionMap = useMemo(() => {
    const map = new Map<string, PlacedStimulus>();
    for (const s of stimuli) {
      map.set(`${s.position.row}-${s.position.col}`, s);
    }
    return map;
  }, [stimuli]);

  // Determine stimulus state for visual feedback
  const getStimulusState = (id: string) => {
    if (correctId === id) return 'correct' as const;
    if (incorrectId === id) return 'incorrect' as const;
    if (selectedId === id) return 'selected' as const;
    if (highlightedIds?.includes(id)) return 'highlighted' as const;
    return 'idle' as const;
  };

  // Build grid cells
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = `${r}-${c}`;
      const placed = positionMap.get(key);

      cells.push(
        <div
          key={key}
          className="flex items-center justify-center min-h-[72px] min-w-[72px] md:min-h-[88px] md:min-w-[88px]"
          style={{
            gridRow: r + 1,
            gridColumn: c + 1,
          }}
        >
          {placed && (() => {
            const state = getStimulusState(placed.id);
            return (
              <Stimulus
                stimulus={placed}
                onClick={() => onStimulusClick(placed.id)}
                isSelected={state === 'selected'}
                isCorrect={state === 'correct'}
                isIncorrect={state === 'incorrect'}
                isHighlighted={state === 'highlighted'}
                disabled={disabled}
              />
            );
          })()}
        </div>,
      );
    }
  }

  // Avatar positioning classes
  const avatarPositionClasses = useMemo(() => {
    if (!avatarConfig) return '';
    switch (avatarConfig.position) {
      case 'top':
        return 'flex-col';
      case 'bottom':
        return 'flex-col-reverse';
      case 'left':
        return 'flex-row';
      case 'right':
        return 'flex-row-reverse';
      default:
        return 'flex-col';
    }
  }, [avatarConfig]);

  const gridElement = (
    <div
      className="grid place-items-center"
      style={{
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: '16px',
      }}
      role="grid"
      aria-label="Stimulus grid"
    >
      {cells}
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full px-4 py-6">
      {/* Reference stimulus above grid */}
      {referenceStimulus && (
        <ReferenceBanner
          stimulus={referenceStimulus}
          onStimulusClick={onStimulusClick}
        />
      )}

      {/* Grid + optional avatar wrapper */}
      {avatarConfig ? (
        <div
          className={`flex items-center justify-center gap-6 ${avatarPositionClasses}`}
        >
          <AvatarFigure
            facing={avatarConfig.facing}
            gesture={avatarConfig.gesture}
            swapAnimation={avatarConfig.swapAnimation}
          />
          {gridElement}
        </div>
      ) : (
        gridElement
      )}
    </div>
  );
}

export default StimulusGrid;
