import tempfile
import unittest
import zipfile
from pathlib import Path

from apply_zip import apply


class ApplyZipTest(unittest.TestCase):
    def run_zip(self, files):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        repo = root / "repo"
        repo.mkdir()
        with zipfile.ZipFile(root / "a.zip", "w") as z:
            for name in files:
                z.writestr(name, "isi")
        return root, repo, apply(root / "a.zip", repo)

    def test_membuang_folder_pembungkus_dan_menata(self):
        _, repo, _ = self.run_zip(
            ["v2/AGENTS.md", "v2/apps/game/x.ts", "v2/Sherloco.png", "v2/catatan.md", "v2/acak.txt"]
        )
        for path in [
            "AGENTS.md",
            "apps/game/x.ts",
            "apps/game/src/assets/characters/sherloco.png",
            "docs/catatan.md",
            "upload/belum-dikenali/acak.txt",
        ]:
            self.assertTrue((repo / path).is_file(), path)

    def test_menolak_yang_berbahaya(self):
        root, repo, report = self.run_zip(
            ["docs/ok.md", "../kabur.txt", ".github/workflows/x.yml", ".env", "apps/node_modules/y.js"]
        )
        self.assertFalse((root / "kabur.txt").exists())
        self.assertFalse((repo / ".github").exists())
        self.assertFalse((repo / ".env").exists())
        self.assertFalse((repo / "apps").exists())
        self.assertEqual(sum(line.startswith("DILEWATI") for line in report), 3)

    def test_zip_tanpa_file_berguna_gagal(self):
        with self.assertRaises(ValueError):
            self.run_zip([".env"])


if __name__ == "__main__":
    unittest.main()
