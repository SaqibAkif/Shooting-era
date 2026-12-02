import { useEffect, useState } from 'react';
import { BottomActionDock } from './components/BottomActionDock';
import { FriendsView } from './components/FriendsView';
import { InventoryView } from './components/InventoryView';
import { LobbyStage } from './components/LobbyStage';
import {
  ModeSelectorModal,
  NotificationsModal,
  ProfileModal,
  SettingsModal,
  SquadInviteModal,
} from './components/Modals';
import { StoreView } from './components/StoreView';
import { TopHudBar } from './components/TopHudBar';
import {
  GAME_MODES,
  INITIAL_FRIENDS,
  INITIAL_LOADOUT_ITEMS,
  INITIAL_NOTIFICATIONS,
  SERVER_REGIONS,
} from './data/gameData';
import {
  FriendOperative,
  GameSettings,
  LoadoutCategory,
  LoadoutItem,
  MatchState,
  NavTab,
  NotificationItem,
} from './types';
import { playTacticalTone } from './utils/sound';

type ActiveModal =
  | null
  | 'notifications'
  | 'settings'
  | 'profile'
  | 'mode'
  | 'squad-invite';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('lobby');
  const [modeIndex, setModeIndex] = useState(0);
  const [credits, setCredits] = useState(12400);
  const [shards, setShards] = useState(380);
  const [items, setItems] = useState<LoadoutItem[]>(INITIAL_LOADOUT_ITEMS);
  const [equippedByCategory, setEquippedByCategory] = useState<
    Record<LoadoutCategory, string>
  >({
    armor: 'armor-obsidian',
    primary: 'primary-kestrel',
    sidearm: 'sidearm-talon',
    emblem: 'emblem-vanguard',
  });
  const [friends, setFriends] = useState<FriendOperative[]>(INITIAL_FRIENDS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [settings, setSettings] = useState<GameSettings>({
    regionId: 'na-west',
    soundFx: true,
    frameCap: '120 FPS',
    graphicsPreset: 'Tactical High',
    crossplay: true,
  });

  const [matchState, setMatchState] = useState<MatchState>('idle');
  const [matchElapsedSec, setMatchElapsedSec] = useState(0);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeMode = GAME_MODES[modeIndex];
  const currentRegion =
    SERVER_REGIONS.find((r) => r.id === settings.regionId) || SERVER_REGIONS[0];
  const squadMembers = friends.filter((f) => f.inSquad);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const hasOnlineFriends = friends.some((f) => f.status === 'online');

  const equippedArmor =
    items.find((i) => i.id === equippedByCategory.armor) || items[0];
  const equippedPrimary =
    items.find((i) => i.id === equippedByCategory.primary) || items[3];

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal]);

  // Matchmaking simulation timer
  useEffect(() => {
    if (matchState === 'idle') {
      setMatchElapsedSec(0);
      return;
    }

    const interval = window.setInterval(() => {
      setMatchElapsedSec((prev) => {
        const next = prev + 1;
        if (next === 3) {
          setMatchState('locking');
        } else if (next === 6) {
          setMatchState('ready');
          playTacticalTone('ready', settings.soundFx);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [matchState, settings.soundFx]);

  const handleCycleMode = () => {
    playTacticalTone('click', settings.soundFx);
    setModeIndex((prev) => (prev + 1) % GAME_MODES.length);
  };

  const handleSelectModeById = (modeId: string) => {
    const idx = GAME_MODES.findIndex((m) => m.id === modeId);
    if (idx !== -1) {
      playTacticalTone('click', settings.soundFx);
      setModeIndex(idx);
    }
  };

  const handleDeployClick = () => {
    playTacticalTone('deploy', settings.soundFx);
    setMatchElapsedSec(0);
    setMatchState('searching');
  };

  const handleCancelDeploy = () => {
    playTacticalTone('cancel', settings.soundFx);
    setMatchState('idle');
    setMatchElapsedSec(0);
  };

  const handleToggleSquad = (friendId: string) => {
    const target = friends.find((f) => f.id === friendId);
    if (!target) return;

    if (!target.inSquad) {
      const currentCount = 1 + squadMembers.length;
      if (currentCount >= activeMode.maxSquad) {
        showToast(
          activeMode.maxSquad === 1
            ? 'Solo mode allows 1 operative only.'
            : `Squad is full (${activeMode.maxSquad}/${activeMode.maxSquad}).`
        );
        return;
      }
      playTacticalTone('equip', settings.soundFx);
      setFriends((prev) =>
        prev.map((f) => (f.id === friendId ? { ...f, inSquad: true } : f))
      );
      showToast(`${target.callsign} joined your squad.`);
    } else {
      playTacticalTone('click', settings.soundFx);
      setFriends((prev) =>
        prev.map((f) => (f.id === friendId ? { ...f, inSquad: false } : f))
      );
      showToast(`${target.callsign} removed from squad.`);
    }
  };

  const handleEquipItem = (item: LoadoutItem) => {
    playTacticalTone('equip', settings.soundFx);
    setEquippedByCategory((prev) => ({
      ...prev,
      [item.category]: item.id,
    }));
    showToast(`Equipped ${item.name}`);
  };

  const handlePurchaseItem = (item: LoadoutItem) => {
    if (item.unlocked) return;
    if (typeof item.priceShards === 'number') {
      if (shards < item.priceShards) return;
      setShards((prev) => prev - item.priceShards!);
    } else if (typeof item.priceCredits === 'number') {
      if (credits < item.priceCredits) return;
      setCredits((prev) => prev - item.priceCredits!);
    }
    playTacticalTone('purchase', settings.soundFx);
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, unlocked: true } : i))
    );
    setEquippedByCategory((prev) => ({
      ...prev,
      [item.category]: item.id,
    }));
    showToast(`Acquired & equipped ${item.name}`);
  };

  const handleExchangeCreditsToShards = () => {
    if (credits < 2000) return;
    playTacticalTone('purchase', settings.soundFx);
    setCredits((prev) => prev - 2000);
    setShards((prev) => prev + 100);
    showToast('Converted 2,000 CR to +100 Apex Shards');
  };

  const handleMarkAllRead = () => {
    playTacticalTone('click', settings.soundFx);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleActionNotification = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    if (notif.type === 'invite' && notif.friendId) {
      const target = friends.find((f) => f.id === notif.friendId);
      if (target && !target.inSquad) {
        handleToggleSquad(notif.friendId);
      }
      setActiveModal(null);
    } else if (notif.type === 'reward' && notif.rewardCredits) {
      playTacticalTone('purchase', settings.soundFx);
      setCredits((prev) => prev + notif.rewardCredits!);
      showToast(`Claimed +${notif.rewardCredits} Credits`);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-dim flex justify-center">
      {/* Main Application Frame: 390-430px mobile matching Stitch directly, expanding cleanly to 1160px on desktop */}
      <div className="min-h-screen w-full max-w-[430px] lg:max-w-[1160px] bg-surface flex flex-col justify-between relative overflow-hidden border-x border-outline-variant">
        {/* Top HUD Bar */}
        <TopHudBar
          credits={credits}
          shards={shards}
          unreadCount={unreadCount}
          onOpenProfile={() => {
            playTacticalTone('click', settings.soundFx);
            setActiveModal('profile');
          }}
          onOpenStore={() => {
            playTacticalTone('click', settings.soundFx);
            setActiveTab('store');
          }}
          onOpenNotifications={() => {
            playTacticalTone('click', settings.soundFx);
            setActiveModal('notifications');
          }}
          onOpenSettings={() => {
            playTacticalTone('click', settings.soundFx);
            setActiveModal('settings');
          }}
        />

        {/* Toast Notification Banner */}
        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="absolute top-[72px] left-1/2 -translate-x-1/2 z-40 px-3.5 py-2 bg-surface-container-highest border border-primary rounded text-on-surface font-mono text-[11px] uppercase tracking-wider shadow-lg whitespace-nowrap"
          >
            {toastMsg}
          </div>
        )}

        {/* Responsive Workspace Body */}
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 min-h-0">
          {/* Left / Mobile Primary Stage */}
          <div
            className={`flex-1 flex flex-col min-h-0 lg:col-span-7 lg:border-r lg:border-outline-variant ${
              activeTab === 'lobby' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <LobbyStage
              pingMs={currentRegion.pingMs}
              regionName={currentRegion.name}
              activeMode={activeMode}
              squadMembers={squadMembers}
              equippedArmor={equippedArmor}
              equippedPrimary={equippedPrimary}
              onInviteSlotClick={() => {
                playTacticalTone('click', settings.soundFx);
                setActiveModal('squad-invite');
              }}
              onRemoveSquadmate={handleToggleSquad}
              onOpenCustomize={() => {
                playTacticalTone('click', settings.soundFx);
                setActiveTab('inventory');
              }}
            />
          </div>

          {/* Right / Mobile Tab Views + Persistent Dock */}
          <div
            className={`flex flex-col justify-between min-h-0 lg:col-span-5 bg-surface-container-lowest ${
              activeTab === 'lobby' ? '' : 'flex-1 lg:flex-initial'
            }`}
          >
            {/* Desktop Lobby Briefing Panel (when activeTab === 'lobby') */}
            {activeTab === 'lobby' && (
              <div className="hidden lg:flex flex-1 flex-col justify-between p-5 gap-4 overflow-y-auto bg-surface-dim">
                <div className="flex flex-col gap-3">
                  <div>
                    <span className="font-label text-[11px] font-semibold text-primary uppercase">
                      OPERATION BRIEFING
                    </span>
                    <h1 className="font-headline text-[22px] leading-[26px] font-bold text-on-surface mt-0.5">
                      {activeMode.title}
                    </h1>
                    <p className="font-body text-[13px] leading-5 text-on-surface-variant mt-1.5">
                      {activeMode.briefing}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2.5 bg-surface-container border border-outline-variant rounded">
                      <span className="font-label text-[11px] text-on-surface-variant block">
                        Sector
                      </span>
                      <span className="font-title text-[13px] font-bold text-on-surface">
                        {activeMode.map}
                      </span>
                    </div>
                    <div className="p-2.5 bg-surface-container border border-outline-variant rounded">
                      <span className="font-label text-[11px] text-on-surface-variant block">
                        Scale
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-on-surface tabular-nums">
                        {activeMode.players}
                      </span>
                    </div>
                    <div className="p-2.5 bg-surface-container border border-outline-variant rounded">
                      <span className="font-label text-[11px] text-on-surface-variant block">
                        Est. Queue
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-secondary tabular-nums">
                        ~{activeMode.estWaitSec}s
                      </span>
                    </div>
                  </div>
                </div>

                {/* Desktop Squad Status Summary */}
                <div className="p-3.5 bg-surface-container border border-outline-variant rounded flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase">
                      ACTIVE DEPLOYMENT UNIT
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playTacticalTone('click', settings.soundFx);
                        setActiveModal('squad-invite');
                      }}
                      className="font-label text-[11px] font-semibold text-secondary uppercase hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1"
                    >
                      MANAGE SQUAD
                    </button>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="px-2.5 py-2 bg-surface-container-high border border-primary/50 rounded flex items-center justify-between">
                      <span className="font-title text-[13px] font-bold text-on-surface">
                        VANGUARD_07 (Leader)
                      </span>
                      <span className="font-mono text-[11px] text-primary">READY</span>
                    </div>
                    {squadMembers.map((mate) => (
                      <div
                        key={mate.id}
                        className="px-2.5 py-2 bg-surface-container-high border border-secondary/50 rounded flex items-center justify-between"
                      >
                        <span className="font-title text-[13px] font-bold text-on-surface">
                          {mate.callsign}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleSquad(mate.id)}
                          className="font-mono text-[11px] text-on-surface-variant hover:text-error"
                        >
                          REMOVE
                        </button>
                      </div>
                    ))}
                    {squadMembers.length === 0 && activeMode.maxSquad > 1 && (
                      <p className="font-body text-[12px] text-on-surface-variant">
                        Open slots will auto-fill during deployment or invite from Friends.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'inventory' && (
              <InventoryView
                items={items}
                equippedByCategory={equippedByCategory}
                onEquip={handleEquipItem}
                onGoToStore={() => {
                  playTacticalTone('click', settings.soundFx);
                  setActiveTab('store');
                }}
              />
            )}

            {activeTab === 'friends' && (
              <FriendsView
                friends={friends}
                maxSquad={activeMode.maxSquad}
                currentSquadCount={1 + squadMembers.length}
                onToggleSquad={handleToggleSquad}
              />
            )}

            {activeTab === 'store' && (
              <StoreView
                items={items}
                credits={credits}
                shards={shards}
                onPurchaseItem={handlePurchaseItem}
                onExchangeCreditsToShards={handleExchangeCreditsToShards}
              />
            )}

            {/* Bottom Action Dock */}
            <BottomActionDock
              activeTab={activeTab}
              onSelectTab={(tab) => {
                playTacticalTone('click', settings.soundFx);
                setActiveTab(tab);
              }}
              activeMode={activeMode}
              matchState={matchState}
              matchElapsedSec={matchElapsedSec}
              onCycleMode={handleCycleMode}
              onOpenModeSelector={() => {
                playTacticalTone('click', settings.soundFx);
                setActiveModal('mode');
              }}
              onDeployClick={handleDeployClick}
              onCancelDeploy={handleCancelDeploy}
              hasOnlineFriends={hasOnlineFriends}
              showLaunchControls={activeTab === 'lobby'}
            />
          </div>
        </div>
      </div>

      {/* Interactive Modals */}
      {activeModal === 'notifications' && (
        <NotificationsModal
          notifications={notifications}
          onClose={() => setActiveModal(null)}
          onMarkAllRead={handleMarkAllRead}
          onActionNotification={handleActionNotification}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          settings={settings}
          onUpdateSettings={(next) => {
            playTacticalTone('click', next.soundFx);
            setSettings(next);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'profile' && (
        <ProfileModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'mode' && (
        <ModeSelectorModal
          modes={GAME_MODES}
          activeModeId={activeMode.id}
          onSelectMode={handleSelectModeById}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'squad-invite' && (
        <SquadInviteModal
          friends={friends}
          onToggleSquad={handleToggleSquad}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
