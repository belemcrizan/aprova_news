"""Laboratórios nas rotas de estudo, em HTML local e em servidor estático."""
import os, sys, json, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

topics=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    'import{labs093} from "./src/labs093.js";console.log(JSON.stringify(Object.keys(labs093)))']))
url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    page=browser.new_page(viewport={'width':1280,'height':920},reduced_motion='reduce')
    page.set_default_timeout(12000)
    l=page.locator
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url+'#laboratorios')
    l('.studioGrid093').wait_for()
    page.add_script_tag(path=os.environ['AXE_PATH'])
    def history():
        return page.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')||'{}').history||[]")
    def go(route,id):
        page.evaluate('url=>location.hash=url',route+'/'+id)
        l('[data-lx="'+id+'"]').first.wait_for()
        assert not errors,errors
    def fits(label):
        assert page.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth+1&&
           [...document.querySelectorAll('.lx-lab,.lx-model,.lx-data,.lx-picture')].every(
              x=>!x.clientWidth||x.scrollWidth<=x.clientWidth+1)"""),label
    old=history()
    for index,id in enumerate(topics):
        go('laboratorios',id)
        first=l('.lx-lab .lx-desc').inner_text()
        assert len(first)>70 and not l('.lx-lab .lx-transfer details').inner_text().strip().endswith('.')
        # Comandos só acionados pelo teclado, inclusive após edição da entrada.
        field=l('.lx-fields :is(select,input)').first
        if field.evaluate("el=>el.tagName==='INPUT'"):
            field.fill('<img>')
            field.press('Enter')
            assert field.get_attribute('aria-invalid')=='true'
            assert not l('.lx-lab .lx-output').is_visible()
            assert not l('.lx-lab img').count()
        else:
            field.select_option(index=1)
            l('.lx-lab [type=submit]').press('Enter')
            assert l('.lx-lab .lx-output').is_visible()
        l('.lx-lab [type=reset]').press('Space')
        assert first==l('.lx-desc').inner_text()
        l('[data-lx-zoom]').press('Enter')
        assert l('[data-lx-zoom]').get_attribute('aria-pressed')=='true'
        page.set_viewport_size({'width':320,'height':820})
        page.evaluate("""i=>{
          const el=document.documentElement
          el.classList.toggle('dark',!!(i%2))
          el.classList.toggle('contrast',i%3===0)
        }""",index)
        fits(id)
        l('.lx-transfer summary').press('Enter')
        l('.lx-transfer details p:not(:empty)').wait_for()
        issues=page.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:[
           'wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'
           ]}})).violations.map(x=>[x.id,x.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not issues,(id,issues)
        print(id,'OK axe',flush=True)
        page.evaluate("document.documentElement.classList.add('noVisual093')")
        assert not l('.lx-picture').is_visible()
        assert l('.lx-desc').inner_text()==first
        assert l('.lx-transfer details p').is_visible()
        page.set_viewport_size({'width':720,'height':840})
        page.evaluate("document.documentElement.style.fontSize='200%'")
        fits(id+' 200%')
        page.evaluate("""()=>{
           const el=document.documentElement
           el.classList.remove('dark','contrast','noVisual093')
           el.style.fontSize=''
        }""")
    go('guia','D11.M02.T01')
    l('.lx-fields input').first.fill('5')
    l('.lx-fields input').last.fill('−3')
    l('.lx-lab [type=submit]').click()
    assert '−8' in l('.lx-model figcaption').inner_text()
    assert 'esquerda' in l('.lx-desc').inner_text()
    assert history()==old
    assert not errors,errors
    browser.close()
