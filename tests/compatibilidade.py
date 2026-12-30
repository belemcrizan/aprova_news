"""Restaurar uma cópia sintética da edição indicada no aplicativo atual. Informe o HTML antigo como primeiro argumento."""
import os, sys
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    l=p.locator
    def click(k):
        l('[data-do="'+k+'"]:visible').first.click()
    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    p.goto(Path(sys.argv[1]).resolve(strict=True).as_uri()+'#aula/D46.M01')
    click('exam:D46.M01')
    click('startExam:D46.M01')
    l('.option').first.wait_for()
    for q in state()['sessions']['exam']['items'][:24]:
        l('.option').nth(q['answer']).evaluate('x=>x.click()')
        l('[data-do="next"]').evaluate('x=>x.click()')
    click('confirmSubmit')
    l('[data-do^="finish:"]').click()
    l('.resultbig').wait_for()
    assert 'aprovado' in l('h1').inner_text()
    # A edição 0.5 identifica a origem da tentativa. As versões 0.3 e 0.4
    # continuam pelo percurso original, sem depender desse campo opcional.
    legacy_rail = (state()['history'][-1].get('origin') or {}).get('edition') == '0.5.0'
    if legacy_rail:
        p.evaluate('location.hash="aula/D60.M01"')
        click('configure:D60.M01')
        l('#trainForm button.btn').click()
        l('.question').wait_for()
        practice=state()['sessions']['practice']
        assert practice['module']=='D60.M01'
        assert any(q['skill']=='Polícia Ferroviária Federal' for q in practice['items'])
        l('.option').nth(practice['items'][0]['answer']).click()
        click('check')
        click('next')
        assert state()['sessions']['practice']['pos']==1
    p.evaluate('location.hash="aula/D46.M02"')
    click('exam:D46.M02')
    click('startExam:D46.M02')
    l('.option').first.click()
    click('next')
    old=state()
    click('settings')
    with p.expect_download() as file: click('backup')
    p.goto('http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').absolute().as_uri())
    click('settings')
    l('#backupFile').set_input_files(file.value.path())
    click('applyBackup')
    p.reload()
    s=state()
    assert s['sessions']==old['sessions'] and s['history']==old['history']
    p.evaluate('location.hash="aula/D46.M02"')
    l('h1').filter(has_text='Prova em andamento').wait_for()
    assert not l('.unit,.depthList,.explanation').count()
    p.evaluate('location.hash="prova"')
    l('.question').wait_for()
    assert s['sessions']['exam']['pos']==1 and not errors
    new_policy=old['sessions']['exam'].get('feedbackPolicy')=='binary-v1'
    assert bool(l('[data-do=confirmAnswer]').count())==new_policy
    assert not l('#itemVerdict,.explanation').count()
    click('confirmSubmit')
    l('[data-do^="finish:"]').click()
    l('.resultbig').wait_for()
    p.evaluate('location.hash="aula/D46.M02"')
    l('.depthList').wait_for()
    if legacy_rail:
        p.evaluate('location.hash="treino"')
        l('.question').wait_for()
        assert state()['sessions']['practice']==old['sessions']['practice']
        assert practice['items'][1]['prompt'] in l('.question legend').text_content()
        p.evaluate('location.hash="aula/D60.M01"')
        l('.callout').filter(has_text='EC 142/2026').wait_for()
    assert not errors
    edition=l('meta[name="application-version"]').get_attribute('content')
    assert edition and edition in l('footer').last.inner_text()
    print(f'OK backup → {edition}, aprovação, sigilo antes de entregar e retomada intactos.')
    b.close()
