"""Teste de interação da ficha e retomada do guia."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
url='http://127.0.0.1:'+os.environ.get('PORT','4173')+'/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=browser.new_page(viewport={'width':320,'height':850}, reduced_motion='reduce')
    p.set_default_timeout(8500)
    l=p.locator
    errors=[]
    audits=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def check(label):
        assert not errors, errors
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),label
        if not p.evaluate('typeof axe==="object"'):
            p.add_script_tag(path=os.environ['AXE_PATH'])
        issues = p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:
         ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        assert not issues,(label,issues)
        audits.append(label)
    def click(key):
        l('[data-court="'+key+'"]:visible').first.click()
    p.goto(url+'#tribunais')
    l('#courtCount').wait_for()
    for i,(cid,key) in enumerate(zip(['TJSP25','TJDFT22','TRF324','CPNUJE24','TST17','TRT225','STJ24','STF13'],[1,2,0,2,1,0,1,2])):
        p.evaluate("location.hash='tribunais/"+cid+"'")
        l('.courtReading > details > summary').click()
        click("explain")
        assert l("#courtReadingAlert").inner_text().startswith('Escolha')
        assert l('[name=courtReading]').first.evaluate('e=>document.activeElement===e')
        p.keyboard.press("Space")
        click('explain')
        assert l('#courtReadingResult h3').evaluate("e=>document.activeElement===e")
        assert ('confere' in l('#courtReadingResult h3').inner_text()) == (key==0)
        click('again')
        assert not l('[name=courtReading]:checked').count()
        l('.courtReading .option').nth(key).click()
        click('explain')
        assert 'confere' in l('#courtReadingResult h3').inner_text()
        l('#courtReadingResult summary').first.click()
        l('#courtReadingResult summary').last.click()
        assert l('.courtReading .courtCompare li:visible').count()==3
        for item in l('.courtApplication summary').all():
            item.click()
        assert l('.courtApplication details[open]').count()==2
        check(cid+' · leitura')
        l('#courtMode').select_option("mock")
        l('#courtSize').select_option("5")
        l('#courtStart').click()
        l('#courtJump').wait_for()
        assert not l('.courtAnswer, .courtReading, .courtApplication, a[href^="#guia/"]').count()
        click('submit')
        click('send')
        l('.courtReview > summary').first.click()
        el=l('.courtReview a[href^="#guia/"]')
        el.wait_for()
        target=el.get_attribute('href')
        assert target.startswith('#guia/D')
        if i in [0,4,7]: check(cid+" · resultado")
        el.click()
        p.wait_for_function("location.hash==='"+target+"'")
        l('#school092[data-topic="'+target.split('/')[-1]+'"]').wait_for()
        assert not errors,errors
        print(cid,target,flush=True)
    print(url,len(audits),'estados axe',flush=True)
    browser.close()
