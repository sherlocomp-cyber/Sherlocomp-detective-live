# Arsitektur (Phase 1)

```
SimulationPanel -> store.send -> applyChat (state/demo.ts) -> StageScene (Phaser)
                        \-> BroadcastChannel -> jendela output
```

- `apps/game/src/state`: parser perintah dan logika demo (murni, ada test).
- `apps/game/src/game`: rendering Phaser.
- `apps/game/src/ui`: panel simulasi dan pembungkus canvas (React).
- `cases/`: data kasus publik. **Solusi tidak boleh masuk frontend.**

`state/demo.ts` hanya pengganti sementara. Phase 2 memindahkan fase, voting, dan skor
ke Game Engine di backend (Node.js + Socket.IO) yang tidak bergantung pada TikTok.
