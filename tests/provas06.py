"""Percursos sintéticos da edição 0.6. Execute na raiz, com o HTML compilado ou com 'servidor'."""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:4173/" if "servidor" in sys.argv else Path("Aprova_Concursos.html").resolve(strict=True).as_uri()
# Referências independentes da lista montada na tela. Se um concurso sumir da
# seleção ou herdar a organizadora do anterior, o percurso deve falhar.
CONCURSOS = {
    "FLORES24": ("B21", "Fundamental completo", 4),
    "IBGE25": ("B02", "Médio", 5),
    "CAMARA23": ("B02", "Superior", 5),
    "PRF18": ("B01", "Superior", 2),
    "TJDFT22": ("B02", "Médio", 5),
    "RFB22": ("B02", "Superior", 5),
    "SEFMG22": ("B02", "Superior", 5),
    "PEROLANDIA24": ("B21", "Fundamental incompleto", 4),
    "UFPR23": ("B23", "Médio", 5),
    "UFERSA24": ("B24", "Técnico", 4),
}


def run(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(7500)
    find = page.locator

    def state():
        return page.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")

    def healthy():
        assert not errors and not find("#storage").is_visible(), (page.url, errors)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url

    def click(action):
        find(f'[data-do="{action}"]:visible').first.click()

    def route(path):
        # Aguarde o evento de navegação, inclusive ao passar de uma aula a outra.
        page.evaluate("""path => new Promise(resolve => {
            if (location.hash === '#' + path) return resolve()
            window.addEventListener('hashchange', () => resolve(), {once:true})
            location.hash = path
        })""", path)
        healthy()

    def resume(selector):
        page.reload()
        find(selector).first.wait_for()
        healthy()

    def backup_roundtrip():
        saved = state()
        click("settings")
        with page.expect_download() as download:
            click("backup")
        # Restaurar numa origem sem progresso impede um falso positivo se a
        # importação não substituir os dados. O contexto é isolado do estudante.
        page.evaluate("localStorage.removeItem('aprova.news.estudos.v1')")
        page.goto(URL)
        page.reload()
        assert not (state() or {}).get("history")
        click("settings")
        find("#backupFile").set_input_files(download.value.path())
        click("applyBackup")
        resume("h1")
        restored = state()
        for key in ("mocks", "history", "sessions", "studyMode"):
            assert restored.get(key) == saved.get(key), key

    def mock(index, doc, board, school, choices):
        route("simulados/" + doc)
        assert find('[name="kind"]').input_value() == "document"
        assert find('[name="document"]').input_value() == doc
        assert set(find('[name="document"] option').evaluate_all("a => a.map(o => o.value)")) == set(CONCURSOS)
        title = find('[name="document"] option:checked').text_content()
        organizer = find('[name="organizer"]')
        assert organizer.is_disabled() and organizer.input_value() == board
        find('[name="size"]').select_option("20")
        assert find("#beginMock").is_enabled(), (doc, find("#boardInfo").inner_text())
        find("#beginMock").click()
        find(".mockMap").wait_for()
        assert title in find("h1").inner_text()
        assert find(".mockMap button").count() == 20
        assert find('[name="mockAnswer"]').count() == choices
        test = state()["mocks"][-1]
        assert test["selection"]["document"] == doc and test["selection"]["kind"] == "document"
        assert (test["board"], test["school"]) == (board, school)
        ids = test["ids"]
        assert len(ids) == len(set(ids)) == 20
        assert len({item.split(".DOC.")[0] for item in ids}) == 20
        assert {item.split(".DOC.")[1] for item in ids} == {f"{doc}.{n:02d}" for n in range(1, 21)}
        # Os dois primeiros controles reais verificam foco e teclado. As demais
        # escolhas percorrem os mesmos eventos DOM sem esperar animações.
        answers = [row[2] for row in test["layout"]]
        find('[name="mockAnswer"]').nth(answers[0]).focus()
        page.keyboard.press("Space")
        click("mockFlag")
        click("mockGo:1")
        current = state()["mocks"][-1]
        assert current["marks"][0] and current["pos"] == 1 and current["answers"][0] == answers[0]
        visible = find("#depthListen").inner_text()
        resume(".mockMap")
        assert state()["mocks"][-1] == current
        assert find("#depthListen").inner_text() == visible
        assert "revisar" in find(".mockMap button").first.get_attribute("aria-label")
        assert find(".mockMap button").nth(1).get_attribute("aria-current") == "step"
        assert not find(".mockReview").count()
        for pos, answer in enumerate(answers[1:], 1):
            find('[name="mockAnswer"]').nth(answer).evaluate("el => el.click()")
            if pos < 19:
                find(f'.question [data-do="mockGo:{pos+1}"]').evaluate("el => el.click()")
        assert "20 de 20" in find("#mockCount").inner_text()
        click("mockConfirm")
        click("mockSend")
        find(".mockReview").first.wait_for()
        assert page.url.endswith("#balanco/" + str(index))
        assert "20 de 20 acertos" in find("main").inner_text()
        assert title in find("h1").inner_text()
        assert find(".mockReview[open]").count()==1
        click("mockAll")
        assert [label.split(" · ")[0] for label in find(".mockReview > small").all_text_contents()] == ids
        assert find(".mockReview .worked").count() == 20
        assert not state()["history"] and state()["mocks"][-1]["finished"]
        healthy()

    def exam(code, hits):
        route("aula/D46.M01")
        click("exam:D46.M01")
        assert code in find("dialog").inner_text()
        click("startExam:D46.M01")
        find(".question").wait_for()
        test = state()["sessions"]["exam"]
        assert test["formCode"] == code and test["module"] == "D46.M01"
        items = test["items"]
        assert len(items) == len({q["family"] for q in items}) == 30
        assert all(q["itemId"].startswith("D46.M01." + code + ".") and q["bank"] == "exam" for q in items)
        assert {q["level"] for q in items} == set(range(1, 6))
        for pos, q in enumerate(items):
            choice = q["answer"] if pos < hits else (q["answer"] + 1) % len(q["options"])
            find(".question .option").nth(choice).evaluate("el => el.click()")
            if pos == 1:
                click("mark")
                active = state()["sessions"]["exam"]
                route("aula/D46.M01")
                assert "Prova em andamento" in find("h1").inner_text() and not find(".unit").count()
                route("prova")
                resume(".question")
                assert state()["sessions"]["exam"] == active
                assert find('[name="choice"]:checked').input_value() == str(choice)
                assert find(".map .current.marked").count() == 1
            if pos < 29:
                find('[data-do="next"]').evaluate("el => el.click()")
        click("confirmSubmit")
        find('[data-do^="finish:"]').click()
        find(".resultbig").wait_for()
        resume(".resultbig")
        assert f"{hits} de 30" in find(".resultbig").inner_text()
        assert "exam" not in state()["sessions"] and state()["history"][-1]["formCode"] == code
        passed = hits >= 24
        assert ("Módulo aprovado" in find("h1").inner_text()) == passed
        assert find('main a[href="#aula/D46.M02"]').count()>0
        assert ("Nota de domínio adquirida" in find("main").inner_text()) == passed
        if passed:
            assert "80%" in find(".resultbig").inner_text()
        else:
            assert "faltou um acerto" in find("main").inner_text()
        route("aula/D46.M02")
        assert find(".unit").count() > 0
        return {q["itemId"] for q in items}

    page.goto(URL)
    route("materias")
    find("#studyMode").select_option("free")
    for index, (doc, profile) in enumerate(CONCURSOS.items()):
        mock(index, doc, *profile)
    route("materias")
    find("#studyMode").select_option("guided")
    route("evolucao")
    assert "0 de 364" in find("#mastery").inner_text()
    first = exam("AP6-A", 23)
    second = exam("AP6-B", 24)
    assert first.isdisjoint(second)
    backup_roundtrip()
    route("evolucao")
    assert "1 de 364" in find("#mastery").inner_text()
    route("aula/D46.M02")
    assert find(".unit").first.is_visible()
    assert len(state()["mocks"]) == len(CONCURSOS)
    for i, test in enumerate(state()["mocks"]):
        route("balanco/" + str(i))
        assert find(".mockReview[open]").count()==1
        click("mockAll")
        assert [label.split(" · ")[0] for label in find(".mockReview > small").all_text_contents()] == test["ids"]
    print("OK · 10 concursos × 20 questões, retomada e cópia, AP6-A 23/30, AP6-B 24/30 e avanço guiado.", URL)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    try:
        run(browser.new_page(viewport={"width": 1300, "height": 900}))
    finally:
        browser.close()
