/* The hero height, header inset and control height vary independently at
   the existing breakpoints. Measure the original rail instead of creating
   a second navigation layout for scrolling. */
export function dockHeader(){
 const el=document.getElementById('site-header')!
 const root=document.documentElement
 let start=0,clearance=14
 const paint=()=>el.toggleAttribute('data-docked',scrollY>=start)
 function measure(){
  el.removeAttribute('data-docked')
  start=Math.max(1,el.offsetTop-6)
  clearance=Math.ceil(el.getBoundingClientRect().height)+18
  root.style.setProperty('--header-clearance',clearance+'px')
  paint()
 }
 measure()
 window.addEventListener('scroll',paint,{passive:true})
 const size=new ResizeObserver(measure)
 size.observe(el);size.observe(document.getElementById('hero')!)
 return {clearance:()=>clearance,dispose:()=>{
  size.disconnect();window.removeEventListener('scroll',paint)
  el.removeAttribute('data-docked');root.style.removeProperty('--header-clearance')
 }}
}
