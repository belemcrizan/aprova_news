from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, os
# Teste opcional usando Playwright para Python e somente dados sintéticos.
# Execute na raiz do projeto. Informe "servidor" para testar a instância local em execução.
base="http://127.0.0.1:4173/" if "servidor" in sys.argv[1:] else Path('Aprova_Concursos.html').absolute().as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 c=b.new_context(viewport={"width":1340,"height":861})
 p=c.new_page()
 p.set_default_timeout(3000)
 err=[]
 p.on('pageerror', lambda e: err.append(str(e)))
 p.on('dialog', lambda d: d.dismiss())
 p.goto(base)
 loc=p.locator
 def state():return p.evaluate("JSON.parse(localStorage.getItem('aprova.news.estudos.v1'))")
 def click(key):loc('[data-do="'+key+'"]:visible').first.click()
 def go(hash):
  p.evaluate('h=>location.hash=h',hash)
  p.wait_for_timeout(65)
 def healthy():
  assert not loc('#storage').is_visible() and not err,(err,loc('h1').inner_text())
 def reload():
  p.reload()
  p.wait_for_timeout(100)
  healthy()
 def testExam(school,n,total,form):
  go('inicio')
  loc('.target').click()
  loc('[name=school]').select_option(school)
  loc('[name=format]').select_option(form)
  loc('#profile button').click()
  go('aula/D08.M01')
  click('exam:D08.M01')
  click('startExam:D08.M01')
  loc('.option').first.wait_for()
  xs=state()['sessions']['exam']['items']
  assert len(xs)==total
  assert not loc('.callout:visible').count()
  for i in range(n):
   loc('.option').nth(xs[i]['answer']).click()
   if i==0:
    click('mark')
    reload()
    assert loc('.cell.marked').count()==1 and loc('.option input:checked').count()==1
   click("next")
  click("confirmSubmit")
  loc('[data-do^="finish:"]').click()
  loc(".resultbig").wait_for()
  print(school,loc('.resultbig').inner_text().replace('\n',' '),loc("h1").inner_text(),flush=True)
  assert ('aprovado' in loc('h1').inner_text())==(n*5>=4*total)
  reload()
  go("aula/D08.M02")
  assert loc(".unit").count()>0 and not any(s["module"]=="D08.M02" for s in state()["history"])
 try:
  testExam('Fundamental completo',15,20,'4 alternativas')
  testExam('Fundamental completo',16,20,'4 alternativas')
  testExam('Médio',23,30,'Certo ou errado')
  testExam('Superior',24,30,'5 alternativas')
  go('erros')
  loc('summary').first.click()
  loc('textarea[data-note]').first.fill('Esqueci de conferir o sinal.')
  reload()
  loc('summary').first.click()
  assert 'sinal' in loc("textarea[data-note]").first.input_value()
  loc('details[open] [data-do^="retry:"]').first.click()
  loc('.option').first.wait_for()
  click('hint')
  click('dontknow')
  assert loc('.question .callout').is_visible()
  reload()
  for i in range(4):
   click('next')
   loc('.option').first.click()
   click('check')
  click('next')
  loc(".resultbig").wait_for()
  reload()
  print('OK revisão e treino',flush=True)
  go('aula/D05.M01')
  click('startwriting:D05.M01')
  loc('#writing').fill('Resposta breve.')
  reload()
  assert loc('#writing').input_value()=='Resposta breve.'
  click('evaluate:D05.M01')
  loc('.resultbig').wait_for()
  assert 'Revisão' in loc('.resultbig').inner_text()
  loc('[data-do^="rewrite:"]').click()
  loc('#writing').fill('A dúvida decorre do emprego de “ela”, pois a secretaria e a diretoria são nomes femininos no singular. Ambas podem ser o referente do pronome. Conforme a ata, cabe à diretoria a divulgação. Sugiro o seguinte texto para evitar ambiguidade. A secretaria comunicou que a diretoria deve publicar o aviso até sexta-feira.')
  click("evaluate:D05.M01")
  loc(".resultbig").wait_for()
  print('Discursiva',loc('.resultbig').inner_text(),flush=True)
  assert loc('.criterion').count()>=4
  reload()
  assert state()['essays'][-1]['passed']
  click('settings')
  with p.expect_download() as file:
   click('backup')
  f=file.value.path()
  click('clear')
  click('erase')
  p.wait_for_timeout(120)
  assert state() is None
  click('settings')
  loc('#backupFile').set_input_files(f)
  click('applyBackup')
  reload()
  assert len(state()['essays'])==2 and len(state()['history'])==5
  print("OK backup",flush=True)
  click('theme')
  for w in (390,320,768,1360):
   p.set_viewport_size({'width':w,'height':840})
   for page in ['inicio','materias','materia/D01','praticar','erros','evolucao','redacao','aula/D01.M01','fontes','texto/D05.M01','correcao/'+state()['essays'][-1]['id']]:
    go(page)
    healthy()
    assert p.evaluate('document.body.scrollWidth')<=w,(w,page)
    if page=='materias':
     loc('#ready').check()
     assert loc('#results .row').count()>=4

  go('praticar')
  assert loc('#practiceSubject option').count()==59
  loc('#practiceSubject').select_option('D46')
  loc('a[href="#aula/D46.M01"]').first.click()
  loc('#guide').wait_for()
  assert loc('.unit').count()==5 and loc('.unit:visible').count()==1
  loc('#warmup summary').click()
  loc('.warmOption').first.press('Enter')
  assert loc('.warmFeedback').inner_text()
  click('part:2')
  reload()
  assert loc('#part-2').is_visible()
  go('aula/D46.M02')
  assert loc('.unit').count()>0 and not any(s['module']=='D46.M02' for s in state()['history'])
  go('aula/D46.M01')
  click('exam:D46.M01')
  click('startExam:D46.M01')
  loc('.option').first.wait_for()
  exam=state()['sessions']['exam']
  assert exam['formCode']=='AP6-A' and len(exam['items'])==30
  assert all(q['itemId'].startswith('D46.M01.AP6-A.') for q in exam['items'])
  assert {q['section'] for q in exam['items']}==set(range(1,6))
  for i,q in enumerate(exam['items'][:24]):
   loc('.option').nth(q['answer']).click()
   click('next')
   if i==12:reload()
  click('confirmSubmit')
  loc('[data-do^="finish:"]').click()
  loc('.resultbig').wait_for()
  assert 'aprovado' in loc('h1').inner_text()
  reload()
  assert len(state()['history'][-1]['layout'])==30
  assert '80%' in loc('.resultbig').inner_text()
  loc('.breakdown summary').click()
  loc('.breakdown [data-do^="reviewPart:"]').first.click()
  loc('#part-1').wait_for()
  go('aula/D46.M02')
  assert loc('.unit:visible').count()==1
  click('settings')
  with p.expect_download() as file:click('backup')
  loc('#backupFile').set_input_files(file.value.path())
  click('applyBackup')
  reload()
  go('aula/D46.M02')
  assert loc('.unit:visible').count()==1
  p.set_viewport_size({'width':320,'height':810})
  # A aplicação exclusiva C01 continua protegida no banco clássico.
  # Entregue B antes de testar a tentativa seguinte, sem apagar o domínio.
  for code in ('AP6-B','classic'):
   go('aula/D46.M01')
   click('exam:D46.M01')
   click('startExam:D46.M01')
   loc('.option').first.wait_for()
   exam=state()['sessions']['exam']
   assert exam['formCode']==code
   if code=='classic':
    assert len(exam['items'])==30 and any(q['family']=='D46.M01.C01' for q in exam['items'])
   else:
    assert len(exam['items'])==30 and all(q['itemId'].startswith('D46.M01.AP6-B.') for q in exam['items'])
   click('confirmSubmit')
   loc('[data-do^="finish:"]').click()
   loc('.resultbig').wait_for()
   reload()
   go('aula/D46.M02')
   assert loc('.unit:visible').count()==1
  go('aula/D46.M01')
  click('configure:D46.M01')
  loc('#trainForm [name=level]').select_option("7")
  loc('#trainForm button').click()
  loc('.option').first.wait_for()
  assert p.evaluate('document.body.scrollWidth')<=320
  for i in range(5):
   loc('.option').first.click()
   click('check')
   assert loc('.callout .explanation').is_visible()
   assert p.evaluate('document.body.scrollWidth')<=320
   click('next')
  loc('.resultbig').wait_for()
  reload()
  p.set_viewport_size({'width':1360,'height':840})
  print("OK expansão · partes, livre acesso, 80%, retomada, backup compacto e L7 móvel",flush=True)

  go('aula/D02.M01')
  click('configure:D02.M01')
  loc('#trainForm [name=level]').select_option("7")
  loc('#trainForm button').click()
  loc('.option').first.wait_for()
  assert state()['sessions']['practice']['items'][0]['level']==7
  assert 'L7' in loc('.question small').first.inner_text()
  healthy()
  print("OK",base,err)
 except:
  print("Erro",err,p.url,loc("#flash").inner_text())
  raise
 finally:b.close()
