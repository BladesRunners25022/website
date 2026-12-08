"""Build the site into _site/: one index.html (page + scripts + guides) and the images it uses.

    pip install -r requirements.txt
    python web/build.py
    python -m http.server -d _site 8000   # preview on http://localhost:8000
"""
import json, pathlib, shutil, sys

WEB = pathlib.Path(__file__).resolve().parent
ROOT = WEB.parent
OUT = ROOT / '_site'
sys.path.insert(0, str(WEB))
from build_kb import build as build_kb

# placeholder in index.src.html -> file in web/js/
PARTS = {'/*RUNNER*/': 'runner.js', '/*WS*/': 'workshop.js', '/*LAB*/': 'lab.js', '/*TOUR*/': 'tour.js', '/*X*/': 'feel.js', '/*CONTENT*/': 'content.js'}
# image in docs/assets/images -> path used by the site
ASSETS = {'logo.webp': 'assets/logo.webp', 'favicon.png': 'assets/favicon.png', 'social-card.png': 'assets/social-card.png',
          'partenaires/lycee-vinci-levallois.png': 'assets/partners/lycee-vinci-levallois.png'}

def main():
    page = (WEB / 'index.src.html').read_text(encoding='utf-8')
    for mark, name in PARTS.items():
        if mark not in page:
            sys.exit(f'missing placeholder {mark} in index.src.html')
        page = page.replace(mark, (WEB / 'js' / name).read_text(encoding='utf-8'), 1)
    kb = json.dumps(build_kb(), ensure_ascii=False).replace('</', '<\\/')
    page = page.replace('/*KBJSON*/', kb, 1)
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    (OUT / 'index.html').write_text(page, encoding='utf-8')
    (OUT / '.nojekyll').write_text('')
    for src, dst in ASSETS.items():
        d = OUT / dst
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / 'docs' / 'assets' / 'images' / src, d)
    print(f'_site/index.html  {len(page) // 1024} KB')

if __name__ == '__main__':
    main()
