"""python tests/comparativo091.py versao09.html docs/visual091"""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

dest=Path(sys.argv[2])
dest.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for ver,source in [('090',sys.argv[1]),('091','Aprova_Concursos.html')]:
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
        shot('inicio')
        go('aula/D37.M05','#part-1')
        shot('uniao')
        go('materias','#query')
        l('#query').fill('TJSP')
        shot('busca')
        go('simulados','#mockForm')
        shot('simulados')
        go('reverso/D08.M07','#rvContent')
        shot('reverso')
        go('tribunais/TJSP25','.courtIntro')
        shot('tribunal')
        go('tribunais/TJSP25/treino','#courtTest')
        court('skip')
        court('next')
        l('.option').filter(has_text='Sentença').click()
        court('check')
        l('#courtFeedback').wait_for()
        shot('correcao','.courtAnswer' if ver=='091' else '#courtTest')
        if ver=='091':
            go('habilidades','#skSource')
            shot('habilidades')
            l('[data-hab=start]').click()
            l('#skPrompt').wait_for()
            shot('sondagem')
            for i in range(5):
                l('#skPrompt .option').nth(i%3).click()
                l('[data-hab=confirm]:visible').click()
            l('#skSummary').wait_for()
            shot('plano')
            go('aula/D37.M05','#part-1')
            p.set_viewport_size({'width':390,'height':844})
            shot('uniao-movel')
            go('inicio','.hero')
            shot('retomada-movel')
            p.set_viewport_size({'width':1360,'height':920})
        else:
            go('aula/D37.M05','#part-1')
            p.set_viewport_size({'width':390,'height':844})
            shot('uniao-movel')
            go('inicio','.hero')
            shot('retomada-movel')
            p.set_viewport_size({'width':1360,'height':920})
        go('aula/D46.M01','#part-1')
        click('exam:D46.M01')
        click('startExam:D46.M01')
        l('.option').first.click()
        if ver=='091':
            click('confirmAnswer')
            l('#itemVerdict').wait_for()
        shot('prova')
        click('confirmSubmit')
        l('[data-do^="finish:"]').click()
        l('.resultbig').wait_for()
        shot('resultado')
        go('evolucao','#mastery')
        shot('evolucao')
        if ver=='091':
            l('#statFilters [name=kind]').select_option('Teste de habilidades')
            shot('filtro')
            go('flashcards/D37.M05','#memFilter')
            l('#memFilter details summary').first.click()
            l('#memFilter [name=kind]').select_option('Caso de aula')
            l('[data-mem=start]').click()
            l('[data-mem=reveal]').click()
            l('#memBack').wait_for()
            shot('cartao')
        assert not errors,errors
        p.close()
    b.close()
    print('Capturas em dois perfis sintéticos concluídas.')
