import { GameMode, MatchState, NavTab } from '../types';

interface BottomActionDockProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  activeMode: GameMode;
  matchState: MatchState;
  matchElapsedSec: number;
  onCycleMode: () => void;
  onOpenModeSelector: () => void;
  onDeployClick: () => void;
  onCancelDeploy: () => void;
  hasOnlineFriends: boolean;
  showLaunchControls: boolean;
}

export function BottomActionDock({
  activeTab,
  onSelectTab,
  activeMode,
  matchState,
  matchElapsedSec,
  onCycleMode,
  onOpenModeSelector,
  onDeployClick,
  onCancelDeploy,
  hasOnlineFriends,
  showLaunchControls,
}: BottomActionDockProps) {
  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section className="relative z-20 bg-surface-container-lowest border-t border-outline-variant flex flex-col">
      {showLaunchControls && (
        <div className="px-4 py-3 flex flex-col gap-2">
          {/* Mode Selector Card */}
          <div className="w-full bg-surface-container-high border border-outline-variant rounded p-3 flex items-center justify-between gap-3 transition-colors duration-100 hover:border-primary">
            <button
              type="button"
              onClick={onOpenModeSelector}
              className="flex flex-col gap-0.5 min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
            >
              <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary uppercase">
                ACTIVE MODE
              </span>
              <h2 className="font-title text-[15px] leading-5 tracking-[0.2px] font-bold text-on-surface truncate">
                {activeMode.title}
              </h2>
              <p className="font-body text-[12px] leading-4 tracking-[0.1px] text-on-surface-variant truncate">
                {activeMode.meta}
              </p>
            </button>

            <button
              type="button"
              onClick={onCycleMode}
              aria-label="Switch game mode"
              className="flex items-center gap-1.5 px-2.5 py-2 min-h-[40px] shrink-0 text-on-surface-variant hover:text-primary bg-surface-container rounded border border-outline-variant/60 hover:border-primary transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold uppercase">
                SWITCH
              </span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                swap_horiz
              </span>
            </button>
          </div>

          {/* Primary Play CTA / Active Matchmaking State */}
          {matchState === 'idle' ? (
            <button
              type="button"
              onClick={onDeployClick}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] bg-primary-container text-on-primary-container font-headline text-[14px] leading-[18px] font-bold uppercase tracking-wider rounded border border-primary transition-all duration-100 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary active:scale-[0.98]"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-[20px]"
                aria-hidden="true"
              >
                play_arrow
              </span>
              <span>DEPLOY MATCH</span>
            </button>
          ) : (
            <div className="w-full bg-surface-container-high border border-primary rounded p-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    matchState === 'ready' ? 'bg-success' : 'bg-primary-container animate-pulse'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-[12px] font-bold uppercase tracking-wider text-primary truncate">
                    {matchState === 'searching' && 'SEARCHING DROPZONE'}
                    {matchState === 'locking' && 'LOCKING SQUAD TELEMETRY'}
                    {matchState === 'ready' && 'MATCH READY · DEPLOYING'}
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                    {activeMode.map} · {formatTimer(matchElapsedSec)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onCancelDeploy}
                className="px-3 py-2 min-h-[38px] rounded bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-error hover:text-error font-label text-[11px] font-semibold uppercase tracking-wider transition-colors duration-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {matchState === 'ready' ? 'DISMISS' : 'CANCEL'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Bottom Navigation */}
      <nav
        aria-label="Main lobby navigation"
        className="grid grid-cols-4 border-t border-outline-variant bg-surface-container-low"
      >
        {(
          [
            { id: 'lobby', label: 'Lobby', icon: 'home' },
            { id: 'inventory', label: 'Inventory', icon: 'backpack' },
            { id: 'friends', label: 'Friends', icon: 'group', dot: hasOnlineFriends },
            { id: 'store', label: 'Store', icon: 'storefront' },
          ] as const
        ).map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 py-2.5 min-h-[56px] transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary ${
                isActive
                  ? 'text-primary border-t-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface border-t-2 border-transparent'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold uppercase">
                {item.label}
              </span>
              {'dot' in item && item.dot && (
                <span
                  className="absolute top-2 right-[22%] w-2 h-2 rounded-full bg-success"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </nav>
    </section>
  );
}
