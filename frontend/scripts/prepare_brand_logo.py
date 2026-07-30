from pathlib import Path

from PIL import Image, ImageChops, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Photos" / "ANF Logo.png"
OUTPUT = ROOT / "src" / "assets" / "brand" / "anf-logo.png"


with Image.open(SOURCE) as source:
    image = ImageOps.exif_transpose(source).convert("RGB")
    white = Image.new("RGB", image.size, "white")
    difference = ImageChops.difference(image, white).convert("L")
    difference = difference.point(lambda value: 255 if value > 12 else 0)
    bounds = difference.getbbox()

    if bounds is None:
        raise ValueError("No visible logo artwork was found")

    left, top, right, bottom = bounds
    padding = 28
    bounds = (
        max(0, left - padding),
        max(0, top - padding),
        min(image.width, right + padding),
        min(image.height, bottom + padding),
    )
    logo = image.crop(bounds).convert("RGBA")
    logo.thumbnail((1200, 500), Image.Resampling.LANCZOS)

    transparent_pixels = []
    for red, green, blue, _ in logo.getdata():
        darkest = min(red, green, blue)
        if darkest >= 250:
            transparent_pixels.append((red, green, blue, 0))
            continue

        alpha = 255 if darkest <= 225 else round((250 - darkest) / 25 * 255)
        alpha_ratio = alpha / 255
        if alpha_ratio:
            red = round(max(0, min(255, (red - 255 * (1 - alpha_ratio)) / alpha_ratio)))
            green = round(max(0, min(255, (green - 255 * (1 - alpha_ratio)) / alpha_ratio)))
            blue = round(max(0, min(255, (blue - 255 * (1 - alpha_ratio)) / alpha_ratio)))
        transparent_pixels.append((red, green, blue, alpha))

    logo.putdata(transparent_pixels)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    logo.save(OUTPUT, "PNG", optimize=True)
    print(f"{OUTPUT.name}: {logo.width}x{logo.height}")
