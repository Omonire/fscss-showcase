# Engineered by Omonire (github.com/omonire)
# Build all FSCSS files for the showcase.

from pathlib import Path
import fscss

HERE = Path(__file__).resolve().parent
PUBLIC = HERE / "public"

pairs = [
    (PUBLIC / "src" / "home.fscss", PUBLIC / "style.css"),
    (PUBLIC / "template" / "salient" / "src" / "style.fscss", PUBLIC / "template" / "salient" / "style.css"),
    (PUBLIC / "template" / "spotlight" / "src" / "style.fscss", PUBLIC / "template" / "spotlight" / "style.css"),
    (PUBLIC / "template" / "ecommerce-landing-page" / "src" / "style.fscss", PUBLIC / "template" / "ecommerce-landing-page" / "style.css"),
    (PUBLIC / "template" / "school-landing-page" / "src" / "style.fscss", PUBLIC / "template" / "school-landing-page" / "style.css"),
    (PUBLIC / "template" / "google-signin" / "src" / "style.fscss", PUBLIC / "template" / "google-signin" / "style.css"),
]

for src, out in pairs:
    out.parent.mkdir(parents=True, exist_ok=True)
    print(fscss.compile_file(src, out))
