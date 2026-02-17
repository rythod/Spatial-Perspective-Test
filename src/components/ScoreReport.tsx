import type { AssessmentResult, FrameSection, FrameResult, FrameType } from '../types';

interface ScoreReportProps {
  results: AssessmentResult;
  frameSections: FrameSection[];
}

/** Human-readable frame labels */
const FRAME_LABELS: Record<FrameType, string> = {
  coordination: 'Coordination',
  distinction: 'Distinction',
  comparison: 'Comparison',
  opposition: 'Opposition',
  hierarchy: 'Hierarchy',
  spatial: 'Spatial',
  temporal: 'Temporal',
  conditional: 'Conditional',
  causal: 'Causal',
  deictic: 'Deictic',
};

/** Rating badge colors */
const RATING_STYLES: Record<string, string> = {
  'intact': 'bg-emerald-100 text-emerald-800 border-emerald-300',
  'adequate': 'bg-blue-100 text-blue-800 border-blue-300',
  'mild-deficit': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'moderate-deficit': 'bg-orange-100 text-orange-800 border-orange-300',
  'severe-deficit': 'bg-red-100 text-red-800 border-red-300',
};

/** Composite score bar color */
function compositeColor(score: number): string {
  if (score >= 8) return 'bg-emerald-500';
  if (score >= 5) return 'bg-yellow-500';
  return 'bg-red-500';
}

/** Format milliseconds to human-readable duration */
function formatDuration(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

/** Format a timestamp to a readable date string */
function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Pretty-print a rating label */
function ratingLabel(rating: string): string {
  return rating
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export default function ScoreReport({ results, frameSections: _frameSections }: ScoreReportProps) {
  // Convert Map to array for iteration (handles both Map and plain object)
  const frameEntries: [FrameType, FrameResult][] = results.frameResults instanceof Map
    ? Array.from(results.frameResults.entries())
    : Object.entries(results.frameResults) as [FrameType, FrameResult][];

  const handleDownload = () => {
    // Serialize results, converting the Map to a plain object for JSON
    const serializable = {
      ...results,
      frameResults:
        results.frameResults instanceof Map
          ? Object.fromEntries(results.frameResults)
          : results.frameResults,
    };
    console.log(JSON.stringify(serializable, null, 2));
  };

  const handleRestart = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* ── Header ─────────────────────────────────── */}
        <header className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Relational Frame Assessment &mdash; Results
          </h1>
          <div className="text-sm text-gray-500 space-x-4">
            <span>Session: {results.sessionId}</span>
            <span>&middot;</span>
            <span>{formatDate(results.startTime)}</span>
          </div>
        </header>

        {/* ── Composite Score ────────────────────────── */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Composite Score
          </h2>
          <div className="flex items-end gap-4">
            <span className="text-5xl font-bold text-gray-900">
              {results.compositeScore}
            </span>
            <span className="text-xl text-gray-400 mb-1.5">/ 10</span>
          </div>
          <div className="mt-4 h-3 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${compositeColor(results.compositeScore)}`}
              style={{ width: `${results.compositeScore * 10}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-400">
            Frames rated Intact or Adequate out of 10
          </p>
        </section>

        {/* ── Frame-by-Frame Results ─────────────────── */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Frame-by-Frame Results
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-3">Frame</th>
                  <th className="px-6 py-3">Screen</th>
                  <th className="px-6 py-3">Metric</th>
                  <th className="px-6 py-3">Rating</th>
                  <th className="px-6 py-3 text-right">Avg RT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {frameEntries.map(([frameType, frameResult]) => (
                  <tr key={frameType} className="hover:bg-gray-50/50">
                    <td className="px-6 py-3 font-medium text-gray-900">
                      {FRAME_LABELS[frameType] ?? frameType}
                    </td>
                    <td className="px-6 py-3">
                      {frameResult.screenPassed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Pass
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-500">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          Fail
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3 text-gray-700">
                      {frameResult.metricScore !== null
                        ? `${frameResult.metricScore} / ${frameResult.metricTotal}`
                        : <span className="text-gray-400">&mdash;</span>}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${RATING_STYLES[frameResult.rating] ?? 'bg-gray-100 text-gray-600 border-gray-300'}`}
                      >
                        {ratingLabel(frameResult.rating)}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right text-gray-600 tabular-nums">
                      {formatDuration(frameResult.avgResponseTimeMs)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Clinical Interpretation Notes ───────────── */}
        {results.interpretationNotes.length > 0 && (
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Clinical Interpretation Notes
            </h2>
            <ul className="space-y-2">
              {results.interpretationNotes.map((note, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1.5 block w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Deficit Summary ────────────────────────── */}
        {results.deficitFrames.length > 0 && (
          <section className="bg-red-50 rounded-xl border border-red-200 p-6">
            <h2 className="text-sm font-semibold text-red-700 uppercase tracking-wider mb-4">
              Frames with Identified Deficits
            </h2>
            <div className="flex flex-wrap gap-2">
              {results.deficitFrames.map((frame) => (
                <span
                  key={frame}
                  className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 border border-red-300"
                >
                  {FRAME_LABELS[frame] ?? frame}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ── Footer: Duration + Actions ─────────────── */}
        <section className="flex items-center justify-between border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            Total Duration: <span className="font-medium text-gray-700">{formatDuration(results.totalDurationMs)}</span>
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Download Report
            </button>
            <button
              onClick={handleRestart}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-gray-600"
            >
              Restart
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
