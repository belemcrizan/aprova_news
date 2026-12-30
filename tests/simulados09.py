"""Sessões sintéticas em tela de celular. AXE_PATH e CHROMIUM_PATH conforme README."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys

url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve(strict=True).as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=browser.new_page(viewport={'width':320,'height':840},reduced_motion='reduce')
    p.set_default_timeout(9000)
    l=p.locator
    errors=[]
    audits=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    def last():
        return state()['mocks'][-1]
    def click(key):
        l('[data-do="'+key+'"]:visible').first.click()
    def choose(correct=True):
        r=last()
        expected=r['layout'][r['pos']][2]
        i=expected if correct else (expected+1)%l('.option').count()
        l('.option').nth(i).click()
    def audit(label):
        assert not errors and not l('#storage').is_visible(), (label,errors)
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),label
        if not p.evaluate("typeof axe==='object'"):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:
          ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        assert not v,(label,v)
        audits.append(label)
    def submit():
        click('mockConfirm')
        assert 'Marcadas para revisar' in l('dialog').inner_text() and 'Em branco' in l('dialog').inner_text()
        l('[data-do=mockSend]').evaluate('el=>{el.click();el.click()}')
        l('.mockReview').first.wait_for()
        assert len(state()['history'])==0
    def gotoHub():
        p.evaluate("location.hash='simulados'")
        l('#mockForm').wait_for()
    p.goto(url+'#simulados')
    assert l('#mockForm').get_attribute('data-mode')=='quick'
    assert l('[name=size]').input_value()=='5'
    audit('escolha')
    l('#beginMock').click()
    l('.question').wait_for()
    assert not l('#mockClock,.mockInstant').count()
    choose()
    click('mockDoubt')
    click('mockCheck')
    assert l('.mockInstant h2').inner_text()=='Resposta correta'
    assert l('.option input:enabled').count()==0
    l('.mockReasons summary').click()
    assert l('.mockReasons li').count()==l('.option').count()
    audit('comentário')
    click('mockGo:1')
    choose(False)
    click('mockFlag')
    previous=last()
    l('a.back[href="#simulados"]').click()
    l('a[href="#simulado"]').first.wait_for()
    p.reload()
    l('a[href="#simulado"]').first.click()
    l('.question').wait_for()
    assert previous==last() and last()['pos']==1
    click('mockCheck')
    assert 'conferir' in l('.mockInstant h2').inner_text()
    submit()
    assert len(state()['mocks'])==1 and l('.mockReview').count()==1
    audit('correção')
    for name,index in [('doubt',0),('wrong',1),('marked',1),('blank',2)]:
        l('#mockFilter').select_option(name)
        assert l('.mockReview > small').inner_text().startswith(last()['ids'][index])
    l('#mockQuery').fill('nenhumassunto999')
    assert not l('.mockReview').count()
    click('mockReset')
    l('#mockJumpReview').select_option('3')
    l('.mockReview textarea').evaluate('e=>e.closest("details").open=true')
    l('.mockReview textarea').fill('Lembrar da primeira condição')
    p.reload()
    assert l('#mockJumpReview').input_value()=='3'
    assert l('.mockReview textarea').input_value()=='Lembrar da primeira condição'
    with p.expect_download() as info:
        click('mockExport:0')
    content=info.value.path().read_text()
    assert last()['ids'][3] in content and 'Lembrar da primeira' not in content
    click('mockReplay:0')
    click('mockRepeat:0')
    l('.question').wait_for()
    assert last()['flow']['mode']=='replay' and last()['layout']==previous['layout']
    assert set(last()['answers'])=={None}
    submit()
    gotoHub()
    click('mockMode:realistic')
    l('[name=document]').select_option('PRF18')
    l('[name=size]').select_option('10')
    l('#mockOptions > summary').click()
    l('[name=minutes]').select_option('30')
    p.reload()
    assert l('[name=document]').input_value()=='PRF18' and l('[name=minutes]').input_value()=='30'
    l('#beginMock').click()
    l('#mockClock').wait_for()
    click('mockClock')
    assert not l('#mockClock').is_visible()
    assert not l('[data-do=mockCheck],.mockReview,.mockInstant').count()
    choose()
    click('mockGo:1')
    choose(False)
    audit('julgamento')
    submit()
    assert 'Pontuação líquida · 0 de 10' in l('main').inner_text()
    assert 'Mínimos líquidos' in l('main').text_content() and '440_PRF' in l('main').text_content()
    gotoHub()
    click('mockMode:blocks')
    l('#beginMock').click()
    l('.question').wait_for()
    assert len(last()['ids'])==60
    assert not l('.mockMap').is_visible()
    l('#mockJump > summary').click()
    click('mockGo:39')
    click('mockFlag')
    p.reload()
    assert last()['pos']==39 and last()['marks'][39]
    assert l('.mockMap [aria-current]').get_attribute('aria-label').endswith('atual')
    audit('bloco')
    submit()
    assert l('.mockReview').count()==1
    click('mockAll')
    assert l('.mockReview').count()==20
    click('mockItem:20')
    assert l('.mockReview').first.locator('small').first.inner_text().startswith(last()['ids'][20])
    l('#mockFilter').select_option('marked')
    assert l('.mockReview > small').inner_text().startswith(last()['ids'][39])
    audit('seleção')
    click('mockNextRound:3')
    l('#mockForm').wait_for()
    assert l('#mockForm').get_attribute('data-mode')=='review'
    assert not l('[name=repeat]').is_checked()
    assert not errors and len(audits)==6
    print('Simulados 0.9 · 5 questões, retomada, repetição, recorte PRF, 60 itens, filtros, 6 verificações axe a 320 px')
    browser.close()
