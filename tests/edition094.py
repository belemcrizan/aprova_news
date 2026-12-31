"""Todas as rotas de capítulo em tela estreita e proteção em caso de quota local."""
import json,os,subprocess,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url='http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri()
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {catalog} from './src/catalog.js'
import {booksA094} from './src/booksA094.js'
import {booksB094} from './src/booksB094.js'
import {booksC094} from './src/booksC094.js'
import {booksExtra094} from './src/booksExtra094.js'
const all={...booksA094,...booksB094,...booksC094,...booksExtra094}
console.log(JSON.stringify({ms:catalog.modules.map(m=>[m.id,m.topics.map(x=>x.id)]),quiz:Object.fromEntries(Object.entries(all).map(([k,x])=>[k,x.quiz.answer]))}))
"""]))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':320,'height':844},reduced_motion='reduce',has_touch=True)
    errors=[]
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(url)
    p.locator('#team091').wait_for()
    p.locator('.readButton:visible').first.tap()
    p.locator('[name=zoom]').select_option('2')
    for pref in ['contrast','letterSpace','wordSpace','lineSpace','narrowReading','readingGuide']:
        p.locator('[name='+pref+']').check()
    p.locator('#settings .btn').click()
    result=p.evaluate("""async({ms,quiz})=>{
       const failures=[],visited=new Set()
       let topics=0,sections=0,questions=0,graphs=0
       for(const [mid,ids] of ms){
         await new Promise(done=>{
           addEventListener('hashchange',done,{once:true})
           location.hash='apostila/'+mid
         })
         const root=document.querySelector('#book094')
         if(!root||!root.dataset.open094.startsWith(mid))throw Error(mid)
         const leaves=root.querySelectorAll('.leaf094')
         if(root.querySelectorAll('.tocLink094').length!==leaves.length)failures.push([mid,'índice'])
         for(const el of leaves){
           const key=el.dataset.leaf094
           if(visited.has(key)||!el.querySelector('h2').textContent.trim())failures.push([mid,key])
           visited.add(key)
           if(ids.includes(key))topics++
           if(key.includes('.P'))sections++
         }
         if(document.documentElement.scrollWidth>innerWidth+1)failures.push([mid,'largura'])
         for(const form of root.querySelectorAll('.quiz094')){
           const id=form.dataset.quiz094,r=form.querySelector('.return094')
           const inputs=form.querySelectorAll('input')
           if(inputs.length!==4||r.children.length)failures.push([id,'revelação'])
           for(const ix of [(quiz[id]+1)%4,quiz[id]]){
             inputs[ix].click()
             form.querySelector('.btn').click()
             if(r.querySelectorAll('li').length!==4||r.innerText.includes('Você acertou')!==(ix===quiz[id]))failures.push([id,'resposta'])
           }
           questions++
         }
         graphs+=root.querySelectorAll('.bars094').length
         if(document.documentElement.scrollWidth>innerWidth+1)failures.push([mid,'correção'])
       }
       return {failures,topics,sections,questions,graphs}
    }""",data)
    assert result==dict(failures=[],topics=594,sections=1811,questions=len(data['quiz']),graphs=20),(errors[:4],str(result)[:500])
    assert not errors,errors[:4]
    assert p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1')).history.length===0")
    print(f"364 capítulos · {result['topics']} tópicos · {result['sections']} partes · {result['questions']} exercícios com erro e acerto · 20 gráficos em 320 px e 200%")
    p=b.new_page()
    p.set_default_timeout(10000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script("Storage.prototype.setItem=()=>{throw new DOMException('Sem cota','QuotaExceededError')}")
    p.goto(url+'#apostila/D08.M07.T01')
    p.locator('#storage').wait_for()
    assert p.locator('.leaf094').count()>6
    p.locator('[data-book094=next]').click()
    assert p.locator('.tocLink094[aria-current=location]').get_attribute('href').endswith('.L01')
    assert not errors,errors
    print('Leitura e aviso de exportação disponíveis sem cota local.')
    b.close()
