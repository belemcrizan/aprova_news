"""Gere quatro pares de capturas sintéticas da mesma jornada.

python tests/comparativo.py /caminho/versao-anterior.html /caminho/capturas
"""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

destination = Path(sys.argv[2])
destination.mkdir(parents=True, exist_ok=True)
versions = {"antes": Path(sys.argv[1]), "depois": Path("Aprova_Concursos.html")}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    for prefix, file in versions.items():
        p = browser.new_page(viewport={"width": 1240, "height": 920}, reduced_motion="reduce")
        p.goto(file.resolve(strict=True).as_uri())
        p.locator("#studyMode").select_option("free")
        p.locator("#flash.visible").wait_for(state="detached")
        p.evaluate("document.fonts.ready")
        for area, width, route, focus in [
            ("inicio", 1240, "inicio", "main"),
            ("discursiva", 390, "redacao", "h1"),
            ("simulado", 1240, "simulados", "#mockForm"),
            ("prova", 390, "aula/D46.M01", ".question"),
        ]:
            p.set_viewport_size({"width": width, "height": 920})
            p.evaluate("route=>location.hash=route", route)
            p.wait_for_function("route=>location.hash === '#'+route", arg=route)
            p.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))")
            if area == "simulado":
                if p.locator('[data-do="mockMode:document"]').count():
                    p.locator('[data-do="mockMode:document"]').click()
                else:
                    p.locator("#mockForm [name=kind]").select_option("document")
            if area == "prova":
                p.locator('[data-do="exam:D46.M01"]:visible').first.click()
                p.locator('[data-do="startExam:D46.M01"]').click()
                p.locator(".question").wait_for()
                for _ in range(5):
                    p.locator('[data-do="next"]').click()
            p.locator(focus).first.wait_for()
            p.locator(focus).first.evaluate("el=>el.scrollIntoView({block:'start'})")
            p.evaluate("document.fonts.ready")
            p.screenshot(path=destination / f"{area}-{prefix}.jpg", quality=80, animations="disabled")
        p.close()
    browser.close()
