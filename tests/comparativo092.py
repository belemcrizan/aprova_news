"""python tests/comparativo092.py versao091.html docs/visual092"""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

dest=Path(sys.argv[2])
dest.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for ver,source in [('091',sys.argv[1]),('092','Aprova_Concursos.html')]:
        p=b.new_page(viewport={'width':1360,'height':920},reduced_motion='reduce')
        p.set_default_timeout(12000)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        l=p.locator
        def go(route,ready):
            p.evaluate('x=>location.hash=x',route)
            l(ready).first.wait_for()
        def shot(name,sel=None):
            p.evaluate('document.fonts.ready')
            if not sel:p.evaluate('scrollTo(0,0)')
            p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
            target=l(sel).first if sel else p
            target.screenshot(path=str(dest/(name+'-'+ver+'.jpg')),quality=76,animations='disabled')
        def court(key):
            l('[data-court="'+key+'"]:visible').first.click()
        def click(key):
            l('[data-do="'+key+'"]:visible').first.click()
        p.goto(Path(source).resolve().as_uri())
        for route,selector,name in [
            ('aula/D01.M01','#part-1','aula'),
            ('simulados','#mockForm','simulados'),
            ('habilidades','#skSource','nivelamento'),
            ('tribunais/TJSP25','.courtIntro','tribunal'),
            ('reverso/D08.M07','#rvContent','reverso')]:
            go(route,selector)
            shot(name)
        if ver=='092':
            go('guia/D08.M07.T01','#school092')
            shot('guia')
            shot('taxas','#percent092')
            l('[data-keep=doubt]').click()
            l('#note092').fill('Rever como a base do desconto muda.')
            go('caderno','#notes092')
            shot('caderno')
            go('guia/D01.M01.T01','#school092')
            l('.switch092 [data-layer="1"]').click()
            shot('caso','.case092')
        p.set_viewport_size({'width':390,'height':844})
        go('aula/D08.M07','#part-1')
        shot('aula-movel')
        go('simulados','#mockForm')
        shot('simulados-movel')
        if ver=='092':
            go('guia/D08.M07.T01','#school092')
            shot('guia-movel')
        assert not errors,errors
        p.close()
    b.close()
