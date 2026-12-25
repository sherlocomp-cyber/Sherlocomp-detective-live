import { readFileSync } from 'node:fs';
import type { CaseSecret } from './engine/engine';

export function loadSecret(path: string): CaseSecret {
  let data: Partial<CaseSecret>;
  try {
    data = JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new Error(`File solusi tidak bisa dibaca: ${path}. Salin server/case-secret.example.json ke sana lalu isi.`);
  }
  const { culprit, explanation } = data;
  if (culprit !== 'A' && culprit !== 'B' && culprit !== 'C') throw new Error('culprit harus "A", "B", atau "C".');
  if (typeof explanation !== 'string' || !explanation.trim()) throw new Error('explanation belum diisi.');
  return { culprit, explanation };
}
