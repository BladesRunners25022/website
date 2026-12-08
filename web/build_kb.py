"""Convert the knowledge base Markdown (docs/en|fr/kb) into one JSON blob embedded in the site."""
import json, re, pathlib, html
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'docs'
PAGES = [  # slug, path, section
    ('kb', 'kb/index.md', None),
    ('build', 'kb/build/index.md', 'build'),
    ('code', 'kb/code/index.md', 'code'),
    ('pourquoi-github', 'kb/code/pourquoi-github.md', 'code'),
    ('github-equipe', 'kb/code/github-equipe.md', 'code'),
    ('poste-et-premier-build', 'kb/code/poste-et-premier-build.md', 'code'),
    ('gestion-de-configuration', 'kb/code/gestion-de-configuration.md', 'code'),
    ('sentrainer-virtual-robot', 'kb/code/sentrainer-virtual-robot.md', 'code'),
    ('outreach', 'kb/outreach/index.md', 'outreach'),
    ('contribuer', 'kb/contribuer.md', None),
]
FILE2SLUG = {p: s for s, p, _ in PAGES}
SITE_PAGES = {'equipe.md': 'team', 'robot.md': 'building', 'soutenir.md': 'support', 'index.md': 'home'}
ICON = {  # material icon names used in the KB -> small inline glyph names the site knows
    'cog-outline': 'cog', 'code-braces': 'code', 'bullhorn-outline': 'horn', 'help-circle-outline': 'help', 'github': 'git',
    'laptop': 'laptop', 'source-branch': 'branch', 'monitor-shimmer': 'monitor', 'book-open-variant': 'book', 'file-edit-outline': 'edit'}

def front(text):
    meta = {}
    if text.startswith('---'):
        end = text.index('\n---', 3)
        for line in text[3:end].splitlines():
            m = re.match(r'^(\w+):\s*(.*)$', line)
            if m and m.group(2):
                meta[m.group(1)] = m.group(2).strip().strip('"')
        text = text[end + 4:]
    return meta, text

def resolve(href, page_path):
    """Map a relative .md link to a site route + optional anchor."""
    if re.match(r'^(https?:|mailto:|#)', href):
        return None
    target, _, anchor = href.partition('#')
    base = pathlib.PurePosixPath(page_path).parent
    parts = []
    for p in (base / target).parts:
        if p == '..':
            parts and parts.pop()
        elif p != '.':
            parts.append(p)
    norm = '/'.join(parts)
    if norm.endswith('/'):
        norm += 'index.md'
    if not norm.endswith('.md'):
        norm = norm.rstrip('/') + '/index.md'
    if norm in FILE2SLUG:
        slug = FILE2SLUG[norm]
        return ('#kb' if slug == 'kb' else '#kb-' + slug), anchor
    if norm in SITE_PAGES:
        return '#' + SITE_PAGES[norm], anchor
    return None

def convert(lang, slug, rel):
    path = SRC / lang / rel
    if not path.exists():  # missing translation: show the French page
        path = SRC / 'fr' / rel
    text = path.read_text(encoding='utf-8')
    meta, body = front(text)
    body = re.sub(r':material-([a-z-]+):', lambda m: f'<i class="kbi" data-i="{ICON.get(m.group(1), "dot")}"></i>', body)
    body = re.sub(r':fontawesome-[a-z-]+:', '', body)
    md = markdown.Markdown(extensions=[
        'admonition', 'attr_list', 'md_in_html', 'tables', 'toc', 'pymdownx.details', 'pymdownx.keys', 'pymdownx.inlinehilite',
        'pymdownx.tasklist', 'pymdownx.superfences', 'pymdownx.highlight'],
        extension_configs={
            'pymdownx.tasklist': {'custom_checkbox': True},
            'pymdownx.highlight': {'use_pygments': False},
            'pymdownx.superfences': {'custom_fences': [{'name': 'mermaid', 'class': 'mermaid', 'format': lambda src, *a, **k: '<pre class="mermaid">' + html.escape(src) + '</pre>'}]},
            'toc': {'permalink': False}})
    out = md.convert(body)
    # links: internal .md -> site routes, external -> new tab
    def link(m):
        attrs, href = m.group(1), html.unescape(m.group(2))
        r = resolve(href, rel)
        rest = m.group(3)
        if r:
            route, anchor = r
            return f'<a{attrs} href="{route}"' + (f' data-a="{html.escape(anchor)}"' if anchor else '') + rest
        if href.startswith('http'):
            rest = re.sub(r'\s(target|rel)="[^"]*"', '', rest)
            return f'<a{attrs} href="{html.escape(href)}" target="_blank" rel="noopener"' + rest
        return m.group(0)
    out = re.sub(r'<a([^>]*?)\shref="([^"]+)"([^>]*>)', link, out)
    # admonition/details kinds get an a- prefix so they don't clash with the site's own classes (.tip, .note...)
    out = re.sub(r'class="admonition ([a-z]+)"', r'class="admonition a-\1"', out)
    out = re.sub(r'<details class="([a-z]+)"', r'<details class="a-\1"', out)
    out = out.replace('<table>', '<div class="tw"><table>').replace('</table>', '</table></div>')
    # first h1 becomes the page title in the layout
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', out, re.S)
    title = meta.get('title') or (re.sub('<[^>]+>', '', h1.group(1)) if h1 else slug)
    if h1:
        out = out.replace(h1.group(0), '', 1)
    toc = [(t['id'], re.sub('<[^>]+>', '', t['name'])) for t in md.toc_tokens[0]['children']] if md.toc_tokens and md.toc_tokens[0].get('level') == 1 else [(t['id'], t['name']) for t in md.toc_tokens if t['level'] == 2]
    return {'title': html.unescape(re.sub('<[^>]+>', '', title)), 'desc': meta.get('description', ''), 'html': out.strip(), 'toc': toc, 'src': f'docs/{lang}/{rel}'}

def build():
    data = {lang: {slug: dict(convert(lang, slug, rel), sec=sec) for slug, rel, sec in PAGES} for lang in ('en', 'fr')}
    # versions the code guides were checked against: update with each new season
    data['sdk'] = {'version': '12.0', 'season': '2026-27', 'gradle': '9.1', 'agp': '8.13.2'}
    data['repo'] = 'https://github.com/BladesRunners25022/website'
    return data
