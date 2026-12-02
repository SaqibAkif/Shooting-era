import { ReactNode } from 'react';
import { CAREER_HISTORY, PLAYER_AVATAR_URL, SERVER_REGIONS } from '../data/gameData';
import {
  FriendOperative,
  GameMode,
  GameSettings,
  NotificationItem,
} from '../types';
import { TacticalImage } from './TacticalImage';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

function ModalShell({ title, subtitle, onClose, children }: ModalShellProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[420px] max-h-[85vh] bg-surface-container-low border border-outline-variant rounded-t-lg sm:rounded flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between gap-3">
          <div className="min-w-0">
            {subtitle && (
              <span className="font-label text-[11px] font-semibold text-primary uppercase block">
                {subtitle}
              </span>
            )}
            <h2 className="font-headline text-[16px] font-bold text-on-surface truncate">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-9 h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="p-4 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

/* 1. Notifications Modal */
interface NotificationsModalProps {
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onActionNotification: (notif: NotificationItem) => void;
}

export function NotificationsModal({
  notifications,
  onClose,
  onMarkAllRead,
  onActionNotification,
}: NotificationsModalProps) {
  return (
    <ModalShell title="Tactical Alerts" subtitle="COMMS FEED" onClose={onClose}>
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
          {notifications.filter((n) => !n.read).length} UNREAD
        </span>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="font-label text-[11px] font-semibold uppercase text-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1"
        >
          MARK ALL READ
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-3 rounded border flex flex-col gap-2 ${
              n.read
                ? 'bg-surface-container-lowest border-outline-variant/60'
                : 'bg-surface-container-high border-outline-variant'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {!n.read && (
                  <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" aria-hidden="true" />
                )}
                <h3 className="font-title text-[13px] font-bold text-on-surface truncate">
                  {n.title}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-on-surface-variant shrink-0">
                {n.timeAgo}
              </span>
            </div>
            <p className="font-body text-[12px] text-on-surface-variant">{n.detail}</p>
            {(n.type === 'invite' || n.type === 'reward') && !n.read && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onActionNotification(n)}
                  className="px-3 py-1.5 min-h-[34px] rounded bg-primary-container text-on-primary-container font-label text-[11px] font-semibold uppercase tracking-[0.4px] hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  {n.type === 'invite' ? 'JOIN SQUAD' : 'CLAIM +600 CR'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </ModalShell>
  );
}

/* 2. Settings Modal */
interface SettingsModalProps {
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onClose: () => void;
}

export function SettingsModal({ settings, onUpdateSettings, onClose }: SettingsModalProps) {
  return (
    <ModalShell title="System Configuration" subtitle="LOBBY SETTINGS" onClose={onClose}>
      <div className="flex flex-col gap-4">
        {/* Server Region */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase">
            MATCHMAKING REGION
          </span>
          <div className="grid grid-cols-1 gap-1.5">
            {SERVER_REGIONS.map((region) => {
              const selected = settings.regionId === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, regionId: region.id })}
                  className={`px-3 py-2.5 min-h-[40px] rounded border flex items-center justify-between text-left transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    selected
                      ? 'bg-surface-container-high border-primary text-on-surface'
                      : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="font-body text-[13px] font-medium">{region.name}</span>
                  <span className="font-mono text-[11px] text-success tabular-nums">
                    {region.pingMs} ms
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Graphics Preset */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase">
            RENDER PRESET
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(['Competitive Low', 'Tactical High', 'Ultra'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, graphicsPreset: preset })}
                className={`px-2 py-2 min-h-[40px] rounded border font-label text-[11px] font-semibold transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  settings.graphicsPreset === preset
                    ? 'bg-surface-container-high border-secondary text-secondary'
                    : 'bg-surface-container border-outline-variant text-on-surface-variant'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-2 pt-1 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => onUpdateSettings({ ...settings, soundFx: !settings.soundFx })}
            className="w-full px-3 py-2.5 min-h-[44px] rounded bg-surface-container border border-outline-variant flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="font-body text-[13px] text-on-surface">Tactical HUD Audio FX</span>
            <span
              className={`font-mono text-[11px] font-semibold ${
                settings.soundFx ? 'text-success' : 'text-on-surface-variant'
              }`}
            >
              {settings.soundFx ? 'ENABLED' : 'MUTED'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateSettings({ ...settings, crossplay: !settings.crossplay })}
            className="w-full px-3 py-2.5 min-h-[44px] rounded bg-surface-container border border-outline-variant flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="font-body text-[13px] text-on-surface">Cross-Platform Matchmaking</span>
            <span
              className={`font-mono text-[11px] font-semibold ${
                settings.crossplay ? 'text-secondary' : 'text-on-surface-variant'
              }`}
            >
              {settings.crossplay ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

/* 3. Player Profile Modal */
interface ProfileModalProps {
  onClose: () => void;
}

export function ProfileModal({ onClose }: ProfileModalProps) {
  return (
    <ModalShell title="VANGUARD_07" subtitle="SERVICE RECORD · SEASON 04" onClose={onClose}>
      <div className="flex items-center gap-3 p-3 bg-surface-container border border-outline-variant rounded mb-4">
        <div className="w-12 h-12 rounded border border-primary overflow-hidden shrink-0">
          <TacticalImage
            src={PLAYER_AVATAR_URL}
            alt="VANGUARD_07 avatar"
            fallbackLabel="V07"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-[15px] font-bold text-on-surface">APEX II</span>
            <span className="font-mono text-[11px] text-primary tabular-nums">LV.42 · 78% XP</span>
          </div>
          <div className="h-1.5 w-full bg-surface-container-highest rounded-sm overflow-hidden mt-1.5">
            <div className="h-full bg-primary-container w-[78%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'K/D Ratio', value: '2.14' },
          { label: 'Win Rate', value: '24.8%' },
          { label: 'Avg DMG', value: '1,890' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="p-2.5 bg-surface-container border border-outline-variant rounded text-center"
          >
            <div className="font-mono text-[16px] font-semibold text-on-surface tabular-nums">
              {metric.value}
            </div>
            <div className="font-label text-[11px] text-on-surface-variant mt-0.5">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase block mb-2">
        RECENT DEPLOYMENTS
      </span>
      <div className="flex flex-col gap-1.5">
        {CAREER_HISTORY.map((m) => (
          <div
            key={m.id}
            className="px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <div className="font-title text-[13px] font-bold text-on-surface truncate">
                {m.placement} · {m.mode}
              </div>
              <div className="font-mono text-[11px] text-on-surface-variant">
                {m.map} · {m.kills} KILLS · {m.damage} DMG
              </div>
            </div>
            <span className="font-mono text-[11px] font-semibold text-success tabular-nums shrink-0">
              {m.delta}
            </span>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}

/* 4. Mode Selector Modal */
interface ModeSelectorModalProps {
  modes: GameMode[];
  activeModeId: string;
  onSelectMode: (modeId: string) => void;
  onClose: () => void;
}

export function ModeSelectorModal({
  modes,
  activeModeId,
  onSelectMode,
  onClose,
}: ModeSelectorModalProps) {
  return (
    <ModalShell title="Select Combat Mode" subtitle="OPERATION BRIEFING" onClose={onClose}>
      <div className="flex flex-col gap-2.5">
        {modes.map((mode) => {
          const isActive = mode.id === activeModeId;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                onSelectMode(mode.id);
                onClose();
              }}
              className={`w-full p-3 rounded border text-left transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                isActive
                  ? 'bg-surface-container-high border-primary'
                  : 'bg-surface-container border-outline-variant hover:border-primary/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-[14px] font-bold text-on-surface">
                  {mode.title}
                </span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {isActive ? 'ACTIVE' : `~${mode.estWaitSec}s`}
                </span>
              </div>
              <div className="font-mono text-[11px] text-secondary mt-0.5">{mode.meta}</div>
              <p className="font-body text-[12px] text-on-surface-variant mt-1.5">
                {mode.briefing}
              </p>
            </button>
          );
        })}
      </div>
    </ModalShell>
  );
}

/* 5. Quick Squad Invite Modal */
interface SquadInviteModalProps {
  friends: FriendOperative[];
  onToggleSquad: (friendId: string) => void;
  onClose: () => void;
}

export function SquadInviteModal({
  friends,
  onToggleSquad,
  onClose,
}: SquadInviteModalProps) {
  const onlineFriends = friends.filter((f) => f.status === 'online');

  return (
    <ModalShell title="Invite to Squad" subtitle="ONLINE OPERATIVES" onClose={onClose}>
      <div className="flex flex-col gap-2">
        {onlineFriends.map((f) => (
          <div
            key={f.id}
            className="p-3 bg-surface-container border border-outline-variant rounded flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <div className="font-title text-[14px] font-bold text-on-surface truncate">
                {f.callsign}
              </div>
              <div className="font-mono text-[11px] text-on-surface-variant">
                {f.rank} · LV.{f.level} · K/D {f.kdRatio}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleSquad(f.id)}
              className={`px-3 py-2 min-h-[38px] rounded font-label text-[11px] font-semibold uppercase tracking-[0.4px] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                f.inSquad
                  ? 'bg-surface-container-lowest border border-secondary text-secondary'
                  : 'bg-primary-container text-on-primary-container border border-primary hover:bg-primary'
              }`}
            >
              {f.inSquad ? 'IN SQUAD' : 'INVITE'}
            </button>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}
