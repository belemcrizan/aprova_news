"""Restaurar uma cópia sintética da edição 0.3.0 ou 0.4.0. Informe o HTML antigo como primeiro argumento."""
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
    p.evaluate('location.hash="aula/D46.M02"')
    click('exam:D46.M02')
    click('startExam:D46.M02')
    l('.option').first.click()
    click('next')
    old=state()
    click('settings')
    with p.expect_download() as file: click('backup')
    p.goto(Path('Aprova_Concursos.html').absolute().as_uri())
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
    click('confirmSubmit')
    l('[data-do^="finish:"]').click()
    l('.resultbig').wait_for()
    p.evaluate('location.hash="aula/D46.M02"')
    l('.depthList').wait_for()
    assert not errors
    print('OK backup legado → 0.5.0, aprovação, sigilo antes de entregar e retomada intactos.')
    b.close()
