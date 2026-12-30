"""Uma edição, filtros, retomada, backup e comparação das alternativas."""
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
    p.goto(url+'#tribunais')
    l('#courtCount').wait_for()
    assert l('.courtTile').count()==8
    audit('acervo')
    search=l('[data-court-filter=query]')
    search.fill('tecnico')
    l('[data-court-filter=branch]').select_option('Trabalho')
    assert l('.courtTile').count()==2
    l('[data-court-filter=school]').select_option('Superior')
    assert l('.courtTile').count()==1 and 'TRT2' in l('.courtTile').inner_text()
    search.fill('<svg onload=window.bad=true>')
    assert l('.courtTile').count()==0 and not p.evaluate('!!window.bad')
    court('clear')
    l('#courtResults a[href="#tribunais/TJSP25"]').click()
    l('.courtIntro summary').click()
    assert l('.courtLesson').count()==2
    assert l('.courtLesson [href="#reverso/D39.M05"]').count()==1
    audit('trilha')
    l('.courtIntro a[href$="/treino"]').click()
    l('#courtHeading').wait_for()
    assert not l('#courtFeedback').count()
    court('check')
    assert 'Selecione' in l('#courtAlert').inner_text()
    l('[name=courtOption]').first.focus()
    p.keyboard.press('Space')
    p.reload()
    l('[name=courtOption]:checked').wait_for(state='attached')
    assert current()['choice']==0 and not current()['answers']
    court('check')
    l('#courtTest details summary').first.focus()
    p.keyboard.press('Enter')
    assert l('#courtTest li:visible').count()==5
    audit('opções')
    court('next')
    click('settings')
    with p.expect_download() as dl:
        click('backup')
    snapshot=json.loads(dl.value.path().read_text())
    assert snapshot['courtTraining']['TJSP25']['pos']==1
    click('close')
    court('skip')
    assert current()['answers']==[0,-1]
    click('settings')
    l('#backupFile').set_input_files(dl.value.path())
    click('applyBackup')
    l('#studyMode').wait_for()
    p.evaluate("location.hash='tribunais/TJSP25/treino'")
    l('#courtHeading').wait_for()
    assert current()==snapshot['courtTraining']['TJSP25']
    for _ in range(6):
        court('skip')
        court('next')
    assert '0 de 7' in l('#courtHeading').inner_text() and not state()['history']
    assert l('#courtTest > details').count()==7
    l('#courtTest > details > summary').first.click()
    audit('revisão')
    p.evaluate("location.hash='tribunais/CPNUJE24/treino'")
    l('#courtTest legend').wait_for()
    assert l('[name=courtOption]').count()==2
    l('#courtTest .option').first.click()
    court('check')
    assert 'Você acertou' in l('#courtFeedback').inner_text()
    audit('julgamento')
    assert current()['pos']==7 and not errors
    print('8 edições · teclado, pausa, cópia, 320 px e formatos sem domínio')
    browser.close()
