from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import check as repo_check


class CheckToolTests(unittest.TestCase):
    def test_allows_webp_and_svg_images(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel in [
                "examples/demo/concept.webp",
                "proj/demo/images/shot.WEBP",
                "skills/ovm-rig-deform/references/figures/hinge.svg",
                "work/raw.png",
                "dist/preview.jpg",
            ]:
                path = root / rel
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(b"ok")
            repo_check.check_image_formats(root)

    def test_rejects_non_webp_or_svg_images(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            bad_files = [
                "examples/demo/concept.png",
                "proj/demo/images/shot.JPG",
                "skills/ovm-native/figure.jpeg",
            ]
            for rel in bad_files:
                path = root / rel
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(b"img")
            with self.assertRaises(ValueError) as ctx:
                repo_check.check_image_formats(root)
            msg = str(ctx.exception)
            for rel in bad_files:
                self.assertIn(rel, msg)


if __name__ == "__main__":
    unittest.main()
