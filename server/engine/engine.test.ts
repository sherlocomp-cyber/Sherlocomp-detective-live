import { describe, expect, it } from 'vitest';
import publicCase from '../../cases/case-001/public.json';
import { advance, createGame, handleEvent, PHASES, PHASE_SECONDS, ranking, voteCounts, type CaseSecret, type GameState, type Phase } from './engine';

// Solusi rekaan khusus tes, bukan solusi Kasus 001.
const SECRET: CaseSecret = { culprit: 'B', explanation: 'contoh tes' };
let n = 0;
let clock = 0;
const send = (state: GameState, userId: string, text: string) =>
  handleEvent(state, { eventId: `e${++n}`, userId, name: userId, text, at: (clock += 10_000) }, publicCase);
const run = (state: GameState, userId: string, text: string) => send(state, userId, text).state;
const to = (state: GameState, phase: Phase) => {
  while (state.phase !== phase) state = advance(state, SECRET);
  return state;
};

describe('game engine', () => {
  it('memainkan satu kasus dari awal sampai akhir', () => {
    let s = to(createGame(), 'registration');
    for (const user of ['900', '100', 'c']) s = run(s, user, 'MULAI');
    s = to(s, 'investigation');
    s = run(run(s, '900', '1'), '100', '1');
    s = run(to(s, 'interrogation'), 'c', '3');
    expect(s.focus).toBe('B');
    s = run(to(s, 'analysis'), 'c', '5');
    s = to(s, 'voting');
    s = run(run(run(s, '900', 'B'), '100', 'B'), 'c', 'A');
    expect(voteCounts(s)).toEqual({ A: 1, B: 2, C: 0 });
    expect(s.solution).toBeNull();
    s = to(s, 'end');
    expect(s.solution).toEqual(SECRET);
    // '900' memilih lebih dulu walau angkanya lebih besar: dia yang dapat bonus pertama
    expect(ranking(s).map((p) => [p.userId, p.xp])).toEqual([['900', 260], ['100', 110], ['c', 25]]);
    expect(s.scores.reduce((sum, e) => sum + e.xp, 0)).toBe(395);
    expect(advance(s, SECRET)).toBe(s);
  });

  it('menolak perintah di luar fase dan sebelum MULAI', () => {
    let s = createGame();
    expect(send(s, 'u', '1').outcome).toBe('wrong-phase');
    s = to(s, 'investigation');
    expect(send(s, 'u', '1').outcome).toBe('not-joined');
    expect(send(s, 'u', 'MULAI').outcome).toBe('wrong-phase');
    expect(send(s, 'u', 'BANTU').outcome).toBe('ok');
  });

  it('tidak memberi poin ganda: event sama, cooldown, suara kedua', () => {
    let s = run(createGame(), 'u', 'MULAI');
    s = to(s, 'investigation');
    const event = { eventId: 'x', userId: 'u', name: 'u', text: '1', at: 1000 };
    s = handleEvent(s, event, publicCase).state;
    expect(handleEvent(s, event, publicCase).outcome).toBe('duplicate');
    expect(handleEvent(s, { ...event, eventId: 'y', at: 2000 }, publicCase).outcome).toBe('cooldown');
    expect(ranking(s)[0].xp).toBe(10);
    s = run(to(s, 'voting'), 'u', 'A');
    expect(send(s, 'u', 'B').outcome).toBe('already-voted');
  });

  it('bukti terbatas dan userId bernama properti bawaan aman', () => {
    let s = run(createGame(), 'constructor', 'MULAI');
    s = to(s, 'investigation');
    for (let i = 0; i < 8; i++) s = run(s, 'constructor', '1');
    expect(s.evidenceOpen).toBe(5);
    expect(ranking(s)[0].xp).toBe(50);
  });

  it('durasi episode 40 menit (lobby termasuk pembukaan)', () => {
    const total = PHASES.reduce((sum, p) => sum + PHASE_SECONDS[p], 0);
    expect(total).toBe(40 * 60);
  });
});
