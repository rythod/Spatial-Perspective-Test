// ============================================================
// Relational Frame Assessment - All 10 Frame Section Definitions
// 60 items total: 10 screen items + 50 metric items
// ============================================================

import type {
  FrameSection,
  AssessmentItem,
  PlacedStimulus,
  StimulusColor,
  Shape,
  StimulusSize,
  DemoStep,
  Difficulty,
  PresentationMode,
  FrameType,
  ItemRule,
  AvatarConfig,
} from '../types';

// ============================================================
// Helper Functions
// ============================================================

function makeStimulus(
  id: string,
  shape: Shape,
  color: StimulusColor,
  size: StimulusSize,
  row: number,
  col: number
): PlacedStimulus {
  return {
    id,
    shape,
    color,
    size,
    position: { row, col },
  };
}

function makeItem(params: {
  id: string;
  frameType: FrameType;
  difficulty: Difficulty;
  isScreenItem: boolean;
  stimuli: PlacedStimulus[];
  gridSize?: { rows: number; cols: number };
  presentationMode?: PresentationMode;
  demoSteps?: DemoStep[];
  correctAnswer: string | string[];
  timeLimit?: number | null;
  displaySequence?: { stimulusId: string; duration: number }[];
  rules?: ItemRule[];
  avatarConfig?: AvatarConfig;
}): AssessmentItem {
  return {
    id: params.id,
    frameType: params.frameType,
    difficulty: params.difficulty,
    isScreenItem: params.isScreenItem,
    stimuli: params.stimuli,
    gridSize: params.gridSize ?? { rows: 2, cols: 3 },
    presentationMode: params.presentationMode ?? 'select-one',
    demoSteps: params.demoSteps,
    correctAnswer: params.correctAnswer,
    timeLimit: params.timeLimit ?? null,
    displaySequence: params.displaySequence,
    rules: params.rules,
    avatarConfig: params.avatarConfig,
  };
}

// ============================================================
// 1. COORDINATION (sameness / equivalence)
// ============================================================

const coordinationSection: FrameSection = {
  frameType: 'coordination',
  displayName: 'Coordination',
  description:
    'Assesses the ability to identify equivalence and sameness across multiple stimulus dimensions (shape, color, size).',
  screenItem: makeItem({
    id: 'coord-screen',
    frameType: 'coordination',
    difficulty: 'medium',
    isScreenItem: true,
    stimuli: [
      // Compound stimulus shown as reference (large pink circle)
      makeStimulus('coord-s-ref', 'circle', 'pink', 'large', 0, 1),
      // Grid stimuli
      makeStimulus('coord-s1', 'circle', 'pink', 'large', 1, 0),  // exact match (correct)
      makeStimulus('coord-s2', 'circle', 'pink', 'small', 1, 1),  // same shape+color, diff size
      makeStimulus('coord-s3', 'circle', 'blue', 'large', 1, 2),  // same shape+size, diff color
      makeStimulus('coord-s4', 'square', 'pink', 'large', 2, 0),  // same color+size, diff shape
      makeStimulus('coord-s5', 'square', 'yellow', 'small', 2, 1), // no match
      makeStimulus('coord-s6', 'circle', 'yellow', 'small', 2, 2), // shape only
    ],
    gridSize: { rows: 3, cols: 3 },
    correctAnswer: 'coord-s1',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'highlight',
        stimulusIds: ['coord-s-ref'],
        duration: 1500,
        accessibilityText: 'Look at this stimulus carefully.',
      },
      {
        type: 'highlight',
        stimulusIds: ['coord-s1'],
        duration: 1500,
        accessibilityText: 'Find the one that matches on all dimensions.',
      },
      {
        type: 'fade-in',
        stimulusIds: ['coord-s1', 'coord-s2', 'coord-s3', 'coord-s4', 'coord-s5', 'coord-s6'],
        duration: 1000,
        accessibilityText: 'All stimuli appear. Select the exact match.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: match on 1 dimension (shape only), obvious differences elsewhere
    makeItem({
      id: 'coord-m1',
      frameType: 'coordination',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('coord-m1-ref', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('coord-m1-s1', 'circle', 'pink', 'small', 1, 0),  // correct: same shape
        makeStimulus('coord-m1-s2', 'square', 'yellow', 'large', 1, 1),
        makeStimulus('coord-m1-s3', 'square', 'pink', 'small', 1, 2),
        makeStimulus('coord-m1-s4', 'square', 'blue', 'large', 2, 0),
        makeStimulus('coord-m1-s5', 'square', 'yellow', 'small', 2, 1),
        makeStimulus('coord-m1-s6', 'square', 'pink', 'large', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'coord-m1-s1',
      timeLimit: 15000,
    }),
    // M2 - Easy: match on 2 dimensions (shape + color)
    makeItem({
      id: 'coord-m2',
      frameType: 'coordination',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('coord-m2-ref', 'square', 'yellow', 'large', 0, 1),
        makeStimulus('coord-m2-s1', 'square', 'yellow', 'small', 1, 0),  // correct: shape+color
        makeStimulus('coord-m2-s2', 'circle', 'yellow', 'large', 1, 1),  // color+size only
        makeStimulus('coord-m2-s3', 'square', 'blue', 'small', 1, 2),
        makeStimulus('coord-m2-s4', 'circle', 'pink', 'large', 2, 0),
        makeStimulus('coord-m2-s5', 'circle', 'blue', 'small', 2, 1),
        makeStimulus('coord-m2-s6', 'square', 'pink', 'large', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'coord-m2-s1',
      timeLimit: 15000,
    }),
    // M3 - Medium: match on all 3 dimensions (exact match)
    makeItem({
      id: 'coord-m3',
      frameType: 'coordination',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('coord-m3-ref', 'circle', 'yellow', 'small', 0, 1),
        makeStimulus('coord-m3-s1', 'circle', 'yellow', 'large', 1, 0),  // 2 match
        makeStimulus('coord-m3-s2', 'circle', 'pink', 'small', 1, 1),    // 2 match
        makeStimulus('coord-m3-s3', 'circle', 'yellow', 'small', 1, 2),  // correct: all 3
        makeStimulus('coord-m3-s4', 'square', 'yellow', 'small', 2, 0),  // 2 match
        makeStimulus('coord-m3-s5', 'circle', 'blue', 'large', 2, 1),
        makeStimulus('coord-m3-s6', 'square', 'pink', 'large', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'coord-m3-s3',
      timeLimit: 10000,
    }),
    // M4 - Hard: all 3 match with strong distractors (multiple 2-of-3 matches)
    makeItem({
      id: 'coord-m4',
      frameType: 'coordination',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('coord-m4-ref', 'square', 'blue', 'large', 0, 1),
        makeStimulus('coord-m4-s1', 'square', 'blue', 'small', 1, 0),    // 2 match (shape+color)
        makeStimulus('coord-m4-s2', 'square', 'pink', 'large', 1, 1),    // 2 match (shape+size)
        makeStimulus('coord-m4-s3', 'circle', 'blue', 'large', 1, 2),    // 2 match (color+size)
        makeStimulus('coord-m4-s4', 'square', 'blue', 'large', 2, 0),    // correct: all 3
        makeStimulus('coord-m4-s5', 'square', 'yellow', 'large', 2, 1),  // 2 match (shape+size)
        makeStimulus('coord-m4-s6', 'circle', 'blue', 'small', 2, 2),    // 1 match
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'coord-m4-s4',
      timeLimit: 8000,
    }),
    // M5 - Hard: under time pressure (shorter time limit)
    makeItem({
      id: 'coord-m5',
      frameType: 'coordination',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('coord-m5-ref', 'circle', 'pink', 'small', 0, 1),
        makeStimulus('coord-m5-s1', 'circle', 'pink', 'large', 1, 0),    // 2 match
        makeStimulus('coord-m5-s2', 'circle', 'yellow', 'small', 1, 1),  // 2 match
        makeStimulus('coord-m5-s3', 'square', 'pink', 'small', 1, 2),    // 2 match
        makeStimulus('coord-m5-s4', 'circle', 'blue', 'small', 2, 0),    // 2 match
        makeStimulus('coord-m5-s5', 'circle', 'pink', 'small', 2, 1),    // correct: all 3
        makeStimulus('coord-m5-s6', 'square', 'blue', 'large', 2, 2),    // 0 match
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'coord-m5-s5',
      timeLimit: 6000,
    }),
  ],
};

// ============================================================
// 2. DISTINCTION (difference / not-X)
// ============================================================

const distinctionSection: FrameSection = {
  frameType: 'distinction',
  displayName: 'Distinction',
  description:
    'Assesses the ability to identify differences and distinguish stimuli that do not belong to a group.',
  screenItem: makeItem({
    id: 'dist-screen',
    frameType: 'distinction',
    difficulty: 'medium',
    isScreenItem: true,
    stimuli: [
      makeStimulus('dist-s1', 'circle', 'pink', 'large', 0, 0),
      makeStimulus('dist-s2', 'circle', 'blue', 'large', 0, 1),
      makeStimulus('dist-s3', 'circle', 'pink', 'small', 0, 2),
      makeStimulus('dist-s4', 'square', 'pink', 'large', 1, 0),  // odd one out: square (correct)
      makeStimulus('dist-s5', 'circle', 'yellow', 'large', 1, 1),
      makeStimulus('dist-s6', 'circle', 'blue', 'small', 1, 2),
    ],
    correctAnswer: 'dist-s4',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'highlight',
        stimulusIds: ['dist-s1', 'dist-s2', 'dist-s3', 'dist-s5', 'dist-s6'],
        duration: 1500,
        accessibilityText: 'Notice these stimuli are all the same shape.',
      },
      {
        type: 'highlight',
        stimulusIds: ['dist-s4'],
        duration: 2000,
        accessibilityText: 'This one is different. Tap the one that does not belong.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: obvious outlier (different shape AND color AND size)
    makeItem({
      id: 'dist-m1',
      frameType: 'distinction',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('dist-m1-s1', 'circle', 'blue', 'large', 0, 0),
        makeStimulus('dist-m1-s2', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('dist-m1-s3', 'circle', 'blue', 'large', 0, 2),
        makeStimulus('dist-m1-s4', 'circle', 'blue', 'large', 1, 0),
        makeStimulus('dist-m1-s5', 'square', 'pink', 'small', 1, 1),  // obvious outlier
        makeStimulus('dist-m1-s6', 'circle', 'blue', 'large', 1, 2),
      ],
      correctAnswer: 'dist-m1-s5',
      timeLimit: 15000,
    }),
    // M2 - Easy: single dimension difference (size only)
    makeItem({
      id: 'dist-m2',
      frameType: 'distinction',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('dist-m2-s1', 'square', 'yellow', 'large', 0, 0),
        makeStimulus('dist-m2-s2', 'square', 'yellow', 'large', 0, 1),
        makeStimulus('dist-m2-s3', 'square', 'yellow', 'large', 0, 2),
        makeStimulus('dist-m2-s4', 'square', 'yellow', 'large', 1, 0),
        makeStimulus('dist-m2-s5', 'square', 'yellow', 'large', 1, 1),
        makeStimulus('dist-m2-s6', 'square', 'yellow', 'small', 1, 2),  // only size differs
      ],
      correctAnswer: 'dist-m2-s6',
      timeLimit: 15000,
    }),
    // M3 - Medium: subtle single-dimension difference (color only, similar hue context)
    makeItem({
      id: 'dist-m3',
      frameType: 'distinction',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('dist-m3-s1', 'circle', 'pink', 'small', 0, 0),
        makeStimulus('dist-m3-s2', 'circle', 'pink', 'small', 0, 1),
        makeStimulus('dist-m3-s3', 'circle', 'pink', 'small', 0, 2),
        makeStimulus('dist-m3-s4', 'circle', 'yellow', 'small', 1, 0),  // only color differs
        makeStimulus('dist-m3-s5', 'circle', 'pink', 'small', 1, 1),
        makeStimulus('dist-m3-s6', 'circle', 'pink', 'small', 1, 2),
      ],
      correctAnswer: 'dist-m3-s4',
      timeLimit: 10000,
    }),
    // M4 - Hard: odd-one-out among near-identical (one differs on shape only, all same color/size)
    makeItem({
      id: 'dist-m4',
      frameType: 'distinction',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('dist-m4-s1', 'square', 'blue', 'large', 0, 0),
        makeStimulus('dist-m4-s2', 'square', 'blue', 'large', 0, 1),
        makeStimulus('dist-m4-s3', 'circle', 'blue', 'large', 0, 2),  // shape differs
        makeStimulus('dist-m4-s4', 'square', 'blue', 'large', 1, 0),
        makeStimulus('dist-m4-s5', 'square', 'blue', 'large', 1, 1),
        makeStimulus('dist-m4-s6', 'square', 'blue', 'large', 1, 2),
      ],
      correctAnswer: 'dist-m4-s3',
      timeLimit: 8000,
    }),
    // M5 - Hard: two possible outliers, must pick the one that differs on MORE dimensions
    makeItem({
      id: 'dist-m5',
      frameType: 'distinction',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('dist-m5-s1', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('dist-m5-s2', 'circle', 'pink', 'large', 0, 1),
        makeStimulus('dist-m5-s3', 'circle', 'pink', 'small', 0, 2),    // 1 dim diff (distractor)
        makeStimulus('dist-m5-s4', 'circle', 'pink', 'large', 1, 0),
        makeStimulus('dist-m5-s5', 'square', 'blue', 'small', 1, 1),    // 3 dim diff (correct)
        makeStimulus('dist-m5-s6', 'circle', 'pink', 'large', 1, 2),
      ],
      correctAnswer: 'dist-m5-s5',
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 3. COMPARISON (more / less)
// ============================================================

const comparisonSection: FrameSection = {
  frameType: 'comparison',
  displayName: 'Comparison',
  description:
    'Assesses the ability to evaluate relative quantity, resisting interference from conflicting stimulus dimensions like size.',
  screenItem: makeItem({
    id: 'comp-screen',
    frameType: 'comparison',
    difficulty: 'medium',
    isScreenItem: true,
    // Left group: 3 large pink circles; Right group: 4 small blue squares
    // Stroop-like: large items = fewer, small items = more
    stimuli: [
      // Left group (3 large pink circles)
      makeStimulus('comp-s-l1', 'circle', 'pink', 'large', 0, 0),
      makeStimulus('comp-s-l2', 'circle', 'pink', 'large', 1, 0),
      makeStimulus('comp-s-l3', 'circle', 'pink', 'large', 2, 0),
      // Right group (4 small blue squares)
      makeStimulus('comp-s-r1', 'square', 'blue', 'small', 0, 2),
      makeStimulus('comp-s-r2', 'square', 'blue', 'small', 1, 2),
      makeStimulus('comp-s-r3', 'square', 'blue', 'small', 2, 2),
      makeStimulus('comp-s-r4', 'square', 'blue', 'small', 3, 2),
    ],
    gridSize: { rows: 4, cols: 3 },
    presentationMode: 'select-area',
    correctAnswer: 'comp-s-r1', // Right group has MORE items
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'highlight',
        stimulusIds: ['comp-s-l1', 'comp-s-l2', 'comp-s-l3'],
        duration: 1500,
        accessibilityText: 'This group has some items.',
      },
      {
        type: 'highlight',
        stimulusIds: ['comp-s-r1', 'comp-s-r2', 'comp-s-r3', 'comp-s-r4'],
        duration: 1500,
        accessibilityText: 'This group has more items. Tap the group with MORE.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: obvious quantity difference (2 vs 5), no size conflict
    makeItem({
      id: 'comp-m1',
      frameType: 'comparison',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('comp-m1-l1', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('comp-m1-l2', 'circle', 'pink', 'large', 1, 0),
        makeStimulus('comp-m1-r1', 'square', 'blue', 'large', 0, 2),
        makeStimulus('comp-m1-r2', 'square', 'blue', 'large', 1, 2),
        makeStimulus('comp-m1-r3', 'square', 'blue', 'large', 2, 2),
        makeStimulus('comp-m1-r4', 'square', 'blue', 'large', 3, 2),
        makeStimulus('comp-m1-r5', 'square', 'blue', 'large', 4, 2),
      ],
      gridSize: { rows: 5, cols: 3 },
      presentationMode: 'select-area',
      correctAnswer: 'comp-m1-r1', // Right group: 5 items
      timeLimit: 15000,
    }),
    // M2 - Easy: small quantity difference (3 vs 4), same size
    makeItem({
      id: 'comp-m2',
      frameType: 'comparison',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('comp-m2-l1', 'circle', 'yellow', 'small', 0, 0),
        makeStimulus('comp-m2-l2', 'circle', 'yellow', 'small', 1, 0),
        makeStimulus('comp-m2-l3', 'circle', 'yellow', 'small', 2, 0),
        makeStimulus('comp-m2-r1', 'square', 'pink', 'small', 0, 2),
        makeStimulus('comp-m2-r2', 'square', 'pink', 'small', 1, 2),
        makeStimulus('comp-m2-r3', 'square', 'pink', 'small', 2, 2),
        makeStimulus('comp-m2-r4', 'square', 'pink', 'small', 3, 2),
      ],
      gridSize: { rows: 4, cols: 3 },
      presentationMode: 'select-area',
      correctAnswer: 'comp-m2-r1',
      timeLimit: 15000,
    }),
    // M3 - Medium: size-quantity conflict (2 large vs 3 small - tap the small group)
    makeItem({
      id: 'comp-m3',
      frameType: 'comparison',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('comp-m3-l1', 'square', 'blue', 'large', 0, 0),
        makeStimulus('comp-m3-l2', 'square', 'blue', 'large', 1, 0),
        makeStimulus('comp-m3-r1', 'circle', 'yellow', 'small', 0, 2),
        makeStimulus('comp-m3-r2', 'circle', 'yellow', 'small', 1, 2),
        makeStimulus('comp-m3-r3', 'circle', 'yellow', 'small', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      presentationMode: 'select-area',
      correctAnswer: 'comp-m3-r1', // 3 small > 2 large
      timeLimit: 10000,
    }),
    // M4 - Hard: size-quantity conflict (4 large vs 5 small, close count)
    makeItem({
      id: 'comp-m4',
      frameType: 'comparison',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('comp-m4-l1', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('comp-m4-l2', 'circle', 'pink', 'large', 1, 0),
        makeStimulus('comp-m4-l3', 'circle', 'pink', 'large', 2, 0),
        makeStimulus('comp-m4-l4', 'circle', 'pink', 'large', 3, 0),
        makeStimulus('comp-m4-r1', 'square', 'blue', 'small', 0, 2),
        makeStimulus('comp-m4-r2', 'square', 'blue', 'small', 1, 2),
        makeStimulus('comp-m4-r3', 'square', 'blue', 'small', 2, 2),
        makeStimulus('comp-m4-r4', 'square', 'blue', 'small', 3, 2),
        makeStimulus('comp-m4-r5', 'square', 'blue', 'small', 4, 2),
      ],
      gridSize: { rows: 5, cols: 3 },
      presentationMode: 'select-area',
      correctAnswer: 'comp-m4-r1', // 5 small > 4 large
      timeLimit: 8000,
    }),
    // M5 - Hard: nested quantity comparison (which sub-group within the larger group has more?)
    makeItem({
      id: 'comp-m5',
      frameType: 'comparison',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        // Left sub-group: 2 pink circles
        makeStimulus('comp-m5-l1', 'circle', 'pink', 'small', 0, 0),
        makeStimulus('comp-m5-l2', 'circle', 'pink', 'small', 1, 0),
        // Center sub-group: 3 blue squares
        makeStimulus('comp-m5-c1', 'square', 'blue', 'small', 0, 1),
        makeStimulus('comp-m5-c2', 'square', 'blue', 'small', 1, 1),
        makeStimulus('comp-m5-c3', 'square', 'blue', 'small', 2, 1),
        // Right sub-group: 4 yellow circles
        makeStimulus('comp-m5-r1', 'circle', 'yellow', 'small', 0, 2),
        makeStimulus('comp-m5-r2', 'circle', 'yellow', 'small', 1, 2),
        makeStimulus('comp-m5-r3', 'circle', 'yellow', 'small', 2, 2),
        makeStimulus('comp-m5-r4', 'circle', 'yellow', 'small', 3, 2),
      ],
      gridSize: { rows: 4, cols: 3 },
      presentationMode: 'select-area',
      correctAnswer: 'comp-m5-r1', // Right group has most (4)
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 4. OPPOSITION (reversal / opposite)
// ============================================================

const oppositionSection: FrameSection = {
  frameType: 'opposition',
  displayName: 'Opposition',
  description:
    'Assesses the ability to derive and apply transformation rules, reversing or inverting stimulus properties.',
  screenItem: makeItem({
    id: 'oppo-screen',
    frameType: 'opposition',
    difficulty: 'medium',
    isScreenItem: true,
    // Rule: circle->square, pink->blue. Input: pink circle -> correct: blue square
    stimuli: [
      // Input stimulus (what to transform)
      makeStimulus('oppo-s-input', 'circle', 'pink', 'large', 0, 1),
      // Answer choices
      makeStimulus('oppo-s1', 'square', 'blue', 'large', 1, 0),   // correct: both transforms applied
      makeStimulus('oppo-s2', 'circle', 'blue', 'large', 1, 1),   // only color transform
      makeStimulus('oppo-s3', 'square', 'pink', 'large', 1, 2),   // only shape transform
      makeStimulus('oppo-s4', 'circle', 'pink', 'small', 2, 0),   // only size changed (wrong)
      makeStimulus('oppo-s5', 'square', 'yellow', 'large', 2, 1), // shape + wrong color
      makeStimulus('oppo-s6', 'circle', 'yellow', 'small', 2, 2), // all wrong
    ],
    gridSize: { rows: 3, cols: 3 },
    correctAnswer: 'oppo-s1',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'show-rule',
        duration: 2000,
        rule: {
          condition: { id: 'demo-c1', shape: 'circle', color: 'pink', size: 'large' },
          result: { id: 'demo-r1', shape: 'square', color: 'blue', size: 'large' },
        },
        accessibilityText: 'Rule: circles become squares, pink becomes blue.',
      },
      {
        type: 'animate-swap',
        stimulusIds: ['oppo-s-input'],
        duration: 1500,
        accessibilityText: 'Apply the rule to transform this stimulus.',
      },
      {
        type: 'highlight',
        stimulusIds: ['oppo-s1'],
        duration: 1500,
        accessibilityText: 'The correct answer applies both transformations.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: single transform (shape only: circle->square)
    makeItem({
      id: 'oppo-m1',
      frameType: 'opposition',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('oppo-m1-input', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('oppo-m1-s1', 'square', 'blue', 'large', 1, 0),  // correct
        makeStimulus('oppo-m1-s2', 'circle', 'pink', 'large', 1, 1),
        makeStimulus('oppo-m1-s3', 'circle', 'blue', 'small', 1, 2),
        makeStimulus('oppo-m1-s4', 'square', 'pink', 'small', 2, 0),
        makeStimulus('oppo-m1-s5', 'circle', 'yellow', 'large', 2, 1),
        makeStimulus('oppo-m1-s6', 'square', 'yellow', 'small', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'oppo-m1-s1',
      timeLimit: 15000,
    }),
    // M2 - Easy: single transform (color only: pink->blue)
    makeItem({
      id: 'oppo-m2',
      frameType: 'opposition',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('oppo-m2-input', 'square', 'pink', 'small', 0, 1),
        makeStimulus('oppo-m2-s1', 'circle', 'pink', 'small', 1, 0),
        makeStimulus('oppo-m2-s2', 'square', 'blue', 'small', 1, 1),  // correct
        makeStimulus('oppo-m2-s3', 'square', 'pink', 'large', 1, 2),
        makeStimulus('oppo-m2-s4', 'circle', 'blue', 'large', 2, 0),
        makeStimulus('oppo-m2-s5', 'square', 'yellow', 'small', 2, 1),
        makeStimulus('oppo-m2-s6', 'circle', 'yellow', 'large', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'oppo-m2-s2',
      timeLimit: 15000,
    }),
    // M3 - Medium: double transform (shape + color)
    makeItem({
      id: 'oppo-m3',
      frameType: 'opposition',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('oppo-m3-input', 'circle', 'yellow', 'large', 0, 1),
        // Rule: circle->square, yellow->blue
        makeStimulus('oppo-m3-s1', 'square', 'blue', 'large', 1, 0),   // correct
        makeStimulus('oppo-m3-s2', 'square', 'yellow', 'large', 1, 1), // shape only
        makeStimulus('oppo-m3-s3', 'circle', 'blue', 'large', 1, 2),   // color only
        makeStimulus('oppo-m3-s4', 'square', 'pink', 'large', 2, 0),   // shape + wrong color
        makeStimulus('oppo-m3-s5', 'circle', 'pink', 'small', 2, 1),
        makeStimulus('oppo-m3-s6', 'square', 'blue', 'small', 2, 2),   // correct dims but wrong size
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'oppo-m3-s1',
      timeLimit: 10000,
    }),
    // M4 - Hard: double transform + size (shape + color + size)
    makeItem({
      id: 'oppo-m4',
      frameType: 'opposition',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('oppo-m4-input', 'square', 'blue', 'small', 0, 1),
        // Rule: square->circle, blue->pink, small->large
        makeStimulus('oppo-m4-s1', 'circle', 'pink', 'large', 1, 0),  // correct: all 3
        makeStimulus('oppo-m4-s2', 'circle', 'pink', 'small', 1, 1),  // 2 of 3
        makeStimulus('oppo-m4-s3', 'circle', 'blue', 'large', 1, 2),  // 2 of 3
        makeStimulus('oppo-m4-s4', 'square', 'pink', 'large', 2, 0),  // 2 of 3
        makeStimulus('oppo-m4-s5', 'square', 'blue', 'large', 2, 1),  // 1 of 3
        makeStimulus('oppo-m4-s6', 'circle', 'yellow', 'large', 2, 2),// 2 of 3
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'oppo-m4-s1',
      timeLimit: 8000,
    }),
    // M5 - Hard: triple transform under time pressure
    makeItem({
      id: 'oppo-m5',
      frameType: 'opposition',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('oppo-m5-input', 'circle', 'pink', 'large', 0, 1),
        // Rule: circle->square, pink->yellow, large->small (all three reversed)
        makeStimulus('oppo-m5-s1', 'square', 'yellow', 'small', 1, 0),  // correct
        makeStimulus('oppo-m5-s2', 'square', 'yellow', 'large', 1, 1),  // 2 of 3
        makeStimulus('oppo-m5-s3', 'square', 'pink', 'small', 1, 2),    // 2 of 3
        makeStimulus('oppo-m5-s4', 'circle', 'yellow', 'small', 2, 0),  // 2 of 3
        makeStimulus('oppo-m5-s5', 'square', 'blue', 'small', 2, 1),    // 2 of 3
        makeStimulus('oppo-m5-s6', 'circle', 'pink', 'small', 2, 2),    // 1 of 3
      ],
      gridSize: { rows: 3, cols: 3 },
      correctAnswer: 'oppo-m5-s1',
      timeLimit: 6000,
    }),
  ],
};

// ============================================================
// 5. HIERARCHY (containment / category)
// ============================================================

const hierarchySection: FrameSection = {
  frameType: 'hierarchy',
  displayName: 'Hierarchy',
  description:
    'Assesses the ability to understand containment relationships, nesting, and categorical grouping.',
  screenItem: makeItem({
    id: 'hier-screen',
    frameType: 'hierarchy',
    difficulty: 'medium',
    isScreenItem: true,
    // Large square containing a small circle (nested), plus 3 distractors
    stimuli: [
      makeStimulus('hier-s-outer', 'square', 'blue', 'large', 0, 0),   // container (correct)
      makeStimulus('hier-s-inner', 'circle', 'pink', 'small', 0, 0),   // contained (same position = nested)
      makeStimulus('hier-s1', 'circle', 'yellow', 'large', 0, 2),      // distractor
      makeStimulus('hier-s2', 'square', 'pink', 'small', 1, 1),        // distractor
      makeStimulus('hier-s3', 'circle', 'blue', 'small', 1, 2),        // distractor
    ],
    gridSize: { rows: 2, cols: 3 },
    correctAnswer: 'hier-s-outer',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'show-nesting',
        stimulusIds: ['hier-s-outer', 'hier-s-inner'],
        duration: 2000,
        accessibilityText: 'One shape contains another shape inside it.',
      },
      {
        type: 'highlight',
        stimulusIds: ['hier-s-outer'],
        duration: 1500,
        accessibilityText: 'Tap the one that CONTAINS the other.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: simple containment (large circle contains small square, obvious)
    makeItem({
      id: 'hier-m1',
      frameType: 'hierarchy',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('hier-m1-outer', 'circle', 'pink', 'large', 0, 0),   // container (correct)
        makeStimulus('hier-m1-inner', 'square', 'blue', 'small', 0, 0),   // contained
        makeStimulus('hier-m1-s1', 'square', 'yellow', 'small', 0, 2),
        makeStimulus('hier-m1-s2', 'circle', 'blue', 'small', 1, 1),
      ],
      gridSize: { rows: 2, cols: 3 },
      correctAnswer: 'hier-m1-outer',
      timeLimit: 15000,
    }),
    // M2 - Easy: containment with more distractors
    makeItem({
      id: 'hier-m2',
      frameType: 'hierarchy',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('hier-m2-outer', 'square', 'yellow', 'large', 0, 1),
        makeStimulus('hier-m2-inner', 'circle', 'blue', 'small', 0, 1),
        makeStimulus('hier-m2-s1', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('hier-m2-s2', 'square', 'blue', 'small', 1, 0),
        makeStimulus('hier-m2-s3', 'circle', 'yellow', 'large', 1, 1),
        makeStimulus('hier-m2-s4', 'square', 'pink', 'small', 1, 2),
      ],
      gridSize: { rows: 2, cols: 3 },
      correctAnswer: 'hier-m2-outer',
      timeLimit: 15000,
    }),
    // M3 - Medium: 3-level nesting (which is outermost?)
    makeItem({
      id: 'hier-m3',
      frameType: 'hierarchy',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('hier-m3-l1', 'square', 'blue', 'large', 0, 1),    // outermost (correct)
        makeStimulus('hier-m3-l2', 'circle', 'pink', 'large', 0, 1),    // middle layer (same pos = nested)
        makeStimulus('hier-m3-l3', 'square', 'yellow', 'small', 0, 1),  // innermost
        makeStimulus('hier-m3-s1', 'circle', 'blue', 'large', 1, 0),
        makeStimulus('hier-m3-s2', 'square', 'pink', 'small', 1, 2),
      ],
      gridSize: { rows: 2, cols: 3 },
      correctAnswer: 'hier-m3-l1',
      timeLimit: 10000,
    }),
    // M4 - Hard: categorical grouping (which group contains more items of same shape?)
    makeItem({
      id: 'hier-m4',
      frameType: 'hierarchy',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        // Category A: circles (3 total)
        makeStimulus('hier-m4-a1', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('hier-m4-a2', 'circle', 'blue', 'small', 0, 1),
        makeStimulus('hier-m4-a3', 'circle', 'yellow', 'large', 1, 0),
        // Category B: squares (2 total)
        makeStimulus('hier-m4-b1', 'square', 'blue', 'large', 0, 2),
        makeStimulus('hier-m4-b2', 'square', 'pink', 'small', 1, 2),
        // Tap any circle (the larger category)
        makeStimulus('hier-m4-b3', 'square', 'yellow', 'small', 1, 1),
      ],
      gridSize: { rows: 2, cols: 3 },
      correctAnswer: 'hier-m4-a1', // Circles are the larger category
      timeLimit: 8000,
    }),
    // M5 - Hard: nested containment with category inference
    makeItem({
      id: 'hier-m5',
      frameType: 'hierarchy',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        // Two nested pairs: which outer contains more inners?
        makeStimulus('hier-m5-oA', 'square', 'blue', 'large', 0, 0),    // outer A
        makeStimulus('hier-m5-iA1', 'circle', 'pink', 'small', 0, 0),   // inner A1
        makeStimulus('hier-m5-iA2', 'circle', 'yellow', 'small', 0, 0), // inner A2
        makeStimulus('hier-m5-oB', 'square', 'pink', 'large', 0, 2),    // outer B
        makeStimulus('hier-m5-iB1', 'circle', 'blue', 'small', 0, 2),   // inner B1
        makeStimulus('hier-m5-d1', 'square', 'yellow', 'small', 1, 1),  // distractor
      ],
      gridSize: { rows: 2, cols: 3 },
      correctAnswer: 'hier-m5-oA', // Contains more items inside
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 6. SPATIAL (left / right / above / below)
// ============================================================

const spatialSection: FrameSection = {
  frameType: 'spatial',
  displayName: 'Spatial',
  description:
    'Assesses the ability to derive spatial relationships between stimuli, including multi-step relational chains.',
  screenItem: makeItem({
    id: 'spat-screen',
    frameType: 'spatial',
    difficulty: 'medium',
    isScreenItem: true,
    stimuli: [
      makeStimulus('spat-s1', 'circle', 'pink', 'large', 0, 0),
      makeStimulus('spat-s2', 'square', 'blue', 'large', 0, 1),    // highlighted, arrow points right
      makeStimulus('spat-s3', 'circle', 'yellow', 'small', 0, 2),  // correct: to the right of s2
      makeStimulus('spat-s4', 'square', 'yellow', 'large', 1, 0),
      makeStimulus('spat-s5', 'circle', 'blue', 'small', 1, 1),
      makeStimulus('spat-s6', 'square', 'pink', 'small', 1, 2),
    ],
    correctAnswer: 'spat-s3',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'highlight',
        stimulusIds: ['spat-s2'],
        duration: 1500,
        accessibilityText: 'Look at this highlighted stimulus.',
      },
      {
        type: 'arrow',
        stimulusIds: ['spat-s2'],
        direction: 'right',
        duration: 2000,
        accessibilityText: 'An arrow points to the right. Tap the stimulus to the right.',
      },
      {
        type: 'highlight',
        stimulusIds: ['spat-s3'],
        duration: 1500,
        accessibilityText: 'This is the stimulus to the right of the highlighted one.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: simple left/right
    makeItem({
      id: 'spat-m1',
      frameType: 'spatial',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('spat-m1-s1', 'square', 'blue', 'large', 0, 0),   // highlighted
        makeStimulus('spat-m1-s2', 'circle', 'pink', 'large', 0, 1),   // correct: right of s1
        makeStimulus('spat-m1-s3', 'square', 'yellow', 'small', 0, 2),
        makeStimulus('spat-m1-s4', 'circle', 'blue', 'small', 1, 0),
        makeStimulus('spat-m1-s5', 'square', 'pink', 'large', 1, 1),
        makeStimulus('spat-m1-s6', 'circle', 'yellow', 'large', 1, 2),
      ],
      correctAnswer: 'spat-m1-s2',
      timeLimit: 15000,
    }),
    // M2 - Easy: above/below
    makeItem({
      id: 'spat-m2',
      frameType: 'spatial',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('spat-m2-s1', 'circle', 'yellow', 'small', 0, 0),
        makeStimulus('spat-m2-s2', 'square', 'pink', 'large', 0, 1),    // highlighted
        makeStimulus('spat-m2-s3', 'circle', 'blue', 'large', 0, 2),
        makeStimulus('spat-m2-s4', 'square', 'blue', 'small', 1, 0),
        makeStimulus('spat-m2-s5', 'circle', 'pink', 'small', 1, 1),    // correct: below s2
        makeStimulus('spat-m2-s6', 'square', 'yellow', 'large', 1, 2),
      ],
      correctAnswer: 'spat-m2-s5',
      timeLimit: 15000,
    }),
    // M3 - Medium: two-step relation (right of the one above X)
    makeItem({
      id: 'spat-m3',
      frameType: 'spatial',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('spat-m3-s1', 'square', 'pink', 'large', 0, 0),
        makeStimulus('spat-m3-s2', 'circle', 'blue', 'small', 0, 1),    // above s5
        makeStimulus('spat-m3-s3', 'square', 'yellow', 'large', 0, 2),  // correct: right of s2 (which is above s5)
        makeStimulus('spat-m3-s4', 'circle', 'pink', 'small', 1, 0),
        makeStimulus('spat-m3-s5', 'square', 'blue', 'large', 1, 1),    // reference: "above this one"
        makeStimulus('spat-m3-s6', 'circle', 'yellow', 'large', 1, 2),
      ],
      correctAnswer: 'spat-m3-s3',
      timeLimit: 10000,
    }),
    // M4 - Hard: relative to reference point (left of what is below the rightmost)
    makeItem({
      id: 'spat-m4',
      frameType: 'spatial',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('spat-m4-s1', 'circle', 'blue', 'large', 0, 0),
        makeStimulus('spat-m4-s2', 'square', 'pink', 'small', 0, 1),
        makeStimulus('spat-m4-s3', 'circle', 'yellow', 'large', 0, 2),  // rightmost in row 0
        makeStimulus('spat-m4-s4', 'square', 'yellow', 'small', 1, 0),
        makeStimulus('spat-m4-s5', 'circle', 'pink', 'large', 1, 1),    // correct: left of s6 (below s3)
        makeStimulus('spat-m4-s6', 'square', 'blue', 'large', 1, 2),    // below s3
      ],
      correctAnswer: 'spat-m4-s5',
      timeLimit: 8000,
    }),
    // M5 - Hard: complex chain (below the one to the left of the one above the bottom-right)
    makeItem({
      id: 'spat-m5',
      frameType: 'spatial',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('spat-m5-s1', 'square', 'yellow', 'small', 0, 0),
        makeStimulus('spat-m5-s2', 'circle', 'pink', 'large', 0, 1),    // above s5; left of s3
        makeStimulus('spat-m5-s3', 'square', 'blue', 'large', 0, 2),    // above s6 (bottom-right)
        makeStimulus('spat-m5-s4', 'circle', 'blue', 'small', 1, 0),
        makeStimulus('spat-m5-s5', 'square', 'pink', 'small', 1, 1),    // correct: below s2
        makeStimulus('spat-m5-s6', 'circle', 'yellow', 'large', 1, 2),  // bottom-right reference
      ],
      // Chain: bottom-right = s6 -> above s6 = s3 -> left of s3 = s2 -> below s2 = s5
      correctAnswer: 'spat-m5-s5',
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 7. TEMPORAL (before / after / sequence)
// ============================================================

const temporalSection: FrameSection = {
  frameType: 'temporal',
  displayName: 'Temporal',
  description:
    'Assesses the ability to track sequential order and derive temporal relationships (before, after, position in sequence).',
  screenItem: makeItem({
    id: 'temp-screen',
    frameType: 'temporal',
    difficulty: 'medium',
    isScreenItem: true,
    presentationMode: 'sequence',
    stimuli: [
      makeStimulus('temp-s1', 'circle', 'pink', 'large', 0, 0),
      makeStimulus('temp-s2', 'square', 'blue', 'small', 0, 1),
      makeStimulus('temp-s3', 'circle', 'yellow', 'large', 0, 2),  // highlighted after sequence
      makeStimulus('temp-s4', 'square', 'pink', 'small', 1, 0),
    ],
    gridSize: { rows: 2, cols: 3 },
    // Sequence: s1, s2, s3, s4. s3 is highlighted. What came BEFORE s3? -> s2
    displaySequence: [
      { stimulusId: 'temp-s1', duration: 1000 },
      { stimulusId: 'temp-s2', duration: 1000 },
      { stimulusId: 'temp-s3', duration: 1000 },
      { stimulusId: 'temp-s4', duration: 1000 },
    ],
    correctAnswer: 'temp-s2',
    timeLimit: 20000,
    demoSteps: [
      {
        type: 'flash-sequence',
        sequence: ['temp-s1', 'temp-s2', 'temp-s3', 'temp-s4'],
        duration: 4000,
        accessibilityText: 'Watch the order the stimuli flash.',
      },
      {
        type: 'highlight',
        stimulusIds: ['temp-s3'],
        duration: 1500,
        accessibilityText: 'This one is highlighted. Tap what came BEFORE it.',
      },
      {
        type: 'highlight',
        stimulusIds: ['temp-s2'],
        duration: 1500,
        accessibilityText: 'The correct answer is the one that appeared just before.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: 3-item sequence, what came last?
    makeItem({
      id: 'temp-m1',
      frameType: 'temporal',
      difficulty: 'easy',
      isScreenItem: false,
      presentationMode: 'sequence',
      stimuli: [
        makeStimulus('temp-m1-s1', 'square', 'blue', 'large', 0, 0),
        makeStimulus('temp-m1-s2', 'circle', 'pink', 'small', 0, 1),
        makeStimulus('temp-m1-s3', 'square', 'yellow', 'large', 0, 2),
      ],
      gridSize: { rows: 1, cols: 3 },
      displaySequence: [
        { stimulusId: 'temp-m1-s1', duration: 1000 },
        { stimulusId: 'temp-m1-s2', duration: 1000 },
        { stimulusId: 'temp-m1-s3', duration: 1000 },
      ],
      correctAnswer: 'temp-m1-s3', // last in sequence
      timeLimit: 20000,
    }),
    // M2 - Easy: 4-item sequence, what came first?
    makeItem({
      id: 'temp-m2',
      frameType: 'temporal',
      difficulty: 'easy',
      isScreenItem: false,
      presentationMode: 'sequence',
      stimuli: [
        makeStimulus('temp-m2-s1', 'circle', 'yellow', 'large', 0, 0),
        makeStimulus('temp-m2-s2', 'square', 'pink', 'small', 0, 1),
        makeStimulus('temp-m2-s3', 'circle', 'blue', 'large', 0, 2),
        makeStimulus('temp-m2-s4', 'square', 'yellow', 'small', 1, 0),
      ],
      gridSize: { rows: 2, cols: 3 },
      displaySequence: [
        { stimulusId: 'temp-m2-s1', duration: 1000 },
        { stimulusId: 'temp-m2-s2', duration: 1000 },
        { stimulusId: 'temp-m2-s3', duration: 1000 },
        { stimulusId: 'temp-m2-s4', duration: 1000 },
      ],
      correctAnswer: 'temp-m2-s1', // first in sequence
      timeLimit: 20000,
    }),
    // M3 - Medium: 4-item sequence, what came before X?
    makeItem({
      id: 'temp-m3',
      frameType: 'temporal',
      difficulty: 'medium',
      isScreenItem: false,
      presentationMode: 'sequence',
      stimuli: [
        makeStimulus('temp-m3-s1', 'square', 'pink', 'large', 0, 0),
        makeStimulus('temp-m3-s2', 'circle', 'blue', 'small', 0, 1),
        makeStimulus('temp-m3-s3', 'square', 'yellow', 'large', 0, 2),  // highlighted
        makeStimulus('temp-m3-s4', 'circle', 'pink', 'small', 1, 0),
      ],
      gridSize: { rows: 2, cols: 3 },
      displaySequence: [
        { stimulusId: 'temp-m3-s1', duration: 1000 },
        { stimulusId: 'temp-m3-s2', duration: 1000 },
        { stimulusId: 'temp-m3-s3', duration: 1000 },
        { stimulusId: 'temp-m3-s4', duration: 1000 },
      ],
      correctAnswer: 'temp-m3-s2', // before s3
      timeLimit: 20000,
    }),
    // M4 - Hard: 5-item sequence, what came 2 before X?
    makeItem({
      id: 'temp-m4',
      frameType: 'temporal',
      difficulty: 'hard',
      isScreenItem: false,
      presentationMode: 'sequence',
      stimuli: [
        makeStimulus('temp-m4-s1', 'circle', 'blue', 'large', 0, 0),
        makeStimulus('temp-m4-s2', 'square', 'yellow', 'small', 0, 1),
        makeStimulus('temp-m4-s3', 'circle', 'pink', 'large', 0, 2),
        makeStimulus('temp-m4-s4', 'square', 'blue', 'small', 1, 0),    // highlighted
        makeStimulus('temp-m4-s5', 'circle', 'yellow', 'large', 1, 1),
      ],
      gridSize: { rows: 2, cols: 3 },
      displaySequence: [
        { stimulusId: 'temp-m4-s1', duration: 1000 },
        { stimulusId: 'temp-m4-s2', duration: 1000 },
        { stimulusId: 'temp-m4-s3', duration: 1000 },
        { stimulusId: 'temp-m4-s4', duration: 1000 },
        { stimulusId: 'temp-m4-s5', duration: 1000 },
      ],
      // 2 before s4 (position 4) = s2 (position 2)
      correctAnswer: 'temp-m4-s2',
      timeLimit: 20000,
    }),
    // M5 - Hard: 5-item sequence, tap them in reverse order
    makeItem({
      id: 'temp-m5',
      frameType: 'temporal',
      difficulty: 'hard',
      isScreenItem: false,
      presentationMode: 'sequence',
      stimuli: [
        makeStimulus('temp-m5-s1', 'square', 'pink', 'small', 0, 0),
        makeStimulus('temp-m5-s2', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('temp-m5-s3', 'square', 'yellow', 'small', 0, 2),
        makeStimulus('temp-m5-s4', 'circle', 'pink', 'large', 1, 0),
        makeStimulus('temp-m5-s5', 'square', 'blue', 'small', 1, 1),
      ],
      gridSize: { rows: 2, cols: 3 },
      displaySequence: [
        { stimulusId: 'temp-m5-s1', duration: 1000 },
        { stimulusId: 'temp-m5-s2', duration: 1000 },
        { stimulusId: 'temp-m5-s3', duration: 1000 },
        { stimulusId: 'temp-m5-s4', duration: 1000 },
        { stimulusId: 'temp-m5-s5', duration: 1000 },
      ],
      // Reverse order
      correctAnswer: ['temp-m5-s5', 'temp-m5-s4', 'temp-m5-s3', 'temp-m5-s2', 'temp-m5-s1'],
      timeLimit: 20000,
    }),
  ],
};

// ============================================================
// 8. CONDITIONAL (if-then rule following)
// ============================================================

const conditionalSection: FrameSection = {
  frameType: 'conditional',
  displayName: 'Conditional',
  description:
    'Assesses the ability to learn and apply if-then rules, including compound conditions and rule-switching.',
  screenItem: makeItem({
    id: 'cond-screen',
    frameType: 'conditional',
    difficulty: 'medium',
    isScreenItem: true,
    // Rule: dark background -> circles correct; light background -> squares correct
    // Current: dark background -> tap a circle
    stimuli: [
      makeStimulus('cond-s1', 'circle', 'pink', 'large', 0, 0),   // correct (circle, dark bg rule)
      makeStimulus('cond-s2', 'square', 'blue', 'large', 0, 1),
      makeStimulus('cond-s3', 'circle', 'yellow', 'small', 0, 2), // also correct
      makeStimulus('cond-s4', 'square', 'pink', 'small', 1, 0),
      makeStimulus('cond-s5', 'circle', 'blue', 'large', 1, 1),   // also correct
      makeStimulus('cond-s6', 'square', 'yellow', 'small', 1, 2),
    ],
    correctAnswer: 'cond-s1', // Any circle is correct; s1 is the primary correct answer
    timeLimit: 12000,
    rules: [
      { trigger: 'dark-background', effect: 'cond-s1', change: 'shape', newValue: 'circle' },
      { trigger: 'light-background', effect: 'cond-s2', change: 'shape', newValue: 'square' },
    ],
    demoSteps: [
      {
        type: 'show-rule',
        duration: 2500,
        rule: {
          condition: { id: 'demo-dark', shape: 'circle', color: 'blue', size: 'large' },
          result: { id: 'demo-circle', shape: 'circle', color: 'pink', size: 'large' },
        },
        accessibilityText: 'Rule: when background is dark, tap circles.',
      },
      {
        type: 'show-rule',
        duration: 2500,
        rule: {
          condition: { id: 'demo-light', shape: 'square', color: 'yellow', size: 'large' },
          result: { id: 'demo-square', shape: 'square', color: 'blue', size: 'large' },
        },
        accessibilityText: 'Rule: when background is light, tap squares.',
      },
      {
        type: 'highlight',
        stimulusIds: ['cond-s1', 'cond-s3', 'cond-s5'],
        duration: 1500,
        accessibilityText: 'Background is dark, so tap a circle.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: single rule (if pink, tap it)
    makeItem({
      id: 'cond-m1',
      frameType: 'conditional',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('cond-m1-s1', 'circle', 'pink', 'large', 0, 0),   // correct: pink
        makeStimulus('cond-m1-s2', 'square', 'blue', 'large', 0, 1),
        makeStimulus('cond-m1-s3', 'circle', 'yellow', 'small', 0, 2),
        makeStimulus('cond-m1-s4', 'square', 'blue', 'small', 1, 0),
        makeStimulus('cond-m1-s5', 'circle', 'blue', 'large', 1, 1),
        makeStimulus('cond-m1-s6', 'square', 'yellow', 'large', 1, 2),
      ],
      rules: [
        { trigger: 'rule-active', effect: 'cond-m1-s1', change: 'color', newValue: 'pink' },
      ],
      correctAnswer: 'cond-m1-s1',
      timeLimit: 15000,
    }),
    // M2 - Easy: two rules (if circle -> tap large; if square -> tap small)
    makeItem({
      id: 'cond-m2',
      frameType: 'conditional',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        // Presented stimulus is a circle, so rule = tap large
        makeStimulus('cond-m2-s1', 'circle', 'blue', 'large', 0, 0),   // correct: circle AND large
        makeStimulus('cond-m2-s2', 'circle', 'pink', 'small', 0, 1),
        makeStimulus('cond-m2-s3', 'square', 'yellow', 'large', 0, 2),
        makeStimulus('cond-m2-s4', 'square', 'blue', 'small', 1, 0),
        makeStimulus('cond-m2-s5', 'circle', 'yellow', 'small', 1, 1),
        makeStimulus('cond-m2-s6', 'square', 'pink', 'large', 1, 2),
      ],
      rules: [
        { trigger: 'circle-present', effect: 'cond-m2-s1', change: 'size', newValue: 'large' },
        { trigger: 'square-present', effect: 'cond-m2-s4', change: 'size', newValue: 'small' },
      ],
      correctAnswer: 'cond-m2-s1',
      timeLimit: 15000,
    }),
    // M3 - Medium: compound rule (if circle AND pink -> tap large blue square)
    makeItem({
      id: 'cond-m3',
      frameType: 'conditional',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('cond-m3-ref', 'circle', 'pink', 'large', 0, 1),   // reference: circle AND pink
        makeStimulus('cond-m3-s1', 'square', 'blue', 'large', 1, 0),    // correct
        makeStimulus('cond-m3-s2', 'square', 'blue', 'small', 1, 1),
        makeStimulus('cond-m3-s3', 'circle', 'blue', 'large', 1, 2),
        makeStimulus('cond-m3-s4', 'square', 'pink', 'large', 2, 0),
        makeStimulus('cond-m3-s5', 'circle', 'yellow', 'small', 2, 1),
        makeStimulus('cond-m3-s6', 'square', 'yellow', 'large', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      rules: [
        { trigger: 'circle-pink', effect: 'cond-m3-s1', change: 'shape', newValue: 'square' },
      ],
      correctAnswer: 'cond-m3-s1',
      timeLimit: 10000,
    }),
    // M4 - Hard: rule with exception (if circle -> tap blue, UNLESS circle is small -> tap pink)
    makeItem({
      id: 'cond-m4',
      frameType: 'conditional',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('cond-m4-ref', 'circle', 'yellow', 'small', 0, 1),  // small circle -> exception
        makeStimulus('cond-m4-s1', 'square', 'blue', 'large', 1, 0),     // normal rule answer
        makeStimulus('cond-m4-s2', 'square', 'pink', 'large', 1, 1),     // correct: exception
        makeStimulus('cond-m4-s3', 'circle', 'blue', 'small', 1, 2),
        makeStimulus('cond-m4-s4', 'square', 'yellow', 'large', 2, 0),
        makeStimulus('cond-m4-s5', 'circle', 'pink', 'small', 2, 1),
        makeStimulus('cond-m4-s6', 'square', 'blue', 'small', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      rules: [
        { trigger: 'circle', effect: 'cond-m4-s1', change: 'color', newValue: 'blue' },
        { trigger: 'circle-small', effect: 'cond-m4-s2', change: 'color', newValue: 'pink' },
      ],
      correctAnswer: 'cond-m4-s2',
      timeLimit: 8000,
    }),
    // M5 - Hard: rule switching (first rule active, then switches mid-item)
    makeItem({
      id: 'cond-m5',
      frameType: 'conditional',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('cond-m5-ref', 'square', 'blue', 'large', 0, 1),   // reference: square
        // After rule switch: square -> tap yellow circle
        makeStimulus('cond-m5-s1', 'circle', 'yellow', 'small', 1, 0),  // correct after switch
        makeStimulus('cond-m5-s2', 'square', 'pink', 'large', 1, 1),    // old rule answer
        makeStimulus('cond-m5-s3', 'circle', 'blue', 'small', 1, 2),
        makeStimulus('cond-m5-s4', 'square', 'yellow', 'large', 2, 0),
        makeStimulus('cond-m5-s5', 'circle', 'pink', 'large', 2, 1),
        makeStimulus('cond-m5-s6', 'square', 'blue', 'small', 2, 2),
      ],
      gridSize: { rows: 3, cols: 3 },
      rules: [
        { trigger: 'square-rule-a', effect: 'cond-m5-s2', change: 'color', newValue: 'pink' },
        { trigger: 'square-rule-b', effect: 'cond-m5-s1', change: 'color', newValue: 'yellow' },
      ],
      correctAnswer: 'cond-m5-s1',
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 9. CAUSAL (cause-effect chains)
// ============================================================

const causalSection: FrameSection = {
  frameType: 'causal',
  displayName: 'Causal',
  description:
    'Assesses the ability to track cause-effect relationships across multiple steps, including branching and inhibitory causation.',
  screenItem: makeItem({
    id: 'caus-screen',
    frameType: 'causal',
    difficulty: 'medium',
    isScreenItem: true,
    presentationMode: 'interactive',
    // Tapping A makes B change color. Tapping B makes C change size.
    // Question: If you tap A, what happens to C?
    stimuli: [
      makeStimulus('caus-s-a', 'circle', 'pink', 'large', 0, 0),   // A: cause
      makeStimulus('caus-s-b', 'square', 'blue', 'large', 0, 1),   // B: intermediate
      makeStimulus('caus-s-c', 'circle', 'yellow', 'small', 0, 2), // C: end (will become large)
      // Answer choices for C's end state
      makeStimulus('caus-s-ans1', 'circle', 'yellow', 'large', 1, 0),  // correct: C becomes large
      makeStimulus('caus-s-ans2', 'circle', 'yellow', 'small', 1, 1),  // C unchanged (wrong)
      makeStimulus('caus-s-ans3', 'circle', 'blue', 'small', 1, 2),    // C color change (wrong)
    ],
    gridSize: { rows: 2, cols: 3 },
    rules: [
      { trigger: 'caus-s-a', effect: 'caus-s-b', change: 'color', newValue: 'pink' },
      { trigger: 'caus-s-b', effect: 'caus-s-c', change: 'size', newValue: 'large' },
    ],
    correctAnswer: 'caus-s-ans1',
    timeLimit: 12000,
    demoSteps: [
      {
        type: 'interactive-demo',
        stimulusIds: ['caus-s-a', 'caus-s-b'],
        duration: 2000,
        accessibilityText: 'Tapping A causes B to change color.',
      },
      {
        type: 'interactive-demo',
        stimulusIds: ['caus-s-b', 'caus-s-c'],
        duration: 2000,
        accessibilityText: 'Tapping B causes C to change size.',
      },
      {
        type: 'highlight',
        stimulusIds: ['caus-s-a'],
        duration: 1500,
        accessibilityText: 'If you tap A, what will happen to C? Select the predicted end state.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: direct cause (tap A -> B changes color, select B's new state)
    makeItem({
      id: 'caus-m1',
      frameType: 'causal',
      difficulty: 'easy',
      isScreenItem: false,
      presentationMode: 'interactive',
      stimuli: [
        makeStimulus('caus-m1-a', 'square', 'blue', 'large', 0, 0),
        makeStimulus('caus-m1-b', 'circle', 'pink', 'small', 0, 2),
        makeStimulus('caus-m1-ans1', 'circle', 'blue', 'small', 1, 0),  // correct: B becomes blue
        makeStimulus('caus-m1-ans2', 'circle', 'pink', 'large', 1, 1),  // wrong
        makeStimulus('caus-m1-ans3', 'square', 'pink', 'small', 1, 2),  // wrong
      ],
      gridSize: { rows: 2, cols: 3 },
      rules: [
        { trigger: 'caus-m1-a', effect: 'caus-m1-b', change: 'color', newValue: 'blue' },
      ],
      correctAnswer: 'caus-m1-ans1',
      timeLimit: 15000,
    }),
    // M2 - Easy: direct with multiple effects (tap A -> B changes color AND C changes size)
    makeItem({
      id: 'caus-m2',
      frameType: 'causal',
      difficulty: 'easy',
      isScreenItem: false,
      presentationMode: 'interactive',
      stimuli: [
        makeStimulus('caus-m2-a', 'circle', 'yellow', 'large', 0, 0),
        makeStimulus('caus-m2-b', 'square', 'pink', 'small', 0, 1),
        makeStimulus('caus-m2-c', 'circle', 'blue', 'small', 0, 2),
        // What does C become? (C changes size)
        makeStimulus('caus-m2-ans1', 'circle', 'blue', 'large', 1, 0),  // correct: C becomes large
        makeStimulus('caus-m2-ans2', 'circle', 'blue', 'small', 1, 1),  // unchanged
        makeStimulus('caus-m2-ans3', 'circle', 'yellow', 'large', 1, 2),// wrong color
      ],
      gridSize: { rows: 2, cols: 3 },
      rules: [
        { trigger: 'caus-m2-a', effect: 'caus-m2-b', change: 'color', newValue: 'yellow' },
        { trigger: 'caus-m2-a', effect: 'caus-m2-c', change: 'size', newValue: 'large' },
      ],
      correctAnswer: 'caus-m2-ans1',
      timeLimit: 15000,
    }),
    // M3 - Medium: two-step chain (A->B color, B->C shape)
    makeItem({
      id: 'caus-m3',
      frameType: 'causal',
      difficulty: 'medium',
      isScreenItem: false,
      presentationMode: 'interactive',
      stimuli: [
        makeStimulus('caus-m3-a', 'square', 'pink', 'large', 0, 0),
        makeStimulus('caus-m3-b', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('caus-m3-c', 'square', 'yellow', 'small', 0, 2),
        makeStimulus('caus-m3-ans1', 'circle', 'yellow', 'small', 1, 0),  // correct: C becomes circle
        makeStimulus('caus-m3-ans2', 'square', 'yellow', 'small', 1, 1),  // unchanged
        makeStimulus('caus-m3-ans3', 'square', 'pink', 'small', 1, 2),    // wrong
      ],
      gridSize: { rows: 2, cols: 3 },
      rules: [
        { trigger: 'caus-m3-a', effect: 'caus-m3-b', change: 'color', newValue: 'pink' },
        { trigger: 'caus-m3-b', effect: 'caus-m3-c', change: 'shape', newValue: 'circle' },
      ],
      correctAnswer: 'caus-m3-ans1',
      timeLimit: 10000,
    }),
    // M4 - Hard: branching causation (A->B, A->C, B->D - what happens to D?)
    makeItem({
      id: 'caus-m4',
      frameType: 'causal',
      difficulty: 'hard',
      isScreenItem: false,
      presentationMode: 'interactive',
      stimuli: [
        makeStimulus('caus-m4-a', 'circle', 'pink', 'large', 0, 0),
        makeStimulus('caus-m4-b', 'square', 'blue', 'small', 0, 1),
        makeStimulus('caus-m4-c', 'circle', 'yellow', 'large', 0, 2),
        makeStimulus('caus-m4-d', 'square', 'pink', 'small', 1, 0),
        // What happens to D when A is tapped?
        makeStimulus('caus-m4-ans1', 'square', 'pink', 'large', 1, 1),  // correct: D becomes large
        makeStimulus('caus-m4-ans2', 'square', 'pink', 'small', 1, 2),  // unchanged
        makeStimulus('caus-m4-ans3', 'square', 'blue', 'large', 2, 0),  // wrong color
      ],
      gridSize: { rows: 3, cols: 3 },
      rules: [
        { trigger: 'caus-m4-a', effect: 'caus-m4-b', change: 'color', newValue: 'pink' },
        { trigger: 'caus-m4-a', effect: 'caus-m4-c', change: 'size', newValue: 'small' },
        { trigger: 'caus-m4-b', effect: 'caus-m4-d', change: 'size', newValue: 'large' },
      ],
      correctAnswer: 'caus-m4-ans1',
      timeLimit: 8000,
    }),
    // M5 - Hard: inhibitory cause (A->B, but if C is present, B does NOT change)
    makeItem({
      id: 'caus-m5',
      frameType: 'causal',
      difficulty: 'hard',
      isScreenItem: false,
      presentationMode: 'interactive',
      stimuli: [
        makeStimulus('caus-m5-a', 'circle', 'blue', 'large', 0, 0),
        makeStimulus('caus-m5-b', 'square', 'yellow', 'small', 0, 1),
        makeStimulus('caus-m5-c', 'circle', 'pink', 'large', 0, 2),    // inhibitor present
        // C is present, so B does NOT change - stays the same
        makeStimulus('caus-m5-ans1', 'square', 'yellow', 'small', 1, 0),  // correct: B unchanged
        makeStimulus('caus-m5-ans2', 'square', 'blue', 'small', 1, 1),    // would change without inhibitor
        makeStimulus('caus-m5-ans3', 'square', 'yellow', 'large', 1, 2),  // wrong
      ],
      gridSize: { rows: 2, cols: 3 },
      rules: [
        { trigger: 'caus-m5-a', effect: 'caus-m5-b', change: 'color', newValue: 'blue' },
        // Inhibitor: C blocks A's effect on B
      ],
      correctAnswer: 'caus-m5-ans1',
      timeLimit: 8000,
    }),
  ],
};

// ============================================================
// 10. DEICTIC (perspective-taking)
// ============================================================

const deicticSection: FrameSection = {
  frameType: 'deictic',
  displayName: 'Deictic',
  description:
    'Assesses perspective-taking ability: understanding spatial and relational properties from another viewpoint.',
  screenItem: makeItem({
    id: 'deic-screen',
    frameType: 'deictic',
    difficulty: 'medium',
    isScreenItem: true,
    // Avatar at top facing test taker, pointing to THEIR right (test taker's left)
    stimuli: [
      makeStimulus('deic-s1', 'circle', 'pink', 'large', 0, 0),   // avatar's right = taker's left (correct)
      makeStimulus('deic-s2', 'square', 'blue', 'large', 0, 1),
      makeStimulus('deic-s3', 'circle', 'yellow', 'small', 0, 2),
      makeStimulus('deic-s4', 'square', 'yellow', 'large', 1, 0),
      makeStimulus('deic-s5', 'circle', 'blue', 'small', 1, 1),
      makeStimulus('deic-s6', 'square', 'pink', 'large', 1, 2),
    ],
    correctAnswer: 'deic-s1',
    timeLimit: 12000,
    avatarConfig: {
      position: 'top',
      facing: 'toward-taker',
      gesture: 'point-right', // Avatar's right = test taker's left
    },
    demoSteps: [
      {
        type: 'fade-in',
        stimulusIds: ['deic-s1', 'deic-s2', 'deic-s3', 'deic-s4', 'deic-s5', 'deic-s6'],
        duration: 1000,
        accessibilityText: 'An avatar appears at the top of the screen, facing you.',
      },
      {
        type: 'arrow',
        stimulusIds: ['deic-s1'],
        direction: 'right',
        duration: 2000,
        accessibilityText: 'The avatar points to their right. Tap what is to the AVATAR\'s right.',
      },
      {
        type: 'highlight',
        stimulusIds: ['deic-s1'],
        duration: 1500,
        accessibilityText: 'The avatar\'s right is your left side.',
      },
    ],
  }),
  metricItems: [
    // M1 - Easy: same perspective, no reversal (point to YOUR right)
    makeItem({
      id: 'deic-m1',
      frameType: 'deictic',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('deic-m1-s1', 'square', 'blue', 'large', 0, 0),
        makeStimulus('deic-m1-s2', 'circle', 'pink', 'small', 0, 1),
        makeStimulus('deic-m1-s3', 'square', 'yellow', 'large', 0, 2),  // correct: taker's right
        makeStimulus('deic-m1-s4', 'circle', 'yellow', 'small', 1, 0),
        makeStimulus('deic-m1-s5', 'square', 'pink', 'large', 1, 1),
        makeStimulus('deic-m1-s6', 'circle', 'blue', 'large', 1, 2),
      ],
      correctAnswer: 'deic-m1-s3',
      timeLimit: 15000,
      avatarConfig: {
        position: 'top',
        facing: 'same-as-taker',
        gesture: 'point-right',
      },
    }),
    // M2 - Easy: single reversal (avatar facing you, point to avatar's left = taker's right)
    makeItem({
      id: 'deic-m2',
      frameType: 'deictic',
      difficulty: 'easy',
      isScreenItem: false,
      stimuli: [
        makeStimulus('deic-m2-s1', 'circle', 'yellow', 'large', 0, 0),
        makeStimulus('deic-m2-s2', 'square', 'blue', 'small', 0, 1),
        makeStimulus('deic-m2-s3', 'circle', 'pink', 'large', 0, 2),    // correct: avatar's left = taker's right
        makeStimulus('deic-m2-s4', 'square', 'pink', 'small', 1, 0),
        makeStimulus('deic-m2-s5', 'circle', 'blue', 'large', 1, 1),
        makeStimulus('deic-m2-s6', 'square', 'yellow', 'small', 1, 2),
      ],
      correctAnswer: 'deic-m2-s3',
      timeLimit: 15000,
      avatarConfig: {
        position: 'top',
        facing: 'toward-taker',
        gesture: 'point-left', // Avatar's left = taker's right
      },
    }),
    // M3 - Medium: "if I were you" single swap
    makeItem({
      id: 'deic-m3',
      frameType: 'deictic',
      difficulty: 'medium',
      isScreenItem: false,
      stimuli: [
        makeStimulus('deic-m3-s1', 'square', 'pink', 'small', 0, 0),    // correct: avatar's right when facing taker
        makeStimulus('deic-m3-s2', 'circle', 'blue', 'large', 0, 1),
        makeStimulus('deic-m3-s3', 'square', 'yellow', 'large', 0, 2),
        makeStimulus('deic-m3-s4', 'circle', 'pink', 'large', 1, 0),
        makeStimulus('deic-m3-s5', 'square', 'blue', 'small', 1, 1),
        makeStimulus('deic-m3-s6', 'circle', 'yellow', 'small', 1, 2),
      ],
      correctAnswer: 'deic-m3-s1',
      timeLimit: 10000,
      avatarConfig: {
        position: 'top',
        facing: 'toward-taker',
        gesture: 'point-right', // Avatar's right = taker's left
        swapAnimation: true,
      },
    }),
    // M4 - Hard: double reversal ("if I were you and you were me")
    makeItem({
      id: 'deic-m4',
      frameType: 'deictic',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('deic-m4-s1', 'circle', 'blue', 'small', 0, 0),
        makeStimulus('deic-m4-s2', 'square', 'pink', 'large', 0, 1),
        makeStimulus('deic-m4-s3', 'circle', 'yellow', 'large', 0, 2),  // correct: double reversal returns to taker's right
        makeStimulus('deic-m4-s4', 'square', 'yellow', 'small', 1, 0),
        makeStimulus('deic-m4-s5', 'circle', 'pink', 'large', 1, 1),
        makeStimulus('deic-m4-s6', 'square', 'blue', 'small', 1, 2),
      ],
      correctAnswer: 'deic-m4-s3',
      timeLimit: 8000,
      avatarConfig: {
        position: 'top',
        facing: 'toward-taker',
        gesture: 'point-right',
        swapAnimation: true,
      },
    }),
    // M5 - Hard: complex spatial deictic (avatar on left side, facing right - different axis)
    makeItem({
      id: 'deic-m5',
      frameType: 'deictic',
      difficulty: 'hard',
      isScreenItem: false,
      stimuli: [
        makeStimulus('deic-m5-s1', 'square', 'yellow', 'large', 0, 0),
        makeStimulus('deic-m5-s2', 'circle', 'blue', 'small', 0, 1),   // correct: avatar's right = taker's up in this orientation
        makeStimulus('deic-m5-s3', 'square', 'pink', 'large', 0, 2),
        makeStimulus('deic-m5-s4', 'circle', 'pink', 'small', 1, 0),
        makeStimulus('deic-m5-s5', 'square', 'blue', 'large', 1, 1),
        makeStimulus('deic-m5-s6', 'circle', 'yellow', 'small', 1, 2),
      ],
      correctAnswer: 'deic-m5-s2',
      timeLimit: 8000,
      avatarConfig: {
        position: 'left',
        facing: 'toward-taker',
        gesture: 'point-right', // Avatar facing right, their right = up from taker's perspective
      },
    }),
  ],
};

// ============================================================
// Export all frame sections
// ============================================================

export const frameSections: FrameSection[] = [
  coordinationSection,
  distinctionSection,
  comparisonSection,
  oppositionSection,
  hierarchySection,
  spatialSection,
  temporalSection,
  conditionalSection,
  causalSection,
  deicticSection,
];

export default frameSections;
