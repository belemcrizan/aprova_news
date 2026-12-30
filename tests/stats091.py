"""Teste do painel com sessões reais do navegador e dados sintéticos."""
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
    def step(name):
        l('[data-r09="'+name+'"]:visible').first.click()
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
    p.goto(url)
    l('#team091').wait_for()
    assert l('#team091').evaluate('e=>e.naturalWidth')>0
    widths()
    go('aula/D37.M05','#part-1')
    assert 'Estado soberano' in l('#part-1').inner_text()
    assert 'Orientações para estudar' not in l('#part-1').inner_text()
    widths()
    check('aula da União')
    go('flashcards/D37.M05','#memFilter')
    l('#memFilter details summary').first.click()
    l('#memFilter [name=kind]').select_option('Caso de aula')
    l('#memFilter [name=amount]').fill('1')
    l('[data-mem=start]').click()
    l('[data-mem=reveal]').click()
    l('#memBack a[href="#aula/D37.M05"]').wait_for()
    check('caso da aula com retorno ao material')
    l('[data-mem="rate:2"]').click()
    go('reverso/D08.M07','#rvContent')
    l('#rvContent details summary').first.click()
    l('#rvNotes').fill('privado-123456')
    for i in range(3):
        l('.option').first.click()
        step('confirm')
        step('apply')
        step('skip')
        step('finish')
        if i!=2:
            step('alternative')
            p.reload()
            l('.option').first.wait_for()
    assert not l('[data-r09=alternative]').count()
    step('in30')
    assert l('.rvAside').inner_text().find('Você marcou')>=0
    go('tribunais/TJSP25','#courtMode')
    l('#courtMode').select_option('mock')
    l('#courtSize').select_option('150')
    l('#courtStart').click()
    l('.option').first.click()
    go('evolucao','#statCount')
    assert '6 válidas' in l('#statCount').inner_text()
    assert not l('#statFilters [name=scope] option[value=TJSP25]').count()
    go('tribunais/TJSP25/treino','#courtTest')
    l('[data-court=submit]').click()
    l('[data-court=send]').click()
    go('evolucao','#statCount')
    assert '156 válidas' in l('#statCount').inner_text()
    l('#statFilters [name=kind]').select_option('Simulado de tribunal')
    assert '149 em branco' in l('#statData').inner_text()
    l('#statFilters summary').click()
    l('#statFilters [name=scope]').select_option('TJSP25')
    with p.expect_download() as exported:
        l('#localReport').click()
    data=Path(exported.value.path()).read_text()
    assert 'privado-123456' not in data
    report=json.loads(data)
    assert report['summary']['total']==150 and report['summary']['answered']==1
    assert sum(g['valid'] for g in report['groups']['subject'])==150
    check('evolução com filtro')
    l('#statFilters [type=reset]').click()
    l('#statData details').first.locator('summary').wait_for()
    widths()
    act('settings')
    for name in ['dark','quietScreen','contrast']:
        l('#settings [name='+name+']').check()
    l('#settings [name=zoom]').select_option('2')
    l('#settings .btn').click()
    p.set_viewport_size({'width':320,'height':820})
    check('panorama tranquilo a 200%')
    widths()
    go('inicio','.hero')
    assert l('#team091').is_hidden()
    p.reload()
    go('evolucao','#statCount')
    assert '156 válidas' in l('#statCount').inner_text()
    assert not errors and not l('#storage').is_visible(),errors
    print('OK · 3 pares, 150 itens, filtro, exportação, restauração e privacidade')
    b.close()
