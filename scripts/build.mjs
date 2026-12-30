// Empacotador do projeto. Aceita módulos locais sem dependências entre si e imports nomeados no ponto de entrada.
import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'
const read=path=>readFileSync(path,'utf8')
const inlineCss=path=>read(path).replace(/url\(['"]?\.\.\/assets\/([\w.]+\.ttf)['"]?\)/g,(_,name)=>'url("data:font/ttf;base64,'+readFileSync('assets/'+name).toString('base64')+'")')
const app=read('src/app.js').replace(/^import \{([\w, ]+)\} from '\.\/(\w+)\.js'\s*$/gm,(_,bindings,name)=>{
 const body=read('src/'+name+'.js').replace(/^export /gm,'')
 return 'const {'+bindings+'}=(()=>{\n'+body+'\nreturn {'+bindings+'}\n})();\n'
})
const offline=app.replaceAll('assets/equipe091.webp','data:image/webp;base64,'+readFileSync('assets/equipe091.webp').toString('base64'))
const code="(()=>{\n'use strict';\n"+offline+"\n})();"
new Script(code)
if(code.toLowerCase().includes('</script'))throw Error('Recurso incompatível com o pacote offline')
const html=read('index.html')
 .replace(/<link rel="stylesheet" href="(src\/\w+\.css)">/g,(_,path)=>'<style>'+inlineCss(path)+'</style>')
 .replace(/<script type="module"[^>]+><\/script>/,()=>'<script>'+code+'</script>')
 .replace('</body>',()=>'<template id="licencas">'+['OFL.txt','LUCIDE-LICENSE.txt'].map(n=>read('assets/'+n).replaceAll('&','&amp;').replaceAll('<','&lt;')).join('\n')+'</template></body>')
if(html.includes('<link rel="stylesheet"')||html.includes('../assets/')||html.includes('type="module" src='))throw Error('O pacote ainda requer um arquivo externo.')
writeFileSync('Aprova_Concursos.html',html)
console.log('Aprova_Concursos.html · '+Buffer.byteLength(html)+' bytes')
