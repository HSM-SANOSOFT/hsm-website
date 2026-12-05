"""Mirror only public CSS linked by captured pages and its font/icon assets.

No Bluehost writes, scripts, credentials, form entries or database reads.
"""
import html
import json
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen
from urllib.request import Request

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path('/root/import/site')
UPLOADS = Path('/root/import/uploads')
DEST = ROOT / 'public/legacy-css'
HOST = 'https://hospitalsantamaria.com.ec'


class Styles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'link' and 'stylesheet' in data.get('rel', '') and data.get('href'):
            self.links.append(html.unescape(data['href']))


def local_source(path):
    if path.startswith('/wp-content/uploads/'):
        return UPLOADS / path[len('/wp-content/uploads/'):]
    return None


def get_file(path):
    target = DEST / path.lstrip('/')
    if target.exists() and target.suffix != '.css':
        return target
    target.parent.mkdir(parents=True, exist_ok=True)
    source = local_source(path)
    if source and source.is_file():
        shutil.copyfile(source, target)
    else:
        with urlopen(Request(HOST + path, headers={'User-Agent': 'Mozilla/5.0 (compatible; HSM-offline-migration/1.0)', 'Accept': 'text/css,*/*'}), timeout=30) as response:
            if response.status != 200:
                raise ValueError(f'{path}: HTTP {response.status}')
            target.write_bytes(response.read())
    return target


def safe_css_url(raw, origin):
    value = html.unescape(raw.strip().strip('"\''))
    parsed = urlparse(value)
    if value.startswith('data:') or value.startswith('#'):
        return value
    if parsed.netloc == 'i0.wp.com' and parsed.path.startswith('/hospitalsantamaria.com.ec/wp-content/uploads/'):
        path = parsed.path[len('/hospitalsantamaria.com.ec'):]
    elif parsed.netloc in ('', 'hospitalsantamaria.com.ec'):
        path = parsed.path if parsed.netloc else str((Path(origin).parent / parsed.path).resolve()).replace(str(DEST), '')
    else:
        return None
    if path.startswith('/wp-content/uploads/') and not path.endswith(('.css', '.woff', '.woff2', '.ttf', '.eot', '.svg')):
        source = UPLOADS / path[len('/wp-content/uploads/'):]
        if source.is_file():
            media = ROOT / 'public/media' / path[len('/wp-content/uploads/'):]
            media.parent.mkdir(parents=True, exist_ok=True)
            if not media.exists():
                shutil.copyfile(source, media)
            return '/media/' + path[len('/wp-content/uploads/'):]
        return None
    if path.startswith('/wp-content/'):
        if not Path(path).suffix and 'format("woff")' in (DEST / origin.lstrip('/')).read_text(errors='replace'):
            path += '.woff'
        get_file(path)
        return '/legacy-css' + path
    return None


def main():
    captures = sorted(SOURCE.glob('*.html')) + sorted((SOURCE / 'medicos').glob('*.html'))
    ordered = []
    route_styles = {}
    for capture in captures:
        parser = Styles()
        parser.feed(capture.read_text(errors='replace'))
        paths = []
        for link in parser.links:
            url = urlparse(link)
            if url.netloc != 'hospitalsantamaria.com.ec' or not url.path.startswith('/wp-content/'):
                continue  # c0.wp.com styles are not reachable in captured Chromium.
            if url.path not in paths:
                paths.append(url.path)
            if url.path not in ordered:
                ordered.append(url.path)
        route_styles[capture.stem] = ['/legacy-css' + path for path in paths]

    for path in ordered:
        file = get_file(path)
        css = file.read_text(errors='replace')
        def rewrite(match):
            replacement = safe_css_url(match.group(1), path)
            return 'url("' + replacement + '")' if replacement else 'url("")'
        updated = re.sub(r'url\(\s*([^)]*?)\s*\)', rewrite, css)
        file.write_text(updated)
    (ROOT / 'content/legacy-styles.json').write_text(json.dumps(route_styles, ensure_ascii=False, indent=2) + '\n')
    print(f'{len(ordered)} CSS files used by {len(captures)} captures; original license comments retained.')


if __name__ == '__main__':
    main()
