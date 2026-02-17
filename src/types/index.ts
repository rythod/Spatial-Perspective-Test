// ============================================================
// Relational Frame Assessment - Core Type Definitions
// ============================================================

/** Stimulus shape dimension */
export type Shape = 'circle' | 'square';

/** Stimulus color dimension (colorblind-accessible) */
export type StimulusColor = 'pink' | 'yellow' | 'blue';

/** Stimulus size dimension */
export type StimulusSize = 'small' | 'large';

/** A single stimulus defined by its visual properties */
export interface Stimulus {
  id: string;
  shape: Shape;
  color: StimulusColor;
  size: StimulusSize;
  label?: string; // For internal reference only, never shown
}

/** Position in the stimulus grid */
export interface GridPosition {
  row: number; // 0-indexed from top
  col: number; // 0-indexed from left
}

/** A stimulus placed at a specific position */
export interface PlacedStimulus extends Stimulus {
  position: GridPosition;
}

/** The 10 relational frame types */
export type FrameType =
  | 'coordination'
  | 'distinction'
  | 'comparison'
  | 'opposition'
  | 'hierarchy'
  | 'spatial'
  | 'temporal'
  | 'conditional'
  | 'causal'
  | 'deictic';

/** Difficulty levels for items within a frame */
export type Difficulty = 'easy' | 'medium' | 'hard';

/** How the item is presented to the test taker */
export type PresentationMode =
  | 'select-one'       // Tap one stimulus from the grid
  | 'select-area'      // Tap a region/side of the grid
  | 'sequence'         // Tap stimuli in order
  | 'drag-drop'        // Drag stimulus to a target
  | 'interactive';     // Tap to cause effects, then answer

/** Demo step for non-verbal instruction */
export interface DemoStep {
  /** What to show: highlight stimuli, animate, show arrow, etc. */
  type: 'highlight' | 'animate-swap' | 'arrow' | 'flash-sequence' | 'show-rule' | 'interactive-demo' | 'show-nesting' | 'fade-in';
  /** IDs of stimuli involved */
  stimulusIds?: string[];
  /** Duration of this step in ms */
  duration: number;
  /** For arrows: direction or target */
  direction?: 'left' | 'right' | 'up' | 'down';
  /** For sequences: ordered stimulus IDs */
  sequence?: string[];
  /** For rules: visual rule representation */
  rule?: {
    condition: Stimulus;
    result: Stimulus;
  };
  /** Descriptive text (for accessibility fallback only) */
  accessibilityText?: string;
}

/** A single assessment item */
export interface AssessmentItem {
  id: string;
  frameType: FrameType;
  difficulty: Difficulty;
  isScreenItem: boolean; // true = the gateway item; false = metric item

  /** Stimuli shown in the grid for this item */
  stimuli: PlacedStimulus[];

  /** Grid dimensions for this item */
  gridSize: { rows: number; cols: number };

  /** How the test taker responds */
  presentationMode: PresentationMode;

  /** Non-verbal demonstration steps (shown before first item of each frame) */
  demoSteps?: DemoStep[];

  /** The correct answer — stimulus ID(s) or position(s) */
  correctAnswer: string | string[];

  /** Maximum time allowed in ms (null = unlimited) */
  timeLimit: number | null;

  /** For temporal items: sequence to display before the question */
  displaySequence?: { stimulusId: string; duration: number }[];

  /** For causal/conditional: rules that govern stimulus behavior */
  rules?: ItemRule[];

  /** For deictic: avatar configuration */
  avatarConfig?: AvatarConfig;
}

/** Rule for conditional/causal items */
export interface ItemRule {
  trigger: string;   // Stimulus ID that is tapped
  effect: string;    // Stimulus ID that changes
  change: 'size' | 'color' | 'shape' | 'disappear' | 'appear';
  newValue?: string; // The new value after the change
}

/** Avatar configuration for deictic items */
export interface AvatarConfig {
  position: 'top' | 'bottom' | 'left' | 'right';
  facing: 'toward-taker' | 'away-from-taker' | 'same-as-taker';
  gesture?: 'point-left' | 'point-right' | 'point-up' | 'point-down' | 'none';
  /** For perspective swap animations */
  swapAnimation?: boolean;
}

/** Complete frame section of the assessment */
export interface FrameSection {
  frameType: FrameType;
  displayName: string;
  description: string;  // Clinical description of what this frame tests
  screenItem: AssessmentItem;
  metricItems: AssessmentItem[]; // Ordered easy → hard
}

// ============================================================
// Scoring Types
// ============================================================

/** Result for a single item */
export interface ItemResult {
  itemId: string;
  frameType: FrameType;
  isScreenItem: boolean;
  selectedAnswer: string | string[];
  correctAnswer: string | string[];
  isCorrect: boolean;
  responseTimeMs: number;
  timestamp: number;
}

/** Aggregate result for one frame */
export interface FrameResult {
  frameType: FrameType;
  screenPassed: boolean;
  /** null if screen was passed (metric not administered) */
  metricScore: number | null;
  /** Total possible metric score */
  metricTotal: number;
  /** Qualitative rating */
  rating: 'intact' | 'adequate' | 'mild-deficit' | 'moderate-deficit' | 'severe-deficit';
  /** All item results for this frame */
  itemResults: ItemResult[];
  /** Average response time for this frame */
  avgResponseTimeMs: number;
}

/** Overall assessment result */
export interface AssessmentResult {
  /** Unique assessment session ID */
  sessionId: string;
  /** When the assessment started */
  startTime: number;
  /** When the assessment ended */
  endTime: number;
  /** Total duration in ms */
  totalDurationMs: number;
  /** Results per frame */
  frameResults: Map<FrameType, FrameResult>;
  /** Composite score: number of frames rated 'intact' or 'adequate' out of 10 */
  compositeScore: number;
  /** Frames with identified deficits */
  deficitFrames: FrameType[];
  /** Clinical notes / interpretation hints */
  interpretationNotes: string[];
}

// ============================================================
// Assessment State
// ============================================================

export type AssessmentPhase =
  | 'welcome'
  | 'demo'
  | 'screen-item'
  | 'metric-items'
  | 'frame-complete'
  | 'results';

export interface AssessmentState {
  phase: AssessmentPhase;
  currentFrameIndex: number;
  currentItemIndex: number; // Within current frame's metric items
  showingDemo: boolean;
  results: ItemResult[];
  startTime: number | null;
}
