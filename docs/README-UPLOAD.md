# Sherlocomp Detective LIVE — patch animasi v0.2

## File di dalam ZIP
- `apps/game/src/game/Actor.ts` — pengganti penuh.

## Patch tambahan StageScene.ts (jangan timpa file penuh)
Buka `apps/game/src/game/StageScene.ts`.

1. Setelah deklarasi `private votes: Phaser.GameObjects.Text[] = [];`, tambahkan:
`private focusScales: Partial<Record<CharacterId, number>> = {};`

2. Cari dua baris berikut:
```ts
const scale = state.focus === s.id ? 0.72 : 0.62;
this.tweens.add({ targets: this.actors[s.id], scale, duration: 250, ease: 'Back.easeOut' });
```
Ganti dengan:
```ts
const scale = state.focus === s.id ? 0.72 : 0.62;
if (this.focusScales[s.id] !== scale) {
  const actor = this.actors[s.id];
  this.tweens.killTweensOf(actor);
  this.tweens.add({ targets: actor, scale, duration: 250, ease: 'Back.easeOut' });
  this.focusScales[s.id] = scale;
}
```

## Validasi
Di folder `apps/game` jalankan `npm test` lalu `npm run build`.
Uji Simulation Mode: bicara beberapa kali, pindah fokus tersangka berulang, lalu tutup/buka ulang output.

Catatan: urutan viseme sekarang deterministik. Karakter PNG masih memerlukan aset mulut/pose terpisah agar sinkronisasi bentuk mulut terlihat pada sprite PNG; fallback saat ini memakai pose bicara dan bounce.
