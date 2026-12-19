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
                "skills/ovm-rig-perform/references/figures/hinge.svg",
                "work/raw.png",
                "temp/raw_ref.png",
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
                "skills/ovm-core/figure.jpeg",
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

    def test_accepts_optional_disable_model_invocation_frontmatter(self):
        with TemporaryDirectory() as tmp:
            skills_root = Path(tmp) / "skills"
            teach_md = skills_root / "ovm-teach" / "SKILL.md"
            teach_md.parent.mkdir(parents=True, exist_ok=True)
            teach_md.write_text(
                "---\nname: ovm-teach\ndescription: User-invoked tutor skill.\ndisable-model-invocation: true\n---\n\n# Tutor\n",
                encoding="utf-8",
            )
            dirs = repo_check.skill_dirs(skills_root)
            self.assertIn("ovm-teach", dirs)


if __name__ == "__main__":
    unittest.main()
