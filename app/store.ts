'use client'
import {gsap} from 'gsap'
import {useSyncExternalStore} from 'react'
import {empty,choose,toggle,type FormState} from './logic'
import {catalogue,type Profile} from './profile'
type Panel={id:'details';room:string;index:number}|{id:'menu'}|{id:'message';channel:string}
type Store={fields:FormState;panel:Panel|null}
export function createUi(data:ReturnType<typeof catalogue>,profile?:Profile){
const {byId}=data
const initial:Store={fields:empty,panel:null}
let current=initial
const subs=new Set<()=>void>()
function listen(fn:()=>void){subs.add(fn);return ()=>{subs.delete(fn)}}
function apply(patch:Partial<Store>){current={...current,...patch};subs.forEach(f=>f())}
const useFields=()=>useSyncExternalStore(listen,()=>current.fields,()=>initial.fields)
const usePanel=()=>useSyncExternalStore(listen,()=>current.panel,()=>initial.panel)
const setFields=(patch:Partial<FormState>)=>apply({fields:{...current.fields,...patch}})
const setRoom=(id:string,rate?:string)=>apply({fields:choose(current.fields,id,rate,byId)})
const toggleTopic=(id:string)=>setFields({topics:toggle(current.fields.topics,id)})
let origin:HTMLElement|null=null
let pending:(()=>void)|undefined
let waiting=false
let leave:gsap.core.Tween|undefined
function finish(){
 if(leave)return
 const last=origin,go=pending
 const applyClose=()=>{
  leave=undefined;origin=null;pending=undefined;waiting=false
  apply({panel:null})
  window.removeEventListener('popstate',finish)
  requestAnimationFrame(()=>{if(!current.panel){if(go)go();else last?.focus({preventScroll:true})}})
 }
 const el=document.querySelector<HTMLDialogElement>('.sheet[open]')
 if(el&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  waiting=true
  el.dataset.leaving='true'
  leave=gsap.to(el,{opacity:0,y:el.classList.contains('menu-sheet')?-5:7,duration:.14,ease:'power1.in',onComplete:applyClose})
 }else applyClose()
}
function show(p:Panel){
 if(waiting)return
 if(!current.panel){
  origin=document.activeElement as HTMLElement
  try{
   history.pushState({sheet:true},'',location.href)
   window.addEventListener('popstate',finish,{once:true})
  }catch{ /* The dialog still has dedicated Close and Back controls. */ }
 }
 apply({panel:p})
}
function hide(then?:()=>void){
 if(waiting)return
 if(!current.panel){then?.();return}
 pending=then
 if(history.state?.sheet){
  waiting=true
  history.back()
  window.setTimeout(()=>{if(waiting)finish()},650)
 }else finish()
}
function jump(id:string){
 const target=document.getElementById(id)
 if(!target)return
 if(target instanceof HTMLDetailsElement)target.open=true
 if(!document.dispatchEvent(new CustomEvent('stay:navigate',{cancelable:true,detail:target})))return
 if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1')
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'start'})
}
function select(id:string,rate?:string){
 setRoom(id,rate)
 hide(()=>jump('visit-request'))
}
function occasion(target:string){
 if(byId(target))show({id:'details',room:target,index:0})
 else hide(()=>jump('faq-'+target))
}

return {data,profile,useFields,usePanel,setFields,setRoom,toggleTopic,show,hide,jump,select,occasion}
}
