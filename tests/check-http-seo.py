"""Vérification HTTP du site PICON (aperçu ou distribution publiée).
Usage : python3 tests/check-http-seo.py [http://localhost:3000]
Ce test n’effectue aucune écriture sur le site.
"""
import io
import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from PIL import Image

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
ORIGIN = "https://photopicon.com"
MANIFEST = json.loads((Path(__file__).resolve().parents[1] / "client/public/manus-routes.json").read_text())
AGENTS = ["Mozilla/5.0", "Googlebot", "facebookexternalhit/1.1", "Twitterbot/1.0"]

class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonical = []
        self.h1 = 0
        self.title = []
        self.in_title = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            key = attrs.get("name", attrs.get("property"))
            if key:
                assert key not in self.meta, f"Balise dupliquée : {key}"
                self.meta[key] = attrs.get("content", "")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs.get("href"))
        if tag == "h1": self.h1 += 1
        if tag == "title": self.in_title = True
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
    def handle_data(self, data):
        if self.in_title: self.title.append(data)


def request(path, agent="Mozilla/5.0"):
    req = urllib.request.Request(BASE.rstrip("/") + path, headers={"User-Agent": agent})
    try:
        response = urllib.request.urlopen(req, timeout=30)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read()

images = set()
for route in MANIFEST["routes"]:
    for agent in AGENTS:
        status, headers, raw = request(route["path"], agent)
        assert status == 200, (route["path"], agent, status)
        assert "text/html" in headers.get("Content-Type", "")
        html = raw.decode()
        parsed = Document()
        parsed.feed(html)
        title = "".join(parsed.title)
        assert title == route["title"]
        assert parsed.h1 == 1
        assert parsed.canonical == [ORIGIN + route["path"]]
        assert 30 <= len(title) <= 60
        assert 50 <= len(parsed.meta["description"]) <= 160
        assert parsed.meta["og:title"] == parsed.meta["twitter:title"] == title
        assert parsed.meta["og:description"] == parsed.meta["twitter:description"] == parsed.meta["description"]
        assert parsed.meta["og:url"] == ORIGIN + route["path"]
        assert parsed.meta["og:image"] == parsed.meta["twitter:image"]
        assert parsed.meta["og:image:alt"] == parsed.meta["twitter:image:alt"]
        assert parsed.meta["og:image:width"] == "1200"
        assert parsed.meta["og:image:height"] == "630"
        assert parsed.meta["twitter:card"] == "summary_large_image"
        assert "noindex" not in parsed.meta["robots"]
        assert '<div id="root"></div>' not in html
        images.add(parsed.meta["og:image"].removeprefix(ORIGIN))
    print(f"HTML initial et partage OK : {route['path']} (4 User-Agents)")

for image in images:
    status, headers, raw = request(image)
    assert status == 200
    assert "image/jpeg" in headers.get("Content-Type", "")
    with Image.open(io.BytesIO(raw)) as decoded:
        assert decoded.size == (1200, 630)
    print(f"Image publique dans cette distribution OK : {image}")

status, headers, raw = request("/sitemap.xml")
assert status == 200
root = ET.fromstring(raw)
urls = [item.text for item in root.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
assert urls == [ORIGIN + route["path"] for route in MANIFEST["routes"]]
assert len(urls) == len(set(urls))
status, headers, raw = request("/robots.txt")
assert status == 200
assert f"Sitemap: {ORIGIN}/sitemap.xml" in raw.decode()
status, headers, raw = request("/manus-routes.json")
assert status == 200
assert json.loads(raw) == MANIFEST
print("Sitemap XML, robots.txt et manifeste HTTP OK")

for agent in AGENTS:
    status, _, raw = request("/page-inconnue-test-seo", agent)
    parsed = Document()
    parsed.feed(raw.decode())
    assert status == 404, (agent, status)
    assert parsed.meta["robots"] == "noindex,follow"
    assert not parsed.canonical
    assert "og:url" not in parsed.meta
print("Route inconnue : vrai 404 et noindex OK (4 User-Agents)")
