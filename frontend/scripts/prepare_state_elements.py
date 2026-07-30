from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Photos" / "Samvaad"
OUTPUT = ROOT / "src" / "assets" / "state-elements"

STATES = [
    "arunachal pradesh",
    "assam",
    "manipur",
    "meghalaya",
    "mizoram",
    "nagaland",
    "sikkim",
    "tripura",
]

OUTPUT.mkdir(parents=True, exist_ok=True)

for state in STATES:
    with Image.open(SOURCE / f"{state}.png") as source:
        image = ImageOps.exif_transpose(source).convert("RGBA")
        image.thumbnail((560, 560), Image.Resampling.LANCZOS)
        target = OUTPUT / f"{state.replace(' ', '-')}.png"
        image.save(target, "PNG", optimize=True)
        print(f"{target.name}: {image.width}x{image.height}")
