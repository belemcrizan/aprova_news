"""Percursos sintéticos de autonomia e domínio. Não usa dados de nenhum estudante."""
import json
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

url = "http://127.0.0.1:4173/" if "servidor" in sys.argv else Path("Aprova_Concursos.html").resolve().as_uri()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    p = b.new_page(viewport={"width":1300, "height":900})
    p.set_default_timeout(6500)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    l = p.locator

    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")

    def healthy():
        assert not errors and not l("#storage").is_visible(), (p.url, errors, l("main").inner_text()[:150])
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (p.url, p.viewport_size)

    def go(route):
        p.evaluate("s=>location.hash=s",route)
        p.wait_for_timeout(95)
        healthy()

    def click(action):
        l('[data-do="'+action+'"]:visible').first.click()

    def mode(value):
        l("#studyMode").select_option(value)
        assert state()["studyMode"] == value
        healthy()

    def deliver(n):
        s=state()['sessions']['exam']
        for q in s['items'][s['pos']:n]:
            l('.question .option').nth(q['answer']).evaluate('el=>el.click()')
            l('[data-do="next"]').evaluate('el=>el.click()')
        click('confirmSubmit')
        l('[data-do^="finish:"]').click()
        l('.resultbig').wait_for()
        healthy()

    def direct_exam():
        go("materia/D08")
        el=l('[data-do="exam:D08.M07"]').first
        el.evaluate("el=>el.closest('details').open=true")
        el.click()
        click("startExam:D08.M07")
        l(".question").wait_for()

    def reload():
        p.reload()
        l("h1").wait_for()
        healthy()

    p.goto(url)
    try:
        go("aula/D01.M13")
        assert l(".unit").count() and state()['studyMode']=='guided'
        go('inicio')
        mode('free')
        go('aula/D01.M13')
        assert l(".unit").first.is_visible() and state()['studyMode']=='free'
        assert not state()['history']
        click('part:2')
        go('ajuda/D01.M13')
        l('a[href="#aula/D01.M13"]').first.click()
        l('#part-2').wait_for()
        go('diagnostico/D01.M13')
        l('input[name=response]').first.focus()
        p.keyboard.press('Space')
        l('#diagnostic button').click()
        assert state()['diagnostics'] and not state()['history']
        go('texto/D05.M05')
        l('#writing').fill('Rascunho sem nota.')
        click('evaluate:D05.M05')
        l('#essayReview').wait_for()
        assert not state()['essays'][-1]['passed']
        direct_exam()
        first=state()['sessions']['exam']
        assert first['origin']['mode']=='free' and first['formCode']=='AP5-A'
        assert 'D08.M07' not in state()['studied']
        l('.option').nth(first['items'][0]['answer']).click()
        click('next')
        go('inicio')
        mode('guided')
        for route in ['topico/D08.M07.T01','aula/D08.M07','flashcards','ajuda/D08.M07','erros']:
            go(route)
            assert not l('#depthListen, .unit, #memFace, .explanation').count(),route
        go('prova')
        reload()
        assert state()['sessions']['exam']['pos']==1
        deliver(23)
        assert 'não aprovado' in l('main').inner_text()
        go('evolucao')
        assert '0 de 364' in l('#mastery').inner_text()
        go('materias')
        mode('free')
        direct_exam()
        assert state()['sessions']['exam']['formCode']=='AP5-B'
        go('evolucao')
        assert 'Último ponto a rever' not in l('main').inner_text()
        go('prova')
        deliver(24)
        assert '80%' in l('.resultbig').inner_text()
        reload()
        go('materias')
        mode('guided')
        go('aula/D08.M07')
        assert l('.unit').first.is_visible()
        go('aula/D08.M08')
        assert l('.unit').count() and state()['studyMode']=='guided'
        go('aula/D08.M02')
        assert l('.unit').count() and state()['studyMode']=='guided'
        go('evolucao')
        assert '1 de 364' in l('#mastery').inner_text()
        go('foco')
        l('#focusForm [name=name]').fill('Meu plano <b>não é HTML</b>')
        l('#focusForm details').first.locator('summary').click()
        l('#focusForm [name=board]').fill('Minha banca')
        l('#focusForm [name=board]').press('Tab')
        l('#pickSubject').select_option('D08')
        l('#pickModule').select_option('D08.M07')
        click('addScope')
        l('[data-priority]').check()
        l('#pickSubject').select_option('D14')
        click('addScope')
        l('#focusForm details').last.locator('summary').click()
        l('[name=text]').fill('Crase | D01.M13 | partial | Anexo 1 | Rever regência\nNorma local\nCargo | | excluded | Parte II | Conhecimento específico')
        l('#focusForm button[type=submit]').click()
        l('.planTask').first.wait_for()
        assert state()['studyMode']=='edital' and not l('h2 b').count()
        plan=state()['activeFocus']
        assert '3 exigências' in l('main').inner_text()
        assert len(l('article.planTask').all())==2
        click('later:D08.M07.T01')
        click('planReset')
        go('materias')
        l('#scopeOnly').check()
        l('#query').fill('D08.M01')
        assert '0 de 60' in l('#results').inner_text()
        l('#query').fill('D08.M07')
        assert '1 de 60' in l('#results').inner_text() and '1 módulo no recorte' in l('#results').inner_text()
        l('#query').fill('')
        go('simulados/edital')
        assert l('[name=kind]').input_value()=='focus'
        l('[name=subject]').select_option('D08')
        l('[name=size]').select_option('1')
        l('#beginMock').click()
        l('.mockMap').wait_for()
        assert state()['mocks'][-1]['ids'][0].startswith('D08.M07.')
        click('mockFlag')
        reload()
        assert state()['mocks'][-1]['marks']==[True]
        click('mockConfirm')
        click('mockSend')
        l('.mockReview').first.wait_for()
        go('foco/'+plan)
        l('#focusForm [name=name]').fill('Plano revisto')
        l('#focusForm button[type=submit]').click()
        l('.planTask').first.wait_for()
        assert state()['focuses'][-1]['revision']==2
        go('editais')
        links=l('.docInfo a[href^="#foco/"]').evaluate_all("a=>[...new Set(a.map(x=>x.hash.slice(1)))]")
        assert len(links)==10
        for route in links:
            if route=='foco/IBGE25':
                continue
            go(route)
            assert l('#focusForm [name=role]').get_attribute('readonly') is not None
            l('#focusForm button[type=submit]').click()
            l('.planTask').first.wait_for()
            assert state()['focuses'][-1]['sourceId']==route.split('/')[1]
        reload()
        assert len(state()['focuses'])==11
        go('foco/IBGE25')
        l('#focusForm button[type=submit]').click()
        l('.planTask').first.wait_for()
        assert state()['activeFocus']!=plan
        go('simulados')
        click('mockMode:personal')
        l('[name=kind]').select_option('document')
        l('[name=document]').select_option('IBGE25')
        assert l('[name=organizer]').is_disabled()
        l('[name=kind]').select_option('all')
        assert l('[name=organizer]').is_enabled()
        l('[name=kind]').select_option('document')
        l('[name=size]').select_option('120')
        assert l('#beginMock').is_disabled()
        l('[name=size]').select_option('5')
        l('#beginMock').click()
        l('.mockMap').wait_for()
        assert all('.DOC.IBGE25.' in item for item in state()['mocks'][-1]['ids'])
        go('editais')
        click('activate:'+plan)
        go('flashcards/edital')
        l('[data-mem=start]').click()
        l('#memAnswer').fill('Minha resposta')
        l('[data-mem=reveal]').click()
        l('[data-mem="rate:2"]').click()
        reload()
        assert state()['memory']
        click('settings')
        with p.expect_download() as file:
            click('backup')
        saved=file.value.path()
        l('#backupFile').set_input_files(saved)
        click('applyBackup')
        reload()
        assert state()['activeFocus']==plan and len(state()['focuses'])==2+len(links)
        assert len(state()['history'])==2 and len(state()['mocks'])==2
        bad=json.loads(Path(saved).read_text())
        bad['focuses'][0]['url']='javascript:alert(1)'
        click('settings')
        l('#backupFile').set_input_files({'name':'invalido.json','mimeType':'application/json','buffer':json.dumps(bad).encode()})
        l('#flash').filter(has_text='inválido').wait_for()
        assert not l('[data-do=applyBackup]').count()
        for key in ['plainFont','spacious','contrast','dark','focusMode']:
            l('#settings [name='+key+']').check()
        l('#settings [name=zoom]').select_option('2')
        l('#settings button.btn').click()
        p.set_viewport_size({'width':320,'height':860})
        for route in ['inicio','materias','materia/D08','editais','foco','foco/IBGE25','flashcards','flashcards/sessao','evolucao','diagnostico/D14.M03','ajuda/D08.M07','simulado']:
            go(route)
            p.evaluate('document.querySelectorAll("main details").forEach(x=>x.open=true)')
            healthy()
        print("OK · autonomia, nota formal, foco, agenda, recuperação, filtros, restauração e 320 px a 200%",url)
    except Exception:
        print(p.url,errors,l('#flash').inner_text(),l('main').inner_text()[:450])
        raise
    finally:
        b.close()
