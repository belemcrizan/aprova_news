"""Capturas sintéticas. Uso: python tests/comparativo09.py versao08.html docs/visual09"""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
dest=Path(sys.argv[2])
dest.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for version,source in [('08',sys.argv[1]),('09','Aprova_Concursos.html')]:
        p=b.new_page(viewport={'width':1360,'height':920},reduced_motion='reduce')
        p.set_default_timeout(15000)
        errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        l=p.locator
        p.goto(Path(source).resolve(strict=True).as_uri())
        def go(route,ready):
            p.evaluate('x=>location.hash=x',route)
            l(ready).first.wait_for()
        def snap(name,selector=None):
            p.evaluate("document.fonts.ready")
            p.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
            if not selector:
                p.evaluate("window.scrollTo(0,0)")
            target=l(selector).first if selector else p
            target.screenshot(path=str(dest/(name+'-'+version+'.jpg')),quality=78,animations='disabled')
        def click(key):
            l('[data-do="'+key+'"]:visible').first.click()
        snap('inicio')
        go('materias','#query')
        l('#query').fill('crase')
        snap('materias')
        go('aula/D37.M01','#part')
        if version=='09':
            l('.rvLesson > summary').first.click()
        snap('aula')
        go('redacao','a[href="#escrita"]')
        snap('escrita')
        go('simulados','#mockForm')
        snap('simulados')
        if version=='09':
            l('#beginMock').click()
            l('.option').first.click()
            click('mockCheck')
            snap('comentario','.question')
            click('mockConfirm')
            click('mockSend')
            l('.mockReview').first.wait_for()
            snap('resultado')
            snap('selecao','.mockReview')
            go('tribunais','#courtCount')
            snap('tribunais')
            go('tribunais/TJSP25','.courtIntro')
            l('.courtIntro summary').first.click()
            snap('tjsp')
            go('reverso','#rvList')
            snap('reverso')
            p.set_viewport_size({'width':390,'height':844})
            go('reverso/D08.M07','#rvContent')
            snap('pergunta','.rvSession')
            l('#rvContent .option').first.click()
            l('[data-r09=confirm]').click()
            l('.rvWhy summary').click()
            snap('correcao','.rvSession')
            l('[data-r09=learn]').click()
            l('[data-r09=view-exemplo]').click()
            snap('exemplo','.rvSession')
            l('[data-r09=apply]').click()
            snap('aplicacao','.rvSession')
        assert not errors,errors
        p.close()
    b.close()
