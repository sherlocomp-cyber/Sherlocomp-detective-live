// Server Phase 2: satu sesi permainan di memori. Engine tetap murni; waktu dan jaringan di sini.
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import {
  advance, createGame, handleEvent, PHASE_SECONDS, ranking, voteCounts,
  type CasePublic, type CaseSecret, type GameState,
} from './engine/engine';

export interface Options {
  casePublic: CasePublic;
  secret: CaseSecret;
  operatorToken: string;
  origins?: string[];
}

/** Hanya ini yang dikirim ke penonton: tanpa userId, daftar event, atau solusi sebelum reveal. */
export function publicState(state: GameState, endsAt: number | null) {
  return {
    phase: state.phase,
    endsAt,
    evidenceOpen: state.evidenceOpen,
    linked: state.linked,
    focus: state.focus,
    votes: voteCounts(state),
    top: ranking(state).slice(0, 4).map(({ name, xp }) => ({ name, xp })),
    players: Object.keys(state.players).length,
    solution: state.solution,
  };
}

const sameToken = (given: unknown, expected: string) => {
  const a = Buffer.from(typeof given === 'string' ? given : '');
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export function createGameServer({ casePublic, secret, operatorToken, origins = ['http://localhost:5173'] }: Options) {
  const http = createServer();
  const io = new Server(http, { cors: { origin: origins }, maxHttpBufferSize: 4096 });
  let state = createGame();
  let timer: NodeJS.Timeout | undefined;
  let endsAt: number | null = null;
  let auto = false;

  const broadcast = () => io.emit('state', publicState(state, endsAt));

  const schedule = () => {
    clearTimeout(timer);
    endsAt = null;
    const seconds = PHASE_SECONDS[state.phase];
    if (!auto || seconds === 0) return;
    endsAt = Date.now() + seconds * 1000;
    timer = setTimeout(next, seconds * 1000);
  };

  function next() {
    state = advance(state, secret);
    schedule();
    broadcast();
  }

  io.on('connection', (socket) => {
    socket.emit('state', publicState(state, endsAt));
    // Penonton hanya menerima state. Semua perintah di bawah khusus operator.
    if (!sameToken(socket.handshake.auth?.token, operatorToken)) return;

    socket.on('chat', (input: unknown, ack?: unknown) => {
      const { eventId, userId, name, text } = (input ?? {}) as Record<string, unknown>;
      const done = (outcome: string) => typeof ack === 'function' && ack(outcome);
      if (typeof userId !== 'string' || typeof name !== 'string' || typeof text !== 'string') return done('invalid');
      const result = handleEvent(state, {
        eventId: typeof eventId === 'string' ? eventId : randomUUID(),
        userId: userId.slice(0, 64),
        name: name.slice(0, 24),
        text: text.slice(0, 80),
        at: Date.now(),
      }, casePublic);
      state = result.state;
      broadcast();
      done(result.outcome);
    });
    socket.on('advance', next);
    socket.on('auto', (on: unknown) => {
      auto = on === true;
      schedule();
      broadcast();
    });
    socket.on('reset', () => {
      state = createGame();
      auto = false;
      schedule();
      broadcast();
    });
  });

  return {
    http,
    close: () => {
      clearTimeout(timer);
      return new Promise<void>((resolve) => void io.close(() => resolve()));
    },
  };
}
