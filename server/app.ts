// Server Phase 2: satu sesi permainan di memori. Engine tetap murni; waktu dan jaringan di sini.
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { PHASE_SECONDS, type CaseSecret } from './engine/engine';
import { createSession, type CaseData } from './session';

export interface Options {
  casePublic: CaseData;
  secret: CaseSecret;
  operatorToken: string;
  origins?: string[];
}

const sameToken = (given: unknown, expected: string) => {
  const a = Buffer.from(typeof given === 'string' ? given : '');
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export function createGameServer({ casePublic, secret, operatorToken, origins = ['http://localhost:5173', 'http://127.0.0.1:5173'] }: Options) {
  const http = createServer();
  const io = new Server(http, { cors: { origin: origins }, maxHttpBufferSize: 4096 });
  const session = createSession(casePublic, secret);
  let timer: NodeJS.Timeout | undefined;
  let endsAt: number | null = null;
  let auto = false;

  const broadcast = () => io.emit('state', session.view(endsAt));

  const schedule = () => {
    clearTimeout(timer);
    endsAt = null;
    const seconds = PHASE_SECONDS[session.phase()];
    if (!auto || seconds === 0) return;
    endsAt = Date.now() + seconds * 1000;
    timer = setTimeout(next, seconds * 1000);
  };

  function next() {
    session.advance();
    schedule();
    broadcast();
  }

  io.on('connection', (socket) => {
    const operator = sameToken(socket.handshake.auth?.token, operatorToken);
    socket.emit('role', { operator });
    socket.emit('state', session.view(endsAt));
    // Penonton hanya menerima state. Semua perintah di bawah khusus operator.
    if (!operator) return;

    socket.on('chat', (input: unknown, ack?: unknown) => {
      const { eventId, userId, name, text } = (input ?? {}) as Record<string, unknown>;
      const done = (outcome: string) => typeof ack === 'function' && ack(outcome);
      if (typeof userId !== 'string' || typeof name !== 'string' || typeof text !== 'string') return done('invalid');
      const outcome = session.chat({
        eventId: typeof eventId === 'string' ? eventId : randomUUID(),
        userId: userId.slice(0, 64),
        name: name.slice(0, 24),
        text: text.slice(0, 80),
        at: Date.now(),
      });
      broadcast();
      done(outcome);
    });
    socket.on('advance', next);
    socket.on('auto', (on: unknown) => {
      auto = on === true;
      schedule();
      broadcast();
    });
    socket.on('reset', () => {
      session.reset();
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
