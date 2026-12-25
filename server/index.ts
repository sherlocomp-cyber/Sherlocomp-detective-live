import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import publicCase from '../cases/case-001/public.json' with { type: 'json' };
import { createGameServer } from './app';
import { loadSecret } from './secret';

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const secret = loadSecret(process.env.CASE_SECRET ?? local('./private/case-001.json'));
const operatorToken = process.env.OPERATOR_TOKEN || randomBytes(12).toString('hex');
const port = Number(process.env.PORT ?? 3001);

// Hanya localhost: server ini untuk dijalankan di PC operator.
createGameServer({ casePublic: publicCase, secret, operatorToken }).http.listen(port, '127.0.0.1', () => {
  console.log(`Server game: http://localhost:${port}`);
  if (!process.env.OPERATOR_TOKEN) console.log(`Token operator: ${operatorToken}`);
});
