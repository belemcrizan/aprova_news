"""Correção da sentença, sessão de estudo e simulado parcial com arquivo, histórico, filtros e reapresentação."""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url = 'http://127.0.0.1:'+os.environ.get('PORT','4173')+'/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p = browser.new_page(viewport={'width':320,'height':850}, reduced_motion='reduce')
    p.set_default_timeout(9500)
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    l = p.locator
    def court(key):
        l('[data-court="'+key+'"]:visible').first.click()
    def click(key):
        l('[data-do="'+key+'"]:visible').first.click()
    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    def current():
        return state()['courtTraining']['TJSP25']
    def audit(name):
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        issues = p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:
         ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        assert not issues,(name,issues)
        print(name,'OK axe',flush=True)
    p.goto(url+'#tribunais/TJSP25/treino')
    court('skip')
    court('next')
    l('.option').filter(has_text='Sentença').click()
    assert not l('.courtAnswer').count()
    court('check')
    answer=l('.courtAnswer')
    assert 'B · Sentença' in answer.inner_text() and 'C · Acórdão' in answer.inner_text()
    assert l('.courtCompare li:visible').count()==5
    for name in ('Despacho','Sentença','Acórdão','Ato ordinatório','Parecer'):
        assert 'Exemplo' in l('.courtCompare li').filter(has_text=name).first.inner_text()
    assert 'decisão monocrática' in answer.inner_text()
    assert 'interlocutória' in answer.inner_text()
    audit('TJSP · distinção entre pronunciamentos')
    p.evaluate("location.hash='tribunais/TRF324'")
    l('#courtMode').select_option('mock')
    l('#courtSize').select_option('5')
    audit('configuração')
    l('#courtStart').click()
    l('.option').first.click()
    court('flag')
    court('forward')
    l('.option').nth(1).click()
    court('back')
    assert l('.option input').first.is_checked()
    court('erase')
    l('.option').nth(2).click()
    p.reload()
    l('#courtJump').wait_for()
    assert l('.option input').nth(2).is_checked()
    assert not l('#courtFeedback,.courtAnswer,#courtTest .right').count()
    assert not state().get('courtHistory')
    audit('simulado parcial sem gabarito')
    court('submit')
    assert '3 em branco' in l('#courtConfirm').inner_text()
    court('cancel')
    court('submit')
    court('send')
    assert '3 em branco' in l('#courtTest').inner_text()
    h=state()['courtHistory'][0]
    assert h['mode']=='mock' and h['answers']==[2,1,None,None,None] and h['marked']==[h['ids'][0]]
    assert h['edition']=='TRF324' and h['finished']>=h['started']>0
    l('#courtFilter').select_option('Marcada')
    assert l('.courtReview:visible').count()==1
    l('.courtReview:visible summary').first.click()
    l('.courtReview .courtAnswer').wait_for()
    audit('filtro da revisão')
    court('redo')
    assert not l('.courtAnswer').count()
    assert state()['courtTraining']['TRF324']['ids']==h['ids']
    court('submit')
    court('send')
    assert len(state()['courtHistory'])==2
    assert '5 questões repetidas' in l('#courtTest').inner_text()
    p.evaluate("location.hash='tribunais/TRF324'")
    l('#courtSeen').select_option('blank')
    l('#courtSubject').select_option('Língua Portuguesa')
    assert 'já foram vistas' in l('#courtStock').inner_text()
    l('#courtStart').click()
    l('.option').first.click()
    court('check')
    l('#courtFeedback').wait_for()
    assert not l('.option input').first.is_enabled()
    before=state()
    p.reload()
    l('#courtFeedback').wait_for()
    assert state()['courtTraining']==before['courtTraining']
    assert not state()['history'] and not errors, errors
    audit('treino de língua e recuperação')
    print('OK · cadernos autorais, corte de domínio isolado e histórico preservado')
    browser.close()
