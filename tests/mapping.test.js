import test from 'node:test'
import assert from 'node:assert/strict'
import {suggestions} from '../src/mapping.js'
import {catalog} from '../src/catalog.js'

test('Mapeamento é sugestão local e preserva linhas já tratadas, lacunas e ambiguidade',()=>{
 const rows=suggestions('Crase\nPorcentagem\ninexistentezz\nRegência | D01 | partial\n\n  \n',catalog)
 assert.equal(rows.length,3)
 assert.equal(rows[0].candidates[0].id,'D01.M13.T03')
 assert.ok(rows[1].candidates.some(x=>x.id==='D08.M07.T01'))
 assert.equal(rows[2].candidates.length,0)
 assert.equal(suggestions('Proporcionalidade',catalog)[0].candidates[0].id,'D08.M07.T01')
 assert.equal(suggestions('direito',catalog)[0].status,'Mais de uma possibilidade')
 assert.throws(()=>suggestions('a\n'.repeat(801),catalog))
 assert.throws(()=>suggestions('a'.repeat(40001),catalog))
})
