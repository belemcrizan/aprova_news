"""Valida uso por teclado, ajustes, retomada e ampliação em Chromium com dados locais de teste."""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p = b.new_page(viewport={'width': 1280, 'height': 840})
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(4000)
    p.goto(base)
    l = p.locator

    def go(route):
        p.evaluate("s=>location.hash=s", route)
        p.wait_for_timeout(65)
        l('h1').wait_for()
        assert not l('#storage').is_visible() and not errors, (p.url, errors)

    def click(key):
        l('[data-do="' + key + '"]:visible').first.click()

    def width_ok():
        extent = p.evaluate('Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)')
        assert extent <= p.viewport_size['width']+1, (p.url, extent, p.viewport_size)

    try:
        p.keyboard.press('Tab')
        assert p.evaluate('document.activeElement.matches(".skip, a, button")')
        click('tour')
        assert l('#modal').is_visible()
        p.keyboard.press('Escape')
        assert not l('#modal').is_visible()
        go('aula/D08.M01')
        assert l('.unit:visible').count() == 1
        l('#warmup summary').focus()
        p.keyboard.press('Enter')
        p.keyboard.press('Tab')
        p.keyboard.press('Space')
        assert l('.warmFeedback').inner_text() and l('.warmOption[aria-pressed=true]').count() == 1
        assert not p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')).history.length")
        l('.number-lab summary').first.click()
        l('.number-lab input').first.fill('99')
        p.keyboard.press('Enter')
        l('[data-add="1"]').click()
        assert 'cem' in l('.nl-value').inner_text().lower()
        l('.number-lab summary').last.click()
        l('[data-step="1"]').click()
        assert '−2' in l('.nl-journey').inner_text()
        click('part:2')
        assert l('#part-2 h2').evaluate('h=>document.activeElement===h')
        p.reload()
        assert l('#part-2').is_visible() and not l('#part-1').is_visible()
        click('whole')
        assert l('.unit:visible').count() == 6
        click('whole')
        click('settings')
        for option in ['plainFont','spacious','contrast','focusMode','dark']:
            l('#settings [name="'+option+'"]').check()
        l('#settings [name=zoom]').select_option('2')
        l('#settings [name=rate]').select_option('0.8')
        l('#settings button.btn').click()
        p.reload()
        assert not l('.sidebar').is_visible()
        assert p.evaluate('getComputedStyle(document.documentElement).fontSize') == '32px'
        assert l('#part-2').is_visible()
        click('configure:D08.M01')
        l('#trainForm .btn').click()
        l('.option').first.wait_for()
        l('.option input').first.focus()
        p.keyboard.press('Space')
        click('check')
        assert l('.explanation').is_visible()
        for w in (320,390,768,1280):
            p.set_viewport_size({'width':w,'height':850})
            for route in ['inicio','materias','materia/D08','aula/D08.M01','praticar','treino','evolucao','erros','redacao','aula/D05.M01','texto/D05.M01','fontes']:
                go(route)
                if route=='aula/D08.M01':
                    p.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
                width_ok()
        click('menu')
        assert l('#modal nav').is_visible()
        p.keyboard.press('Escape')
        click('settings')
        click('resetReading')
        l('#settings button.btn').click()
        assert p.evaluate('getComputedStyle(document.documentElement).fontSize')=='16px'
        go('treino')
        assert l('.explanation').is_visible()
        print('OK · teclado, diagnóstico, laboratório, leitura por partes, retomada e ampliação a 200%')
    finally:
        b.close()
