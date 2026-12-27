import type { MetricValue, UnifiedLiveStream } from "@stream-intelligence/shared";
export interface StreamSnapshot { streamId: string; observedAt: string; metrics: MetricValue[]; }
export interface GrowthSignal { streamId: string; metric: "viewer_count"; baseline: number; current: number; percentChange: number; confidence: "low" | "medium" | "high"; }
export function calculatePercentChange(previous: number, current: number): number | null {
  if (previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}
export interface AnalystContext { streams: UnifiedLiveStream[]; snapshots: StreamSnapshot[]; question: string; }
export interface StreamAnalyst { answer(context: AnalystContext): Promise<{ answer: string; evidence: string[] }>; }
