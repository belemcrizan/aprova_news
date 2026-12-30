"""Expansão, autoconfiança, plano, restauração e mapa de habilidades."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=browser.new_page(viewport={'width':1280,'height':820},reduced_motion='reduce')
    p.set_default_timeout(9500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    l=p.locator
    def click(key):l('[data-hab="'+key+'"]:visible').first.click()
    def act(key):l('[data-do="'+key+'"]:visible').first.click()
    def go(route):p.evaluate('x=>location.hash=x',route)
    def state():return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    def last():return state()['skills']['sessions'][-1]
    def block():return last()['blocks'][-1]
    def check(label):
        assert not errors,errors
        for w in (320,390,768,1440,360):
            p.set_viewport_size({'width':w,'height':820})
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,label)
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not v,(label,v)
        print(label,'OK axe')
    p.goto(url)

    go('habilidades')
    l('#skSource').wait_for()
    assert '614 questões' in l('#skPreview').inner_text()
    assert '594 tópicos' in l('#skPreview').inner_text()
    assert l('#skSubject option').count()==61
    l('#skSubject').select_option('D03')
    l('#skTopic').select_option('D03.M01.T01')
    click('start')
    l('#skConfidence').select_option('duvida')
    l('#skPrompt input').first.focus()
    p.keyboard.press('Space')
    assert block()['certainty']=='duvida' and block()['draft']==0
    assert block()['ids']==['H092.03.01.01']
    assert not l('.skillReview,#skSummary').count()
    check('confiança opcional')
    p.reload()
    l('#skPrompt').wait_for()
    assert l('#skConfidence').input_value()=='duvida' and l('#skPrompt input').first.is_checked()
    click('confirm')
    l('#skSummary').wait_for()
    assert block()['confidence']==['duvida']
    assert not l('[data-hab^="retest:"]').count()
    assert 'Sem questão inédita para reteste' in l('#skillRoot').inner_text()
    l('.skillReview summary').first.click()
    assert 'indicou dúvida' in l('.skillReview').inner_text()
    l('#skPace').select_option('leve')
    assert last()['pace']=='leve'
    check('plano leve e correção')
    click('new')
    l('#skSource').wait_for()
    click('start')
    for _ in range(5):click('skip')
    l('#skSummary').wait_for()
    l('#skMinutes').select_option('30')
    l('#skPace').select_option('intensivo')
    assert l('.skillTask:visible').count()==6
    l('#skMap summary').first.click()
    assert l('#skPage option').count()==30
    l('#skPage').select_option('30')
    assert l('#skMap .skillTask').count()==14
    assert 'Amostras insuficientes' in l('#skMap').inner_text()
    check('mapa paginado')
    l('#skMap [data-hab^="first:"]').first.click()
    assert last()['first']
    with p.expect_download() as report:click('export')
    contents=report.value.path().read_text()
    assert contents.count('#topico/')==594 and 'Intensivo' in contents
    p.reload()
    l('#skSummary').wait_for()
    assert l('#skPace').input_value()=='intensivo' and last()['first']
    assert not state()['history'] and not state()['essays'] and not errors,errors
    print('OK · expansão de 594 tópicos, confiança, plano, mapa e 3 estados axe')
    browser.close()
