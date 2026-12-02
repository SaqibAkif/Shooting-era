import { useState } from 'react';
import { LoadoutCategory, LoadoutItem } from '../types';

interface InventoryViewProps {
  items: LoadoutItem[];
  equippedByCategory: Record<LoadoutCategory, string>;
  onEquip: (item: LoadoutItem) => void;
  onGoToStore: () => void;
}

const CATEGORIES: { id: LoadoutCategory; label: string; icon: string }[] = [
  { id: 'armor', label: 'Armor', icon: 'shield' },
  { id: 'primary', label: 'Primary', icon: 'target' },
  { id: 'sidearm', label: 'Sidearm', icon: 'flash_on' },
  { id: 'emblem', label: 'Emblem', icon: 'military_tech' },
];

export function InventoryView({
  items,
  equippedByCategory,
  onEquip,
  onGoToStore,
}: InventoryViewProps) {
  const [activeCategory, setActiveCategory] = useState<LoadoutCategory>('armor');

  const filtered = items.filter((item) => item.category === activeCategory);
  const equippedItem =
    items.find((i) => i.id === equippedByCategory[activeCategory]) || filtered[0];

  return (
    <div className="flex-1 flex flex-col bg-surface-dim overflow-y-auto">
      {/* Header Banner */}
      <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2">
        <div>
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary uppercase block">
            ARMORY & LOADOUT
          </span>
          <h1 className="font-headline text-[18px] leading-[22px] font-bold text-on-surface">
            Operative Gear
          </h1>
        </div>
        <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
          {items.filter((i) => i.unlocked).length}/{items.length} UNLOCKED
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="px-4 py-2.5 bg-surface-container-lowest border-b border-outline-variant grid grid-cols-4 gap-1.5">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center justify-center gap-1.5 px-2 py-2 min-h-[40px] rounded border font-label text-[11px] font-semibold uppercase tracking-[0.4px] transition-colors duration-100 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                isSelected
                  ? 'bg-surface-container-high border-primary text-primary'
                  : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                {cat.icon}
              </span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Equipped Summary */}
      {equippedItem && (
        <div className="mx-4 mt-3 p-3 bg-surface-container border border-outline-variant rounded flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-label text-[11px] font-semibold text-secondary uppercase">
                CURRENTLY EQUIPPED · {equippedItem.tier}
              </span>
              <h2 className="font-title text-[15px] font-bold text-on-surface mt-0.5">
                {equippedItem.name}
              </h2>
            </div>
            <span
              className="w-2.5 h-2.5 rounded-sm mt-1 shrink-0"
              style={{ backgroundColor: equippedItem.accentHex }}
              aria-hidden="true"
            />
          </div>
          <p className="font-body text-[12px] leading-4 text-on-surface-variant">
            {equippedItem.description}
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {equippedItem.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-on-surface-variant truncate">{stat.label}</span>
                  <span className="font-mono text-on-surface tabular-nums">{stat.value}</span>
                </div>
                <div className="h-1 w-full bg-surface-container-highest rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-primary-container transition-all duration-200"
                    style={{ width: `${stat.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loadout Item List */}
      <div className="p-4 flex flex-col gap-2.5">
        {filtered.map((item) => {
          const isEquipped = equippedByCategory[item.category] === item.id;
          return (
            <div
              key={item.id}
              className={`p-3 rounded border transition-colors duration-100 flex flex-col gap-2 ${
                isEquipped
                  ? 'bg-surface-container-high border-primary'
                  : 'bg-surface-container-low border-outline-variant'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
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
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant mt-0.5 font-mono">
                    <span>{item.tier}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {item.stats.map((s) => `${s.label.split(' ')[0]} ${s.value}`).join(' / ')}
                    </span>
                  </div>
                </div>

                {item.unlocked ? (
                  <button
                    type="button"
                    disabled={isEquipped}
                    onClick={() => onEquip(item)}
                    className={`px-3 py-2 min-h-[38px] rounded font-label text-[11px] font-semibold uppercase tracking-[0.4px] shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                      isEquipped
                        ? 'bg-surface-container-lowest border border-primary text-primary cursor-default'
                        : 'bg-primary-container text-on-primary-container border border-primary hover:bg-primary'
                    }`}
                  >
                    {isEquipped ? 'EQUIPPED' : 'EQUIP'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToStore}
                    className="px-3 py-2 min-h-[38px] rounded bg-surface-container border border-outline-variant text-secondary hover:border-secondary font-label text-[11px] font-semibold uppercase tracking-[0.4px] shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    STORE
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
