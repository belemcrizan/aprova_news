"""Diagnóstico geral e por edital, consulta, plano local, reteste e acessibilidade."""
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
    l('nav a[href="#habilidades"]').click()
    l('#skSource').wait_for()
    check('configuração')
    assert '5 de 5' in l('#skPreview').inner_text()
    l('#skSource').select_option('manual')
    l('#skSubject').select_option('D03')
    l('#skTopic').select_option('D03.M01.T01')
    click('start')
    click('skip')
    l('#skSummary').wait_for()
    click('new')
    l('#skSource').select_option('manual')
    l('#skSubject').select_option('D03')
    l('#skTopic').select_option('D03.M01.T01')
    assert not l('[data-hab=start]').count() and 'Não há questões inéditas' in l('#skPreview').inner_text()
    l('#skSubject').select_option('D08')
    l('#skTopic').select_option('D08.M07.T01')
    click('start')
    l('#skPrompt').wait_for()
    l('#skPrompt input').first.focus()
    p.keyboard.press('Space')
    assert block()['draft']==0
    assert not l('.skillReview,#skSummary').count()
    act('settings')
    l('#settings [name=zoom]').select_option('2')
    l('#settings [name=contrast]').check()
    l('#settings .btn').click()
    assert not block()['assisted']
    check('item a 200%')
    click('confirm')
    click('pause')
    l('[data-hab=resume]').wait_for()
    p.reload()
    saved=block()
    act('settings')
    with p.expect_download() as backup:act('backup')
    l('#backupFile').set_input_files(backup.value.path())
    act('applyBackup')
    go('habilidades')
    click('resume')
    l('#skPrompt').wait_for()
    assert block()==saved and len(saved['picks'])==1 and not block()['assisted']
    for i in range(4):
        if i==1:click('skip')
        else:
            l('#skPrompt .option').nth(i%3).click()
            click('confirm')
    l('#skSummary').wait_for()
    assert last()['closed'] and len(l('.skillReview').all())==5
    assert '1 em branco' in l('#skSummary').inner_text()
    l('.skillReview summary').first.click()
    check('correção')
    l('#skMinutes').select_option('10')
    click('omit:D08.M07.T01')
    assert last()['hidden']==['D08.M07.T01']
    click('restore')
    assert last()['minutes']==10 and not last()['hidden']
    with p.expect_download() as report:click('export')
    assert 'D08.M07.T01' in report.value.path().read_text()
    old=block()['ids']
    click('retest:D08.M07.T01')
    l('#skPrompt').wait_for()
    assert block()['ids'][0] not in old
    go('topico/D08.M07.T01')
    l('#skPrompt').wait_for(state='detached')
    assert block()['assisted']
    go('habilidades')
    click('resume')
    l('#skillRoot details summary').last.click()
    click('finish')
    l('#skSummary').wait_for()
    assert 'Sem respostas independentes' in l('#skSummary').inner_text()
    go('habilidades/IBGE25')
    l('#skSource').wait_for()
    assert l('#skSource').input_value()=='IBGE25'
    assert '20 de 20' in l('#skPreview').inner_text()
    check('edital')
    click('start')
    for _ in range(10):click('skip')
    l('[data-hab=next]').wait_for()
    assert '0 de 20 tópicos' in l('#skSummary').inner_text()
    click('next')
    l('#skPrompt').wait_for()
    assert len(last()['blocks'])==2
    l('#skillRoot details summary').last.click()
    click('finish')
    l('#skSummary').wait_for()
    assert not state()['history'] and not state()['essays']
    go('habilidades/STF13')
    l('#skSource').wait_for()
    assert l('#skSource').input_value()=='STF13'
    assert not errors,errors
    print('OK · teste geral, lacuna, reteste, ajuda, pausa, restauração, edital, tribunal e 4 estados axe')
    browser.close()
