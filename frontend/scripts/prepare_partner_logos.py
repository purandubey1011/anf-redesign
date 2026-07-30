from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Partners"
OUTPUT = ROOT / "src" / "assets" / "partners"
OUTPUT.mkdir(parents=True, exist_ok=True)

for index in range(1, 23):
    with Image.open(SOURCE / f"{index}.png") as source:
        logo = source.convert("RGBA")
        alpha = logo.getchannel("A")
        bounds = alpha.getbbox()
        if bounds:
            logo = logo.crop(bounds)

        max_width, max_height = 820, 420
        scale = min(max_width / logo.width, max_height / logo.height, 1)
        if scale < 1:
            logo = logo.resize(
                (max(1, round(logo.width * scale)), max(1, round(logo.height * scale))),
                Image.Resampling.LANCZOS,
            )

        target = OUTPUT / f"partner-{index:02}.png"
        logo.save(target, "PNG", optimize=True)
        print(f"{target.name}: {logo.width}x{logo.height}")
