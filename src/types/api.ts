export interface ShardStats {
  id: number;
  guilds: number;
  users: number;
  channels: number;
  latency: number;
}

export interface StatusResponse {
  timestamp: string;
  guilds: number;
  users: number;
  channels: number;
  shards: number;
  latency: number;
  uptime: string;
  commands_used: number;
  shard_stats: Record<string, ShardStats>;
}

export interface Guild {
  id: string;
  name: string;
  icon_url: string | null;
  member_count: number;
}

export type GuildsResponse = Guild[];
