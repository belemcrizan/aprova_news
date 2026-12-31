"""Gera comparações com dados sintéticos. Recebe HTML 0.9.3 e pasta de saída."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys

dest=Path(sys.argv[2])
dest.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for version,file in [('093',Path(sys.argv[1])),('094',Path('Aprova_Concursos.html'))]:
        errors=[]
        page=browser.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce')
        page.context.set_offline(True)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(10000)
        l=page.locator
        page.goto(file.resolve().as_uri())
        def go(route,selector):
            page.evaluate("""path=>new Promise(resolve=>{
              if(location.hash==='#'+path)return resolve()
              addEventListener('hashchange',()=>resolve(),{once:true})
              location.hash=path
            })""",route)
            l(selector).first.wait_for()
        def shot(name,anchor=None):
            if anchor:
                l(anchor).first.evaluate("x=>x.scrollIntoView({block:'start'})")
                page.evaluate("scrollBy(0,-56)")
            page.evaluate('document.fonts.ready')
            page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
            page.wait_for_function("""() => [...document.images].every(img => {
                const b=img.getBoundingClientRect()
                return !b.height || b.top>=innerHeight || b.bottom<=0 || (img.complete&&img.naturalWidth)
            })""")
            assert not errors,errors
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),name
            for quality in [81,74,65,56]:
                data=page.screenshot(type="jpeg",quality=quality,animations="disabled")
                if len(data)<190000:
                    break
            assert len(data)<190000
            (dest/f'{name}-{version}.jpg').write_bytes(data)
            print(name,version,len(data),flush=True)
        go('materia/D08','.trail')
        shot('curso')
        go('aula/D08.M07','#goal092')
        shot('aula')
        go('reverso','#rvQuery')
        l('#rvQuery').fill('D08.M06.T03')
        l('[data-r09=queue]').first.click()
        l('[name=rvOption]').first.press('Space')
        l('[data-r09=confirm]').first.click()
        shot('reverso','.rvWhy')
        if version=='094':
            go('biblioteca','#hits094')
            l('[name=term]').fill('porcentagem')
            shot('busca')
            go('apostila/D08.M07.T01','#book094')
            shot('apostila')
            shot('grafico','.bars094')
            shot('tabela','.content094 .chart094')
            l('.quiz094 input').first.check()
            l('.quiz094 button').first.click()
            shot('correcao','.return094')
            go('apostila/D01.M14.T02.L02','.paper094')
            shot('portugues')
            go('apostila/D42.M05.T01.L01','.paper094')
            shot('direito')
            l('[data-pick094=step]').click()
            shot('guiado','.leaf094:visible')
            l('[data-pick094=review]').click()
            shot('revisao','.recap094:visible')
            l('[data-pick094=full]').click()
            page.set_viewport_size({'width':390,'height':844})
            go('apostila/D14.M03.T01','.bars094')
            shot('celular','.bars094')
            l('.readButton:visible').first.click()
            l('[name=dark]').check()
            l('[name=contrast]').check()
            l('[name=zoom]').select_option('2')
            l('[name=tables093]').check()
            l('#settings .btn').click()
            l('#flash.visible').wait_for(state='hidden')
            shot('contraste','.chart094')
            page.set_viewport_size({'width':1440,'height':1000})
            l('.readButton:visible').first.click()
            l('[name=zoom]').select_option('1')
            l('[name=contrast]').uncheck()
            l('[name=dark]').uncheck()
            l('#settings .btn').click()
            l('#flash.visible').wait_for(state='hidden')
        go('simulados','#mockForm')
        l('[data-do=mockSprint]').first.click()
        l('#mockCount').wait_for()
        shot('simulado')
        page.close()
    browser.close()
