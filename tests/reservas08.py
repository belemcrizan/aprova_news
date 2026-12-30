"""Prova, retomada, correção e volta à aula, nas três modalidades de resposta."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys

url = 'http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
profiles = [('Médio','5 alternativas',5), ('Fundamental completo','4 alternativas',4), ('Superior','Certo ou errado',2)]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for school, form, count in profiles:
        p = browser.new_page(viewport={'width':320,'height':800}, reduced_motion='reduce')
        p.set_default_timeout(9000)
        errors = []
        p.on('pageerror',lambda e:errors.append(str(e)))
        l = p.locator
        def click(key):
            l('[data-do="'+key+'"]:visible').first.click()
        def state():
            return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
        def audit():
            assert not errors,errors
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),form
            p.add_script_tag(path=os.environ['AXE_PATH'])
            violations = p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:
              ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
            assert not violations,(form,violations)
        p.goto(url)
        l('.target').click()
        l('[name=school]').select_option(school)
        l('[name=format]').select_option(form)
        l('#profile button').click()
        p.evaluate("location.hash='aula/D46.M01'")
        click('exam:D46.M01')
        click('startExam:D46.M01')
        l('.option').first.wait_for()
        items = state()['sessions']['exam']['items']
        positions = [i for i,q in enumerate(items) if q.get('stimulusId')]
        assert [items[i]['level'] for i in positions]==[2,3]
        for i in positions:
            click('jump:'+str(i))
            q = items[i]
            assert q['prompt'] in l('legend').inner_text()
            assert l('.question .option').count()==count
            assert not l('.reasons, [data-do="hint"], .explanation').count()
            assert q['explanation'] not in l('main').inner_text()
            l('.option input').first.focus()
            p.keyboard.press('Space')
            p.reload()
            l('.option input:checked').wait_for(state='attached')
            assert state()['sessions']['exam']['pos']==i
        audit()
        click('confirmSubmit')
        l('[data-do^="finish:"]').click()
        l('.resultbig').wait_for()
        p.reload()
        l('.resultbig').wait_for()
        correction = l('main details.module').nth(i)
        correction.locator('summary').first.click()
        assert q['explanation'] in correction.inner_text()
        correction.locator('.reasons summary').focus()
        p.keyboard.press('Enter')
        options = correction.locator('.reasons li')
        assert options.count()==count
        for j, label in enumerate(q['options']):
            line = options.nth(j).inner_text()
            assert label in line and ('sua escolha' in line)==(j==0)
            assert (q['explanation'] if j==q['answer'] else q['errors'][j]) in line
        audit()
        click('reviewPart:D46.M01:'+str(q['section']))
        l('.unit').first.wait_for()
        assert state()['readingAt']['D46.M01']==q['section'] and not errors
        click('exam:D46.M01')
        click('startExam:D46.M01')
        l('.option').first.wait_for()
        second = state()['sessions']['exam']
        assert second['formCode']=='AP6-B'
        assert len({x['stimulusId'] for x in items+second['items'] if x.get('stimulusId')})==4
        print(school,form,'· 320 px · A → correção → aula → B · 2 verificações axe sem violações detectadas')
        p.close()
    browser.close()
