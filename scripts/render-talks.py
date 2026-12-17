"""Optional local tool: pip install pymupdf pillow; python scripts/render-talks.py.
GitHub Pages serves the resulting static images; CI does not need Python.
"""
from pathlib import Path
import fitz
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'public' / 'talks'
for pdf in sorted(root.glob('*.pdf')):
    output = pdf.with_suffix('')
    output.mkdir(exist_ok=True)
    with fitz.open(pdf) as doc:
        for i, page in enumerate(doc, 1):
            scale = 1600 / max(page.rect.width, page.rect.height)
            pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False, colorspace=fitz.csRGB)
            im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
            im.save(output / f'{i:02d}.webp', format='WEBP', quality=92, method=4)
        for stale in output.glob('*.webp'):
            if stale.stem.isdigit() and int(stale.stem) > len(doc):
                stale.unlink()
        print(f'{pdf.name}: {len(doc)} slides')
