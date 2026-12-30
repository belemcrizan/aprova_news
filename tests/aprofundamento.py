"""Exercita a integração local com um perfil descartável e dados sintéticos."""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:4173/" if "servidor" in sys.argv else Path('Aprova_Concursos.html').absolute().as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    page = browser.new_page(viewport={'width': 1300, 'height': 860})
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto(base)
    l = page.locator

    def state():
        return page.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")

    def check():
        assert not l('#storage').is_visible() and not errors, (errors, page.url)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (page.url, page.viewport_size)

    def go(route):
        page.evaluate('s=>location.hash=s', route)
        page.wait_for_timeout(65)
        l('h1').wait_for()
        check()

    def click(key):
        l('[data-do="'+key+'"]:visible').first.click()

    def pass_exam(module):
        # Acesso por uma prova real do aplicativo em perfil sintético.
        go('aula/'+module)
        click('exam:'+module)
        click('startExam:'+module)
        l('.question').wait_for()
        for item in state()['sessions']['exam']['items'][:-1]:
            l('.option').nth(item['answer']).evaluate("x=>x.click()")
            l('[data-do=next]').evaluate("x=>x.click()")
        click('confirmSubmit')
        l('[data-do^="finish:"]').click()
        l('.resultbig').wait_for()
        assert 'aprovado' in l('h1').inner_text()

    go('topico/D08.M02.T01')
    assert l('#topicReview').count() == 1
    go('aula/D08.M01')
    click('depthJump')
    assert l('.depthList h2').evaluate('h=>h===document.activeElement')
    l('.depthList a').first.click()
    l('[name=matchExample]').first.focus()
    page.keyboard.press('Space')
    assert l('#matchMessage').inner_text()
    l('#depthListen textarea').fill('Sei explicar <b>sem HTML</b>.')
    l('#topicReview').select_option('1')
    page.reload()
    assert l('#topicReview').input_value() == '1'
    assert 'sem HTML' in l('#depthListen textarea').input_value()
    go('evolucao')
    l('.depthReport summary').first.click()
    assert l('.depthReport a[href^="#topico/"]').first.is_visible()
    go('simulados')
    assert l('#mockForm [name=organizer] option').count() == 32
    click('mockMode:personal')
    l('[name=size]').select_option('30')
    l('[name=area]').select_option('I')
    assert l('#beginMock').is_enabled()
    l('[name=area]').select_option('X')
    assert l('#beginMock').is_disabled()
    l('[name=area]').select_option('')
    l('[name=size]').select_option('5')
    l('[name=target]').select_option('7')
    assert 'Alvo L7' in l('#boardInfo').inner_text()
    l('#beginMock').click()
    l('.mockMap').wait_for()
    assert l('.option').count() == 2 and not l('.mockReview').count()
    answer = state()['mocks'][0]['layout'][0][2]
    l('.option').nth(answer).click()
    click('mockClear')
    assert l('[name=mockAnswer]:checked').count() == 0
    l('.option').nth(answer).click()
    l('.question details summary').click()
    l('.question textarea').fill('Meu cálculo')
    click('mockGo:1')
    wrong = 1 - state()['mocks'][0]['layout'][1][2]
    l('.option').nth(wrong).click()
    page.reload()
    check()
    assert l('[name=mockAnswer]:checked').input_value() == str(wrong)
    go('simulados')
    l('a[href="#simulado"]').first.click()
    click('mockConfirm')
    click('close')
    click('mockConfirm')
    click('mockSend')
    l('.mockReview').first.wait_for()
    assert 'Pontuação líquida · 0 de 5' in l('main').inner_text()
    assert l('.mockReview[open]').count() == 1
    click('mockAll')
    assert l('.mockReview[open]').count()==5
    assert l('.mockReview[open] > summary').filter(has_text='Em branco').count()==3
    assert l('.mockReview[open] > summary').filter(has_text='Revisar').count()==1
    assert not state()['history']
    go('erros')
    l('.depthReport a[href="#balanco/0"]').first.click()
    l('.mockReview').first.wait_for()
    go('topico/D08.M02.T01')
    assert l('#topicReview').count()==1 and not state()['history']
    go('simulados')
    l('[name=organizer]').select_option('B02')
    l('[name=size]').select_option('1')
    l('#beginMock').click()
    l('.mockMap').wait_for()
    assert l('.option').count() == 5
    assert state()['mocks'][1]['ids'][0] not in state()['mocks'][0]['ids']
    click('settings')
    with page.expect_download() as file:
        click('backup')
    l('#backupFile').set_input_files(file.value.path())
    click('applyBackup')
    page.reload()
    check()
    assert state()['mocks'][1]['board'] == 'B02'
    assert state()['topicReview']['D08.M01.T01'] == 1
    for subject, count in [('D01', 3), ('D08', 6)]:
        for number in range(1, count+1):
            pass_exam(subject+'.M0'+str(number))
    for module in ['D01.M04','D02.M01']:
        go('aula/'+module)
        l('[data-text-lab] > summary').click()
        l('[data-txt=hint]').click()
        assert l('[data-txt-status]').inner_text()
        l('[data-txt=pick]').first.click()
        l('[data-txt=why]').first.click()
        l('[data-txt=check]').click()
        assert l('[data-txt-status]').inner_text()
        l('[data-txt=next]').click()
    go('aula/D08.M07')
    l('#proportionLab summary').click()
    l('#propEstimate').select_option('same')
    l('#proportionLab button[type=submit]').click()
    assert '9.600,00' in l('#propOutput').inner_text()
    click('settings')
    for preference in ['plainFont','spacious','contrast','focusMode','dark']:
        l('#settings [name="'+preference+'"]').check()
    l('#settings [name=zoom]').select_option('2')
    l('#settings button.btn').click()
    for width in [320, 390, 768, 1280]:
        page.set_viewport_size({'width': width, 'height': 840})
        for route in ['aula/D01.M04','aula/D08.M07','topico/D08.M07.T01','simulado','balanco/0','erros','evolucao']:
            go(route)
            page.evaluate("document.querySelectorAll('details').forEach(x=>x.open=true)")
            check()
    go('simulado')
    click('mockConfirm')
    click('mockSend')
    l('.mockReview').first.wait_for()
    go('simulados')
    for width in [320, 390, 768, 1280]:
        page.set_viewport_size({'width':width, 'height':840})
        check()
    go('topico/D08.M07.T01')
    l('a[href="#simulados/D08.M07.T01"]').click()
    l('#mockForm').wait_for()
    assert l('#mockForm').get_attribute('data-focus') == 'D08.M07.T01'
    l('#beginMock').click()
    l('.mockMap').wait_for()
    assert state()['mocks'][-1]['ids']==['D08.M07.T01.Q1']
    browser.close()
    print('OK · subtópicos, três laboratórios, simulados, gabarito, histórico, pausa, backup, 320 px e 200% ·',base)
