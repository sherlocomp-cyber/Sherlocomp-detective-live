# Arsitektur

```
Panel operator --chat/advance/auto/reset (token)--> server/app.ts -> session.ts -> engine/
Panel dan jendela output <------------- View (Socket.IO "state") ------------'
```

- `server/engine`: aturan game (murni). `server/session.ts`: teks balon dan feed, membentuk `View`.
- `server/app.ts`: jaringan, token operator, timer fase.
- `apps/game`: hanya menampilkan `View`. **Solusi tidak boleh masuk frontend atau repo.**
