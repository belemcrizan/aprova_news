"""Cronometra operações do leitor offline. Requer o HTML recém-compilado."""
import json, math, os, statistics, time
from pathlib import Path
from playwright.sync_api import sync_playwright

N = 10
view = {'width': 1280, 'height': 850}
url = Path('Aprova_Concursos.html').resolve().as_uri()
values = {}

def measure(key, fn):
    start = time.perf_counter()
    fn()
    if run:
        values.setdefault(key, []).append(round((time.perf_counter() - start) * 1000, 2))

def navigate(route, selector):
    page.goto(url + '#' + route)
    page.locator(selector).first.wait_for()

def search():
    page.locator('[name=term]').fill('porcentagem')
    page.locator('.hit094').first.wait_for()

def resume():
    page.reload()
    page.locator('[data-mode094=step] [data-leaf094="D08.M07.T01.L01"]').wait_for()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    runtime = browser.version
    for run in range(N + 1):
        page = browser.new_page(viewport=view, reduced_motion='reduce')
        page.set_default_timeout(12000)
        measure('openChapter', lambda: navigate('apostila/D08.M07.T01', '.paper094'))
        measure('buildIndex', lambda: navigate('biblioteca', '.hit094'))
        measure('query', search)
        measure('openSection', lambda: navigate('apostila/D08.M07.T01.L01', '.paper094'))
        measure('step', lambda: page.locator('[data-pick094=step]').press('Enter'))
        measure('reloadStep', resume)
        measure('exportA4', lambda: page.pdf(format='A4'))
        page.close()
    browser.close()

metrics = {key: {'median': round(statistics.median(a), 2),
                 'p95': sorted(a)[math.ceil(.95 * N) - 1], 'samples': a}
           for key, a in values.items()}
print(json.dumps({'mode': 'offline', 'chromium': runtime, 'viewport': view,
                  'unit': 'ms', 'warmup': 1, 'count': N, 'metrics': metrics}, indent=2))
