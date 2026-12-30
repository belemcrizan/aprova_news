"""Filtro, mapeamento, diagnóstico, pausa e correção em tela estreita."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':320,'height':800})
    p.set_default_timeout(7000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
    p.goto(url+'#editais')
    l=p.locator
    def go(route):
        p.evaluate('x=>location.hash=x',route)
    def audit(label):
        assert not errors,errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),label
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        assert not v,(label,v)
    def last():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')).mocks.at(-1)")
    l('#filterDoc').fill('receita federal')
    assert l('.docInfo:visible').count()==1
    l('.docInfo:visible > summary').click()
    l('a[href="#escrita/receita"]').first.wait_for()
    audit('biblioteca')
    go('foco')
    l('#focusForm summary').filter(has_text='Colar').click()
    file=l('#scopeFile')
    def add(name,raw):
        file.set_input_files({'name':name,'mimeType':'text/plain','buffer':raw})
    add('teste.pdf',b'%PDF')
    l('#mapStatus').filter(has_text='Escolha').wait_for()
    add('teste.txt',b'\xff\xfe')
    l('#mapStatus').filter(has_text='UTF-8').wait_for()
    add('edital.md','Crase\n<img src=x onerror="window.invadiu=true">\nSem correspondência zzz'.encode())
    l('#mapStatus').filter(has_text='acrescentado').wait_for()
    l('#mapAnalyze').click()
    assert not p.evaluate('!!window.invadiu') and not l('#mapReview img').count()
    pick=l('select[data-line="0"]')
    assert pick.input_value()==''
    pick.select_option('D01.M13.T03')
    audit('sugestões')
    l('#applyMapping').click()
    assert l('[name=text]').input_value().splitlines()==['Crase | D01.M13.T03 | partial','<img src=x onerror="window.invadiu=true">','Sem correspondência zzz']
    go('simulados')
    l('[data-do="mockMode:diagnostic"]').click()
    l('#mockOptions > summary').click()
    l('[name=minutes]').select_option('5')
    assert l('[name=size]').input_value()=='5'
    assert l('[name=size] option').all_text_contents()==['3','5','10']
    assert not l('[name=target]').is_visible()
    l('#beginMock').click()
    l('#mockClock').wait_for()
    assert len(last()['ids'])==5 and last()['target']==2
    l('.option').first.click()
    audit('relógio')
    go('simulados')
    l('a[href="#simulado"]:visible').first.wait_for()
    snapshot=last()
    assert snapshot['clock']['elapsed']>0
    p.reload()
    l('a[href="#simulado"]:visible').first.click()
    l('#mockClock').wait_for()
    assert last()==snapshot
    l('[data-do=mockConfirm]').first.click()
    l('[data-do=mockSend]').click()
    l('.mockReview').first.wait_for()
    assert last()['finished'] and last()['clock']['elapsed']>=snapshot['clock']['elapsed']
    l('summary').filter(has_text='Como interpretar este resultado').click()
    assert 'Primeiro contato com o assunto' in l('main').inner_text()
    assert len(p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')).history"))==0
    audit('correções')
    print('OK · filtro e mapeamento locais, entradas hostis, pausa e retomada, diagnóstico sem crédito · 4 estados axe',url)
    b.close()
