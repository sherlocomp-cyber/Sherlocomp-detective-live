import { describe, expect, it } from 'vitest';
import publicCase from '../cases/case-001/public.json';
import { createSession } from './session';

const secret = { culprit: 'B' as const, explanation: 'contoh tes' };
let n = 0;
const event = (text: string) => ({ eventId: `e${++n}`, userId: 'u', name: 'Rina', text, at: n * 10_000 });

describe('sesi', () => {
  it('mengisi balon, feed, dan SherloCat tanpa membocorkan solusi', () => {
    const s = createSession(publicCase, secret);
    s.chat(event('MULAI'));
    for (let i = 0; i < 3; i++) s.advance();
    s.chat(event('1'));
    expect(s.view(null).catSeq).toBe(1);
    expect(s.view(null).speech.text).toContain('sepatu bot');
    s.advance();
    expect(s.view(null).evidenceOpen).toBe(5);
    s.chat(event('3'));
    expect(s.view(null).speech.who).toBe('B');
    expect(s.view(null).feed.at(-1)?.note).toBe('interogasi Sinta');
    expect(JSON.stringify(s.view(null))).not.toContain('contoh tes');
    for (let i = 0; i < 4; i++) s.advance();
    expect(s.view(null).focus).toBe('B');
    expect(s.view(null).speech.text).toContain('Sinta');
    s.reset();
    expect(s.view(null).feed).toEqual([]);
    expect(s.view(null).solution).toBeNull();
  });
});
