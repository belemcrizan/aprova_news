"""Provas objetivas, simulado final e treino comentado em perfis sintéticos."""
from pathlib import Path
import json
import os
import sys

from playwright.sync_api import sync_playwright

url = ('http://127.0.0.1:4173/' if 'servidor' in sys.argv
       else Path('Aprova_Concursos.html').resolve(strict=True).as_uri())
key = 'aprova.news.estudos.v1'

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    audits = []
    errors = []

    def create():
        context = browser.new_context(viewport={'width': 1280, 'height': 900}, reduced_motion='reduce')
        p = context.new_page()
        p.set_default_timeout(12000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.goto(url + '#aula/D46.M01')
        p.locator('#part').wait_for()
        return p

    def state():
        return page.evaluate('key => JSON.parse(localStorage.getItem(key))', key)

    def active():
        return state()['sessions']['exam']

    def click(action):
        loc('[data-do="' + action + '"]:visible').first.click()

    def route(hash_, target):
        page.evaluate('hash => location.hash = hash', hash_)
        loc(target).first.wait_for()
        assert not errors, errors

    def audit(label):
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), label
        if not page.evaluate('typeof axe==="object"'):
            page.add_script_tag(path=os.environ['AXE_PATH'])
        failed = page.evaluate("""async () => (await axe.run(document,{runOnly:{type:'tag',
           values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}))
           .violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])])""")
        assert not failed, (label, failed)
        audits.append(label)
        print(label, 'OK axe', flush=True)

    def no_solution(item):
        assert not loc('.explanation,.reasons,.right,.resultbig,.mockInstant,.mockReview').count()
        text = loc('main').evaluate("""el=>el.textContent+' '+[...el.querySelectorAll('[aria-label]')]
            .map(a=>a.getAttribute('aria-label')).join(' ')""")
        assert item['explanation'] not in text
        assert not any(note in text for note in item['errors'] if note)

    for count in (20, 30):
        page = create()
        loc = page.locator
        if count == 20:
            click('profile')
            loc('#profile [name=school]').select_option('Fundamental completo')
            loc('#profile button').first.click()
        page.set_viewport_size({'width': 320, 'height': 850})
        click('exam:D46.M01')
        assert not loc('#hideFeedback').is_checked()
        click('startExam:D46.M01')
        loc('.question').wait_for()
        assert len(active()['items']) == count and active()['feedbackPolicy'] == 'binary-v1'
        first, second, third = active()['items'][:3]
        assert not loc('#itemVerdict').count() and loc('[data-do=confirmAnswer]').is_disabled()
        click('next')
        click('prev')
        assert not active()['answers'] and active()['confirmedCount'] == 0
        loc('.option').nth((first['answer']+1) % len(first['options'])).click()
        assert not loc('#itemVerdict').count() and 'rascunho' in loc('.cell.current').get_attribute('aria-label')
        no_solution(first)
        click('clearChoice')
        loc('.option').nth(first['answer']).click()
        assert not loc('#itemVerdict').count()
        if count == 20:
            confirm_button = loc('[data-do=confirmAnswer]')
            confirm_button.focus()
            page.keyboard.press('Enter')
        else:
            loc('[data-do=confirmAnswer]').evaluate('button => {button.click(); button.click()}')
        loc('#itemVerdict').wait_for()
        assert 'acertou' in loc('#itemVerdict').inner_text()
        assert page.evaluate("document.activeElement.id==='itemVerdict'")
        assert active()['confirmedCount'] == 1 and active()['pos'] == 0
        assert not loc('.option input:enabled,[data-do=clearChoice],[data-do=confirmAnswer]').count()
        assert loc('.map .confirmed').count() == 1
        no_solution(first)
        saved_confirmations = active()['confirmations']
        click('mark')
        page.reload()
        loc('#itemVerdict').wait_for()
        assert active()['confirmations'] == saved_confirmations and loc('.cell.current.marked').count() == 1
        if count == 20:
            audit('resposta confirmada em tela estreita')
        click('next')
        loc('.option').nth((second['answer']+1) % len(second['options'])).click()
        click('confirmAnswer')
        assert 'não está correta' in loc('#itemVerdict').inner_text()
        no_solution(second)
        if count == 30:
            click('settings')
            loc('#settings [name=zoom]').select_option('2')
            loc('#settings [name=contrast]').check()
            loc('#settings button.btn').first.click()
            assert not active().get('consultation')
            audit('resposta incorreta em alto contraste a 200%')
        click('jump:0')
        assert not loc('.option input:enabled').count()
        click('jump:2')
        loc('.option').nth(third['answer']).click()
        click('next')
        click('confirmSubmit')
        assert 'Confirmadas · 2. Em rascunho · 1' in loc('dialog').inner_text()
        click('reviewDraft')
        assert active()['pos'] == 2 and loc('.option input:enabled').count()
        if count == 20:
            click('settings')
            with page.expect_download() as download:
                click('backup')
            saved = download.value.path()
            bad = json.loads(saved.read_text())
            bad['sessions']['exam']['answers'][first['id']] = (first['answer']+1) % 5
            loc('#backupFile').set_input_files({'name':'alterada.json','mimeType':'application/json',
                                                 'buffer':json.dumps(bad).encode()})
            loc('text=Arquivo inválido ou incompatível. Nenhum dado alterado.').first.wait_for()
            assert not loc('[data-do=applyBackup]').count()
            loc('#backupFile').set_input_files(saved)
            click('applyBackup')
            route('prova', '.question')
            click('jump:0')
            assert active()['confirmedCount'] == 2 and not loc('.option input:enabled').count()
        click('confirmSubmit')
        loc('[data-do^="finish:"]').click()
        loc('.resultbig').wait_for()
        assert len(state()['history']) == 1 and state()['history'][0]['confirmedCount'] == 3
        assert '2 de ' + str(count) in loc('.resultbig').inner_text()
        assert str(count-3) + ' em branco' in loc('main').inner_text()
        assert loc('.explanation').count() == count and not errors, errors
        page.context.close()

    page = create()
    loc = page.locator
    click('exam:D46.M01')
    loc('#hideFeedback').check()
    click('startExam:D46.M01')
    loc('.question').wait_for()
    first = active()['items'][0]
    loc('.option').nth(first['answer']).click()
    other = page.context.new_page()
    other.goto(url+'#prova')
    other.locator('[data-do=confirmAnswer]').wait_for()
    click('confirmAnswer')
    assert loc('#itemVerdict').inner_text() == 'Resposta confirmada. Veja o resultado na entrega.'
    no_solution(first)
    other.locator('#storage').wait_for()
    other.locator('[data-do=confirmAnswer]').click()
    assert not other.locator('#itemVerdict').count()
    other.reload()
    other.locator('#itemVerdict').wait_for()
    assert not other.locator('.option input:enabled').count()
    other.close()
    click('next')
    # Falta de espaço preserva a sessão exportável, sem fingir gravação.
    page.evaluate("""() => { Storage.prototype.setItem = () => {
        throw new DOMException('Cota artificial','QuotaExceededError')
    }}""")
    loc('.option').first.click()
    click('confirmAnswer')
    assert loc('#storage').is_visible()
    with page.expect_download() as d:
        loc('#storage [data-do=backup]').click()
    assert json.loads(d.value.path().read_text())['sessions']['exam']['confirmedCount'] == 2
    assert active()['confirmedCount'] == 1
    page.context.close()

    page = create()
    loc = page.locator
    route('simulados', '#mockForm')
    click('mockMode:guided')
    loc('[name=kind]').select_option('document')
    assert 'Treino comentado (correção por questão)' in loc('#boardInfo').inner_text()
    click('mockMode:personal')
    loc('[name=size]').select_option('120')
    assert 'Simulado (correção final)' in loc('#boardInfo').inner_text()
    assert not loc('[name=immediate]').is_visible()
    loc('#beginMock').click()
    loc('.mockMap').wait_for(state='attached')
    loc('.option').first.click()
    loc('.option').nth(1).click()
    assert state()['mocks'][0]['answers'][0] == 1
    click('mockFlag')
    page.reload()
    loc('.question').wait_for()
    assert not loc('.mockInstant,.mockReview,[data-do=mockCheck]').count()
    assert loc('[name=mockAnswer]:checked').input_value() == '1'
    route('balanco/0', 'a[href="#simulado"]:visible')
    assert not loc('.mockReview,[data-do^="mockExport:"]').count()
    route('simulado', '.question')
    audit('simulado em andamento sem correção')
    click('mockConfirm')
    click('mockSend')
    loc('.mockReview').first.wait_for()
    assert 'Em branco · 119' in loc('main').inner_text()
    click('mockReplay:0')
    click('mockRepeat:0')
    loc('.question').wait_for()
    route('balanco/0', 'a[href="#simulado"]:visible')
    assert 'Revisão após a entrega' in loc('h1').inner_text()
    assert not loc('.mockReview,[data-do^="mockExport:"]').count()
    assert not errors and len(audits) == 3
    print('OK · 20 e 30 itens, bloqueio, ocultação, duas abas, quota, cópia, simulado 120 e repetição')
    browser.close()
