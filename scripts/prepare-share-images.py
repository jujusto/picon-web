"""Convertit les médias existants en JPEG 1200 × 630, sans recadrage ni nouveau contenu.

Les sorties versionnées sont suivies dans Git et ne nécessitent pas Python à la compilation.
Lors d’une modification visuelle, augmenter la version de fichier dans ce script et seo.ts.
"""
from pathlib import Path
from PIL import Image, ImageOps

MEDIA = Path(__file__).resolve().parents[1] / "client/public/media"
SOURCES = {
    "picon-partage-accueil-v1.jpg": "picon-galerie-memoire_28c00c18.webp",
    "picon-partage-tirages-v1.jpg": "picon-inspection-tirage_f61acdcc.webp",
    "picon-partage-formats-v1.jpg": "tirages-sur-table_22f99628.webp",
    "picon-partage-application-v1.jpg": "picon-app-demo-poster_db3abc42.jpg",
}
for filename, original in SOURCES.items():
    with Image.open(MEDIA / original) as source:
        photo = ImageOps.contain(ImageOps.exif_transpose(source).convert("RGB"), (1200, 630), Image.Resampling.LANCZOS)
        # Matte bleu nuit de PICON ; aucun visage, texte ou bord de photo supprimé.
        canvas = Image.new("RGB", (1200, 630), "#0A1F44")
        canvas.paste(photo, ((1200 - photo.width) // 2, (630 - photo.height) // 2))
        canvas.save(MEDIA / filename, "JPEG", quality=90, optimize=True, progressive=True)
        print(f"Image de partage prête : {filename} (1200 × 630)")
