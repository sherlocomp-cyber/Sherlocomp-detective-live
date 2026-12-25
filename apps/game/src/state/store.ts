// Tampilan hanya menerima View dari server. Perintah hanya diterima dari operator bertoken.
import { io } from 'socket.io-client';
import type { View } from '../../../../server/session';

export const isOutput = new URLSearchParams(location.search).get('view') === 'output';

export interface Status {
  connected: boolean;
  operator: boolean;
}

let view: View = {
  phase: 'lobby', endsAt: null, evidenceOpen: 0, linked: false, focus: null,
  votes: { A: 0, B: 0, C: 0 }, top: [], players: 0, solution: null,
  speech: { seq: 0, who: 'sherloco', text: 'Menghubungkan ke server...' }, feed: [], catSeq: 0,
};
let status: Status = { connected: false, operator: false };
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

// Token hanya disimpan selama tab terbuka; jendela output tidak memakainya.
const savedToken = () => (isOutput ? '' : sessionStorage.getItem('operator-token') ?? '');

const socket = io(import.meta.env.VITE_SERVER_URL ?? 'http://127.0.0.1:3001', {
  auth: { token: savedToken() },
});
socket.on('state', (next: View) => {
  view = next;
  notify();
});
socket.on('role', ({ operator }: { operator: boolean }) => {
  status = { connected: true, operator };
  notify();
});
socket.on('disconnect', () => {
  status = { connected: false, operator: false };
  notify();
});

/** Perintah diabaikan saat terputus agar tidak menumpuk dan terkirim belakangan. */
const emit = (event: string, ...args: unknown[]) => {
  if (status.operator) socket.emit(event, ...args);
};

export const store = {
  get: () => view,
  status: () => status,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  login(token: string) {
    sessionStorage.setItem('operator-token', token);
    socket.auth = { token };
    socket.disconnect().connect();
  },
  chat: (name: string, text: string) =>
    emit('chat', { userId: name.toLowerCase(), name, text }),
  advance: () => emit('advance'),
  auto: (on: boolean) => emit('auto', on),
  reset: () => emit('reset'),
};
