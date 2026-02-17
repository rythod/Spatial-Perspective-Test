import { useCallback, useMemo } from 'react';
import type { PlacedStimulus, StimulusColor } from '../types';

interface StimulusProps {
  stimulus: PlacedStimulus;
  onClick?: (id: string) => void;
  isSelected?: boolean;
  isCorrect?: boolean;
  isIncorrect?: boolean;
  isHighlighted?: boolean;
  isReference?: boolean;
  disabled?: boolean;
  size?: 'normal' | 'small' | 'large';
}

/** Colorblind-accessible palette */
const COLOR_MAP: Record<StimulusColor, string> = {
  pink: '#E8A0BF',
  yellow: '#F7DC6F',
  blue: '#85C1E9',
};

/** Compute pixel size from stimulus size and optional override */
function computePixelSize(
  stimulusSize: 'small' | 'large',
  overrideSize?: 'normal' | 'small' | 'large',
): number {
  if (overrideSize === 'small') return 36;
  if (overrideSize === 'large') return 96;
  // 'normal' or undefined: use stimulus's own size
  return stimulusSize === 'small' ? 48 : 80;
}

/** Readable color name for accessibility */
const COLOR_LABEL: Record<StimulusColor, string> = {
  pink: 'pink',
  yellow: 'yellow',
  blue: 'blue',
};

function Stimulus({
  stimulus,
  onClick,
  isSelected = false,
  isCorrect = false,
  isIncorrect = false,
  isHighlighted = false,
  isReference = false,
  disabled = false,
  size,
}: StimulusProps) {
  const pixelSize = computePixelSize(stimulus.size, size);
  const fill = COLOR_MAP[stimulus.color];

  const handleClick = useCallback(() => {
    if (!disabled && onClick) {
      onClick(stimulus.id);
    }
  }, [disabled, onClick, stimulus.id]);

  const isClickable = !disabled && !!onClick;

  const ariaLabel = useMemo(() => {
    const sizeLabel = stimulus.size === 'small' ? 'small' : 'large';
    const colorLabel = COLOR_LABEL[stimulus.color];
    const shapeLabel = stimulus.shape;
    const parts = [sizeLabel, colorLabel, shapeLabel];
    if (isReference) parts.push('(reference stimulus)');
    if (isSelected) parts.push('(selected)');
    return parts.join(' ');
  }, [stimulus.size, stimulus.color, stimulus.shape, isReference, isSelected]);

  // Container size: add padding around the SVG shape
  const containerSize = isReference ? pixelSize + 32 : pixelSize + 16;
  // Minimum 44px tap target
  const tapTargetSize = Math.max(containerSize, 44);

  // Build ring/border classes
  const ringClasses = [
    'rounded-xl',
    'transition-all duration-150 ease-in-out',
    'flex items-center justify-center',
    'relative',
  ];

  if (isCorrect) {
    ringClasses.push('ring-4 ring-green-400 animate-pulse');
  } else if (isIncorrect) {
    ringClasses.push('ring-4 ring-red-400 animate-shake');
  } else if (isSelected) {
    ringClasses.push('ring-4 ring-blue-500');
  } else if (isHighlighted) {
    ringClasses.push('animate-pulse-glow');
  }

  if (isClickable) {
    ringClasses.push(
      'cursor-pointer',
      'hover:scale-110 hover:shadow-lg',
      'active:scale-95',
    );
  }

  if (disabled) {
    ringClasses.push('opacity-50 cursor-not-allowed');
  }

  // SVG shape rendering
  const svgPadding = 4;
  const svgSize = pixelSize;
  const shapeSize = pixelSize - svgPadding * 2;

  const renderShape = () => {
    if (stimulus.shape === 'circle') {
      const radius = shapeSize / 2;
      return (
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill={fill}
        />
      );
    }
    // square
    return (
      <rect
        x={svgPadding}
        y={svgPadding}
        width={shapeSize}
        height={shapeSize}
        rx={4}
        ry={4}
        fill={fill}
      />
    );
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={ringClasses.join(' ')}
        style={{
          width: tapTargetSize,
          height: tapTargetSize,
          boxShadow: isHighlighted
            ? `0 0 16px 4px ${fill}80`
            : '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.06)',
          backgroundColor: '#ffffff',
        }}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleClick();
          }
        }}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
        aria-label={ariaLabel}
        aria-pressed={isClickable ? isSelected : undefined}
        aria-disabled={disabled || undefined}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox={`0 0 ${svgSize} ${svgSize}`}
          aria-hidden="true"
        >
          {renderShape()}
        </svg>
      </div>

      {/* Reference indicator: downward arrow */}
      {isReference && (
        <div
          className="flex flex-col items-center text-gray-400"
          aria-hidden="true"
        >
          <svg
            width={20}
            height={20}
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 4v10m0 0l-4-4m4 4l4-4"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

export default Stimulus;
