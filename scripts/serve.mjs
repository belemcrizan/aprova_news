import {createServer} from 'node:http'
import {resolve,extname,sep} from 'node:path'
import {readFile} from 'node:fs/promises'
const port=Number(process.env.PORT??4173)
const types={'.webp':'image/webp','.js':'text/javascript','.css':'text/css','.html':'text/html','.ttf':'font/ttf','.md':'text/plain'}
createServer(async(req,res)=>{
  try{
    let name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html'
    const path=resolve(name)
    if(!path.startsWith(resolve('.')+sep)||!types[extname(path)])throw Error()
    const body=await readFile(path)
    res.writeHead(200,{'Content-Type':types[extname(path)],'Cache-Control':'no-store'})
    res.end(body)
  }catch{res.writeHead(404);res.end('Não encontrado')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
