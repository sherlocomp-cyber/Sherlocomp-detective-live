import { describe, expect, it } from 'vitest';
import { parseCommand } from './commands';
import { applyChat, initialState, topPlayers, voteCounts, type DemoState } from './demo';

let n = 0;
const send = (state: DemoState, userId: string, text: string, eventId = `e${++n}`) =>
  applyChat(state, { eventId, userId, name: userId, text });

describe('parseCommand', () => {
  it('menerima perintah tanpa peduli huruf besar dan spasi', () => {
    expect(parseCommand('  mulai ')).toEqual({ type: 'join' });
    expect(parseCommand('b')).toEqual({ type: 'vote', suspect: 'B' });
  });
  it('mengabaikan kalimat biasa dan nama properti bawaan', () => {
    expect(parseCommand('1 lagi dong')).toBeNull();
    expect(parseCommand('constructor')).toBeNull();
  });
});

describe('applyChat', () => {
  it('tidak memberi XP sebelum MULAI', () => {
    const state = send(initialState, 'u1', '1');
    expect(state.evidenceOpen).toBe(0);
    expect(topPlayers(state)).toEqual([]);
  });
  it('membuka bukti dan memberi XP sekali per event', () => {
    let state = send(initialState, 'u1', 'MULAI');
    state = send(state, 'u1', '1', 'sama');
    state = send(state, 'u1', '1', 'sama');
    expect(state.evidenceOpen).toBe(1);
    expect(topPlayers(state)[0].xp).toBe(10);
  });
  it('berhenti di bukti terakhir', () => {
    let state = send(initialState, 'u1', 'MULAI');
    for (let i = 0; i < 8; i++) state = send(state, 'u1', '1');
    expect(state.evidenceOpen).toBe(5);
    expect(topPlayers(state)[0].xp).toBe(50);
  });
  it('satu suara per pengguna (suara pertama)', () => {
    let state = send(initialState, 'u1', 'MULAI');
    state = send(state, 'u1', 'A');
    state = send(state, 'u1', 'C');
    expect(voteCounts(state)).toEqual({ A: 1, B: 0, C: 0 });
  });
  it('analisis butuh dua bukti', () => {
    let state = send(initialState, 'u1', 'MULAI');
    expect(send(state, 'u1', '5').linked).toBe(false);
    state = send(send(state, 'u1', '1'), 'u1', '1');
    expect(send(state, 'u1', '5').linked).toBe(true);
  });
});
