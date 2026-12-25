// Sesi permainan: engine + teks yang tampil di layar (balon ucapan, feed, SherloCat). Murni.
import {
  advance, createGame, handleEvent, ranking, voteCounts,
  type CaseSecret, type GameEvent, type GameState, type Outcome, type Phase, type SuspectId,
} from './engine/engine';

export interface CaseData {
  intro: string;
  recap: string;
  evidence: { id: string; title: string; short: string; clue: string }[];
  suspects: { id: string; name: string; alibi: string }[];
}
export type Speaker = 'sherloco' | 'holmes' | SuspectId;

/** Satu-satunya data yang dikirim ke layar: tanpa userId, atau solusi sebelum reveal. */
export interface View {
  phase: Phase;
  endsAt: number | null;
  evidenceOpen: number;
  linked: boolean;
  focus: SuspectId | null;
  votes: Record<SuspectId, number>;
  top: { name: string; xp: number }[];
  players: number;
  solution: CaseSecret | null;
  speech: { seq: number; who: Speaker; text: string };
  feed: { id: string; name: string; text: string; note: string; ok: boolean }[];
  catSeq: number;
}

const ANNOUNCE: Record<Phase, string> = {
  lobby: 'Selamat datang, Detektif! Ketik MULAI untuk bergabung.',
  registration: 'Pendaftaran dibuka. Ketik MULAI!',
  introduction: 'Ada kasus baru. Simak baik-baik, Detektif.',
  investigation: 'Ketik 1 untuk memeriksa TKP.',
  interrogation: 'Ketik 2, 3, atau 4 untuk menginterogasi tersangka.',
  analysis: 'Ketik 5 untuk menganalisis bukti.',
  deduction: 'Susun dugaanmu. Ketik ALIBI untuk mengajukan teori.',
  voting: 'Siapa pelakunya? Ketik A, B, atau C.',
  reveal: '',
  ranking: '',
  end: 'Kasus ditutup. Sampai jumpa di episode berikutnya!',
};

const NOTES: Record<Exclude<Outcome, 'ok' | 'duplicate'>, string> = {
  unknown: '', 'not-joined': 'ketik MULAI dulu', 'already-joined': 'sudah terdaftar',
  'wrong-phase': 'belum waktunya', cooldown: 'tunggu sebentar', 'nothing-left': 'sudah selesai',
  'need-evidence': 'butuh minimal 2 bukti', 'already-voted': 'suara sudah masuk',
};

export function createSession(caseData: CaseData, secret: CaseSecret) {
  let state: GameState = createGame();
  let speech: View['speech'] = { seq: 1, who: 'sherloco', text: ANNOUNCE.lobby };
  let feed: View['feed'] = [];
  let catSeq = 0;

  const say = (who: Speaker, text: string) => {
    speech = { seq: speech.seq + 1, who, text };
  };
  const suspectName = (id: string) => caseData.suspects.find((s) => s.id === id)?.name ?? id;

  return {
    phase: () => state.phase,

    chat(event: GameEvent): Outcome {
      const result = handleEvent(state, event, caseData);
      const { outcome } = result;
      if (outcome === 'duplicate') return outcome;
      state = result.state;
      const { name, text } = event;
      let note = outcome === 'ok' ? '' : NOTES[outcome];
      if (outcome === 'ok') {
        const key = text.trim().toUpperCase();
        if (key === 'MULAI') {
          note = 'bergabung';
          say('sherloco', `Detektif ${name} bergabung!`);
        } else if (key === 'BANTU') {
          note = 'panduan';
          say('holmes', 'MULAI daftar. 1 periksa TKP, 2-4 interogasi, 5 analisis, A/B/C pilih.');
        } else if (key === '1') {
          note = 'petunjuk';
          catSeq += 1;
          say('holmes', `${name}: ${caseData.evidence[state.evidenceOpen - 1].clue}`);
        } else if (key === '5') {
          note = 'analisis';
          say('sherloco', 'Mari hubungkan petunjuk yang sudah kita temukan.');
        } else if (key === 'ALIBI') {
          note = 'mengajukan teori';
          say('sherloco', `Teori menarik, ${name}. Buktinya mana?`);
        } else if (key === 'A' || key === 'B' || key === 'C') {
          note = `memilih ${key}`;
        } else if (state.focus) {
          const suspect = caseData.suspects.find((s) => s.id === state.focus)!;
          note = `interogasi ${suspect.name}`;
          say(state.focus, suspect.alibi);
        }
      }
      feed = [...feed, { id: event.eventId, name, text, note, ok: outcome === 'ok' }].slice(-4);
      return outcome;
    },

    advance() {
      const before = state.phase;
      state = advance(state, secret);
      if (state.phase === before) return;
      // bukti yang belum ditemukan dibuka (tanpa XP) agar kasus selalu bisa dipecahkan
      if (before === 'investigation') state = { ...state, evidenceOpen: caseData.evidence.length };
      if (state.phase === 'reveal') {
        say('sherloco', `Pelakunya ${suspectName(secret.culprit)}! ${secret.explanation}`.slice(0, 240));
      } else if (state.phase === 'ranking') {
        const best = ranking(state)[0];
        say('holmes', best ? `Detektif terbaik: ${best.name}, ${best.xp} XP!` : 'Belum ada detektif.');
      } else {
        const fromCase = state.phase === 'introduction' ? caseData.intro
          : state.phase === 'deduction' ? caseData.recap : undefined;
        say('sherloco', fromCase ?? ANNOUNCE[state.phase]);
      }
    },

    reset() {
      state = createGame();
      feed = [];
      catSeq = 0;
      say('sherloco', ANNOUNCE.lobby);
    },

    view(endsAt: number | null): View {
      return {
        phase: state.phase,
        endsAt,
        evidenceOpen: state.evidenceOpen,
        linked: state.linked,
        focus: state.phase === 'reveal' ? secret.culprit : state.focus,
        votes: voteCounts(state),
        top: ranking(state).slice(0, 4).map(({ name, xp }) => ({ name, xp })),
        players: Object.keys(state.players).length,
        solution: state.solution,
        speech,
        feed,
        catSeq,
      };
    },
  };
}
