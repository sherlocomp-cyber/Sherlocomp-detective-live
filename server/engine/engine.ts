// Game Engine Phase 2: murni (tanpa jaringan, waktu, atau TikTok) agar bisa diuji penuh.
// Berjalan di backend. Solusi kasus hanya diberikan ke advance(), tidak disimpan di state
// sampai fase reveal.
import { parseCommand, type Command } from '../../apps/game/src/state/commands';

export const PHASES = [
  'lobby', 'registration', 'introduction', 'investigation', 'interrogation',
  'analysis', 'deduction', 'voting', 'reveal', 'ranking', 'end',
] as const;
export type Phase = (typeof PHASES)[number];

/** Panduan durasi (detik) dari MASTER-HANDOFF 6.2; total 40 menit. */
export const PHASE_SECONDS: Record<Phase, number> = {
  lobby: 60, registration: 120, introduction: 240, investigation: 480, interrogation: 480,
  analysis: 240, deduction: 180, voting: 180, reveal: 300, ranking: 120, end: 0,
};

export const XP = { evidence: 10, analysis: 25, culprit: 100, firstSolve: 150 } as const;
export const COOLDOWN_MS = 3000;

export type SuspectId = 'A' | 'B' | 'C';

export interface CasePublic {
  evidence: { id: string; title: string }[];
}
export interface CaseSecret {
  culprit: SuspectId;
  explanation: string;
}
export interface GameEvent {
  eventId: string;
  userId: string;
  name: string;
  text: string;
  /** waktu event diterima, milidetik */
  at: number;
}
export interface ScoreEntry {
  userId: string;
  xp: number;
  reason: keyof typeof XP;
}
export interface GameState {
  phase: Phase;
  players: Record<string, { name: string; xp: number; lastAt: number | null }>;
  evidenceOpen: number;
  linked: boolean;
  focus: SuspectId | null;
  /** array, bukan objek: urutan harus tetap walau userId berupa angka */
  votes: { userId: string; suspect: SuspectId }[];
  solution: CaseSecret | null;
  seen: string[];
  /** jejak audit skor */
  scores: ScoreEntry[];
}

export type Outcome =
  | 'ok' | 'duplicate' | 'unknown' | 'not-joined' | 'already-joined'
  | 'wrong-phase' | 'cooldown' | 'nothing-left' | 'need-evidence' | 'already-voted';

export const createGame = (): GameState => ({
  phase: 'lobby', players: {}, evidenceOpen: 0, linked: false, focus: null,
  votes: [], solution: null, seen: [], scores: [],
});

const ALLOWED: Record<Command['type'], readonly Phase[]> = {
  join: ['lobby', 'registration'],
  scene: ['investigation'],
  interrogate: ['interrogation'],
  analyze: ['analysis'],
  theory: ['deduction'],
  vote: ['voting'],
  help: PHASES,
};

function award(state: GameState, userId: string, reason: keyof typeof XP): GameState {
  const player = state.players[userId];
  return {
    ...state,
    players: { ...state.players, [userId]: { ...player, xp: player.xp + XP[reason] } },
    scores: [...state.scores, { userId, xp: XP[reason], reason }],
  };
}

export function handleEvent(
  state: GameState,
  event: GameEvent,
  caseData: CasePublic,
): { state: GameState; outcome: Outcome } {
  if (state.seen.includes(event.eventId)) return { state, outcome: 'duplicate' };
  const next: GameState = { ...state, seen: [...state.seen, event.eventId].slice(-5000) };
  const reply = (outcome: Outcome, result = next) => ({ state: result, outcome });

  const command = parseCommand(event.text);
  if (!command) return reply('unknown');
  if (!ALLOWED[command.type].includes(state.phase)) return reply('wrong-phase');
  if (command.type === 'help') return reply('ok');

  const { userId } = event;
  const player = Object.hasOwn(state.players, userId) ? state.players[userId] : undefined;
  if (command.type === 'join') {
    if (player) return reply('already-joined');
    next.players = { ...state.players, [userId]: { name: event.name, xp: 0, lastAt: null } };
    return reply('ok');
  }
  if (!player) return reply('not-joined');
  if (player.lastAt !== null && event.at - player.lastAt < COOLDOWN_MS) return reply('cooldown');
  next.players = { ...state.players, [userId]: { ...player, lastAt: event.at } };

  switch (command.type) {
    case 'scene':
      if (state.evidenceOpen >= caseData.evidence.length) return reply('nothing-left');
      next.evidenceOpen = state.evidenceOpen + 1;
      return reply('ok', award(next, userId, 'evidence'));
    case 'interrogate':
      next.focus = command.suspect;
      return reply('ok');
    case 'analyze':
      if (state.evidenceOpen < 2) return reply('need-evidence');
      if (state.linked) return reply('nothing-left');
      next.linked = true;
      return reply('ok', award(next, userId, 'analysis'));
    case 'theory':
      return reply('ok');
    case 'vote':
      if (state.votes.some((v) => v.userId === userId)) return reply('already-voted');
      next.votes = [...state.votes, { userId, suspect: command.suspect }];
      return reply('ok');
  }
}

/** Pindah ke fase berikutnya (dipicu operator atau timer). Skor tebakan dihitung saat reveal. */
export function advance(state: GameState, secret: CaseSecret): GameState {
  const phase = PHASES[PHASES.indexOf(state.phase) + 1];
  if (!phase) return state;
  let next: GameState = { ...state, phase, focus: null };
  if (phase === 'reveal') {
    next.solution = secret;
    const winners = state.votes.filter((v) => v.suspect === secret.culprit);
    winners.forEach((winner, i) => {
      next = award(next, winner.userId, 'culprit');
      if (i === 0) next = award(next, winner.userId, 'firstSolve');
    });
  }
  return next;
}

export function voteCounts(state: GameState): Record<SuspectId, number> {
  const counts = { A: 0, B: 0, C: 0 };
  for (const { suspect } of state.votes) counts[suspect] += 1;
  return counts;
}

export function ranking(state: GameState) {
  return Object.entries(state.players)
    .map(([userId, { name, xp }]) => ({ userId, name, xp }))
    .sort((a, b) => b.xp - a.xp);
}
