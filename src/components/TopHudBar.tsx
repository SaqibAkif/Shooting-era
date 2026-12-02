import { PLAYER_AVATAR_URL } from '../data/gameData';
import { TacticalImage } from './TacticalImage';

interface TopHudBarProps {
  credits: number;
  shards: number;
  unreadCount: number;
  onOpenProfile: () => void;
  onOpenStore: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
}

export function formatCredits(amount: number): string {
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`;
  }
  return amount.toString();
}

export function TopHudBar({
  credits,
  shards,
  unreadCount,
  onOpenProfile,
  onOpenStore,
  onOpenNotifications,
  onOpenSettings,
}: TopHudBarProps) {
  return (
    <header className="relative z-20 px-4 pt-4 pb-2 lg:py-3 bg-surface-container-lowest/95 border-b border-outline-variant flex items-center justify-between gap-2">
      {/* Player Profile */}
      <button
        type="button"
        onClick={onOpenProfile}
        aria-label="Open operative profile VANGUARD_07"
        className="flex items-center gap-2 min-w-0 text-left rounded p-0.5 -m-0.5 transition-colors duration-100 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <div className="w-10 h-10 shrink-0 rounded bg-surface-container-high border border-primary overflow-hidden">
          <TacticalImage
            src={PLAYER_AVATAR_URL}
            alt="VANGUARD_07 tactical emblem"
            fallbackLabel="V07"
            fallbackIcon="military_tech"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-title text-[15px] leading-5 tracking-[0.2px] font-bold text-on-surface truncate">
              VANGUARD_07
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center shrink-0 px-1.5 py-0.5 bg-surface-container-high border border-outline-variant rounded-sm text-secondary font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold uppercase">
              APEX II
            </span>
            <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] font-medium text-on-surface-variant tabular-nums shrink-0">
              LV.42
            </span>
          </div>
        </div>
      </button>

      {/* Currency + Utility Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenStore}
          aria-label={`Credits ${formatCredits(credits)}, Apex Shards ${shards}. Open store`}
          className="flex items-center gap-2 px-2 py-1.5 min-h-[38px] bg-surface-container border border-outline-variant rounded transition-colors duration-100 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-primary-container inline-block" aria-hidden="true" />
            <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] font-medium text-primary tabular-nums">
              {formatCredits(credits)}
            </span>
          </span>
          <span className="w-px h-3 bg-outline-variant" aria-hidden="true" />
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-secondary inline-block" aria-hidden="true" />
            <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] font-medium text-secondary tabular-nums">
              {shards}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`Notifications, ${unreadCount} unread`}
          className="relative inline-flex items-center justify-center w-10 h-10 bg-surface-container-high text-on-surface rounded border border-outline-variant transition-colors duration-100 hover:bg-surface-bright hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            notifications
          </span>
          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 bg-primary-container text-on-primary-container rounded-sm font-mono text-[11px] leading-[14px] font-semibold tabular-nums"
            >
              {unreadCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Settings"
          className="inline-flex items-center justify-center w-10 h-10 bg-surface-container-high text-on-surface rounded border border-outline-variant transition-colors duration-100 hover:bg-surface-bright hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            settings
          </span>
        </button>
      </div>
    </header>
  );
}
