import { useState, useCallback, useRef, useEffect } from 'react';
import { AssessmentEngine } from '../engine/assessmentEngine';
import { frameSections } from '../frames';
import type { AssessmentResult, PlacedStimulus } from '../types';
import StimulusGrid from './StimulusGrid';
import DemoOverlay from './DemoOverlay';
import ScoreReport from './ScoreReport';

type FeedbackState = {
  correctId: string | null;
  incorrectId: string | null;
};

export default function Assessment() {
  const engineRef = useRef<AssessmentEngine | null>(null);
  const [, forceUpdate] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>({ correctId: null, incorrectId: null });
  const [results, setResults] = useState<AssessmentResult | null>(null);
  const [started, setStarted] = useState(false);
  const [itemStartTime, setItemStartTime] = useState<number>(Date.now());
  const [disabled, setDisabled] = useState(false);

  // Initialize engine on first render
  if (!engineRef.current) {
    engineRef.current = new AssessmentEngine(frameSections);
  }
  const engine = engineRef.current;

  const rerender = useCallback(() => forceUpdate((n) => n + 1), []);

  // Reset item timer when a new item is presented
  useEffect(() => {
    if (started && !engine.shouldShowDemo() && !engine.isComplete()) {
      setItemStartTime(Date.now());
    }
  }, [started, engine.getState().currentFrameIndex, engine.getState().currentItemIndex, engine.getState().phase]);

  const handleStart = useCallback(() => {
    setStarted(true);
    rerender();
  }, [rerender]);

  const handleDemoComplete = useCallback(() => {
    engine.markDemoComplete();
    setItemStartTime(Date.now());
    rerender();
  }, [engine, rerender]);

  const handleStimulusClick = useCallback((stimulusId: string) => {
    if (disabled || engine.isComplete() || engine.shouldShowDemo()) return;

    const currentItem = engine.getCurrentItem();
    if (!currentItem) return;

    const responseTime = Date.now() - itemStartTime;
    setDisabled(true);

    // Submit and get result
    const result = engine.submitAnswer(stimulusId, responseTime);

    // Show feedback
    if (result.isCorrect) {
      setFeedback({ correctId: stimulusId, incorrectId: null });
    } else {
      setFeedback({ correctId: null, incorrectId: stimulusId });
    }

    // After feedback delay, advance
    setTimeout(() => {
      setFeedback({ correctId: null, incorrectId: null });
      setDisabled(false);

      if (engine.isComplete()) {
        setResults(engine.getResults());
      }

      rerender();
    }, result.isCorrect ? 600 : 1000);
  }, [disabled, engine, itemStartTime, rerender]);

  // ── Welcome Screen ──
  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] px-4">
        <div className="flex flex-col items-center gap-8 max-w-md text-center">
          <div className="w-20 h-20 rounded-2xl bg-white shadow-lg border border-gray-200 flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect x="4" y="4" width="14" height="14" rx="3" fill="#E8A0BF" />
              <circle cx="29" cy="11" r="7" fill="#F7DC6F" />
              <rect x="4" y="22" width="14" height="14" rx="3" fill="#85C1E9" />
              <circle cx="29" cy="29" r="7" fill="#E8A0BF" />
            </svg>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Relational Frame Assessment
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              This assessment evaluates relational framing across 10 domains.
              Respond to each item by tapping the correct stimulus.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-xs">
            <div className="flex items-center gap-3 text-left text-sm text-gray-600 bg-white rounded-lg px-4 py-3 border border-gray-200">
              <span className="text-lg">🎯</span>
              <span>Tap shapes to respond</span>
            </div>
            <div className="flex items-center gap-3 text-left text-sm text-gray-600 bg-white rounded-lg px-4 py-3 border border-gray-200">
              <span className="text-lg">⏱</span>
              <span>~10 minutes if all screens pass</span>
            </div>
            <div className="flex items-center gap-3 text-left text-sm text-gray-600 bg-white rounded-lg px-4 py-3 border border-gray-200">
              <span className="text-lg">📊</span>
              <span>10 relational frame domains</span>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="mt-4 px-8 py-3 text-base font-semibold rounded-xl bg-gray-900 text-white shadow-md hover:bg-gray-800 active:scale-[0.97] transition-all focus:outline-none focus:ring-4 focus:ring-gray-400"
          >
            Begin Assessment
          </button>
        </div>
      </div>
    );
  }

  // ── Results Screen ──
  if (results) {
    return <ScoreReport results={results} frameSections={frameSections} />;
  }

  // ── Demo Overlay ──
  if (engine.shouldShowDemo()) {
    const frame = engine.getCurrentFrame();
    const screenItem = frame.screenItem;
    return (
      <DemoOverlay
        frameName={frame.displayName}
        frameDescription={frame.description}
        demoSteps={screenItem.demoSteps}
        onComplete={handleDemoComplete}
      />
    );
  }

  // ── Assessment Item ──
  const currentItem = engine.getCurrentItem();
  const currentFrame = engine.getCurrentFrame();
  const progress = engine.getProgress();
  const state = engine.getState();

  if (!currentItem) return null;

  // Determine if there's a reference stimulus (row 0 for coordination-type items)
  // The reference is the stimulus in the first row if the grid has 3+ rows
  let referenceStimulus: PlacedStimulus | null = null;
  let gridStimuli = currentItem.stimuli;

  if (currentItem.frameType === 'coordination' && currentItem.stimuli.length > 0) {
    const refCandidate = currentItem.stimuli.find(s => s.position.row === 0);
    if (refCandidate) {
      referenceStimulus = refCandidate;
      gridStimuli = currentItem.stimuli.filter(s => s.position.row !== 0);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)]">
      {/* ── Progress Bar ── */}
      <div className="w-full bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {currentFrame.displayName}
              </span>
              <span className="text-xs text-gray-400">
                {progress.currentFrame} / {progress.totalFrames}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gray-700 transition-all duration-300"
                style={{ width: `${(progress.currentFrame / progress.totalFrames) * 100}%` }}
              />
            </div>
          </div>
          {state.phase === 'metric-items' && (
            <span className="text-xs text-gray-400 whitespace-nowrap">
              Item {state.currentItemIndex + 1} / {currentFrame.metricItems.length}
            </span>
          )}
        </div>
      </div>

      {/* ── Stimulus Area ── */}
      <div className="flex-1 flex items-center justify-center py-8">
        <div className="w-full max-w-lg">
          <StimulusGrid
            stimuli={gridStimuli}
            gridSize={
              referenceStimulus
                ? { rows: currentItem.gridSize.rows - 1, cols: currentItem.gridSize.cols }
                : currentItem.gridSize
            }
            onStimulusClick={handleStimulusClick}
            selectedId={null}
            correctId={feedback.correctId}
            incorrectId={feedback.incorrectId}
            referenceStimulus={referenceStimulus}
            disabled={disabled}
            avatarConfig={currentItem.avatarConfig}
          />
        </div>
      </div>

      {/* ── Time indicator (subtle) ── */}
      {currentItem.timeLimit && (
        <TimeIndicator
          timeLimit={currentItem.timeLimit}
          startTime={itemStartTime}
          onTimeout={() => handleStimulusClick('__timeout__')}
        />
      )}
    </div>
  );
}

// ── Time Indicator ──
function TimeIndicator({
  timeLimit,
  startTime,
  onTimeout,
}: {
  timeLimit: number;
  startTime: number;
  onTimeout: () => void;
}) {
  const [remaining, setRemaining] = useState(timeLimit);

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const left = Math.max(timeLimit - elapsed, 0);
      setRemaining(left);
      if (left <= 0) {
        clearInterval(interval);
        onTimeout();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [timeLimit, startTime, onTimeout]);

  const fraction = remaining / timeLimit;
  const isLow = fraction < 0.25;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2">
      <div className={`px-3 py-1.5 rounded-full text-xs font-medium ${
        isLow ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'
      }`}>
        {Math.ceil(remaining / 1000)}s
      </div>
    </div>
  );
}
