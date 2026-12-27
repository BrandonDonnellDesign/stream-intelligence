export type Platform = "youtube" | "twitch" | "kick";
export type MetricAvailability = "available" | "unsupported" | "restricted" | "unknown";
export interface MetricValue { name: string; value: number | string | null; availability: MetricAvailability; source: Platform; observedAt: string; }
export interface UnifiedLiveStream {
  platform: Platform; platformStreamId: string; channelId: string; title: string;
  category: string | null; language: string | null; viewerCount: number | null;
  startedAt: string | null; url: string; observedAt: string;
}
