"""Laboratório de escrita. Cenários com dados locais sintéticos e axe-core."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:4173/" if "servidor" in sys.argv else Path("Aprova_Concursos.html").resolve(strict=True).as_uri()


def check(p):
    errors = []
    states = []
    p.on("pageerror", lambda exc: errors.append(str(exc)))
    p.set_default_timeout(6000)
    p.goto(URL + "#escrita")
    l = p.locator
    axe = str(Path(os.environ["AXE_PATH"]).resolve(strict=True))
    p.add_script_tag(path=axe)

    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")

    def click(name):
        l(f'button[data-essay="{name}"]:visible').first.click()

    def route(target):
        p.evaluate("path=>location.hash=path", target)
        p.wait_for_timeout(130)

    def audit(name):
        l(".essayLab").wait_for()
        assert not errors, errors
        bad = p.evaluate("""async ()=> (await axe.run(document,{runOnly:{type:'tag',values:
            ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}))
            .violations.map(x=>[x.id,x.nodes.map(y=>[y.target,y.failureSummary])])""")
        assert not bad, (name, bad)
        states.append(name)
        old = p.viewport_size
        for width in [320, 360, 390, 768, 1024, 1440]:
            p.set_viewport_size({"width": width, "height": 800})
            assert p.evaluate("document.body.scrollWidth<=innerWidth+1"), (name, width)
        p.set_viewport_size(old)

    def reload():
        p.reload()
        l(".essayLab").wait_for()
        p.add_script_tag(path=axe)

    def submit():
        click("submit")
        assert l("#modal").is_visible()
        click("confirm")
        l("#elTotal").wait_for()

    audit("faixas")
    assert l('[data-essay-filter=band] option').count() == 6
    l('[data-essay-filter=level]').select_option("2")
    l('.elPromptCard a[href="#escrita/FI.D2.P"]').click()
    audit("instruções")
    l('[data-essay-filter=minutes]').select_option("15")
    click("start")
    l("#elPlan").wait_for()
    l("#elPlan").fill("Pensamento provisório que não deve entrar na correção")
    l("#elNumber").fill("11")
    text = "15 − 4 = 11. O empréstimo reduziu o acervo desse grupo para 11 livros."
    l("#elText").fill(text)
    audit("editor")
    reload()
    assert l("#elText").input_value() == text
    assert l("#elPlan").input_value().startswith("Pensamento")
    assert state()["writingLab"]["active"]["minutes"] == 15
    submit()
    assert "Pensamento provisório" not in l(".essayLab").inner_text()
    assert "11 livros" in l(".essayLab").inner_text()
    first_result = p.url
    for i, value in enumerate([35, 40, 4]):
        l(f'[data-quote="0-{i}"]').fill("11 livros")
        l(f'[data-mark="0-{i}"]').select_option(str(value))
    assert "79 de 100" in l("#elTotal").inner_text()
    l('[data-mark="0-2"]').select_option("5")
    assert "80 de 100" in l("#elTotal").inner_text()
    assert "Domínio pendente" in l("#elTotal").inner_text()
    assert not state()["essays"] and not state()["history"]
    l("#elNotes").fill("Avaliar uma solução alternativa")
    audit("espelho e evidências")
    click("rewrite")
    assert l("#elText").input_value() == text
    assert l("#elPlan").input_value() == ""
    l("#elText").fill("11 + 4 = 15. Somando 4 aos 11 livros restantes, recupero os 15 livros.")
    submit()
    assert p.url != first_result
    assert "Comparar com a entrega anterior" in l(".essayLab").inner_text()
    route("escrita/receita")
    audit("receita")
    l('a[href="#escrita/RFB.auditor.A"]').click()
    click("start")
    l("#elText").wait_for()
    assert not l(".elRubric, #essayReview, #elPane0 details").count()
    p.set_viewport_size({"width": 390, "height": 850})
    click("panel-2")
    assert p.evaluate("document.activeElement.id === 'elText'")
    l("#elText").fill("Primeira resposta técnica")
    click("item-1")
    click("panel-2")
    assert l("#elText").input_value() == ""
    injected = '</textarea><img src=x onerror="window.intruso=true">'
    l("#elText").fill(injected)
    reload()
    assert l("#elText").input_value() == injected and not p.evaluate("!!window.intruso")
    audit("resposta no celular")
    submit()
    assert l("[data-response]").count() == 2
    assert not p.evaluate("!!window.intruso")
    assert not l(".essayLab img").count()
    assert state()["writingLab"]["history"][-1]["key"] == "RFB.auditor.A"
    assert not state()["essays"] and not state()["history"]
    audit("espelho de duas questões")
    old_url = p.url
    click("rewrite")
    l(".elScreen").wait_for()
    route(old_url.split("#")[1])
    assert not l("#essayReview").count()
    assert "Caderno em andamento" in l("h1").inner_text()
    click("discard")
    click("confirm")
    l("[data-essay-filter=band]").wait_for()
    p.set_viewport_size({"width": 1280, "height": 850})
    route("escrita/RFB.analista.B")
    click("start")
    l("#elText").fill("Análise técnica de um recurso, com um argumento provisório.")
    assert state()["writingLab"]["active"]["key"] == "RFB.analista.B"
    previous = state()["writingLab"]
    l('[data-do="settings"]:visible').first.click()
    with p.expect_download() as file:
        l('[data-do="backup"]:visible').first.click()
    l("#backupFile").set_input_files(file.value.path())
    l('[data-do="applyBackup"]').click()
    route("escrita/RFB.analista.B")
    reload()
    assert state()["writingLab"] == previous
    submit()
    assert l("[data-response]").count() == 1
    assert len(state()["writingLab"]["history"]) == 4
    l('[data-do="settings"]:visible').first.click()
    l('#settings [name="zoom"]').select_option("2")
    l('#settings [name="contrast"]').check()
    l('#settings .btn').click()
    audit("espelho a 200% com alto contraste")
    assert not errors, errors
    print("OK · escrita, leitura, retomada, critérios 79/80, sigilo, reescrita, 2 × 30 e 1 × 30, cópia, entradas hostis,", len(states), "estados axe e seis larguras", URL)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    try:
        check(browser.new_page(viewport={"width": 1280, "height": 880}))
    finally:
        browser.close()
