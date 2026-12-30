"""Retomada, busca, preferências e reflow no aplicativo compilado ou no servidor local."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p = browser.new_page(viewport={'width':1280,'height':900})
    p.set_default_timeout(6500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
    p.goto(url)
    l=p.locator

    def audit(section):
        if not os.environ.get('AXE_PATH'):
            return
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        violations=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',
          values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}))
          .violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
        assert not violations,(section,violations)


    def click(act):
        l('[data-do="'+act+'"]:visible').first.click()

    def go(name,target):
        p.evaluate('name=>location.hash=name',name)
        l(target).first.wait_for()
        assert not errors, errors

    def check_width():
        for width in (320,360,390,768,1024,1440):
            p.set_viewport_size({'width':width,'height':850})
            over=p.evaluate('Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)-innerWidth')
            assert over<=1,(p.url,width,over)
        p.set_viewport_size({'width':1280,'height':900})

    try:
        assert '80%' in l('.welcome').inner_text()
        audit('orientação inicial')
        check_width()
        click('search')
        p.wait_for_function("document.activeElement.id==='query'")
        assert l('#results .courseGrid').count()==10
        assert l('#results .courseLink').count()==60
        l('#query').fill('regra de 3')
        l('#query').press('Enter')
        assert p.evaluate("document.activeElement.id==='resultStatus'")
        assert 'D08.M07' in l('#directHits').inner_text()
        l('#query').fill('IBGE')
        l('a[href="#foco/IBGE25"]').wait_for()
        audit('busca por edital')
        l('#query').fill('semcoincidencia')
        l('#results .empty').wait_for()
        audit('busca vazia')
        click('clearSearch')
        l('#query').fill('D08.M01')
        l('.courseLink[href="#materia/D08"]').click()
        l('.trail').wait_for()
        assert 'Recomendado' in l('.module').first.inner_text()
        second=l('.module').nth(1)
        assert 'Fundamento para revisar' in second.inner_text()
        assert '0 de ' in l('.trail small').first.inner_text()
        second.locator('summary').click()
        assert second.locator('a[href="#aula/D08.M02"]').is_visible()
        assert second.locator('[data-do="exam:D08.M02"]').is_enabled()
        second.locator('summary').click()
        click('interest:D08')
        l('main a[href="#materias"]').first.click()
        p.wait_for_function("document.activeElement.matches('.courseLink')")
        assert l('#query').input_value()=='D08.M01'
        click('clearSearch')
        l('#progressFilter').select_option('saved')
        assert l('#results .courseLink').count()==1
        assert l('#results .courseLink').get_attribute('href')=='#materia/D08'
        l('#query').fill('D08.M01')
        l('#directHits .row').first.click()
        click('part:2')
        go('inicio','.hero')
        assert 'Parte 2' in l('.hero').inner_text()
        l('.hero .btn').click()
        l('#part-2').wait_for()
        go('aula/D05.M01','[data-do="startwriting:D05.M01"]')
        go('inicio','.hero')
        p.reload()
        assert l('.hero .btn').get_attribute('href')=='#aula/D05.M01'
        click('search')
        l('#query').wait_for()
        click('clearSearch')
        l('#progressFilter').select_option('started')
        assert l('.courseLink').count()==2
        click('settings')
        for name in ('readingGuide','reduceMotion','spacious','dark'):
            l('#settings [name='+name+']').check()
        l('#settings [name=zoom]').select_option('2')
        assert l('#sample.readingGuide.reduceMotion.dark').count()==1
        l('#settings .btn').click()
        check_width()
        go('materia/D08','.trail')
        check_width()
        go('inicio','.hero')
        check_width()
        go('aula/D08.M01','#part-2')
        l('#part-2 p').first.hover()
        assert l('.guideLine').count()==1
        click('settings')
        click('resetReading')
        assert l('#confirmDefaults').is_visible()
        audit('confirmação de ajustes')
        p.keyboard.press('Escape')
        assert l('html.readingGuide.reduceMotion.dark').count()==1
        click('settings')
        click('resetReading')
        l('#settings .btn').click()
        assert l('html.readingGuide,html.reduceMotion,html.dark').count()==0
        assert l('#part-2').is_visible()
        go('inicio','.hero')
        l('#studyMode').select_option('free')
        go('aula/D08.M06','#budgetLab')
        l('#budgetLab summary').click()
        before=p.evaluate("localStorage.getItem('aprova.news.estudos.v1')")
        l('#budget-qty').fill('1,5')
        l('#budgetLab [type=submit]').click()
        assert l('#budgetError').inner_text()
        assert p.evaluate("document.activeElement.id==='budget-qty'")
        audit('quantidade inválida')
        l('#budgetLab [type=reset]').click()
        l('#budgetGuess').select_option('B')
        l('#budgetLab [type=submit]').click()
        assert 'Sua escolha confere' in l('#budgetStatus').inner_text()
        assert 'R$ 21,50' in l('#budgetOutput').inner_text()
        assert before==p.evaluate("localStorage.getItem('aprova.news.estudos.v1')")
        audit('comparação de propostas')
        check_width()
        click('settings')
        l('#settings [name=zoom]').select_option('2')
        for name in ('dark','contrast','spacious'):
            l('#settings [name='+name+']').check()
        l('#settings .btn').click()
        l('#budgetLab summary').click()
        l('#budgetLab [type=submit]').click()
        audit('compras com alto contraste e ampliação')
        check_width()
        assert not errors,errors
        print('OK · 10 eixos, 60 matérias, sinônimos, edital, interesse, retomada, reflow, ajustes e compras')
    finally:
        browser.close()
