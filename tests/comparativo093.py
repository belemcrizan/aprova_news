"""python3 tests/comparativo093.py caminho/para/aprova092.html docs/visual093"""
import argparse
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


def capture(browser, source, version, destination):
    # Cada edição recebe seu próprio perfil sintético, sem cookies ou arquivos do usuário.
    p = browser.new_page(
        viewport={"width": 1440, "height": 1000},
        device_scale_factor=1,
        reduced_motion="reduce",
    )
    p.set_default_timeout(12000)
    p.context.set_offline(True)
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    l = p.locator
    p.goto(source.resolve(strict=True).as_uri())
    l("#team091").wait_for()

    def go(route, ready):
        p.evaluate("""route => new Promise(resolve => {
            if (location.hash === '#' + route) return resolve()
            addEventListener('hashchange', () => resolve(), {once: true})
            location.hash = route
        })""", route)
        l(ready).first.wait_for()

    def shot(name, component=None, anchor=None):
        if anchor:
            l(anchor).first.evaluate("el => el.scrollIntoView({block: 'start'})")
            p.evaluate("scrollBy(0, -96)")
        elif not component:
            p.evaluate("scrollTo(0, 0)")
        p.evaluate("document.fonts.ready")
        p.evaluate("() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
        # As miniaturas do catálogo são carregadas conforme entram na janela.
        p.wait_for_function("""() => [...document.images].every(img => {
            const box = img.getBoundingClientRect()
            return !box.height || box.top >= innerHeight || box.bottom <= 0 ||
                 (img.complete && img.naturalWidth > 0)
        })""")
        assert not errors, errors
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (version, name)
        target = l(component).first if component else p
        for quality in (80, 72, 64, 55, 45):
            data = target.screenshot(type="jpeg", quality=quality, animations="disabled")
            if len(data) <= 180000:
                break
        assert len(data) <= 180000, (version, name, len(data))
        (destination / f"{name}-{version}.jpg").write_bytes(data)
        print(name, version, len(data), flush=True)

    def preferences(tables, contrast=False, zoom="1"):
        l('.readButton:visible').first.click()
        if tables:
            shot("preferencias", ".visualPrefs093")
        l('#settings [name=tables093]').set_checked(tables)
        l('#settings [name=contrast]').set_checked(contrast)
        l('#settings [name=zoom]').select_option(zoom)
        l('#settings .btn').click()
        l('#settings').wait_for(state='hidden')
        l('#flash.visible').wait_for(state='hidden')

    def court(action):
        l(f'[data-court="{action}"]:visible').first.click()

    shot("inicio")
    if version == "093":
        assert l(".sidebar nav a").count() == 14
        shot("menu", ".sidebar nav")

    go("fontes", "#main h1")
    shot("fontes")
    go("materias", "#query")
    shot("catalogo", anchor=".catalogGroup")
    p.set_viewport_size({"width": 390, "height": 844})
    shot("catalogo-movel", anchor=".catalogGroup")
    p.set_viewport_size({"width": 1440, "height": 1000})

    go("materia/D08", ".trail")
    shot("matematica")
    go("guia/D08.M07.T01", "#percent092")
    assert "9.600,00" in l("#percent092").inner_text()
    shot("porcentagem", "#percent092")
    go("simulados", "#mockForm")
    shot("simulados")
    go("reverso/D08.M07", "#rvContent")
    shot("reverso")
    go("tribunais/TJSP25", ".courtIntro")
    shot("tribunal")
    go("tribunais/TJSP25/treino", "#courtTest")
    court("skip")
    court("next")
    l(".option").filter(has_text="Sentença").click()
    assert not l(".courtAnswer").count()
    court("check")
    l(".courtAnswer").wait_for()
    assert "Acórdão" in l(".courtAnswer").inner_text()
    shot("correcao", ".courtAnswer")

    if version == "093":
        l(".courtAnswer [data-study093] summary").first.click()
        l(".courtAnswer .figure093").first.wait_for()
        shot("apoio", ".courtAnswer .figure093")
        for topic, name in [
            ("D42.M05.T01", "direito"),
            ("D01.M14.T02", "portugues"),
            ("D18.M02.T01", "fisica"),
            ("D10.M02.T04", "logica"),
            ("D14.M03.T01", "estatistica"),
            ("D46.M02.T01", "administracao"),
        ]:
            selector = f'[data-topic093="{topic}"]'
            go("quadro/" + topic, selector)
            shot(name, "#main")
        go("laboratorios/D08.M04.T01", ".lx-lab")
        shot("fracoes", "#main")
        go("quadro/D42.M05.T01", ".scene093")
        preferences(True)
        l(".table093").wait_for()
        shot("texto", anchor=".scene093")
        go("quadro/D01.M14.T02", '[data-topic093="D01.M14.T02"]')
        preferences(False, contrast=True, zoom="2")
        l(".frames093").wait_for()
        shot("contraste", ".frames093")
    assert not errors, errors
    p.close()


def main():
    parser = argparse.ArgumentParser(description="Compara páginas reais da 0.9.2 e da 0.9.3.")
    parser.add_argument("previous", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    args.destination.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        capture(browser, args.previous, "092", args.destination)
        capture(browser, Path("Aprova_Concursos.html"), "093", args.destination)
        browser.close()


if __name__ == "__main__":
    main()
