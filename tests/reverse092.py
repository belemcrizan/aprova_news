"""Estudo por tópico, tempo e gabarito separado."""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':390,'height':860},reduced_motion='reduce')
    p.set_default_timeout(9500)
    l=p.locator
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def go(route):
        p.evaluate("x=>location.hash=x",route)
        p.wait_for_timeout(85)
    def click(key):
        l('[data-do="'+key+'"]:visible').first.click()
    def step(key):
        l('[data-r09="'+key+'"]:visible').first.click()
    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    def current():
        return state()['reverse']['cycles']['D08.M06.T03']
    def check(label):
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),label
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not v,(label,v)
        print(label,'OK axe')
    p.goto(url+'#reverso')
    l('#rvQuery').fill('D08.M06')
    assert l('#rvList .row').count()==3
    l('#rvMinutes').select_option('5')
    l('#rvQuery').fill('D08.M06.T03')
    check('busca por tópico')
    step('queue')
    l('#rvContent').wait_for()
    assert state()['reverse']['queue']==['D08.M06.T03']
    assert not l('.rvWhy').count()
    l('[name=rvOption]').first.focus()
    p.keyboard.press("Space")
    step('confirm')
    assert current()['first']['at'] and current()['first']['pick']==0
    assert l('.rvWhy li:visible').count()==4
    check('justificativas individuais')
    l('#rvIssue').select_option('9')
    step('learn')
    step('view-exemplo')
    l('#rvRecall').fill('O troco é a diferença entre pagamento e total.')
    p.reload()
    l('#rvExplanation').wait_for()
    assert current()['view']=='exemplo' and 'troco' in l('#rvRecall').input_value()
    assert 'R$ 7,35' in l('#rvExplanation').inner_text()
    assert l('#rvContent a[href="#guia/D08.M06.T03"]').count()==1
    check('dois exemplos')
    step('apply')
    assert not l('.rvWhy').count()
    step('hint')
    step('tomorrow')
    l('[name=rvOption]').last.focus()
    p.keyboard.press("Space")
    step('confirm')
    assert 'Acerto com ajuda' in l('#rvContent').inner_text()
    step('finish')
    assert current()['due'] and not state()['history']
    assert l('#rvContent a[href="#aula/D08.M06"]').count()==1
    assert l('#rvContent [data-do="exam:D08.M06"]').count()==1
    check('síntese e revisão')
    go('reverso/D01.M02.T01')
    l('[name=rvOption]').first.wait_for(state='attached')
    assert 'D01.M02' in state()['reverse']['cycles']
    go('reverso/D01.M02.T02')
    assert 'D01.M02.T02' in state()['reverse']['cycles']
    assert current()['phase']=='done'
    assert not errors,errors
    b.close()
