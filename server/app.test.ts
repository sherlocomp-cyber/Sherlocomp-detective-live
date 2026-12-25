import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { AddressInfo } from 'node:net';
import { io, type Socket } from 'socket.io-client';
import publicCase from '../cases/case-001/public.json';
import { createGameServer } from './app';

// Solusi rekaan khusus tes.
const server = createGameServer({ casePublic: publicCase, secret: { culprit: 'C', explanation: 'contoh' }, operatorToken: 'rahasia' });
const sockets: Socket[] = [];
let url = '';

beforeAll(async () => {
  await new Promise<void>((resolve) => server.http.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${(server.http.address() as AddressInfo).port}`;
});
afterAll(async () => {
  sockets.forEach((s) => s.close());
  await server.close();
});

async function connect(token?: string) {
  const socket = io(url, { auth: { token }, transports: ['websocket'], forceNew: true });
  sockets.push(socket);
  const seen: any[] = [];
  socket.on('state', (s) => seen.push(s));
  await new Promise<void>((resolve) => socket.once('state', () => resolve()));
  return { socket, seen, last: () => seen.at(-1) };
}
const chat = (socket: Socket, text: string) =>
  socket.timeout(1000).emitWithAck('chat', { userId: 'u1', name: 'Rina', text });
const until = async (check: () => boolean) => {
  for (let i = 0; i < 100 && !check(); i++) await new Promise((r) => setTimeout(r, 10));
  expect(check()).toBe(true);
};

describe('server game', () => {
  it('hanya operator yang bisa mengendalikan', async () => {
    const viewer = await connect('salah');
    viewer.socket.emit('advance');
    await expect(chat(viewer.socket, 'MULAI')).rejects.toThrow();
    expect(viewer.last().phase).toBe('lobby');
    expect(viewer.last().players).toBe(0);
  });

  it('menyiarkan state dan menyimpan solusi sampai reveal', async () => {
    const operator = await connect('rahasia');
    const viewer = await connect();
    await expect(chat(operator.socket, 'MULAI')).resolves.toBe('ok');
    for (let i = 0; i < 7; i++) operator.socket.emit('advance');
    await until(() => viewer.last().phase === 'voting');
    await expect(chat(operator.socket, 'C')).resolves.toBe('ok');
    expect(viewer.seen.every((s) => s.solution === null)).toBe(true);
    operator.socket.emit('advance');
    await until(() => viewer.last().phase === 'reveal');
    expect(viewer.last().solution.culprit).toBe('C');
    expect(viewer.last().top).toEqual([{ name: 'Rina', xp: 250 }]);
  });

  it('timer otomatis mengisi endsAt, reset mematikannya', async () => {
    const operator = await connect('rahasia');
    operator.socket.emit('reset');
    operator.socket.emit('auto', true);
    await until(() => operator.last().phase === 'lobby' && operator.last().endsAt !== null);
    operator.socket.emit('reset');
    await until(() => operator.last().endsAt === null);
  });
});
