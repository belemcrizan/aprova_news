"""Estudo por questões, escrita, consulta e restauração só com dados sintéticos."""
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
        return state()['reverse']['cycles']['D08.M07']
    def check(label):
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),label
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not v,(label,v)
        print(label,'OK axe')
    p.goto(url+'#reverso')
    l('#rvQuery').fill('D08.M07')
    assert l('#rvList .row').count()==1
    check('biblioteca')
    l('#rvList .row').first.click()
    l('[name=rvOption]').first.wait_for(state='attached')
    assert state()['studyMode']=='guided' and not state()['history']
    assert not l('.rvWhy').count()
    check('primeiro caso')
    l('#rvContent details summary').first.click()
    l('#rvNotes').fill('Quero lembrar de conferir a base.')
    l('[name=rvOption]').first.focus()
    p.keyboard.press('Space')
    step('confirm')
    assert current()['first']['pick']==0 and 'Rever a escolha' in l('#rvContent').inner_text()
    l('.rvWhy summary').focus()
    p.keyboard.press('Enter')
    assert l('.rvWhy li:visible').count()==4
    check('motivos')
    l('#rvIssue').select_option('4')
    step('learn')
    step('view-exemplo')
    l('#rvRecall').fill("O preço do segundo passo é outro.")
    click('settings')
    l('[name=zoom]').select_option('2')
    for setting in ['wordSpace','lineSpace','letterSpace']:
        l('[name='+setting+']').check()
    l('#settings .btn').click()
    p.set_viewport_size({'width':320,'height':800})
    p.reload()
    l('#rvExplanation').wait_for()
    assert current()['view']=='exemplo' and 'outro' in l('#rvRecall').input_value()
    check('conceito ampliado')
    step('apply')
    assert '80 sobe' not in l('#rvContent legend').inner_text()
    assert not l('.rvWhy').count()
    step('hint')
    step('favorite')
    step('tomorrow')
    check('pista e revisão')
    click('settings')
    with p.expect_download() as dl:
        click('backup')
    snapshot=json.loads(dl.value.path().read_text())
    assert snapshot['reverse']['cycles']['D08.M07']['phase']=='apply'
    click('close')
    step('skip')
    assert current()['phase']=='explain'
    click('settings')
    l('#backupFile').set_input_files(dl.value.path())
    click('applyBackup')
    l('#studyMode').wait_for()
    go('reverso/D08.M07')
    l('[name=rvOption]').first.wait_for(state='attached')
    assert current()==snapshot['reverse']['cycles']['D08.M07']
    q=json.loads(Path('src/units09.js').read_text().split('export const units09 = ',1)[1].strip().rstrip(';'))['D08.M07']['questions'][1]
    l('#rvContent .option').nth(q['answer']).click()
    step('confirm')
    assert 'Acerto com ajuda' in l('#rvContent').inner_text()
    step('finish')
    assert not state()['history'] and current()['due']
    check('resumo')
    go('reverso')
    l('#rvFilter').select_option('saved')
    assert l('#rvList a').first.get_attribute('href')=='#reverso/D08.M07'
    l('#rvFilter').select_option('scope')
    assert not l('#rvList .row').count()
    go('reverso/D01.M09')
    l('a[href="#aula/D01.M09"]').first.wait_for()
    go('reverso/D05.M01')
    step('skip')
    step('apply')
    step('skip')
    step('finish')
    l('#rvDraft').fill('Comparei os dois prazos e o horário de atendimento.')
    l('[name=rvCriterion]').first.check()
    p.reload()
    assert l('[name=rvCriterion]').first.is_checked()
    check('produção de texto')
    step('finish')
    assert not state()['essays'] and not state()['history']
    go('materia/D08')
    l('details.module').nth(6).locator('summary').first.click()
    click('exam:D08.M07')
    click('startExam:D08.M07')
    l('.option').first.click()
    click('next')
    before=state()['sessions']['exam']
    for destination in ('simulados','simulados/D08.M07.T01','simulado','balanco/0','tribunais/TJSP25'):
        go(destination)
        l('[data-do=consult]').wait_for()
        assert not l('#mockForm,.question,.mockReview,.courtIntro').count(),destination
        assert state()['sessions']['exam']==before
    go('reverso/D08.M07')
    assert l('[data-do=consult]').count() and not l('#rvContent').count()
    click('consult')
    click('close')
    assert before==state()['sessions']['exam']
    check('confirmação de consulta')
    click('consult')
    click('acceptConsult')
    l('#rvContent').wait_for()
    p.reload()
    go('prova')
    l('.question').wait_for()
    after=state()['sessions']['exam']
    assert after==dict(before,consultation='assisted-v1')
    click('jump:0')
    for i,q in enumerate(after['items']):
        l('.option').nth(q['answer']).evaluate('node=>node.click()')
        if i<29:
            l('[data-do="next"]').evaluate('node=>node.click()')
    click('confirmSubmit')
    l('[data-do^="finish:"]').click()
    l('.resultbig').wait_for()
    assert '100%' in l('.resultbig').inner_text() and 'aprovado' not in l('h1').inner_text()
    go('evolucao')
    assert '0 de 364' in l('#mastery').inner_text() and not errors,errors
    print('OK · consulta com 30/30 sem domínio, restauração de resposta, escrita, 320 px e 200%')
    b.close()
