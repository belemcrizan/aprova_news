"""Abre todos os objetivos em um perfil sintético local sem gerar nota."""
import os, subprocess, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright

topics=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    'import {depthData} from "./src/depthData.js";console.log(JSON.stringify(Object.keys(depthData)))']))
url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':320,'height':844},reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(url)
    p.locator('#team091').wait_for()
    rows=p.evaluate("""async ids=>{
        const fail=[],samples=[]
        for(const id of ids){
            await new Promise(resolve=>{
                window.addEventListener('hashchange',resolve,{once:true})
                location.hash='guia/'+id
            })
            const main=document.querySelector('#school092')
            if(!main||main.dataset.topic!==id){fail.push([id,'rota']);break}
            for(const i of [0,1,2]){
                if(i)main.querySelector('.switch092 [data-layer="'+i+'"]').click()
                const part=main.querySelector('#teaching092')
                if(i===1&&part.querySelector('.case092'))samples.push(id)
                if(!part.querySelector('p')||part.textContent.includes('undefined')||
                   (i!==1&&!part.querySelector('.practice092 details p'))||
                   document.documentElement.scrollWidth>innerWidth+1)fail.push([id,i])
            }
            if(fail.length>8)break
        }
        const x=JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))
        return [fail,samples.length,Object.keys(x.school092.pages).length,x.history.length]
    }""",topics)
    assert not errors,errors[:3]
    assert rows==[[],60,594,0],rows
    p.reload()
    p.locator('#school092').wait_for()
    assert p.locator('#chapter092').inner_text()=='Revisar'
    print('594 guias × 3 caminhos em 320 px. 60 casos adicionais. Histórico sem notas. Retomada verificada.')
    b.close()
