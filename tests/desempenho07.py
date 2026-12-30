"""Métricas locais de uso. Execute em processo ocioso com o servidor local ativo."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import math, os, statistics, json

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
    for name,url in [('arquivo',Path('Aprova_Concursos.html').resolve().as_uri()),('servidor','http://127.0.0.1:4173/')]:
        rows=[]
        for index in range(11):
            p=browser.new_page(viewport={'width':1280,'height':850},reduced_motion='reduce')
            p.goto(url+'#aula/D08.M01')
            p.locator('#part').wait_for()
            timings=p.evaluate("""() => {
              const nav=performance.getEntriesByType('navigation')[0]
              const t=performance.now()
              document.querySelector('[data-do="part:2"]').click()
              document.body.offsetWidth
              return {abertura:nav.domContentLoadedEventEnd, parte:performance.now()-t, heap:performance.memory.usedJSHeapSize}
            }""")
            p.evaluate("location.hash='materias'")
            p.locator('#query').wait_for()
            timings['busca']=p.evaluate("""()=>{
              const el=document.querySelector('#query'),t=performance.now()
              el.value='crase'
              el.dispatchEvent(new Event('input',{bubbles:true}))
              document.body.offsetWidth
              return performance.now()-t
            }""")
            p.evaluate("location.hash='aula/D46.M01'")
            p.locator('[data-do="exam:D46.M01"]:visible').first.click()
            p.locator('[data-do="startExam:D46.M01"]').click()
            p.locator('.question').wait_for()
            timings['item']=p.evaluate("""async ()=>{
              const t=performance.now()
              document.querySelector('[data-do="next"]').click()
              await new Promise(requestAnimationFrame)
              document.body.offsetWidth
              return performance.now()-t
            }""")
            p.locator('[data-do="confirmSubmit"]:visible').first.click()
            timings['entrega']=p.evaluate("""async ()=>{
              const t=performance.now()
              document.querySelector('[data-do^="finish:"]').click()
              while(!document.querySelector('.resultbig'))await new Promise(requestAnimationFrame)
              document.body.offsetWidth
              return performance.now()-t
            }""")
            p.reload()
            p.locator('.resultbig').wait_for()
            timings['restaurar']=p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd")
            p.evaluate("location.hash='escrita/RFB.analista.A'")
            p.locator('button[data-essay="start"]').click()
            p.locator('#elText').wait_for()
            timings['escrita']=p.evaluate("""()=>{
              const el=document.querySelector('#elText'),t=performance.now()
              el.value='Uma resposta sintética para medir a gravação local. '.repeat(300).slice(0,12000)
              el.dispatchEvent(new Event('input',{bubbles:true}))
              document.body.offsetWidth
              return performance.now()-t
            }""")
            p.reload()
            p.locator('#elText').wait_for()
            assert len(p.locator('#elText').input_value())==12000
            if index: rows.append(timings)
            p.close()
        print(name,json.dumps({k:[round(statistics.median(r[k] for r in rows),2),round(sorted(r[k] for r in rows)[math.ceil(.95*len(rows))-1],2)] for k in timings}))
    browser.close()
