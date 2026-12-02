import { LoadoutItem } from '../types';

interface StoreViewProps {
  items: LoadoutItem[];
  credits: number;
  shards: number;
  onPurchaseItem: (item: LoadoutItem) => void;
  onExchangeCreditsToShards: () => void;
}

export function StoreView({
  items,
  credits,
  shards,
  onPurchaseItem,
  onExchangeCreditsToShards,
}: StoreViewProps) {
  const storeItems = items.filter((item) => item.priceCredits || item.priceShards);

  return (
    <div className="flex-1 flex flex-col bg-surface-dim overflow-y-auto">
      <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2">
        <div>
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary uppercase block">
            SEASON 04 REQUISITION
          </span>
          <h1 className="font-headline text-[18px] leading-[22px] font-bold text-on-surface">
            Tactical Store
          </h1>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
          <span className="text-primary">{credits.toLocaleString()} CR</span>
          <span className="text-secondary">{shards} SHARDS</span>
        </div>
      </div>

      {/* Featured Requisition Card */}
      <div className="mx-4 mt-3 p-3.5 bg-surface-container-high border border-primary rounded flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-label text-[11px] font-semibold text-primary uppercase">
            FEATURED EXCHANGE
          </span>
          <span className="font-mono text-[11px] text-secondary uppercase">APEX SHARDS</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-title text-[15px] font-bold text-on-surface">
              +100 Apex Shards Pack
            </h2>
            <p className="font-body text-[12px] text-on-surface-variant">
              Convert 2,000 Credits into 100 Apex Shards for elite armory unlocks.
            </p>
          </div>
          <button
            type="button"
            disabled={credits < 2000}
            onClick={onExchangeCreditsToShards}
            className={`px-3 py-2 min-h-[40px] rounded font-label text-[11px] font-semibold uppercase tracking-[0.4px] shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              credits >= 2000
                ? 'bg-primary-container text-on-primary-container border border-primary hover:bg-primary'
                : 'bg-surface-container-lowest border border-outline-variant text-outline cursor-not-allowed'
            }`}
          >
            2,000 CR
          </button>
        </div>
      </div>

      {/* Requisition Gear List */}
      <div className="p-4 flex flex-col gap-2.5">
        <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase">
          AVAILABLE HARDWARE
        </span>
        {storeItems.map((item) => {
          const usesShards = typeof item.priceShards === 'number';
          const cost = usesShards ? item.priceShards! : item.priceCredits!;
          const canAfford = usesShards ? shards >= cost : credits >= cost;

          return (
            <div
              key={item.id}
              className="p-3 bg-surface-container-low border border-outline-variant rounded flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-sm shrink-0"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />
                  <h3 className="font-title text-[14px] font-bold text-on-surface truncate">
                    {item.name}
                  </h3>
                </div>
                <p className="font-body text-[12px] text-on-surface-variant line-clamp-2 mt-0.5">
                  {item.description}
                </p>
                <div className="font-mono text-[11px] text-on-surface-variant mt-1">
                  {item.category.toUpperCase()} · {item.tier}
                </div>
              </div>

              {item.unlocked ? (
                <span className="px-3 py-2 min-h-[38px] inline-flex items-center rounded bg-surface-container border border-outline-variant text-success font-label text-[11px] font-semibold uppercase shrink-0">
                  OWNED
                </span>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onPurchaseItem(item)}
                  className={`px-3 py-2 min-h-[38px] rounded font-mono text-[11px] font-semibold uppercase shrink-0 tabular-nums transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    canAfford
                      ? usesShards
                        ? 'bg-secondary-container text-on-secondary-container border border-secondary hover:bg-secondary'
                        : 'bg-primary-container text-on-primary-container border border-primary hover:bg-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-outline cursor-not-allowed'
                  }`}
                >
                  {usesShards ? `${cost} SHARDS` : `${cost.toLocaleString()} CR`}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
