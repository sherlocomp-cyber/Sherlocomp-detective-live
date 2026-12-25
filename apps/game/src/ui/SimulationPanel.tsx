import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { store } from '../state/store';

const USERS = ['Rina', 'Dodo', 'Maya', 'Fajar'];
const QUICK = ['MULAI', '1', '2', '3', '4', '5', 'A', 'B', 'C', 'ALIBI', 'BANTU'];
// '>' = pindah fase. Jeda antar aksi satu pemain harus melewati cooldown 3 detik.
const SCRIPT: ([string, string] | '>')[] = [
  '>', ['Rina', 'MULAI'], ['Dodo', 'MULAI'], ['Maya', 'MULAI'], '>', '>',
  ['Rina', '1'], ['Dodo', '1'], ['Maya', '1'], '>',
  ['Rina', '2'], ['Dodo', '3'], ['Maya', '4'], '>',
  ['Rina', '5'], ['Fajar', 'halo semua'], '>', ['Dodo', 'ALIBI'], '>',
  ['Maya', 'B'], ['Rina', 'A'], ['Dodo', 'B'], '>', '>',
];

export function SimulationPanel() {
  const view = useSyncExternalStore(store.subscribe, store.get);
  const status = useSyncExternalStore(store.subscribe, store.status);
  const [token, setToken] = useState('');
  const [name, setName] = useState(USERS[0]);
  const [text, setText] = useState('');
  const timer = useRef<number>(undefined);

  const stopDemo = () => window.clearInterval(timer.current);
  useEffect(() => stopDemo, []);

  const runDemo = () => {
    stopDemo();
    store.reset();
    let i = 0;
    timer.current = window.setInterval(() => {
      const step = SCRIPT[i++];
      if (step === '>') store.advance();
      else store.chat(...step);
      if (i === SCRIPT.length) stopDemo();
    }, 1800);
  };

  const login = (event: FormEvent) => {
    event.preventDefault();
    store.login(token.trim());
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !text.trim()) return;
    store.chat(name.trim(), text);
    setText('');
  };

  const off = !status.operator;

  return (
    <aside className="panel">
      <h1>Simulation Mode</h1>
      <p role="status">
        {!status.connected ? 'Server belum tersambung. Jalankan: npm run server'
          : off ? 'Tersambung. Masukkan token operator dari terminal server.'
            : `Operator · fase ${view.phase} · ${view.players} detektif`}
      </p>
      {off && (
        <form onSubmit={login}>
          <label>
            Token operator
            <input type="password" value={token} onChange={(e) => setToken(e.target.value)} />
          </label>
          <button type="submit" disabled={!status.connected}>Masuk</button>
        </form>
      )}
      <button disabled={off} onClick={store.advance}>Fase berikutnya</button>
      <button disabled={off} onClick={() => store.auto(view.endsAt === null)}>
        {view.endsAt === null ? 'Nyalakan timer otomatis' : 'Matikan timer otomatis'}
      </button>
      <form onSubmit={submit}>
        <label>
          Nama penonton
          <input value={name} onChange={(e) => setName(e.target.value)} list="users" maxLength={24} />
          <datalist id="users">
            {USERS.map((user) => <option key={user} value={user} />)}
          </datalist>
        </label>
        <label>
          Komentar
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={80} />
        </label>
        <button type="submit" disabled={off}>Kirim komentar</button>
      </form>
      <div className="quick">
        {QUICK.map((command) => (
          <button key={command} disabled={off} onClick={() => name.trim() && store.chat(name.trim(), command)}>
            {command}
          </button>
        ))}
      </div>
      <button disabled={off} onClick={runDemo}>Jalankan demo otomatis</button>
      <button disabled={off} onClick={() => { stopDemo(); store.reset(); }}>Ulangi dari awal</button>
      <button onClick={() => window.open('?view=output', 'sherlocomp-output', 'width=540,height=960')}>
        Buka jendela output (untuk OBS)
      </button>
    </aside>
  );
}
