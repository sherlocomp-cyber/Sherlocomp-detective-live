export type Command =
  | { type: 'join' }
  | { type: 'scene' }
  | { type: 'interrogate'; suspect: 'A' | 'B' | 'C' }
  | { type: 'analyze' }
  | { type: 'vote'; suspect: 'A' | 'B' | 'C' }
  | { type: 'theory' }
  | { type: 'help' };

const COMMANDS: Record<string, Command> = {
  MULAI: { type: 'join' },
  '1': { type: 'scene' },
  '2': { type: 'interrogate', suspect: 'A' },
  '3': { type: 'interrogate', suspect: 'B' },
  '4': { type: 'interrogate', suspect: 'C' },
  '5': { type: 'analyze' },
  A: { type: 'vote', suspect: 'A' },
  B: { type: 'vote', suspect: 'B' },
  C: { type: 'vote', suspect: 'C' },
  ALIBI: { type: 'theory' },
  BANTU: { type: 'help' },
};

/** Komentar harus persis berisi perintah; kalimat biasa bukan perintah. */
export function parseCommand(text: string): Command | null {
  const key = text.trim().toUpperCase();
  return Object.hasOwn(COMMANDS, key) ? COMMANDS[key] : null;
}
