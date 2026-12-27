import type { Platform, UnifiedLiveStream } from "@stream-intelligence/shared";
export interface DiscoveryQuery { query?: string; categoryId?: string; language?: string; limit: number; cursor?: string; }
export interface DiscoveryPage { platform: Platform; streams: UnifiedLiveStream[]; nextCursor?: string; fetchedAt: string; }
export interface PlatformAdapter {
  readonly platform: Platform;
  discoverLiveStreams(query: DiscoveryQuery): Promise<DiscoveryPage>;
  getStream(platformStreamId: string): Promise<UnifiedLiveStream | null>;
}
// Adapters must normalize platform data without fabricating unavailable metrics.
// Implementations must enforce platform-specific quota, OAuth, and retention rules.
