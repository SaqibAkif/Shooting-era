import { OPERATIVE_SHOWCASE_URL } from '../data/gameData';
import { FriendOperative, GameMode, LoadoutItem } from '../types';
import { TacticalImage } from './TacticalImage';

interface LobbyStageProps {
  pingMs: number;
  regionName: string;
  activeMode: GameMode;
  squadMembers: FriendOperative[];
  equippedArmor: LoadoutItem;
  equippedPrimary: LoadoutItem;
  onInviteSlotClick: () => void;
  onRemoveSquadmate: (friendId: string) => void;
  onOpenCustomize: () => void;
}

export function LobbyStage({
  pingMs,
  regionName,
  activeMode,
  squadMembers,
  equippedArmor,
  equippedPrimary,
  onInviteSlotClick,
  onRemoveSquadmate,
  onOpenCustomize,
}: LobbyStageProps) {
  const maxSquad = activeMode.maxSquad;
  const visibleSquad = squadMembers.slice(0, Math.max(0, maxSquad - 1));
  const emptySlotCount = Math.max(0, maxSquad - 1 - visibleSquad.length);

  return (
    <main className="relative flex-1 flex flex-col justify-between min-h-[420px] lg:min-h-[560px] bg-surface-dim overflow-hidden">
      {/* Operative 3D Render */}
      <TacticalImage
        src={OPERATIVE_SHOWCASE_URL}
        alt="Equipped tactical operative in matte charcoal armor"
        fallbackLabel="VANGUARD_07 · OPERATIVE STAGE"
        fallbackIcon="person_shield"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Subtle Scrims for HUD Legibility */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-surface-dim/85 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface via-surface/75 to-transparent pointer-events-none" />

      {/* Stage Top Telemetry */}
      <div className="relative z-10 px-4 pt-3 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-2 py-1 bg-surface-container-lowest/85 border border-outline-variant rounded-sm">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary uppercase whitespace-nowrap">
            SEASON 04 · APEX
          </span>
        </div>

        <div
          title={regionName}
          className="inline-flex items-center gap-1.5 px-2 py-1 bg-surface-container-lowest/85 border border-outline-variant rounded-sm"
        >
          <span
            role="status"
            aria-label="Server latency optimal"
            className="inline-block w-2 h-2 rounded-full bg-success shrink-0"
          />
          <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] font-medium text-on-surface tabular-nums whitespace-nowrap">
            {pingMs} ms
          </span>
        </div>
      </div>

      {/* Desktop Equipped Loadout Floating Strip (hidden on mobile to match Stitch mobile screen cleanly) */}
      <div className="hidden lg:flex relative z-10 px-4 my-auto justify-end pointer-events-none">
        <div className="bg-surface-container-lowest/85 border border-outline-variant rounded p-3 flex flex-col gap-2 max-w-[230px] pointer-events-auto">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-secondary uppercase">
            EQUIPPED LOADOUT
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-title text-[13px] font-bold text-on-surface truncate">
              {equippedArmor.name}
            </span>
            <span className="font-body text-[12px] text-on-surface-variant truncate">
              {equippedPrimary.name}
            </span>
          </div>
        </div>
      </div>

      {/* Stage Bottom Controls: Squad Slots + Customize */}
      <div className="relative z-10 px-4 pb-3 flex items-end justify-between gap-2">
        {/* Squad Readiness Slots */}
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-on-surface-variant uppercase">
            {maxSquad === 1 ? 'SOLO · 1/1' : `SQUAD · ${1 + visibleSquad.length}/${maxSquad}`}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="w-10 h-10 rounded bg-surface-container-high border border-primary flex items-center justify-center">
              <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary">
                YOU
              </span>
            </div>

            {visibleSquad.map((mate) => (
              <button
                key={mate.id}
                type="button"
                onClick={() => onRemoveSquadmate(mate.id)}
                title={`${mate.callsign} — Click to remove from squad`}
                aria-label={`Remove ${mate.callsign} from squad`}
                className="w-10 h-10 rounded bg-surface-container-high/95 border border-secondary flex flex-col items-center justify-center text-secondary transition-colors duration-100 hover:border-error hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span className="font-mono text-[11px] font-semibold leading-none">
                  {mate.callsign.slice(0, 3)}
                </span>
                <span className="font-mono text-[9px] text-on-surface-variant leading-none mt-0.5">
                  RDY
                </span>
              </button>
            ))}

            {Array.from({ length: emptySlotCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={onInviteSlotClick}
                aria-label={`Invite squadmate to slot ${visibleSquad.length + idx + 2}`}
                className="w-10 h-10 rounded bg-surface-container-lowest/85 border border-outline-variant border-dashed flex items-center justify-center text-on-surface-variant hover:border-secondary hover:text-secondary transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Character Customization Trigger */}
        <button
          type="button"
          onClick={onOpenCustomize}
          className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[42px] bg-surface-container-lowest/90 text-on-surface font-headline text-[14px] leading-[18px] tracking-[0.5px] font-bold uppercase rounded border border-outline-variant transition-colors duration-100 hover:bg-surface-container-high hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
            checkroom
          </span>
          <span>CUSTOMIZE</span>
        </button>
      </div>
    </main>
  );
}
