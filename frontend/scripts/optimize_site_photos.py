from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Photos"
OUTPUT = ROOT / "src" / "assets" / "photos"

PHOTOS = {
    "anf-background.webp": "ANF BG.png",
    "anf-hero-dance.webp": "ANF/33 Participants joined the Naga Tribal dance.jpg",
    "anf-hero-culture.webp": "ANF/RajBhavanMZ261125_122.jpg",
    "anf-waterfall.webp": "ANF/DSC06959.jpg",
    "anf-community.webp": "ANF/PHOTO-2025-11-24-22-40-33.jpg",
    "anf-landscape.webp": "ANF/Beautiful scenic valley in North Sikkim.jpg",
    "new-hero.webp": "NEW/NEW HERO.JPG",
    "new-welcome.webp": "NEW/Traditional welcome by the Monpas in Sangti.jpg",
    "new-riders.webp": "NEW/The young Women Riders of Red Panda Group.jpg",
    "wow-hero.webp": "WOW/WOW HERO.jpg",
    "wow-community.webp": "WOW/84 Members of APSCW and Cultural Groups at Itanagar.jpg",
    "wow-ceremony.webp": "WOW/22 Flag Off by First Lady and Hon Governor.jpg",
    "lakshya-hero.webp": "Lakshya/Lakshaya HERO.jpeg",
    "lakshya-gathering.webp": "Lakshya/14.5.jpeg",
    "lakshya-record.webp": "Lakshya/17.0.jpeg",
    "namaste-arunachal-pradesh.webp": "Namaste/Arunachal Pradesh.png",
    "namaste-assam.webp": "Namaste/Assam.png",
    "namaste-manipur.webp": "Namaste/Manipur.png",
    "namaste-meghalaya.webp": "Namaste/Meghalaya.png",
    "namaste-mizoram.webp": "Namaste/Mizoram.png",
    "namaste-nagaland.webp": "Namaste/Nagaland.png",
    "namaste-sikkim.webp": "Namaste/Sikkim.png",
    "namaste-tripura.webp": "Namaste/Tripura.png",
}

OUTPUT.mkdir(parents=True, exist_ok=True)

for target, source in PHOTOS.items():
    source_path = SOURCE / source
    if not source_path.exists():
        print(f"Skipped missing source: {source}")
        continue

    with Image.open(source_path) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((2200, 1600), Image.Resampling.LANCZOS)
        image.save(OUTPUT / target, "WEBP", quality=82, method=6)
        print(f"{target}: {image.width}x{image.height}")
