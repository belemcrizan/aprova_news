"""Teste do painel com sessões reais do navegador e dados sintéticos."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys, json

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
    p.goto(url)
    l('#team091').wait_for()
    go('aula/D08.M07','#goal092')
    widths()
    l('.path092 a').click()
    l('#vary092').wait_for()
    assert '9.600,00' in l('#varyResult').inner_text()
    widths()
    check('Guia')
    l('#vary092 input[name=base]').fill('10.00')
    l('#vary092 button').first.press('Enter')
    assert l('#vary092 input[aria-invalid=true]').count()==1
    assert not l('#varyResult').inner_text()
    l('#vary092 input[name=base]').fill('500,00')
    l('#vary092 button').first.click()
    assert '480,00' in l('#varyStatus').inner_text()
    l('#vary092 button[type=reset]').click()
    assert '9.600,00' in l('#varyStatus').inner_text()
    raw='Orçamento <img src=x onerror=alert(1)>'
    l('#note092').fill(raw)
    l('#recall092').fill('Bases diferentes, conferir as duas taxas.')
    l('[data-keep=doubt]').press('Space')
    l('.switch092 [data-layer="1"]').press('Enter')
    assert l('#chapter092:focus').inner_text()=='Aprofundar'
    widths()
    check('Aprofundar')
    p.reload()
    l('#school092').wait_for()
    assert l('#note092').input_value()==raw
    assert l('[data-keep=doubt]').get_attribute('aria-pressed')=='true'
    l('.switch092 [data-layer="2"]').click()
    assert 'duas taxas' in l('#recall092').input_value()
    check('Revisão')
    l('#school092 a[href="#caderno"]').click()
    l('#filter092').select_option('doubt')
    l('#search092').fill('orcamento')
    assert l('#list092 article').count()==1 and l('#list092 img').count()==0
    assert raw in l('#list092').inner_text()
    with p.expect_download() as d:
        l('#export092').click()
    assert raw in d.value.path().read_text()
    widths()
    check('Caderno')
    l('#filter092').select_option('star')
    assert l('#export092').is_disabled()
    go('guia/D37.M01.T01','#note092')
    l('.switch092 [data-layer="1"]').click()
    assert l('.case092 a').get_attribute('href').startswith('https://www.planalto.gov.br/')
    widths()
    check('Fonte do caso')
    p.set_viewport_size({'width':720,'height':880})
    p.evaluate("document.documentElement.style.fontSize='200%'")
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    assert not errors,errors
    b.close()
