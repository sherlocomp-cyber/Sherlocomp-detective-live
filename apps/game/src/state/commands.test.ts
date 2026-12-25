import { describe, expect, it } from 'vitest';
import { parseCommand } from './commands';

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
