"""Vérifie les métadonnées après navigation dans l’aperçu, sans changer les données.
Usage : python3 tests/check-browser-seo.py [http://localhost:3000]
Nécessite Playwright et Chromium uniquement pour le test local, pas pour le build.
"""
import json
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
ORIGIN = "https://photopicon.com"
ROOT = Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT / "client/public/manus-routes.json").read_text())
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=shutil.which("chromium"))
    page = browser.new_page()
    page.set_default_timeout(10000)
    response = page.goto(BASE, wait_until="domcontentloaded")
    assert response.status == 200
    page.wait_for_selector("a[href='/tirage-photo-togo']")
    for route in manifest["routes"]:
        if route["path"] != "/":
            target = page.locator(f"a[href='{route['path']}']").first
            if target.count() == 0:
                # Les pages légales proposent uniquement un retour à l’accueil.
                page.locator("a[href='/']").first.click()
                expect(page).to_have_title(manifest["routes"][0]["title"])
            page.locator(f"a[href='{route['path']}']").first.click()
        expect(page).to_have_title(route["title"])
        page.wait_for_function("url => document.querySelector('link[rel=canonical]')?.href === url", arg=ORIGIN + route["path"])
        tags = page.evaluate("""() => {
            const values = {};
            for (const meta of document.head.querySelectorAll('meta[name],meta[property]')) {
                const key = meta.getAttribute('name') || meta.getAttribute('property');
                if (key in values) throw new Error('Duplicate: ' + key);
                values[key] = meta.content;
            }
            return values;
        }""")
        assert tags["og:title"] == tags["twitter:title"] == route["title"]
        assert tags["description"] == tags["og:description"] == tags["twitter:description"]
        assert tags["og:url"] == ORIGIN + route["path"]
        assert tags["og:image"] == tags["twitter:image"]
        assert tags["og:image:alt"] == tags["twitter:image:alt"]
        print(f"Navigation : métadonnées synchronisées OK {route['path']}")
    response = page.goto(BASE + "/page-inconnue-test-seo", wait_until="domcontentloaded")
    assert response.status == 404
    expect(page).to_have_title("Page introuvable | PICON")
    assert page.locator('link[rel="canonical"]').count() == 0
    assert page.locator('meta[property="og:url"]').count() == 0
    assert page.locator('meta[name="robots"]').get_attribute("content") == "noindex,follow"
    print("Page inconnue : métadonnées noindex conservées dans le navigateur")
    browser.close()
