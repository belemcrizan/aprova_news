"""Teste das apostilas com sessões reais do navegador e dados sintéticos."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys, json, tempfile, subprocess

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
    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
    def tool(k):
        return l('[data-book094="'+k+'"]:visible').first
    def mode(k):
        l('[data-pick094='+k+']').press('Enter')
        assert l('#book094').get_attribute('data-mode094')==k
    def output():
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/'teste.pdf'
            p.pdf(path=str(path),format="A4")
            return subprocess.check_output(["pdftotext",str(path),"-"]).decode()
    p.goto(url+'#materia/D08')
    l('.course094').wait_for()
    check('Entrada da disciplina')
    go('biblioteca','#library094')
    l('[name=subject]').select_option('D08')
    tool('more').click()
    result=l('.hit094').nth(13)
    expected=result.get_attribute('href')
    result.click()
    l('.paper094').wait_for()
    p.go_back()
    l('#library094').wait_for()
    assert l('[name=subject]').input_value()=='D08' and l('.hit094:focus').get_attribute('href')==expected
    tool('reset').click()
    l('[name=term]').fill('regra de 3')
    assert l('#hits094 .hit094').count()>0
    l('[name=term]').fill('D08.M07.T01')
    check('Busca por seção')
    l('.hit094[href="#apostila/D08.M07.T01"]').first.click()
    l('.paper094').wait_for()
    assert l('.leaf094').count()>8 and l('.quiz094').count()==1
    assert not l('.return094').inner_text()
    widths()
    check('Leitura contínua')
    mode('step')
    assert l('.leaf094:visible').count()==1
    tool('next').press('Enter')
    expected='D08.M07.T01.L01'
    assert l('.leaf094:visible').get_attribute('data-leaf094')==expected
    tool('mark').press('Space')
    assert state()['book094']['marks'][expected]
    l('.leaf094:visible .note094 summary').click()
    note=l('.leaf094:visible [data-note]')
    note.fill("NOTASIGILOSA <img src=x onerror=alert(1)>")
    mode('review')
    assert l('.recap094:visible').count()>1
    assert state()['book094']['last']==expected,state()['book094']
    check('Revisão complementar')
    p.reload()
    l('#book094').wait_for()
    assert state()['book094']['last']==expected
    mode('step')
    assert l('textarea[data-note="'+expected+'"]').input_value().startswith("NOTASIGILOSA")
    check('Guiado com marcação')
    text=output()
    assert 'NOTASIGILOSA' not in text and 'Gabarito comentado' not in text
    assert 'Como pode cair em prova' in text and 'Sumário do capítulo' in text
    l('#settings094 summary').click()
    l('#withNotes094').check()
    l('#withKeys094').check()
    text=output()
    assert 'NOTASIGILOSA' in text and 'Gabarito comentado' in text
    print('Impressão A4 · capítulo e gabarito separado, privacidade e inclusão opcional')
    mode('full')
    form=l('.quiz094')
    form.locator('input').first.check()
    assert not l('.return094').inner_text()
    form.locator('button').first.press('Enter')
    assert l('.return094 li').count()==4
    assert not state()['history'] and not state()['sessions']
    check('Correção das quatro alternativas')
    tool('resetQuiz').click()
    assert not l('.return094').inner_text()
    go('biblioteca/D08','#hits094')
    l('[name=marked]').check()
    assert l('.hit094').count()==1
    l('.hit094').first.click()
    l('#book094').wait_for()
    act('settings')
    l('#settings [name=zoom]').select_option('2')
    for field in ['dark','contrast','tables093']:
        l('#settings [name='+field+']').check()
    l('#settings .btn').click()
    l('#settings').wait_for(state='hidden')
    assert l('.plot094').count()==0
    widths()
    p.set_viewport_size({'width':320,'height':820})
    check('Fonte a 200% com tabela em alto contraste')
    act('settings')
    with p.expect_download() as export:
        act('backup')
    raw=Path(export.value.path()).read_bytes()
    assert expected in raw.decode()
    l('#backupFile').set_input_files({'name':'estudo.json','mimeType':'application/json','buffer':b'\xef\xbb\xbf'+raw})
    act('applyBackup')
    l('.resume094').wait_for()
    p.set_viewport_size({'width':1260,'height':860})
    assert state()['book094']['marks'][expected]
    go('aula/D08.M01','#goal092')
    act('exam:D08.M01')
    act('startExam:D08.M01')
    l('.option').first.wait_for()
    for route in ['biblioteca','apostila/D08.M07.T01','apostila/D01']:
        go(route,'h1:has-text("Prova em andamento")')
        assert not l('.leaf094, .hit094, .quiz094').count()
    p=b.new_page(viewport={'width':1220,'height':900})
    l=p.locator
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(url+'#reverso')
    l('#rvQuery').fill('D08.M06.T03')
    step('queue')
    l('[name=rvOption]').first.press('Space')
    step('confirm')
    before=state()['reverse']['cycles']['D08.M06.T03']
    l('a[href="#apostila/D08.M06.T03/reverso"]').first.click()
    l('#book094').wait_for()
    if not l('.tocLink094').last.is_visible():
        l('.toc094 summary').click()
    l('.tocLink094').last.click()
    assert '.Z/reverso/D08.M06.T03' in p.url
    p.reload()
    l('a[href="#reverso/D08.M06.T03"]').filter(has_text='Retomar').click()
    l('#rvContent').wait_for()
    assert state()['reverse']['cycles']['D08.M06.T03']==before
    assert not errors,errors
    print('OK · retomada, cópia com BOM, estudo reverso e proteção das avaliações')
    b.close()
