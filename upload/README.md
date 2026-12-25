# Folder upload

Dipakai untuk perubahan yang terlalu besar untuk di-push langsung (lihat [aturan](../docs/HANDOFF.md)).

Unggah file `.zip` ke folder ini. GitHub akan mengekstrak, menata, mengetes, lalu meng-commit-nya.

1. Di GitHub, pilih branch `main`, buka folder `upload`.
2. **Add file > Upload files**, pilih zip (maks. 25 MB), **Commit changes** langsung ke branch itu.
3. Lihat hasilnya di tab **Actions**. Hijau = masuk. Merah = tidak ada yang berubah, zip tetap di sini.

## Aturan penataan
| Isi zip | Masuk ke |
|---|---|
| `apps/`, `server/`, `shared/`, `cases/`, `docs/`, `assets/` | folder yang sama |
| `sherloco.png`, `holmes.png`, `a.png`, `b.png`, `c.png` | `apps/game/src/assets/characters/` |
| `.md` / `.pdf` lepas | `docs/` |
| `README.md`, `AGENTS.md`, `CLAUDE.md`, `package.json`, `package-lock.json`, `.gitignore` | akar repo |
| Lainnya | `upload/belum-dikenali/` |

File dengan nama sama akan diganti. File yang tidak ada di zip **tidak dihapus**.
`.github/`, `scripts/`, `.env`, `node_modules`, dan `dist` diabaikan.
