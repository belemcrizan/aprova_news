"""Confere o texto de todas as linhas dos quadros no arquivo e no servidor."""
import os, subprocess, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright

scenes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    'import {scenes093} from "./src/scenes093.js"; console.log(JSON.stringify(scenes093))']))
url = 'http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    page = browser.new_page(viewport={'width': 320, 'height': 844}, reduced_motion='reduce', has_touch=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    for text in [False, True]:
        page.locator('[data-do=settings]:visible').first.tap()
        f = page.locator('#settings')
        f.locator('[name=zoom]').select_option('2')
        f.locator('[name=dark]').check()
        f.locator('[name=contrast]').set_checked(text)
        f.locator('[name=tables093]').set_checked(text)
        f.locator('.btn').last.tap()
        page.locator('#settings').wait_for(state='hidden')
        result = page.evaluate("""async ({scenes, text})=>{
            const fail=[]
            for(const [id,s] of Object.entries(scenes)){
                await new Promise(resolve=>{
                    window.addEventListener('hashchange',resolve,{once:true})
                    location.hash='quadro/'+id
                })
                const el=document.querySelector('.scene093')
                if(!el||el.dataset.topic093!==id)throw Error(id)
                el.querySelector('[data-fig093=zoom]').click()
                const txt=el.querySelector(text?'.table093':'.sceneFlow093')
                const desc=el.querySelector('.desc093')
                if(!txt.getClientRects().length)fail.push([id,'modo'])
                for(const val of s.rows.flat()){
                    if(!txt.textContent.includes(val)||!desc.textContent.includes(val))fail.push([id,'linha',val])
                }
                for(const d of el.querySelectorAll('details'))d.open=true
                if(document.documentElement.scrollWidth>innerWidth+1)fail.push([id,'largura'])
                if(!el.innerText.includes(s.solution))fail.push([id,'solução'])
            }
            return fail
        }""", {'scenes': scenes, 'text': text})
        assert not errors and not result, (errors, result[:8])
        print(len(scenes), 'quadros em 320 px com texto a 200% e ampliação ·',
              'tabela em contraste' if text else 'sequência no tema escuro')
    browser.close()
