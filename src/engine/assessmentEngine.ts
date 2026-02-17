// ============================================================
// AssessmentEngine - Core Adaptive Assessment Engine
// ============================================================
// Manages the Cognistat-style screen-and-metric adaptive flow
// for the Relational Frame Assessment tool.
// ============================================================

import type {
  FrameType,
  AssessmentItem,
  ItemResult,
  FrameResult,
  AssessmentResult,
  AssessmentState,
  FrameSection,
} from '../types';

/** Generate a unique session ID: timestamp + random alphanumeric */
function generateSessionId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 10);
  return `rfa-${timestamp}-${random}`;
}

/** Compare answers accounting for both string and string[] */
function answersMatch(
  given: string | string[],
  correct: string | string[],
): boolean {
  const givenArr = Array.isArray(given) ? given : [given];
  const correctArr = Array.isArray(correct) ? correct : [correct];

  if (givenArr.length !== correctArr.length) return false;
  return givenArr.every((val, idx) => val === correctArr[idx]);
}

/**
 * The core adaptive assessment engine.
 *
 * Flow per frame:
 *   1. Show demo animation/instructions
 *   2. Present screen item (medium-hard gateway)
 *   3a. If screen passes -> frame rated "intact", advance to next frame
 *   3b. If screen fails -> administer all 5 metric items (easy -> hard)
 *   4. Score metric items and rate the frame
 */
export class AssessmentEngine {
  private readonly sections: FrameSection[];
  private readonly sessionId: string;

  private state: AssessmentState;

  /** Tracks whether the screen item was passed for each frame index */
  private screenPassed: Map<number, boolean> = new Map();


  constructor(sections: FrameSection[]) {
    if (sections.length === 0) {
      throw new Error('AssessmentEngine requires at least one FrameSection');
    }

    this.sections = sections;
    this.sessionId = generateSessionId();

    this.state = {
      phase: 'demo',
      currentFrameIndex: 0,
      currentItemIndex: 0,
      showingDemo: true,
      results: [],
      startTime: null,
    };
  }

  // ----------------------------------------------------------
  // Public API
  // ----------------------------------------------------------

  /** Returns the current item to present, or null if assessment is complete */
  getCurrentItem(): AssessmentItem | null {
    if (this.isComplete()) return null;
    if (this.state.showingDemo) return null;

    const section = this.getCurrentFrame();

    if (this.state.phase === 'screen-item') {
      return section.screenItem;
    }

    if (this.state.phase === 'metric-items') {
      const metricItems = section.metricItems;
      if (this.state.currentItemIndex < metricItems.length) {
        return metricItems[this.state.currentItemIndex];
      }
      return null;
    }

    return null;
  }

  /** Returns the current frame section */
  getCurrentFrame(): FrameSection {
    return this.sections[this.state.currentFrameIndex];
  }

  /** Whether the demo should be shown for the current frame */
  shouldShowDemo(): boolean {
    return this.state.showingDemo && this.state.phase === 'demo';
  }

  /** Mark the demo as complete and advance to the screen item */
  markDemoComplete(): void {
    if (!this.state.showingDemo) return;

    this.state.showingDemo = false;
    this.state.phase = 'screen-item';

    // Record start time on the very first interaction
    if (this.state.startTime === null) {
      this.state.startTime = Date.now();
    }
  }

  /**
   * Submit an answer for the current item.
   * Returns the ItemResult and advances internal state.
   */
  submitAnswer(answer: string | string[], responseTimeMs: number): ItemResult {
    if (this.isComplete()) {
      throw new Error('Assessment is already complete');
    }
    if (this.state.showingDemo) {
      throw new Error('Cannot submit answer during demo phase');
    }

    // Record start time if this is the first answer
    if (this.state.startTime === null) {
      this.state.startTime = Date.now();
    }

    const section = this.getCurrentFrame();
    let currentItem: AssessmentItem;
    let isScreenItem: boolean;

    if (this.state.phase === 'screen-item') {
      currentItem = section.screenItem;
      isScreenItem = true;
    } else if (this.state.phase === 'metric-items') {
      currentItem = section.metricItems[this.state.currentItemIndex];
      isScreenItem = false;
    } else {
      throw new Error(`Cannot submit answer in phase: ${this.state.phase}`);
    }

    const isCorrect = answersMatch(answer, currentItem.correctAnswer);

    const result: ItemResult = {
      itemId: currentItem.id,
      frameType: section.frameType,
      isScreenItem,
      selectedAnswer: answer,
      correctAnswer: currentItem.correctAnswer,
      isCorrect,
      responseTimeMs,
      timestamp: Date.now(),
    };

    this.state.results.push(result);

    // Advance the engine state
    this.advanceAfterAnswer(isScreenItem, isCorrect);

    return result;
  }

  /** Returns a snapshot of the current assessment state */
  getState(): AssessmentState {
    return { ...this.state, results: [...this.state.results] };
  }

  /** Whether all frames have been completed */
  isComplete(): boolean {
    return this.state.phase === 'results';
  }

  /** Progress information for UI display */
  getProgress(): { currentFrame: number; totalFrames: number; phase: string } {
    return {
      currentFrame: Math.min(this.state.currentFrameIndex + 1, this.sections.length),
      totalFrames: this.sections.length,
      phase: this.getPhaseLabel(),
    };
  }

  /**
   * Compute and return the full assessment results.
   * Can be called at any time, but is most meaningful once isComplete() is true.
   */
  getResults(): AssessmentResult {
    const endTime = Date.now();
    const startTime = this.state.startTime ?? endTime;

    const frameResults = new Map<FrameType, FrameResult>();
    let compositeScore = 0;
    const deficitFrames: FrameType[] = [];

    for (let i = 0; i < this.sections.length; i++) {
      const section = this.sections[i];
      const frameType = section.frameType;

      // Collect all item results for this frame
      const itemResults = this.state.results.filter(
        (r) => r.frameType === frameType,
      );

      if (itemResults.length === 0) {
        // Frame not yet reached; skip from results
        continue;
      }

      const screenResult = itemResults.find((r) => r.isScreenItem);
      const screenPassed = screenResult?.isCorrect ?? false;

      // Metric scoring
      const metricResults = itemResults.filter((r) => !r.isScreenItem);
      const metricScore = metricResults.reduce(
        (sum, r) => sum + (r.isCorrect ? 1 : 0),
        0,
      );
      const metricTotal = section.metricItems.length;

      // Determine rating
      const rating = this.computeRating(screenPassed, metricScore, metricTotal);

      // Average response time
      const totalResponseTime = itemResults.reduce(
        (sum, r) => sum + r.responseTimeMs,
        0,
      );
      const avgResponseTimeMs =
        itemResults.length > 0
          ? Math.round(totalResponseTime / itemResults.length)
          : 0;

      const frameResult: FrameResult = {
        frameType,
        screenPassed,
        metricScore: screenPassed ? null : metricScore,
        metricTotal,
        rating,
        itemResults,
        avgResponseTimeMs,
      };

      frameResults.set(frameType, frameResult);

      if (rating === 'intact' || rating === 'adequate') {
        compositeScore++;
      } else {
        deficitFrames.push(frameType);
      }
    }

    const interpretationNotes = this.generateInterpretationNotes(
      frameResults,
      deficitFrames,
    );

    return {
      sessionId: this.sessionId,
      startTime,
      endTime,
      totalDurationMs: endTime - startTime,
      frameResults,
      compositeScore,
      deficitFrames,
      interpretationNotes,
    };
  }

  // ----------------------------------------------------------
  // Private: State Advancement
  // ----------------------------------------------------------

  private advanceAfterAnswer(wasScreenItem: boolean, wasCorrect: boolean): void {
    if (wasScreenItem) {
      this.screenPassed.set(this.state.currentFrameIndex, wasCorrect);

      if (wasCorrect) {
        // Screen passed: frame is intact, move to next frame
        this.state.phase = 'frame-complete';
        this.advanceToNextFrame();
      } else {
        // Screen failed: enter metric phase
        this.state.phase = 'metric-items';
        this.state.currentItemIndex = 0;
      }
    } else {
      // In metric phase: advance to next metric item or complete frame
      this.state.currentItemIndex++;

      const section = this.getCurrentFrame();
      if (this.state.currentItemIndex >= section.metricItems.length) {
        // All metric items administered
        this.state.phase = 'frame-complete';
        this.advanceToNextFrame();
      }
    }
  }

  private advanceToNextFrame(): void {
    const nextIndex = this.state.currentFrameIndex + 1;

    if (nextIndex >= this.sections.length) {
      // All frames done
      this.state.phase = 'results';
      return;
    }

    this.state.currentFrameIndex = nextIndex;
    this.state.currentItemIndex = 0;
    this.state.showingDemo = true;
    this.state.phase = 'demo';
  }

  // ----------------------------------------------------------
  // Private: Scoring
  // ----------------------------------------------------------

  private computeRating(
    screenPassed: boolean,
    metricScore: number,
    metricTotal: number,
  ): FrameResult['rating'] {
    if (screenPassed) {
      return 'intact';
    }

    // Metric-based rating (assumes metricTotal of 5, but is proportional)
    if (metricTotal === 0) {
      return 'severe-deficit';
    }

    if (metricScore === metricTotal) {
      return 'adequate';
    }

    const ratio = metricScore / metricTotal;

    // For the standard 5-item metric:
    //   5/5 = adequate, 3-4/5 = mild, 1-2/5 = moderate, 0/5 = severe
    // Generalized with proportional thresholds:
    if (ratio >= 0.6) {
      return 'mild-deficit';
    }
    if (ratio > 0) {
      return 'moderate-deficit';
    }
    return 'severe-deficit';
  }

  private generateInterpretationNotes(
    frameResults: Map<FrameType, FrameResult>,
    deficitFrames: FrameType[],
  ): string[] {
    const notes: string[] = [];
    const deficitSet = new Set(deficitFrames);

    if (deficitFrames.length === 0) {
      notes.push(
        'All relational frames assessed as intact or adequate. No deficits identified.',
      );
      return notes;
    }

    // Overall deficit count
    notes.push(
      `Deficits identified in ${deficitFrames.length} of ${this.sections.length} relational frame domains.`,
    );

    // Deictic + spatial co-occurrence pattern
    if (deficitSet.has('deictic') && deficitSet.has('spatial')) {
      notes.push(
        'Co-occurring deictic and spatial deficits suggest difficulty with perspective-taking that involves spatial reference frames. This pattern is commonly observed in conditions affecting theory of mind and spatial cognition.',
      );
    }

    // Deictic deficit alone
    if (deficitSet.has('deictic') && !deficitSet.has('spatial')) {
      notes.push(
        'Deictic frame deficit without spatial involvement suggests specific difficulty with perspective-shifting rather than spatial processing.',
      );
    }

    // Hierarchy deficit
    if (deficitSet.has('hierarchy')) {
      notes.push(
        'Hierarchy frame deficit indicates difficulty with class inclusion and categorical reasoning. This may affect understanding of taxonomic relationships and part-whole reasoning.',
      );
    }

    // Temporal deficit
    if (deficitSet.has('temporal')) {
      notes.push(
        'Temporal frame deficit suggests difficulty sequencing events and understanding before/after relationships. This can impact narrative comprehension and planning.',
      );
    }

    // Temporal + causal co-occurrence
    if (deficitSet.has('temporal') && deficitSet.has('causal')) {
      notes.push(
        'Co-occurring temporal and causal deficits suggest broader difficulty with understanding event sequences and their consequential relationships.',
      );
    }

    // Conditional + causal co-occurrence
    if (deficitSet.has('conditional') && deficitSet.has('causal')) {
      notes.push(
        'Combined conditional and causal deficits indicate difficulty with if-then reasoning and understanding cause-effect relationships. This pattern may affect problem-solving and predictive reasoning.',
      );
    }

    // Coordination + distinction (basic frames)
    if (deficitSet.has('coordination') && deficitSet.has('distinction')) {
      notes.push(
        'Deficits in both coordination (sameness) and distinction (difference) frames suggest fundamental difficulty with basic relational categorization. These are foundational frames; deficits here may compound across higher-order frames.',
      );
    }

    // Comparison deficit
    if (deficitSet.has('comparison')) {
      notes.push(
        'Comparison frame deficit indicates difficulty with relative judgments (more/less, bigger/smaller). This may affect quantitative reasoning and comparative language comprehension.',
      );
    }

    // Opposition deficit
    if (deficitSet.has('opposition')) {
      notes.push(
        'Opposition frame deficit suggests difficulty understanding reciprocal and opposite relationships. This may impact understanding of antonyms and reciprocal social relationships.',
      );
    }

    // Severity patterns
    const severeFrames: FrameType[] = [];
    const moderateFrames: FrameType[] = [];
    for (const [frameType, result] of frameResults) {
      if (result.rating === 'severe-deficit') {
        severeFrames.push(frameType);
      } else if (result.rating === 'moderate-deficit') {
        moderateFrames.push(frameType);
      }
    }

    if (severeFrames.length > 0) {
      notes.push(
        `Severe deficits in: ${severeFrames.join(', ')}. These areas may require targeted intervention.`,
      );
    }

    if (moderateFrames.length > 0) {
      notes.push(
        `Moderate deficits in: ${moderateFrames.join(', ')}. These areas may benefit from additional assessment and monitoring.`,
      );
    }

    // High response times
    const slowFrames: FrameType[] = [];
    for (const [frameType, result] of frameResults) {
      if (result.avgResponseTimeMs > 15000 && result.rating !== 'intact') {
        slowFrames.push(frameType);
      }
    }

    if (slowFrames.length > 0) {
      notes.push(
        `Elevated response times observed in: ${slowFrames.join(', ')}. Slow processing alongside errors may indicate effortful but unsuccessful compensation strategies.`,
      );
    }

    return notes;
  }

  // ----------------------------------------------------------
  // Private: Helpers
  // ----------------------------------------------------------

  private getPhaseLabel(): string {
    switch (this.state.phase) {
      case 'welcome':
        return 'Welcome';
      case 'demo':
        return 'Demonstration';
      case 'screen-item':
        return 'Screening';
      case 'metric-items':
        return `Metric (${this.state.currentItemIndex + 1}/${this.getCurrentFrame().metricItems.length})`;
      case 'frame-complete':
        return 'Frame Complete';
      case 'results':
        return 'Results';
      default:
        return this.state.phase;
    }
  }
}

export default AssessmentEngine;
