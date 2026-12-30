from playwright.sync_api import sync_playwright
from pathlib import Path
import os, sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 p=b.new_page(viewport={'width':1280,'height':840},reduced_motion='reduce')
 p.set_default_timeout(4000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto('http://127.0.0.1:4173/' if 'servidor' in sys.argv else Path('Aprova_Concursos.html').resolve().as_uri())
 p.add_script_tag(path=os.environ['AXE_PATH'])
 l=p.locator
 def audit(name):
  v=p.evaluate("async ()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})).violations.map(x=>[x.id,x.nodes.map(y=>[y.target,y.failureSummary])])")
  assert not v,(name,v)
  print(name,'violations',v)
 def go(route):
  p.evaluate('h=>location.hash=h',route)
  p.wait_for_timeout(80)
  assert not errors,errors
 def click(action):
  l('[data-do="'+action+'"]:visible').first.click()
 def settings(mode,zoom='1',check=False):
  click('settings')
  l('[name=explanation]').select_option(mode)
  l('[name=zoom]').select_option(zoom)
  for field in ['narrowReading','explicitMath','contrast','spacious','plainFont','dark']:
   l('#settings [name='+field+']').set_checked(check or field=='explicitMath')
  l('#settings .btn').click()
  p.wait_for_timeout(80)
 def widths():
  for width in (320,360,390,768,1024,1440):
   p.set_viewport_size({'width':width,'height':800})
   over=p.evaluate('Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-innerWidth')
   assert over<=1,(p.url,width,over)
 l('#studyMode').select_option('free')
 settings('visual')
 for route in ['aula/D08.M02','aula/D08.M04','aula/D08.M07']:
  go(route)
  if route.endswith('07'):l('#part').select_option('5')
  l('.mathHelp:visible').first.wait_for()
  assert l('.mathHelp[open]').count()==1
  audit(route)
  widths()

 go('aula/D08.M07')
 l('#part').select_option('1')
 assert 'preço unitário' in l('#part-1 h2').inner_text()
 assert 'R$\u00a012' in l('#part-1 .worked').text_content()
 settings('visual','2',True)
 for route in ['aula/D08.M02','aula/D08.M04','aula/D08.M07']:
  go(route)
  if route.endswith('07'):l('#part').select_option('5')
  widths()
  audit(route+' zoom')
 settings('direct')
 go('aula/D08.M04')
 assert l('.workedSummary').count()>=1
 l('.workedSummary:visible summary').first.click()
 assert l('.mathWords').count()>0
 audit('direto')
 p.reload()
 p.add_script_tag(path=os.environ['AXE_PATH'])
 assert l('.workedSummary').count()>=1
 go('aula/D46.M01')
 current=l('#part-1 h2').inner_text().split('. ',1)[-1]
 forward=l('#part-2 h2').text_content().split('. ',1)[-1]
 assert forward in l('[data-do="part:2"]').inner_text()
 click('part:2')
 assert p.evaluate("document.activeElement===document.querySelector('#part-2 h2')")
 assert current in l('.partActions [data-do="part:1"]').inner_text()
 click('partIndex')
 assert p.evaluate("document.activeElement.id==='part'")
 click('exam:D46.M01')
 click('startExam:D46.M01')
 l('.question').wait_for()
 # A primeira questão de nível 3 é um caso independente na edição 0.8.
 for i in range(12):
  click('next')
 assert 'reparos por dia' in l('legend').inner_text()
 assert l('legend .caseLine').count()==0
 audit('prova com caso independente')
 widths()
 click('next')
 assert l('legend .caseLine').count()>=3
 audit('prova com casos')
 widths()
 assert not errors,errors
 print('OK',errors)
 b.close()
