import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {catalogue,type Profile} from '../app/profile.ts'
import {choose,empty,inspect} from '../app/logic.ts'
const root=new URL('../clients/',import.meta.url)
const profiles=readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>JSON.parse(readFileSync(fileURLToPath(root)+d.name+'/profile.json','utf8')) as Profile)
test('all client projections are exact, scoped and complete',()=>{
 assert.ok(profiles.length>0)
 const slugs=new Set<string>()
 for(const p of profiles){
  assert.ok(!slugs.has(p.slug));slugs.add(p.slug)
  const c=catalogue(p),n=Math.max(3,p.offers.length)
  assert.equal(c.project.brand,p.brand);assert.equal(c.baths.length,n)
  assert.deepEqual(c.baths.filter(x=>x.origin==='verified').map(x=>x.name),p.offers)
  assert.equal(c.baths.filter(x=>x.origin==='illustrative').length,Math.max(0,3-p.offers.length))
  assert.equal(c.locations[0].address,p.branch);assert.equal(c.questions[0].ask,p.ask)
  for(const b of c.baths){assert.ok(b.photos.length>=3);assert.ok(b.photos.every(x=>x.origin==='illustrative'||(b.origin==='verified'&&x.src.startsWith('/client-art/'+p.slug+'/'))));assert.ok(b.rates.every(x=>x.origin==='illustrative'))}
  const choice=choose({...empty,guests:'2'},c.baths[0].id,undefined,c.byId),s=inspect(choice,new Date(2026,1,1),c.byId)
  assert.equal(s.bath?.name,p.offers[0]);assert.equal(s.total,s.rate!.amount!*(s.rate!.basis==='guest-entry'||s.rate!.basis==='guest-visit'?2:s.rate!.basis==='group-visit'?1:s.rate!.basis==='guest-day'?2*s.rate!.min:s.rate!.min))
  assert.equal(c.byId('lipa'),undefined);assert.equal(catalogue().byId('lipa')?.name,'Липа')
 }
})
test('sparse and overflow states keep source records and fixture counts without changing original catalogue',()=>{
 for(const size of [0,1,2,3,4,10,15]){
  const p={...profiles[0],offers:Array.from({length:size},(_,i)=>'Учебный тест '+i)}
  const c=catalogue(p);assert.equal(c.baths.length,Math.max(3,size));assert.deepEqual(c.baths.filter(b=>b.origin==='verified').map(b=>b.name),p.offers);assert.equal(new Set(c.baths.map(b=>b.id)).size,c.baths.length)
 }
 assert.equal(catalogue().project.brand,'КОВШ')
})

function lightness(hex:string){
 const rgb=hex.slice(1).match(/../g)!.map(x=>Number.parseInt(x,16)/255).map(v=>v<=0.04045?v/12.92:((v+.055)/1.055)**2.4)
 return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
}
function contrast(a:string,b:string){const x=lightness(a),y=lightness(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
test('client palette keeps active channel, primary and alternate button labels readable',()=>{
 for(const p of profiles){const c=p.palette;if(!c)continue;
  for(const [a,b] of [[c.selected,'#fefefe'],[c.action,c.inverted],[c['action-over'],c.inverted],[c['light-action'],'#252422']]){
   assert.ok(contrast(a,b)>=4.5,'Unreadable control palette for '+p.brand)
  }
 }
})

test('SPA budgets charge the illustrative visit per person, not per private room or per hour',()=>{
 const spa=profiles.filter(p=>p.format==='spa-visit');assert.equal(spa.length,4)
 for(const p of spa){const c=catalogue(p),s=choose({...empty,guests:'8'},c.baths[0].id,undefined,c.byId);
  for(const duration of ['', '1','4']){const q=inspect({...s,duration},new Date(),c.byId);assert.equal(q.total,8000);assert.deepEqual(q.notices,[])}
  assert.equal(inspect({...s,guests:'0'},new Date(),c.byId).total,null)
 }
})

test('source-based illustrative rental budgets include the extra guest amount',()=>{
 const drova=profiles.find(p=>p.brand==='DROVA')!,c=catalogue(drova)
 const choice=choose({...empty,guests:'6'},c.baths[0].id,undefined,c.byId)
 assert.equal(inspect(choice,new Date(),c.byId).total,(3500+2*500)*3)
 const sunset=profiles.find(p=>p.brand==='От заката ДО рассвета')!,d=catalogue(sunset)
 const other=choose({...empty,guests:'8'},d.baths[0].id,undefined,d.byId)
 assert.equal(inspect(other,new Date(),d.byId).total,(1200+2*200)*2)
 const nefrit=profiles.find(p=>p.brand==='Нефрит')!,n=catalogue(nefrit)
 const group=choose({...empty,guests:'8'},n.baths[0].id,undefined,n.byId)
 assert.equal(inspect(group,new Date(),n.byId).total,13000+2*1500)
 assert.equal(inspect({...group,duration:'5'},new Date(),n.byId).total,null)
})
