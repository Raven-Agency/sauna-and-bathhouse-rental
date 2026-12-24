import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const root=fileURLToPath(new URL('../clients/',import.meta.url))
const aliases:Record<string,string>=JSON.parse(readFileSync(root+'legacy-routes.json','utf8'))
const dirs=readdirSync(root,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name)
const keys=dirs.map(k=>{
 const p=JSON.parse(readFileSync(root+k+'/profile.json','utf8'))
 return {dir:k,old:p.key,resolved:Object.hasOwn(aliases,p.key)?aliases[p.key]:p.key}
})
test('every public client resolves to its exact portable ASCII folder, with no case collisions',()=>{
 assert.equal(new Set(dirs.map(k=>k.toLowerCase())).size,dirs.length)
 for(const x of keys){assert.match(x.dir,/^[0-9]+-[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.equal(x.resolved,x.dir);assert.ok(x.dir.length<90)}
})
test('legacy paths preserve the same operator and have no shadow or redirect cycle',()=>{
 for(const [old,key] of Object.entries(aliases)){
  assert.equal(old.split(' ')[0],key.split('-')[0]);assert.equal(old,keys.find(x=>x.dir===key)?.old)
  assert.ok(!dirs.includes(old));assert.ok(!Object.hasOwn(aliases,key));assert.equal(decodeURIComponent(encodeURIComponent(old)),old)
 }
 assert.equal(new Set(Object.values(aliases)).size,Object.keys(aliases).length)
})
