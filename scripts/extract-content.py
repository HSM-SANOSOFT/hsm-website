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
CSS_ROOT = '/legacy-css'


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
    if parsed.path.startswith(ASSET) and parsed.path.lower().endswith('.pdf'):
        relative = parsed.path[len(ASSET):]
        if '..' in Path(relative).parts or not (UPLOADS / relative).is_file():
            return None
        target = ROOT / 'public/media' / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists():
            shutil.copyfile(UPLOADS / relative, target)
        return '/media/' + relative
    if 'wp-json' in parsed.path or 'wp-admin' in parsed.path:
        return None
    return parsed.path + (('?' + parsed.query) if parsed.query else '') if parsed.path.startswith('/') else None


def rewrite_public_asset(url):
    """Only local media and the three known patient-app frames survive."""
    value = html.unescape(url)
    parsed = urlparse(value)
    if parsed.netloc == 'i0.wp.com' and parsed.path.startswith('/' + HOST + ASSET):
        return local_asset(value)
    if parsed.path.startswith(ASSET):
        return local_asset(value)
    return None


class LegacyTree(HTMLParser):
    """Allowlisted representation of the real page DOM, not executable HTML."""
    def __init__(self, element_id):
        super().__init__(convert_charrefs=True)
        self.element_id = str(element_id)
        self.root = None
        self.stack = []
        self.suppressed = 0

    def handle_starttag(self, tag, attrs):
        raw = dict(attrs)
        if self.root is None:
            if tag != 'div' or raw.get('data-elementor-id') != self.element_id:
                return
        elif not self.stack:
            return
        if self.suppressed:
            if tag in ('script', 'style', 'form', 'noscript', 'embed'):
                self.suppressed += 1
            return
        if tag in ('script', 'style', 'form', 'noscript', 'embed'):
            self.suppressed = 1
            return
        allowed = ('div', 'section', 'article', 'header', 'footer', 'nav', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'em', 'small', 'a', 'img', 'ul', 'ol', 'li', 'br', 'hr', 'button', 'i', 'svg', 'path', 'figure', 'figcaption', 'blockquote', 'input', 'label', 'video', 'source', 'iframe')
        if tag not in allowed:
            return
        if tag == 'a' and any('jkit-product-categories' in entry['attrs'].get('class', '').split() for entry in self.stack):
            safe = {'class': 'legacy-specialty-label'}
            node = {'tag': 'a', 'attrs': safe, 'children': []}
            self.stack[-1]['children'].append(node)
            self.stack.append(node)
            return
        safe = {}
        for key in ('class', 'id', 'data-id', 'data-elementor-id', 'data-elementor-type', 'data-element_type', 'aria-label', 'aria-hidden', 'title', 'alt', 'width', 'height', 'role', 'type', 'viewBox', 'viewbox', 'xmlns', 'd', 'fill', 'stroke', 'tabindex'):
            if key in raw and key not in ('id', 'data-id') or key in raw and re.fullmatch(r'[\w-]{1,100}', raw[key]):
                safe[key] = raw[key]
        if 'class' in safe:
            safe['class'] = ' '.join(word for word in safe['class'].split() if word not in ('elementor-invisible', 'animated', 'animated-slow'))
        if tag == 'a':
            target = internal_link(raw.get('href', ''))
            if target:
                safe['href'] = target
        if tag in ('img', 'source'):
            local = rewrite_public_asset(raw.get('url') or raw.get('data-src') or raw.get('src', ''))
            if local:
                safe['src'] = local
                if tag == 'img':
                    safe.pop('width', None)
                    safe.pop('height', None)
        if tag == 'iframe':
            target = html.unescape(raw.get('src') or raw.get('data-src') or '')
            if target.startswith('https://hospitalsm.org/'):
                safe['src'] = target
                safe['loading'] = 'lazy'
            else:
                return
        if tag == 'input':
            return
        # HTML closes an open paragraph before another <p>. HTMLParser does
        # not apply that implicit closing rule, so malformed source <p />
        # would otherwise swallow every following FAQ card into the first.
        if tag == 'p' and self.stack and self.stack[-1]['tag'] == 'p':
            self.stack.pop()
        node = {'tag': tag, 'attrs': safe, 'children': []}
        if self.root is None:
            self.root = node
        elif self.stack:
            self.stack[-1]['children'].append(node)
        if tag not in ('img', 'br', 'hr', 'source', 'input'):
            self.stack.append(node)

    def handle_endtag(self, tag):
        if self.suppressed:
            if tag in ('script', 'style', 'form', 'noscript', 'embed'):
                self.suppressed -= 1
            return
        if not self.stack:
            return
        if tag == self.stack[-1]['tag']:
            self.stack.pop()

    def handle_data(self, data):
        if self.stack and not self.suppressed and (data.strip() or '\xa0' in data):
            self.stack[-1]['children'].append(data)


def extract_legacy(text, element_id):
    parser = LegacyTree(element_id)
    parser.feed(text)
    return parser.root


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


class LayoutExtractor(HTMLParser):
    """Keep the captured container tree, but only emit safe, typed widget data."""

    def __init__(self, element_id, css):
        super().__init__(convert_charrefs=True)
        self.element_id = str(element_id)
        self.css = css
        self.scope = 0
        self.depth = 0
        self.stack = []
        self.nodes = []
        self.skip = 0
        self.accordion_item = None
        self.accordion_field = None
        self.promotion_item = None

    def style(self, element_id):
        # Only properties used by our layout components are translated.
        match = re.search(r'\.elementor-element-' + re.escape(element_id) + r'\{([^}]*)\}', self.css)
        rules = match.group(1) if match else ''
        settings = dict(re.findall(r'(--[\w-]+):([^;]+)', rules))
        image = re.search(r'background-image:url\(["\']?([^\)"\']+)', self.css[self.css.find('elementor-element-' + element_id):][:1800])
        return settings, local_asset(image.group(1)) if image else None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if not self.scope:
            if tag == 'div' and data.get('data-elementor-id') == self.element_id and data.get('data-elementor-type') in ('wp-page', 'single-post', 'archive', 'wp-post'):
                self.scope = 1
            return
        if tag == 'div':
            self.scope += 1
            self.depth += 1
        if tag in ('script', 'style', 'form', 'noscript', 'svg'):
            self.skip += 1
        if self.skip:
            return
        element_id = data.get('data-id')
        kind = data.get('data-element_type')
        if element_id and kind in ('container', 'widget'):
            settings, background = self.style(element_id)
            if kind == 'container':
                node = {'type': 'row' if settings.get('--flex-direction') == 'row' else 'column', 'children': []}
                if background:
                    node['background'] = background
                if settings.get('--min-height'):
                    node['minHeight'] = settings['--min-height']
                if settings.get('--padding-top'):
                    node['paddingTop'] = settings['--padding-top']
                if settings.get('--padding-bottom'):
                    node['paddingBottom'] = settings['--padding-bottom']
            else:
                widget = data.get('data-widget_type', '').split('.')[0]
                node = {'type': widget, 'text': '', 'images': [], 'links': []}
                if widget == 'jkit_accordion':
                    node['items'] = []
                if widget == 'bdt-image-accordion':
                    node['promotions'] = []
            parent = self.stack[-1][1]['children'] if self.stack and 'children' in self.stack[-1][1] else self.nodes
            parent.append(node)
            self.stack.append((self.depth, node))
        if self.stack:
            node = self.stack[-1][1]
            if node['type'] == 'jkit_accordion':
                classes = data.get('class', '').split()
                if 'card-wrapper' in classes:
                    self.accordion_item = {'question': '', 'answer': ''}
                    node['items'].append(self.accordion_item)
                if 'title' in classes:
                    self.accordion_field = 'question'
                if 'card-body' in classes:
                    self.accordion_field = 'answer'
            if node['type'] == 'bdt-image-accordion' and 'bdt-ep-image-accordion-item' in data.get('class', '').split():
                self.promotion_item = {'text': '', 'image': None}
                node['promotions'].append(self.promotion_item)
            if tag == 'img':
                url = data.get('url') or data.get('data-src') or data.get('src', '')
                asset = local_asset(url)
                if asset:
                    node.setdefault('images', []).append({'src': asset, 'alt': data.get('alt', '')})
                    if node['type'] == 'bdt-image-accordion' and self.promotion_item:
                        self.promotion_item['image'] = {'src': asset, 'alt': data.get('alt', '')}
            if tag == 'iframe' and (data.get('src') or data.get('data-src') or '').startswith('https://hospitalsm.org/'):
                node['iframe'] = html.unescape(data.get('src') or data['data-src'])
            if tag == 'a':
                target = internal_link(data.get('href', ''))
                if target:
                    node.setdefault('links', []).append({'href': target, 'text': ''})

    def handle_data(self, data):
        if self.scope and not self.skip and self.stack and 'text' in self.stack[-1][1]:
            node = self.stack[-1][1]
            node['text'] += data
            if node['type'] == 'bdt-image-accordion' and self.promotion_item:
                self.promotion_item['text'] += data
            if node['type'] == 'jkit_accordion' and self.accordion_item and self.accordion_field:
                self.accordion_item[self.accordion_field] += data
            if node['links']:
                node['links'][-1]['text'] += data

    def handle_endtag(self, tag):
        if not self.scope:
            return
        if tag in ('script', 'style', 'form', 'noscript', 'svg') and self.skip:
            self.skip -= 1
        if tag in ('p', 'li', 'h1', 'h2', 'h3', 'h4') and self.stack and 'text' in self.stack[-1][1]:
            self.stack[-1][1]['text'] += '\n'
        if tag == 'span' and self.accordion_field == 'question':
            self.accordion_field = None
        if tag == 'p' and self.accordion_field == 'answer':
            self.accordion_field = None
        if tag == 'div':
            while self.stack and self.stack[-1][0] == self.depth:
                _, node = self.stack.pop()
                if 'text' in node:
                    node['text'] = '\n'.join(' '.join(line.split()) for line in node['text'].splitlines() if line.strip())
                    node['links'] = [link for link in node['links'] if link['text'].strip()]
                    if node['type'] == 'jkit_accordion':
                        for item in node['items']:
                            for field in ('question', 'answer'):
                                item[field] = ' '.join(item[field].split())
                    if node['type'] == 'bdt-image-accordion':
                        for item in node['promotions']:
                            item['text'] = '\n'.join(' '.join(line.split()) for line in item['text'].splitlines() if line.strip())
            self.depth -= 1
            self.scope -= 1


def extract_layout(text, element_id, css):
    parser = LayoutExtractor(element_id, css)
    parser.feed(text)
    return parser.nodes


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
    layout_id = 3596 if path == '/noticia/' else 3524 if path == '/encuentra-a-un-medico/' else 1441 if kind == 'post' else entry['id']
    layout_css = (UPLOADS / 'elementor/css' / ('post-' + str(layout_id) + '.css'))
    layout = extract_layout(text, layout_id, layout_css.read_text(errors='replace') if layout_css.is_file() else '')
    return {'path': path, 'title': html.unescape(title.group(1)) if title else html.unescape(entry['title']['rendered']),
            'description': html.unescape(description.group(1)) if description else '', 'sections': parser.sections,
            'images': list({v['src']: v for v in parser.images}.values()), 'links': parser.links,
            'iframe': parser.iframe, 'kind': kind, 'layout': layout,
            'legacy': extract_legacy(text, layout_id),
            'styles': ['/legacy-css/wp-content/uploads/elementor/css/post-' + str(layout_id) + '.css']}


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
    template = matches[1] if len(matches) > 1 else matches[0]
    return {'path': path, 'name': html.unescape(parts[1]), 'specialties': [s.strip() for s in parts[2].split(';')],
            'portrait': portrait or '', 'details': [{'label': section.get('heading', ''), 'value': section.get('text', '')} for section in parser.sections if section.get('heading')],
            'sections': parser.sections, 'images': list({v['src']: v for v in parser.images}.values()), 'links': parser.links,
            'legacy': extract_legacy(raw, template), 'styles': ['/legacy-css/wp-content/uploads/elementor/css/post-' + template + '.css']}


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
    source = (SOURCE / 'inicio.html').read_text(errors='replace')
    (ROOT / 'content/legacy-shared.json').write_text(json.dumps({
        'header': extract_legacy(source, 189), 'footer': extract_legacy(source, 173)
    }, ensure_ascii=False, indent=2) + '\n')


if __name__ == '__main__':
    main()
