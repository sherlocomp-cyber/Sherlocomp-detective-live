#!/usr/bin/env python3
"""Ekstrak upload/*.zip ke repo dan tata file ke folder yang benar."""
import shutil
import stat
import sys
import zipfile
from pathlib import Path, PurePosixPath

PROJECT_DIRS = {"apps", "server", "shared", "cases", "docs", "assets"}
ROOT_FILES = {"readme.md", "agents.md", "claude.md", "package.json", "package-lock.json", ".gitignore"}
# Tidak boleh ditimpa dari zip: otomatisasi itu sendiri.
PROTECTED = {".github", "scripts", "upload"}
JUNK = {"__MACOSX", "node_modules", ".git", "dist", ".DS_Store", "Thumbs.db"}
CHARACTERS = {"sherloco.png", "holmes.png", "a.png", "b.png", "c.png"}
CHARACTER_DIR = PurePosixPath("apps/game/src/assets/characters")
UNKNOWN_DIR = PurePosixPath("upload/belum-dikenali")
MAX_BYTES = 200 * 1024 * 1024


def is_secret(name):
    name = name.lower()
    return (name.startswith(".env") and name != ".env.example") or name.endswith((".pem", ".key"))


def destination(path):
    """(tujuan, None) atau (None, alasan dilewati)."""
    if path.is_absolute() or ".." in path.parts or ":" in path.parts[0]:
        return None, "path berbahaya"
    if JUNK.intersection(path.parts):
        return None, "file sampah"
    if is_secret(path.name):
        return None, "file rahasia"
    top = path.parts[0]
    if top.lower() in PROTECTED:
        return None, "folder otomatisasi dilindungi"
    if top in PROJECT_DIRS:
        return path, None
    if path.name.lower() in CHARACTERS:
        return CHARACTER_DIR / path.name.lower(), None
    if len(path.parts) == 1:
        if path.name.lower() in ROOT_FILES:
            return path, None
        if path.suffix.lower() in {".md", ".pdf"}:
            return PurePosixPath("docs") / path, None
    return UNKNOWN_DIR / path, None


def apply(zip_path, repo):
    """Kembalikan baris laporan. Semua isi dicek dulu sebelum ada yang ditulis."""
    repo = Path(repo).resolve()
    with zipfile.ZipFile(zip_path) as archive:
        entries = [
            (PurePosixPath(info.filename.replace("\\", "/")), info)
            for info in archive.infolist()
            if not info.is_dir()
        ]
        if sum(info.file_size for _, info in entries) > MAX_BYTES:
            raise ValueError("isi zip lebih dari 200 MB")

        # Buang satu folder pembungkus (mis. "proyek-v2/...").
        real = [p for p, _ in entries if not JUNK.intersection(p.parts)]
        tops = {p.parts[0] for p in real}
        wrapper = None
        if len(tops) == 1 and all(len(p.parts) > 1 for p in real):
            top = tops.pop()
            if top not in PROJECT_DIRS | PROTECTED and top != "..":
                wrapper = top

        plan, report = [], []
        for path, info in entries:
            if wrapper and path.parts[0] == wrapper:
                path = PurePosixPath(*path.parts[1:])
            target, reason = destination(path)
            if target and stat.S_ISLNK(info.external_attr >> 16):
                target, reason = None, "symlink"
            if target and not (repo / target).resolve().is_relative_to(repo):
                target, reason = None, "path keluar dari repo"
            if target:
                plan.append((info, target))
            elif reason != "file sampah":
                report.append(f"DILEWATI {path} ({reason})")

        for info, target in plan:
            out = repo / target
            out.parent.mkdir(parents=True, exist_ok=True)
            label = "DIGANTI " if out.exists() else "BARU    "
            with archive.open(info) as source, open(out, "wb") as sink:
                shutil.copyfileobj(source, sink)
            report.append(f"{label} {target}")

    if not plan:
        raise ValueError("tidak ada file yang bisa dipakai di dalam zip")
    return report


def main():
    repo = Path.cwd()
    zips = sorted(p for p in (repo / "upload").glob("*") if p.suffix.lower() == ".zip")
    if not zips:
        print("Tidak ada zip di folder upload/.")
        return
    for zip_path in zips:
        print(f"== {zip_path.name}")
        print("\n".join(apply(zip_path, repo)))
        zip_path.unlink()


if __name__ == "__main__":
    sys.exit(main())
