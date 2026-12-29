from pathlib import Path
from playwright.sync_api import sync_playwright
import os

# O script usa apenas a cópia local do axe-core indicada por quem executa o teste.
axe_path = Path(os.environ['AXE_PATH']).resolve(strict=True)
errors = []
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 p=b.new_page(viewport={'width':1280,'height':920})
 p.set_default_timeout(5000)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(Path('Aprova_Concursos.html').absolute().as_uri())
 p.add_script_tag(path=axe_path)
 l=p.locator
 def click(act):l('[data-do="'+act+'"]:visible').first.click()
 def go(hash):
  p.evaluate('h=>location.hash=h',hash)
  p.wait_for_timeout(75)
 seen=set()
 def audit(title):
  v=p.evaluate('''async ()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(y=>[y.target,y.failureSummary])])''')
  print(title,'total',len(v),[a[0] for a in v],flush=True)
  for issue,results in v:
   for target,msg in results:
    k=issue+msg
    if k not in seen:
     print(' ',issue,target,msg[:310],flush=True);seen.add(k)
 for page in ['inicio','materias','aula/D46.M01','aula/D34.M01','aula/D02.M01','topico/D08.M01.T01','topico/D05.M01.T01','simulados','aula/D55.M01','materia/D08','aula/D08.M01','redacao','aula/D05.M01','texto/D05.M01','praticar','fontes','evolucao','erros']:
  go(page)
  if page.startswith(('aula/D','topico/D','simulados')):
   p.evaluate("document.querySelectorAll('details').forEach(x=>x.open=true)")
  audit(page)
 go('aula/D46.M01')
 click('configure:D46.M01')
 l('#trainForm [name=level]').select_option('7')
 l('#trainForm button').click()
 l('.option').first.wait_for()
 audit('aplicação · L7')
 l('.option').first.click()
 click('check')
 audit('aplicação · correção')
 click('settings')
 audit('settings')
 click('close')
 go('aula/D08.M01')
 click('exam:D08.M01')
 audit('aboutExam')
 click('startExam:D08.M01')
 audit('exam')
 l('.option').first.click()
 click('mark')
 audit('selected')
 click('confirmSubmit')
 l('[data-do^="finish:"]').click()
 l('.resultbig').wait_for()
 audit('result')
 go('erros')
 l('summary').first.click()
 audit('openError')
 go('evolucao')
 audit('metrics')
 click('theme')
 audit('dark')
 go('inicio')
 audit('darkHome')
 go('simulados')
 audit('simulados · escuro')
 l('#beginMock').click()
 l('.mockMap').wait_for()
 audit('simulado · julgamento')
 l('.option').first.click()
 click('mockConfirm')
 audit('simulado · confirmação')
 click('mockSend')
 l('.mockReview').first.wait_for()
 audit('simulado · devolutiva')
 go('erros')
 audit('simulado · erros')
 go('simulados')
 l('[name=organizer]').select_option('B02')
 l('#beginMock').click()
 l('.mockMap').wait_for()
 audit('simulado · alternativas')
 b.close()
 assert not errors, errors
 assert not seen, 'O axe-core identificou problemas de acessibilidade.'
