"""Reproducible offline, read-only migration from the captured public HTML.

No database, WP API, browser, or patient-application requests are made.
"""
import html
import json
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path('/root/import/site')
UPLOADS = Path('/root/import/uploads')
HOST = 'hospitalsantamaria.com.ec'
ASSET = '/wp-content/uploads/'


def local_asset(url):
    parsed = urlparse(html.unescape(url))
    if parsed.netloc == 'i0.wp.com' and parsed.path.startswith('/' + HOST + ASSET):
        parsed = urlparse('https://' + HOST + parsed.path[len('/' + HOST):])
    if parsed.netloc and parsed.netloc not in (HOST, 'www.' + HOST):
        return None
    if not parsed.path.startswith(ASSET):
        return None
    relative = parsed.path[len(ASSET):]
    if '..' in Path(relative).parts:
        return None
    source = UPLOADS / relative
    if not source.is_file():
        return None
    destination = ROOT / 'public/media' / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    if not destination.exists():
        shutil.copyfile(source, destination)
    return '/media/' + relative


def internal_link(url):
    parsed = urlparse(html.unescape(url))
    if parsed.scheme in ('mailto', 'tel'):
        return url
    if parsed.scheme not in ('', 'http', 'https'):
        return None
    if parsed.netloc and parsed.netloc not in (HOST, 'www.' + HOST):
        return url if parsed.scheme == 'https' else None
    if 'wp-json' in parsed.path or 'wp-admin' in parsed.path:
        return None
    return parsed.path + (('?' + parsed.query) if parsed.query else '') if parsed.path.startswith('/') else None


class Extractor(HTMLParser):
    def __init__(self, page_id=None, element_type=None):
        super().__init__(convert_charrefs=True)
        self.page_id = str(page_id) if page_id else None
        self.element_type = element_type
        self.finished = False
        self.depth = 0
        self.selected = False
        self.skip = 0
        self.tag_stack = []
        self.text = []
        self.sections = []
        self.links = []
        self.images = []
        self.iframe = None
        self.heading = None
        self.link = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if not self.selected and not self.finished and tag == 'div' and data.get('data-elementor-type') == self.element_type and (not self.page_id or data.get('data-elementor-id') == self.page_id):
            self.selected = True
            self.depth = 1
        elif self.selected:
            if tag == 'div':
                self.depth += 1
            if tag in ('script', 'style', 'form', 'noscript', 'svg'):
                self.skip += 1
            if tag == 'iframe' and (data.get('src') or data.get('data-src') or '').startswith('https://hospitalsm.org/'):
                self.iframe = html.unescape(data.get('src') or data['data-src'])
            if not self.skip:
                if tag in ('h1', 'h2', 'h3', 'h4', 'p', 'li', 'blockquote'):
                    self.tag_stack.append((tag, []))
                if tag == 'a':
                    self.link = (internal_link(data.get('href', '')), [])
                if tag == 'img':
                    url = data.get('url') or data.get('data-src') or data.get('src', '')
                    src = local_asset(url)
                    if src:
                        self.images.append({'src': src, 'alt': data.get('alt', '')})
                if 'style' in data:
                    for url in re.findall(r'url\([\'"]?([^\)\'\"]+)', data['style']):
                        src = local_asset(url)
                        if src:
                            self.images.append({'src': src, 'alt': ''})

    def handle_endtag(self, tag):
        if not self.selected:
            return
        if tag in ('script', 'style', 'form', 'noscript', 'svg') and self.skip:
            self.skip -= 1
        if self.link and tag == 'a':
            href, chunks = self.link
            text = ' '.join(''.join(chunks).split())
            if href and text:
                self.links.append({'href': href, 'text': text})
            self.link = None
        if self.tag_stack and self.tag_stack[-1][0] == tag:
            _, chunks = self.tag_stack.pop()
            text = ' '.join(''.join(chunks).split())
            if text and text not in self.text:
                self.text.append(text)
                if tag.startswith('h'):
                    self.sections.append({'heading': text, 'text': ''})
                elif self.sections:
                    self.sections[-1]['text'] += ('\n' if self.sections[-1]['text'] else '') + text
                else:
                    self.sections.append({'text': text})
        if tag == 'div':
            self.depth -= 1
            if self.depth == 0:
                self.selected = False
                self.finished = True

    def handle_data(self, data):
        if self.selected and not self.skip:
            if self.tag_stack:
                # Only the innermost text block owns this text. Otherwise a
                # parent <li> receives all nested <li> text and emits it twice.
                self.tag_stack[-1][1].append(data)
            if self.link:
                self.link[1].append(data)


def page_content(entry, kind, seo):
    path = urlparse(entry['link']).path
    capture = 'inicio' if path == '/' else entry['slug']
    source = SOURCE / (capture + '.html')
    text = source.read_text(errors='replace')
    parser = Extractor(entry['id'], 'wp-page' if kind == 'page' else 'single-post')
    parser.feed(text)
    if not parser.finished:
        parser = Extractor(element_type='wp-page' if kind == 'page' else 'single-post')
        parser.feed(text)
    if not parser.finished:
        parser = Extractor(element_type='archive' if path in ('/noticia/', '/encuentra-a-un-medico/') else 'wp-post')
        parser.feed(text)
    if kind == 'post':
        body = Extractor(element_type='wp-post')
        body.feed('<div data-elementor-type="wp-post">' + entry['content']['rendered'] + '</div>')
        parser.sections = body.sections + parser.sections
    title = re.search(r'<title>(.*?)</title>', text, re.S | re.I)
    description = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', text, re.I)
    # Elementor backgrounds live in uploaded generated CSS, not the rendered HTML.
    css = UPLOADS / 'elementor/css' / ('post-' + str(entry['id']) + '.css')
    if css.is_file():
        for url in re.findall(r'url\([\'"]?([^\)\'\"]+)', css.read_text(errors='replace')):
            asset = local_asset(url)
            if asset:
                parser.images.append({'src': asset, 'alt': ''})
    return {'path': path, 'title': html.unescape(title.group(1)) if title else html.unescape(entry['title']['rendered']),
            'description': html.unescape(description.group(1)) if description else '', 'sections': parser.sections,
            'images': list({v['src']: v for v in parser.images}.values()), 'links': parser.links,
            'iframe': parser.iframe, 'kind': kind}


def doctor_content(entry, inventory):
    path = urlparse(entry['link']).path
    slug = entry['slug']
    row = next(row for row in inventory if path in row)
    parts = [part.strip() for part in row.strip('|\n').split('|')]
    portrait = local_asset(ASSET + parts[3])
    source = SOURCE / 'medicos' / (slug + '.html')
    raw = source.read_text(errors='replace')
    matches = re.findall(r'data-elementor-type="wp-post" data-elementor-id="([^"]+)"', raw)
    parser = Extractor(matches[1] if len(matches) > 1 else None, 'wp-post')
    parser.feed(raw)
    return {'path': path, 'name': html.unescape(parts[1]), 'specialties': [s.strip() for s in parts[2].split(';')],
            'portrait': portrait or '', 'details': [{'label': section.get('heading', ''), 'value': section.get('text', '')} for section in parser.sections if section.get('heading')],
            'sections': parser.sections, 'images': list({v['src']: v for v in parser.images}.values()), 'links': parser.links}


def main():
    (ROOT / 'content/pages').mkdir(parents=True, exist_ok=True)
    (ROOT / 'content/doctors').mkdir(parents=True, exist_ok=True)
    seo = (ROOT / 'docs/inventory/seo.md').read_text()
    for kind, file in [('page', 'pages.json'), ('post', 'posts.json')]:
        for entry in json.loads((SOURCE / file).read_text()):
            record = page_content(entry, kind, seo)
            (ROOT / 'content/pages' / (entry['slug'] + '.json')).write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n')
    inventory = (ROOT / 'docs/inventory/doctors.md').read_text().splitlines()
    for entry in json.loads((SOURCE / 'doctors-product-api.json').read_text()):
        record = doctor_content(entry, inventory)
        (ROOT / 'content/doctors' / (entry['slug'] + '.json')).write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n')
    categories = json.loads((SOURCE / 'doctor-categories.json').read_text())
    specialties = [{'slug': category['slug'], 'name': html.unescape(category['name']), 'count': category['count']} for category in categories if category['parent'] == 142]
    (ROOT / 'content/specialties.json').write_text(json.dumps(specialties, ensure_ascii=False, indent=2) + '\n')


if __name__ == '__main__':
    main()
