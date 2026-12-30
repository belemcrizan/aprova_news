"""Teste da escola visual com sessões reais do navegador e dados sintéticos."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys, json

url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':1360,'height':880},reduced_motion='reduce')
    p.set_default_timeout(12000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    l=p.locator
    def go(path,selector):
        p.evaluate('x=>location.hash=x',path)
        l(selector).first.wait_for()
        assert not errors,errors
    def act(name):
        l('[data-do="'+name+'"]:visible').first.click()
    def check(label):
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not v,(label,v)
        print(label,'OK axe')
    def widths():
        for width in [320,360,390,768,1024,1440]:
            p.set_viewport_size({'width':width,'height':840})
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(p.url,width)
    def preferences(zoom=1,**options):
        act('settings')
        for key,v in options.items():
            l('#settings [name='+key+']').set_checked(v)
        l('#settings [name=zoom]').select_option(str(zoom))
        l('#settings .btn').last.click()
        l('#settings').wait_for(state='hidden')
    def court(key):
        l('[data-court="'+key+'"]:visible').first.click()
    external=[]
    p.on('request',lambda req:external.append(req.url[:70]) if req.url.startswith('http') and not req.url.startswith('http://127.0.0.1:4173/') else None)
    p.goto(url)
    go('materias','.axisHeader093')
    assert l('nav a[aria-current=page]').get_attribute('href')=='#materias'
    assert l('nav a .pic093[aria-hidden=true][focusable=false]').count()==14
    assert all(l('nav a').all_text_contents())
    covers=l('img[data-cover093]')
    assert covers.count()==70
    assert l('img[data-cover093][src]').count()<70
    widths()
    check('Catálogo ilustrado')
    # Mesmo sem suporte à observação de interseções, os arquivos locais são decodificáveis.
    p.add_init_script("window.IntersectionObserver=undefined")
    p.reload()
    covers.first.wait_for()
    assert covers.evaluate_all("""async nodes=>{
      await Promise.all(nodes.map(img=>{img.loading='eager';return img.decode()}))
      return new Set(nodes.map(x=>x.src)).size===70 && nodes.every(x=>x.alt===''&&x.naturalWidth>0&&x.naturalHeight>0)
    }""")
    covers.first.evaluate("el=>el.src='data:image/svg+xml,bad'")
    l('.coverFallback093:visible').first.wait_for()
    assert l('a[href="#materia/D01"]').first.is_visible()
    go('materia/D08','.trailCover093')
    widths()
    check('Trilha ilustrada')
    go('laboratorios','.studioCard093')
    assert l('.studioCard093').count()==19
    check('Laboratórios')
    go('quadro/D42.M05.T01','.scene093')
    assert l('.frame093').count()==3
    check('Decisões judiciais')
    zoom=l('[data-fig093=zoom]')
    zoom.press('Enter')
    assert zoom.get_attribute('aria-pressed')=='true'
    widths()
    zoom.press('Space')
    l('[data-fig093=switch]').press('Enter')
    assert l('.frame093:visible').count()==1
    for _ in range(2):
        l('[data-fig093=next]').press('Enter')
    assert 'Acórdão' in l('.frame093:visible').inner_text()
    assert l('[data-fig093=prev]').evaluate('el=>el===document.activeElement')
    l('.detail093 summary').first.press('Enter')
    assert 'Acórdão' in l('.desc093').inner_text()
    preferences(2,tables093=True,hideCovers093=True,contrast=True)
    widths()
    assert l('tbody tr').count()==3 and not l('.sceneFlow093').is_visible()
    check('Dados em tabela a 200%')
    go('materias','.axisHeader093')
    assert covers.count()==0
    assert l('a[href^="#materia/"]').count()>=60
    preferences(noVisual093=True)
    go('guia/D08.M07.T01','#vary092')
    assert not l('.balances093').is_visible()
    assert '9.600,00' in l('.amounts093 table').inner_text()
    base=l('#vary092 input[name=base]')
    base.fill('500,00')
    assert not l('.amounts093').count()
    preferences(tables093=False,contrast=False,noVisual093=False,hideCovers093=False)
    assert base.input_value()=='500,00' and not l('.amounts093').count()
    l('#vary092 button').first.press('Enter')
    assert l('.track093 span').evaluate_all('ns=>ns.map(x=>Math.round(parseFloat(x.style.width)))')==[83,100,80]
    preferences(describe093=True)
    assert base.input_value()=='500,00' and '480,00' in l('.amounts093 .desc093').inner_text()
    check('Saldos recalculados')
    go('laboratorios/D08.M04.T01','#lab093')
    field=l('#lab093 input').first
    field.fill('1')
    preferences(single093=True)
    assert l('.lx-output').is_hidden() and field.input_value()=='1'
    go('tribunais/TJSP25/treino','#courtTest')
    assert not l('[data-study093]').count()
    court('skip')
    court('next')
    l('.option').filter(has_text='Sentença').click()
    court('check')
    l('.courtAnswer [data-study093]>summary').first.click()
    l('.courtAnswer .figure093').first.wait_for()
    check('Correção acompanhada')
    go('aula/D08.M01','#goal092')
    act('exam:D08.M01')
    act('startExam:D08.M01')
    l('.option').first.wait_for()
    for target in ['quadro/D42.M05.T01','laboratorios/D08.M04.T01','guia/D08.M07.T01']:
        go(target,'h1:has-text("Prova em andamento")')
        assert not l('.figure093,#lab093,[data-study093],.desc093').count()
    assert not external and not errors,(external,errors)
    print('OK · 70 vetores, 14 destinos, 19 experiências, teclado, preferências e proteção')
    b.close()
