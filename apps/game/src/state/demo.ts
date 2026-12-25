// Logika DEMO Phase 1 untuk menggerakkan visual. Fase permainan, skor resmi,
// dan penyimpanan baru dibuat di Phase 2-3 (di backend).
import { caseData, type SuspectId } from '../case';
import { parseCommand } from './commands';

export interface ChatEvent {
  eventId: string;
  userId: string;
  name: string;
  text: string;
}

export type Speaker = 'sherloco' | 'holmes' | SuspectId;

export interface DemoState {
  players: Record<string, { name: string; xp: number }>;
  evidenceOpen: number;
  linked: boolean;
  votes: Record<string, SuspectId>;
  focus: SuspectId | null;
  speech: { seq: number; who: Speaker; text: string };
  feed: { id: string; name: string; text: string; note: string; ok: boolean }[];
  seen: string[];
  catSeq: number;
}

export const XP_EVIDENCE = 10;

export const initialState: DemoState = {
  players: {},
  evidenceOpen: 0,
  linked: false,
  votes: {},
  focus: null,
  speech: { seq: 1, who: 'sherloco', text: 'Selamat datang, Detektif! Ketik MULAI untuk bergabung.' },
  feed: [],
  seen: [],
  catSeq: 0,
};

export function applyChat(state: DemoState, event: ChatEvent): DemoState {
  if (state.seen.includes(event.eventId)) return state;

  const next: DemoState = { ...state, seen: [...state.seen, event.eventId].slice(-1000) };
  const command = parseCommand(event.text);
  const player = state.players[event.userId];
  const log = (note: string, ok = true) => {
    const item = { id: event.eventId, name: event.name, text: event.text, note, ok };
    next.feed = [...state.feed, item].slice(-4);
  };
  const say = (who: Speaker, text: string) => {
    next.speech = { seq: state.speech.seq + 1, who, text };
  };

  if (!command) {
    log('', false);
    return next;
  }
  if (command.type === 'help') {
    log('panduan');
    say('holmes', 'MULAI untuk daftar. 1 periksa TKP, 2-4 interogasi, 5 analisis, A/B/C pilih tersangka.');
    return next;
  }
  if (command.type === 'join') {
    if (player) {
      log('sudah terdaftar', false);
      return next;
    }
    next.players = { ...state.players, [event.userId]: { name: event.name, xp: 0 } };
    log('bergabung');
    say('sherloco', `Detektif ${event.name} bergabung!`);
    return next;
  }
  if (!player) {
    log('ketik MULAI dulu', false);
    return next;
  }

  switch (command.type) {
    case 'scene': {
      const evidence = caseData.evidence[state.evidenceOpen];
      if (!evidence) {
        log('semua bukti sudah terbuka', false);
        break;
      }
      next.evidenceOpen = state.evidenceOpen + 1;
      next.players = { ...state.players, [event.userId]: { ...player, xp: player.xp + XP_EVIDENCE } };
      next.catSeq = state.catSeq + 1;
      next.focus = null;
      log(`+${XP_EVIDENCE} XP`);
      say('holmes', `${event.name} menemukan petunjuk: ${evidence.title}.`);
      break;
    }
    case 'interrogate': {
      const suspect = caseData.suspects.find((s) => s.id === command.suspect)!;
      next.focus = suspect.id;
      log(`interogasi ${suspect.name}`);
      say(suspect.id, suspect.alibi);
      break;
    }
    case 'analyze':
      if (state.evidenceOpen < 2) {
        log('butuh minimal 2 bukti', false);
      } else {
        next.linked = true;
        log('analisis');
        say('sherloco', 'Mari hubungkan petunjuk yang sudah kita temukan.');
      }
      break;
    case 'vote':
      if (state.votes[event.userId]) {
        log('suara sudah masuk', false);
      } else {
        next.votes = { ...state.votes, [event.userId]: command.suspect };
        log(`memilih ${command.suspect}`);
      }
      break;
    case 'theory':
      log('mengajukan teori');
      say('sherloco', `Teori menarik, ${event.name}. Buktinya mana?`);
      break;
  }
  return next;
}

export function topPlayers(state: DemoState, limit = 4) {
  return Object.values(state.players)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, limit);
}

export function voteCounts(state: DemoState): Record<SuspectId, number> {
  const counts = { A: 0, B: 0, C: 0 };
  for (const vote of Object.values(state.votes)) counts[vote] += 1;
  return counts;
}
