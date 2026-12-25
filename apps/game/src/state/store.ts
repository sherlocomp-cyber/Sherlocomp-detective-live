import { applyChat, initialState, type ChatEvent, type DemoState } from './demo';

// Jendela kontrol memegang state; jendela output hanya menerima salinannya.
export const isOutput = new URLSearchParams(location.search).get('view') === 'output';

type Message = { type: 'state'; state: DemoState } | { type: 'hello' };

const channel = new BroadcastChannel('sherlocomp-demo');
const listeners = new Set<() => void>();
let state = initialState;

function set(next: DemoState) {
  state = next;
  listeners.forEach((listener) => listener());
  if (!isOutput) channel.postMessage({ type: 'state', state } satisfies Message);
}

channel.onmessage = ({ data }: MessageEvent<Message>) => {
  if (data.type === 'state' && isOutput) set(data.state);
  if (data.type === 'hello' && !isOutput) channel.postMessage({ type: 'state', state } satisfies Message);
};
if (isOutput) channel.postMessage({ type: 'hello' } satisfies Message);

export const store = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  send: (event: ChatEvent) => set(applyChat(state, event)),
  reset: () => set({ ...initialState, speech: { ...initialState.speech, seq: state.speech.seq + 1 } }),
};
