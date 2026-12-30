"""Compare o catálogo local. Uso após build: python tests/performance093.py anterior.html"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib
import json
import math
import os
import statistics
import sys

COUNT = 5
VIEW = {"width": 1280, "height": 850}

# A janela de observação da abertura se encerra antes da primeira ação.
OBSERVE = """
(() => {
    const supported = PerformanceObserver.supportedEntryTypes
    const stats = window.catalogOpen = {
        lcp_ms: null, cls: supported.includes("layout-shift") ? 0 : null
    }
    const observers = []
    const observe = (type, handle) => {
        if (!supported.includes(type)) return
        const obs = new PerformanceObserver(list => list.getEntries().forEach(handle))
        obs.observe({type, buffered: true})
        observers.push([obs, handle])
    }
    let start, end, score = 0
    observe("layout-shift", entry => {
        if (entry.hadRecentInput) return
        const t = entry.startTime
        if (start == null || t - end >= 1000 || t - start >= 5000) {
            start = t
            score = 0
        }
        end = t
        score += entry.value
        stats.cls = Math.max(stats.cls, score)
    })
    observe("largest-contentful-paint", entry => {stats.lcp_ms = entry.startTime})
    window.finishOpen = () => {
        for (const [obs, handle] of observers) {
            obs.takeRecords().forEach(handle)
            obs.disconnect()
        }
    }
})()
"""

MEASURE = """
async () => {
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
    const paint = async () => {await frame(); await frame()}
    const covers = () => [...document.querySelectorAll("img[data-cover093]")]
    const ready = () => covers().filter(im => im.complete && im.naturalWidth > 0)
    const visible = () => covers().filter(im => {
        const b=im.getBoundingClientRect()
        return b.top < innerHeight && b.bottom > 0 && b.width && b.height
    })
    const stats = window.catalogOpen
    const heap = () => performance.memory?.usedJSHeapSize ?? null
    await document.fonts.ready
    await paint()
    const imgs = covers()
    const waitDecoded = async list => {
        if (!list.length) return
        const deadline = performance.now() + 8000
        while (list.some(im => !im.hasAttribute('src'))) {
            if (performance.now() > deadline) throw Error('Miniatura visível não recebeu imagem.')
            await frame()
        }
        await Promise.all(list.map(im => im.decode()))
    }
    const initial = visible(), t = performance.now()
    await waitDecoded(initial)
    stats.visible_decode_wait_ms = initial.length ? performance.now() - t : null
    await paint()
    stats.open_to_ready_ms = performance.now()
    stats.dom_ready_ms = performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd
    stats.heap_open_bytes = heap()
    stats.cards = document.querySelectorAll('a[href^="#materia/D"]').length
    stats.covers = imgs.length
    stats.visible_covers = initial.length
    stats.with_src_open = imgs.filter(im => im.hasAttribute("src")).length
    const loaded = ready()
    await waitDecoded(loaded)
    stats.decoded_open = loaded.length
    stats.dom_nodes_open = document.getElementsByTagName('*').length
    finishOpen()

    const measure = async action => {
        const tick = performance.now()
        action()
        await paint()
        return performance.now() - tick
    }
    stats.theme_ms = await measure(() => document.querySelector('header [data-do=theme]').click())
    if (!document.documentElement.classList.contains('dark')) throw Error('Tema não aplicado.')
    document.querySelector('header [data-do=theme]').click()
    await paint()

    const last = document.documentElement.scrollHeight - innerHeight
    stats.scroll_distance_px = last
    stats.scroll_ms = await measure(() => scrollTo({top:last, behavior:'instant'}))
    const bottom = visible(), tb = performance.now()
    await waitDecoded(bottom)
    stats.bottom_decode_wait_ms = bottom.length ? performance.now() - tb : null
    stats.with_src_bottom = imgs.filter(im => im.hasAttribute('src')).length
    const afterScroll = ready()
    await waitDecoded(afterScroll)
    stats.decoded_bottom = afterScroll.length
    stats.heap_bottom_bytes = heap()
    scrollTo({top:0,behavior:'instant'})
    await paint()

    document.querySelector('header [data-do=settings]').click()
    const form = document.querySelector('#settings')
    form.elements.zoom.value = '2'
    await paint()
    stats.text_200_ms = await measure(() => form.requestSubmit())
    if (document.documentElement.style.getPropertyValue('--zoom') !== '2') throw Error('Zoom não aplicado.')
    if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('Rolagem lateral com fonte ampliada.')
    return stats
}
"""

def sample(browser, path):
    context = browser.new_context(viewport=VIEW, offline=True, reduced_motion='reduce')
    try:
        context.add_init_script(OBSERVE)
        page = context.new_page()
        failures = []
        page.on('pageerror', lambda error: failures.append(error))
        page.goto(path.as_uri() + '#materias')
        page.locator('#query').wait_for()
        row = page.evaluate(MEASURE)
        assert not failures, failures
        assert row['cards'] == 60, row
        if row['covers']:
            assert row['covers'] == 70 and row['visible_covers'] > 0, row
            assert row['visible_covers'] <= row['decoded_open'] <= row['with_src_open'] < row['covers'], row
            assert row['with_src_bottom'] > row['with_src_open'], row
        return row
    finally:
        context.close()

def summarize(path, rows):
    def percentiles(items):
        if not items:
            return None
        return [round(statistics.median(items), 4), round(sorted(items)[math.ceil(.95 * len(items))-1], 4)]
    data = path.read_bytes()
    return {
        'bytes': len(data),
        'sha256': hashlib.sha256(data).hexdigest(),
        'metrics': {k: percentiles([r[k] for r in rows if r[k] is not None]) for k in rows[0]},
        'available': {k: sum(r[k] is not None for r in rows) for k in ['cls', 'lcp_ms', 'heap_open_bytes']}
    }

if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Informe o caminho do HTML de referência.')
    paths = {'baseline': Path(sys.argv[1]).resolve(strict=True),
             'current': Path('Aprova_Concursos.html').resolve(strict=True)}
    initial_hash = {k: hashlib.sha256(path.read_bytes()).hexdigest() for k, path in paths.items()}
    rows = {k: [] for k in paths}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
        for sample_index in range(COUNT + 1):
            for key in (list(paths) if sample_index % 2 == 0 else list(reversed(paths))):
                result = sample(browser, paths[key])
                if sample_index:
                    rows[key].append(result)
        assert all(r['covers'] == 70 for r in rows['current'])
        report = {
            'browser': 'Chromium ' + browser.version, 'fixture': 'file:// · #materias · offline',
            'viewport': VIEW, 'warmup_each': 1, 'samples_each': COUNT, 'columns': ['p50', 'p95'],
            'notes': [
                'Ordem alternada e perfil novo. Com cinco amostras, p95 é o maior tempo observado.',
                'Abertura até fontes e capas visíveis prontas. LCP e CLS apenas antes de alternar tema, sem telemetria de campo.',
                'Tema, salto ao fim e tamanho de texto 200% até dois quadros. Deslocamento varia conforme o conteúdo.',
                'A espera por decode mede o tempo residual das capas visíveis, que podem já estar prontas. Miniaturas incluem eixos e matérias.',
                'Heap aproximado reportado pelo navegador. Valores indisponíveis aparecem como null. Medição local, sem rede.'
            ],
            **{key: summarize(path, rows[key]) for key, path in paths.items()}
        }
        browser.close()
        for key in paths:
            assert initial_hash[key] == report[key]['sha256'], 'HTML alterado durante a medição. Repita após o build.'
    print(json.dumps(report, ensure_ascii=False, indent=2))
