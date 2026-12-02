import { FriendOperative, GameMode, LoadoutItem, NotificationItem, ServerRegion } from '../types';

export const PLAYER_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAstgfmwkVvkdv1cUwTBukf3NRGuNua3pqBO8KCyQcjfP7BUR_vc8XBwdwoRdU9B-QnOTEgXhX2lDj9gciRoRUl7dp5jufv73EPFoTvjhk5uhlq3ous2EM5pH6_g-E6R2I3jFTnIiEI3njiR271Q6m4bB5DL7KrdVm_S4KqBVSQVRFlKvL19ZeYyZ6ToAiXj62CxHBwXhrM8qpRq_xnESBvwBRZcza1XtLaHcERuSIv4M6oCVdrJ8q3';

export const OPERATIVE_SHOWCASE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAmdF0mIK9pVxDCi_4zqMbNtReirJUhaD6hw8RLFFoAKD1M4ebjET1ZR5RylzVU754V6ftD9PSx5bvUdHzROv0enUSnGAt1S7zxZxCKCvOVJlGwBYjx8HdgoBloIyENqn3GWoIlLUq1-S34XzBfYV3D6YVA4iUt4OTTPxbwvXBktRvxej2KsgINXeGbQpf6rcwECTsW-ziqCg1icMQ8KmEFa0V1IreblUNgibeRdLe7VuBLNx_uTbz1ES7z-w0';

export const GAME_MODES: GameMode[] = [
  {
    id: 'br-squad',
    title: 'Battle Royale · Squad',
    meta: '50 Players · Obsidian Ridge',
    map: 'Obsidian Ridge',
    maxSquad: 4,
    players: '50 Players',
    briefing: 'High-altitude volcanic basin. Coordinated 4-operative drops with shrinking perimeter rings.',
    estWaitSec: 12,
  },
  {
    id: 'br-solo',
    title: 'Battle Royale · Solo',
    meta: '50 Players · Obsidian Ridge',
    map: 'Obsidian Ridge',
    maxSquad: 1,
    players: '50 Players',
    briefing: 'Lone operative extraction. Zero squad revives; scavenged kinetic armor and tactical recon.',
    estWaitSec: 9,
  },
  {
    id: 'tdm-5v5',
    title: 'Team Deathmatch',
    meta: '5v5 · Freight Yard',
    map: 'Freight Yard',
    maxSquad: 4,
    players: '5v5',
    briefing: 'Close-quarters cargo terminal skirmish. First strike unit to 60 eliminations secures sector.',
    estWaitSec: 6,
  },
  {
    id: 'survival-hc',
    title: 'Survival · Hardcore',
    meta: '24 Players · Iron Perimeter',
    map: 'Iron Perimeter',
    maxSquad: 4,
    players: '24 Players',
    briefing: 'Minimal HUD telemetry, lethal ballistics, and thermal storm fronts across fortified bunkers.',
    estWaitSec: 18,
  },
];

export const INITIAL_LOADOUT_ITEMS: LoadoutItem[] = [
  {
    id: 'armor-obsidian',
    name: 'Obsidian Mk-IV Rig',
    category: 'armor',
    tier: 'Apex',
    description: 'Matte charcoal composite plating with reinforced clavicle servos and thermal dampening.',
    stats: [
      { label: 'Ballistic Rating', value: 88 },
      { label: 'Mobility', value: 82 },
      { label: 'Thermal Shield', value: 76 },
    ],
    unlocked: true,
    accentHex: '#FF9F1C',
  },
  {
    id: 'armor-valkyrie',
    name: 'Valkyrie Recon Chassis',
    category: 'armor',
    tier: 'Tactical',
    description: 'Lightweight carbon weave tailored for rapid flank maneuvers and silent footsteps.',
    stats: [
      { label: 'Ballistic Rating', value: 72 },
      { label: 'Mobility', value: 95 },
      { label: 'Thermal Shield', value: 68 },
    ],
    unlocked: true,
    accentHex: '#7BD0FF',
  },
  {
    id: 'armor-bastion',
    name: 'Bastion Breach Exo',
    category: 'armor',
    tier: 'Apex',
    description: 'Heavy siege harness built for front-line shock absorption in Freight Yard corridors.',
    stats: [
      { label: 'Ballistic Rating', value: 96 },
      { label: 'Mobility', value: 64 },
      { label: 'Thermal Shield', value: 90 },
    ],
    unlocked: false,
    priceCredits: 4200,
    accentHex: '#FFC68B',
  },
  {
    id: 'primary-kestrel',
    name: 'Kestrel-7 Carbine',
    category: 'primary',
    tier: 'Apex',
    description: 'Modular 6.8mm tactical rifle with low-recoil gas piston and integrated reflex sight.',
    stats: [
      { label: 'Impact', value: 78 },
      { label: 'Fire Rate', value: 84 },
      { label: 'Stability', value: 89 },
    ],
    unlocked: true,
    accentHex: '#FF9F1C',
  },
  {
    id: 'primary-viper',
    name: 'Viper-X Rail Marksman',
    category: 'primary',
    tier: 'Apex',
    description: 'High-velocity magnetic accelerator rifle built for long-range ridge suppression.',
    stats: [
      { label: 'Impact', value: 94 },
      { label: 'Fire Rate', value: 46 },
      { label: 'Stability', value: 85 },
    ],
    unlocked: true,
    accentHex: '#7BD0FF',
  },
  {
    id: 'primary-spectre-smg',
    name: 'Spectre Vector SMG',
    category: 'primary',
    tier: 'Tactical',
    description: 'Compact PDW tuned for extreme close-range burst output and rapid magazine swaps.',
    stats: [
      { label: 'Impact', value: 64 },
      { label: 'Fire Rate', value: 96 },
      { label: 'Stability', value: 79 },
    ],
    unlocked: false,
    priceCredits: 2800,
    accentHex: '#6EE7B7',
  },
  {
    id: 'sidearm-talon',
    name: 'Talon .45 Tactical',
    category: 'sidearm',
    tier: 'Standard',
    description: 'Suppressed semi-auto sidearm with tritium iron sights and flared magwell.',
    stats: [
      { label: 'Impact', value: 62 },
      { label: 'Draw Speed', value: 92 },
      { label: 'Precision', value: 81 },
    ],
    unlocked: true,
    accentHex: '#C6C6CA',
  },
  {
    id: 'sidearm-arc',
    name: 'Arc-9 Burst Pistol',
    category: 'sidearm',
    tier: 'Apex',
    description: 'Three-round burst sidearm engineered to finish armored targets in tight rooms.',
    stats: [
      { label: 'Impact', value: 74 },
      { label: 'Draw Speed', value: 86 },
      { label: 'Precision', value: 78 },
    ],
    unlocked: false,
    priceShards: 120,
    accentHex: '#7BD0FF',
  },
  {
    id: 'emblem-vanguard',
    name: 'Vanguard Crest · S04',
    category: 'emblem',
    tier: 'Apex',
    description: 'Season 04 Apex II combat insignia etched in brushed tungsten and amber.',
    stats: [
      { label: 'Season Prestige', value: 90 },
    ],
    unlocked: true,
    accentHex: '#FF9F1C',
  },
  {
    id: 'emblem-eclipse',
    name: 'Eclipse Division Patch',
    category: 'emblem',
    tier: 'Tactical',
    description: 'Night-operations tactical patch awarded for Obsidian Ridge extractions.',
    stats: [
      { label: 'Season Prestige', value: 84 },
    ],
    unlocked: false,
    priceShards: 80,
    accentHex: '#90DAFF',
  },
];

export const INITIAL_FRIENDS: FriendOperative[] = [
  {
    id: 'fr-spectre',
    callsign: 'SPECTRE_09',
    rank: 'APEX I',
    level: 44,
    status: 'online',
    activity: 'In Main Lobby · Ready',
    inSquad: false,
    kdRatio: '2.18',
  },
  {
    id: 'fr-kestrel',
    callsign: 'KESTREL_VX',
    rank: 'APEX III',
    level: 39,
    status: 'online',
    activity: 'Armory Loadout',
    inSquad: false,
    kdRatio: '1.84',
  },
  {
    id: 'fr-nomad',
    callsign: 'NOMAD_14',
    rank: 'VETERAN I',
    level: 36,
    status: 'in-match',
    activity: 'Obsidian Ridge · 14m',
    inSquad: false,
    kdRatio: '1.62',
  },
  {
    id: 'fr-helion',
    callsign: 'HELION_02',
    rank: 'APEX II',
    level: 41,
    status: 'online',
    activity: 'In Main Lobby · Ready',
    inSquad: false,
    kdRatio: '1.95',
  },
  {
    id: 'fr-echo',
    callsign: 'ECHO_ZERO',
    rank: 'VETERAN III',
    level: 28,
    status: 'offline',
    activity: 'Last online 3h ago',
    inSquad: false,
    kdRatio: '1.41',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Squad Invite · SPECTRE_09',
    detail: 'Inviting you to drop into Battle Royale · Squad on Obsidian Ridge.',
    timeAgo: '2m ago',
    read: false,
    type: 'invite',
    friendId: 'fr-spectre',
  },
  {
    id: 'notif-2',
    title: 'Season 04 Supply Crate',
    detail: 'Weekly tactical deployment bonus ready to claim (+600 Credits).',
    timeAgo: '18m ago',
    read: false,
    type: 'reward',
    rewardCredits: 600,
  },
  {
    id: 'notif-3',
    title: 'Apex II Standing Confirmed',
    detail: 'Division leaderboard snapshot locked. Top 4% regional placement.',
    timeAgo: '1h ago',
    read: false,
    type: 'system',
  },
];

export const SERVER_REGIONS: ServerRegion[] = [
  { id: 'na-west', name: 'US-West (Oregon)', pingMs: 28 },
  { id: 'na-east', name: 'US-East (Virginia)', pingMs: 46 },
  { id: 'eu-central', name: 'EU-Central (Frankfurt)', pingMs: 84 },
  { id: 'ap-east', name: 'Asia-Pacific (Tokyo)', pingMs: 62 },
];

export const CAREER_HISTORY = [
  { id: 'm1', mode: 'Battle Royale · Squad', map: 'Obsidian Ridge', placement: '#1 Victory', kills: 9, damage: '2,410', delta: '+42 RP' },
  { id: 'm2', mode: 'Team Deathmatch', map: 'Freight Yard', placement: 'Win 60–48', kills: 18, damage: '3,190', delta: '+28 RP' },
  { id: 'm3', mode: 'Survival · Hardcore', map: 'Iron Perimeter', placement: '#3 Extracted', kills: 5, damage: '1,680', delta: '+19 RP' },
  { id: 'm4', mode: 'Battle Royale · Solo', map: 'Obsidian Ridge', placement: '#6 Eliminated', kills: 4, damage: '1,120', delta: '+6 RP' },
];
