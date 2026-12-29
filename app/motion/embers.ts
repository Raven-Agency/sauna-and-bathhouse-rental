import {gsap} from 'gsap'

/** One evening gust passes across the ridge. Its independent fog banks,
 * rooted tree crowns, windows, and reflected light share a physical cue,
 * not one transform. The scene comes to rest before five seconds; no
 * endless unsolicited movement or additional hero control is needed. */
export function embers(){
 const forest=document.querySelector<HTMLElement>('.forest')!
 const media=gsap.matchMedia()
 let spent=false,elapsed=0
 media.add({motion:'(prefers-reduced-motion:no-preference)',wide:'(min-width:1121px) and (hover:hover) and (pointer:fine)'},ctx=>{
  if(!ctx.conditions?.motion||spent)return
  const wide=ctx.conditions.wide
  let visible=false
  const score=gsap.timeline({paused:true})
  score.addLabel('wind',0)
   .fromTo('.cloud-bank.low',{xPercent:-14,yPercent:4,opacity:.32},{xPercent:12,yPercent:-4,opacity:.78,duration:2.55,ease:'sine.inOut'},'wind')
   .to('.cloud-bank.low',{xPercent:17,yPercent:-5,opacity:.46,duration:2.1,ease:'sine.out'},2.55)
  if(wide){
   score.fromTo('.cloud-bank.high',{xPercent:10,opacity:.28},{xPercent:-10,opacity:.65,duration:4.55,ease:'sine.inOut'},0)
   const crowns=forest.querySelectorAll('.spruce img,.pine img,.right-sapling img')
   score.fromTo(crowns,{skewX:-.3,transformOrigin:'50% 95%'},
    {skewX:i=>[1.23,.69,.97][i]||.84,stagger:.13,duration:1.75,ease:'sine.inOut'},.23)
    .to(crowns,{skewX:0,stagger:.12,duration:2.21,ease:'sine.inOut'},2.13)
  }
  if(forest.querySelector('.fire-track'))score.addLabel('light-through-glass',.35)
   .fromTo('.fire-track',{x:135,opacity:.4},{x:480,opacity:.92,duration:2.5,ease:'sine.inOut'},'light-through-glass')
   .to('.fire-track',{x:390,opacity:.53,duration:1.65,ease:'sine.inOut'},2.85)
   .fromTo('.hero-house .pool',{scaleX:.98,opacity:.65},{scaleX:1.07,opacity:.91,duration:2.5,ease:'sine.inOut'},.35)
   .to('.hero-house .pool',{scaleX:1,opacity:.75,duration:1.65,ease:'sine.inOut'},2.85)
  // GSAP's default lag smoothing can stretch a short action beyond its
  // accessibility budget on a busy device. Drive only this score from
  // accumulated visible wall time; do not change the global ticker.
  let since:number|null=null
  const stop=()=>{
   if(since!==null){elapsed=Math.min(4.65,elapsed+(performance.now()-since)/1000);since=null}
   gsap.ticker.remove(tick)
  }
  function tick(){
   if(since===null)return
   const t=Math.min(4.65,elapsed+(performance.now()-since)/1000)
   score.time(t)
   if(t>=4.65){spent=true;stop()}
  }
  const apply=()=>{
   if(!spent&&visible&&!document.hidden&&!document.querySelector('dialog[open]')){
    if(since===null){since=performance.now();gsap.ticker.add(tick)}
   }else stop()
  }
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;apply()})
  io.observe(forest)
  const modal=new MutationObserver(apply)
  modal.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open'],childList:true})
  document.addEventListener('visibilitychange',apply)
  return ()=>{stop();io.disconnect();modal.disconnect();document.removeEventListener('visibilitychange',apply)}
 },forest)
 return ()=>media.revert()
}
