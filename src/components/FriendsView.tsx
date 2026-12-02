import { useState } from 'react';
import { FriendOperative } from '../types';

interface FriendsViewProps {
  friends: FriendOperative[];
  maxSquad: number;
  currentSquadCount: number;
  onToggleSquad: (friendId: string) => void;
}

export function FriendsView({
  friends,
  maxSquad,
  currentSquadCount,
  onToggleSquad,
}: FriendsViewProps) {
  const [query, setQuery] = useState('');

  const filtered = friends.filter((f) =>
    f.callsign.toLowerCase().includes(query.trim().toLowerCase())
  );

  const onlineCount = friends.filter((f) => f.status !== 'offline').length;
  const squadFull = currentSquadCount >= maxSquad;

  return (
    <div className="flex-1 flex flex-col bg-surface-dim overflow-y-auto">
      <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2">
        <div>
          <span className="font-label text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-primary uppercase block">
            SOCIAL ROSTER
          </span>
          <h1 className="font-headline text-[18px] leading-[22px] font-bold text-on-surface">
            Squad & Friends
          </h1>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-on-surface-variant tabular-nums">
          <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
          <span>{onlineCount} ACTIVE</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2.5 bg-surface-container-lowest border-b border-outline-variant">
        <label className="relative flex items-center">
          <span
            className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by operative callsign..."
            aria-label="Filter friends by callsign"
            className="w-full pl-9 pr-3 py-2 min-h-[40px] bg-surface-container border border-outline-variant rounded text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary"
          />
        </label>
      </div>

      {/* Roster List */}
      <div className="p-4 flex flex-col gap-2">
        {filtered.length === 0 ? (
          <div className="p-6 text-center bg-surface-container-low border border-outline-variant rounded">
            <p className="font-body text-[13px] text-on-surface-variant">
              No operatives match "{query}".
            </p>
          </div>
        ) : (
          filtered.map((friend) => {
            const isOnline = friend.status === 'online';
            const isInMatch = friend.status === 'in-match';
            const canInvite = isOnline && (!squadFull || friend.inSquad);

            return (
              <div
                key={friend.id}
                className={`p-3 rounded border flex items-center justify-between gap-3 transition-colors duration-100 ${
                  friend.inSquad
                    ? 'bg-surface-container-high border-secondary'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0 font-mono text-[12px] font-semibold text-on-surface">
                    {friend.callsign.slice(0, 3)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-title text-[14px] font-bold text-on-surface truncate">
                        {friend.callsign}
                      </span>
                      <span className="font-mono text-[11px] text-secondary tabular-nums">
                        {friend.rank}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-on-surface-variant mt-0.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isOnline
                            ? 'bg-success'
                            : isInMatch
                            ? 'bg-primary-container'
                            : 'bg-outline'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{friend.activity}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums shrink-0">K/D {friend.kdRatio}</span>
                    </div>
                  </div>
                </div>

                {friend.inSquad ? (
                  <button
                    type="button"
                    onClick={() => onToggleSquad(friend.id)}
                    className="px-3 py-2 min-h-[38px] rounded bg-surface-container-lowest border border-secondary text-secondary hover:border-error hover:text-error font-label text-[11px] font-semibold uppercase tracking-[0.4px] shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    REMOVE
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canInvite}
                    onClick={() => onToggleSquad(friend.id)}
                    className={`px-3 py-2 min-h-[38px] rounded font-label text-[11px] font-semibold uppercase tracking-[0.4px] shrink-0 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                      canInvite
                        ? 'bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                        : 'bg-surface-container-lowest border border-outline-variant/50 text-outline cursor-not-allowed'
                    }`}
                  >
                    {!isOnline ? (isInMatch ? 'IN MATCH' : 'OFFLINE') : squadFull ? 'FULL' : 'INVITE'}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
