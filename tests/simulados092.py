"""Sessões locais sintéticas. Uso e variáveis de ambiente conforme o README."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
import sys

url = ("http://127.0.0.1:" + os.environ.get("PORT", "4173") + "/"
       if "servidor" in sys.argv else Path("Aprova_Concursos.html").resolve(strict=True).as_uri())
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    errors, audits = [], []

    def start():
        page = browser.new_page(viewport={"width": 320, "height": 840}, reduced_motion="reduce")
        page.set_default_timeout(7000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url + "#simulados")
        page.locator("#mockForm").wait_for()
        return page

    def state():
        return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")

    def last():
        return state()["mocks"][-1]

    def click(action):
        l('[data-do="' + action + '"]:visible').first.click()

    def audit(label):
        assert not errors and not l("#storage").is_visible(), (label, errors)
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), label
        if not p.evaluate("typeof axe === 'object'"):
            p.add_script_tag(path=os.environ["AXE_PATH"])
        failures = p.evaluate("""async () => (await axe.run(document, {runOnly:{type:'tag',
          values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}))
          .violations.map(x=>[x.id,x.nodes.map(n=>n.target)])""")
        assert not failures, (label, failures)
        audits.append(label)

    def send():
        click("mockConfirm")
        click("mockSend")
        l(".mockReview").first.wait_for()
        assert not state()["history"]

    p = start()
    l = p.locator
    l('[data-do="mockSprint"]').evaluate("el=>{el.click();el.click()}")
    l(".question").wait_for()
    assert len(state()["mocks"]) == 1 and len(last()["ids"]) == 5
    assert last()["flow"]["mode"] == "sprint" and not last()["flow"]["immediate"]
    assert not l(".mockInstant,.mockReview,.mockReasons,[data-do=mockCheck]").count()
    l(".option input").first.focus()
    p.keyboard.press("Space")
    p.keyboard.press("ArrowDown")
    assert last()["flow"]["changes"][0] == 1
    click("mockClear")
    assert last()["answers"][0] is None and last()["flow"]["changes"][0] == 2
    l(".option").first.click()
    click("mockFlag")
    click("mockBlank")
    assert last()["pos"] == 1
    assert "4 em branco" in l("#mockCount").inner_text()
    assert l(".mockSaveState").is_visible()
    audit("Mapa e navegação")
    click("mockConfirm")
    audit("Conferência de envio")
    l("dialog button").filter(has_text="primeira marcada").click()
    assert last()["pos"] == 0 and not l("dialog").is_visible()
    click("mockConfirm")
    l("dialog button").filter(has_text="primeira em branco").click()
    assert last()["pos"] == 1
    click("mockMarked")
    assert last()["pos"] == 0
    send()
    assert "de 1 (" in l(".mockResult").inner_text()
    l("#mockFilter").select_option("changed")
    item = last()["ids"][0]
    assert l(".mockReview > small").inner_text().startswith(item)
    p.reload()
    assert l("#mockFilter").input_value() == "changed"
    assert l(".mockReview > small").inner_text().startswith(item)
    p.evaluate("location.hash='simulados'")
    click("mockMode:sprint")
    assert l("[name=size] option").all_text_contents() == ["5", "10", "15"]
    l("[name=size]").select_option("15")
    l("#mockOptions > summary").click()
    l("[name=minutes]").select_option("10")
    l("#beginMock").click()
    l("#mockClock").wait_for()
    click("mockGo:12")
    l(".option").last.click()
    click("mockDoubt")
    p.wait_for_timeout(1100)
    p.reload()
    l("#mockClock").wait_for()
    clock = last()["clock"]
    assert 0 < clock["active"] <= clock["elapsed"]
    assert last()["pos"] == 12 and last()["flow"]["uncertain"][12]
    send()
    l("#mockBlock").select_option("2")
    assert l("#mockJumpReview option").count() == 5
    l("#mockJumpReview").select_option("12")
    p.reload()
    assert l("#mockBlock").input_value() == "2"
    assert l("#mockJumpReview").input_value() == "12"
    assert l(".mockReview > small").inner_text().startswith(last()["ids"][12])
    audit("Segundo bloco")
    p.close()

    p = start()
    l = p.locator
    click("mockMode:guided")
    l("[name=organizer]").select_option("B02")
    l("[name=subject]").select_option("D10")
    l("[name=module]").select_option("D10.M01")
    l("[name=topic]").select_option("D10.M01.T01")
    l("[name=target]").select_option("3")
    l("[name=exact]").check()
    assert l("#beginMock").is_disabled()
    click("mockReduce")
    assert l("[name=size]").input_value() == "1"
    p.reload()
    assert l("[name=topic]").input_value() == "D10.M01.T01"
    audit("Recorte por objetivo")
    l("#beginMock").click()
    l(".question").wait_for()
    assert last()["ids"] == ["D10.M01.T01.G092"]
    assert not l(".mockSample,.mockReasons").count()
    l(".option").last.click()
    click("mockCheck")
    l(".mockReasons summary").click()
    assert l(".mockReasons .mockSample").count() == 5
    assert len(set(l(".mockReasons .mockSample").all_text_contents())) == 5
    audit("Exemplo de cada hipótese")
    send()
    with p.expect_download() as info:
        click("mockExport:0")
    report = info.value.path().read_text(encoding="utf-8")
    assert report.count("Exemplo · ") == 5 and "D10.M01.T01.G092" in report
    p.evaluate("location.hash='simulados'")
    l("#mockForm").wait_for()
    assert l("#beginMock").is_disabled()
    l("[name=repeat]").check()
    assert l("#beginMock").is_enabled() and not errors
    print("Simulados 0.9.2 · 5 e 15 itens, teclado, retomada, filtros, recorte, exemplos, relatório ·",
          len(audits), "estados axe a 320 px", url)
    browser.close()
