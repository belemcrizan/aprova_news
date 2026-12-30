"""Comparar a mesma posição de D46.M01 A nos HTMLs das edições 0.7 e 0.8."""
import os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

target = Path(sys.argv[2])
target.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for version,path in [('08',Path('Aprova_Concursos.html')),('07',Path(sys.argv[1]))]:
        p = browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
        p.set_default_timeout(15000)
        l = p.locator
        def click(key):
            l('[data-do="'+key+'"]:visible').first.click()
        def capture(element,label):
            p.evaluate('document.fonts.ready')
            element.screenshot(path=str(target/(label+'-'+version+'.jpg')),quality=82,animations='disabled')
        p.goto(path.resolve(strict=True).as_uri()+'#aula/D46.M01')
        click('exam:D46.M01')
        click('startExam:D46.M01')
        l('.option').first.wait_for()
        items = p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')).sessions.exam.items")
        if version=='08':
            i = next(k for k,q in enumerate(items) if '.I08.L3' in q['itemId'])
        click('jump:'+str(i))
        capture(l('.question'),'questao')
        l('.option').nth((items[i]['answer']+1)%len(items[i]['options'])).click()
        click('confirmSubmit')
        l('[data-do^="finish:"]').click()
        l('.resultbig').wait_for()
        correction = l('main details.module').nth(i)
        correction.locator('summary').first.click()
        correction.locator('.reasons summary').click()
        capture(correction,'revisao')
        p.close()
    browser.close()
