export type NavTab = 'lobby' | 'inventory' | 'friends' | 'store';

export type MatchState = 'idle' | 'searching' | 'locking' | 'ready';

export interface GameMode {
  id: string;
  title: string;
  meta: string;
  map: string;
  maxSquad: number;
  players: string;
  briefing: string;
  estWaitSec: number;
}

export type LoadoutCategory = 'armor' | 'primary' | 'sidearm' | 'emblem';

export interface LoadoutItem {
  id: string;
  name: string;
  category: LoadoutCategory;
  tier: 'Standard' | 'Tactical' | 'Apex';
  description: string;
  stats: {
    label: string;
    value: number;
  }[];
  unlocked: boolean;
  priceCredits?: number;
  priceShards?: number;
  accentHex: string;
}

export interface FriendOperative {
  id: string;
  callsign: string;
  rank: string;
  level: number;
  status: 'online' | 'in-match' | 'offline';
  activity: string;
  inSquad: boolean;
  kdRatio: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
  type: 'invite' | 'reward' | 'system';
  friendId?: string;
  rewardCredits?: number;
}

export interface ServerRegion {
  id: string;
  name: string;
  pingMs: number;
}

export interface GameSettings {
  regionId: string;
  soundFx: boolean;
  frameCap: '60 FPS' | '120 FPS' | 'Unlimited';
  graphicsPreset: 'Competitive Low' | 'Tactical High' | 'Ultra';
  crossplay: boolean;
}
