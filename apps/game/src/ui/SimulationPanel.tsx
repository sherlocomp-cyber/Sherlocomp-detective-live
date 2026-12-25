import { useEffect, useRef, useState, type FormEvent } from 'react';
import { store } from '../state/store';

const USERS = ['Rina', 'Dodo', 'Maya', 'Fajar'];
const QUICK = ['MULAI', '1', '2', '3', '4', '5', 'A', 'B', 'C', 'ALIBI', 'BANTU'];
const SCRIPT: [string, string][] = [
  ['Rina', 'MULAI'], ['Dodo', 'MULAI'], ['Maya', 'MULAI'], ['Rina', '1'], ['Dodo', '1'],
  ['Maya', '2'], ['Rina', '3'], ['Maya', '1'], ['Dodo', '4'], ['Rina', '5'],
  ['Fajar', 'halo semua'], ['Rina', 'A'], ['Dodo', 'B'], ['Maya', 'B'],
];

const send = (name: string, text: string) =>
  store.send({ eventId: crypto.randomUUID(), userId: name.toLowerCase(), name, text });

export function SimulationPanel() {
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
      send(...SCRIPT[i++]);
      if (i === SCRIPT.length) stopDemo();
    }, 2200);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !text.trim()) return;
    send(name.trim(), text);
    setText('');
  };

  return (
    <aside className="panel">
      <h1>Simulation Mode</h1>
      <p>Kirim komentar palsu untuk menguji tampilan. Panel ini tidak ikut ditayangkan.</p>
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
        <button type="submit">Kirim komentar</button>
      </form>
      <div className="quick">
        {QUICK.map((command) => (
          <button key={command} onClick={() => name.trim() && send(name.trim(), command)}>{command}</button>
        ))}
      </div>
      <button onClick={runDemo}>Jalankan demo otomatis</button>
      <button onClick={() => { stopDemo(); store.reset(); }}>Ulangi dari awal</button>
      <button onClick={() => window.open('?view=output', 'sherlocomp-output', 'width=540,height=960')}>
        Buka jendela output (untuk OBS)
      </button>
    </aside>
  );
}
