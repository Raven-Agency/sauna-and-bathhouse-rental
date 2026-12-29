import * as C from './catalog.ts'
export type ClientPhoto={src:string;title:string}
export type OfferDetails={lead?:string;capacity?:number;steam?:number;beds?:number;photos?:ClientPhoto[];rate?:{amount:number;min:number;unit:C.Unit;caption:string;basis?:C.Rate['basis'];includedGuests?:number;extraGuestAmount?:number;openCapacity?:boolean};conditions?:string[]}
export type Profile={key:string;brand:string;branch:string;phone?:string;lead:string;ask:string;direction:string;offers:string[];unit:'hour'|'day';slug:string;hours:string|null;map:string|null;features:string[];terms?:string[];format?:"rental-platform"|"stay"|"program"|"table"|"visit"|"spa-visit"|"delivery"|"master";official?:string;logo?:string;palette?:Record<string,string>;details?:Record<string,OfferDetails>;gallery?:ClientPhoto[];heroPhoto?:ClientPhoto;heroIllustration?:string}
export function catalogue(p?:Profile){
 const base={about:C.about,areaNames:C.areaNames,baths:C.baths,byId:C.byId,examples:C.examples,locations:C.locations,mainCopy:C.mainCopy,occasions:C.occasions,project:C.project,questions:C.questions,stories:C.stories,subjectRoom:C.subjectRoom,defaultRoom:C.defaultRoom,noteTopics:C.noteTopics,navigation:C.nav as readonly (readonly [string,string])[]}
 if(!p)return base
 const project={...C.project,brand:p.brand,poster:p.brand,heading:p.direction,tagline:p.branch,inquiry:'Составить запрос',concept:p.brand+' · '+p.direction,demo:'* Пример для демонстрации, не описание площадки.',imageNote:'Иллюстрация, не фотография этого места.',priceNote:'* Расчёт по условной ставке, не тариф площадки.'}
 const baths:C.Bath[]=Array.from({length:Math.max(p.offers.length,3)},(_,i)=>{
 const f=C.baths[i%3];const known=i<p.offers.length
 const name=p.offers[i]??('Пример: '+(p.unit==='day'?['отдых вдвоём','выезд с друзьями','семейный отдых'][i%3]:['визит вдвоём','отдых с компанией','длительный визит'][i%3]))
 const id='room-'+(i+1),isDay=p.unit==='day'||/сут[киоч]/i.test(name)
 return {...f,beds:isDay?(f.beds||6):0,id,name,origin:known?'verified':'illustrative',kind:known?'Вариант посещения':'Демонстрационный вариант',lead:known?p.lead:'Пример выбора формата. Доступность и стоимость уточняются отдельно.',
 rates:[{...f.rates[0],id:id+'-example',origin:'illustrative',amount:isDay?18000:([1800,2600,3200][i%3]),min:isDay?1:2,unit:isDay?'day':'hour',caption:'Пример расчёта · '+(isDay?'за сутки':'за час')}],
 photos:f.photos.map(photo=>({...photo,id:id+'-'+photo.id,title:photo.title+' · иллюстрация'})),conditions:known?[p.ask,'Вместимость и доступность уточняются при согласовании.','Числа ниже приведены для примера.']:f.conditions.map(v=>'Пример: '+v)}
 })
 for(const b of baths){
  if(b.origin!=='verified')continue
  const detail=p.details?.[b.name]
  if(detail?.lead)b.lead=detail.lead
  if(detail?.capacity!==undefined)b.table=detail.capacity
  if(detail?.steam!==undefined)b.steam=detail.steam
  if(detail?.beds!==undefined)b.beds=detail.beds
  if(detail?.conditions?.length)b.conditions=detail.conditions
  const index=baths.indexOf(b)
  const general=p.gallery?.length?[...p.gallery.slice(index%p.gallery.length),...p.gallery.slice(0,index%p.gallery.length)].map(photo=>({...photo,title:photo.title+' · общий обзор'})):undefined
  const photos=detail?.photos??general
  if(photos?.length)b.photos=[...photos.map((photo,i)=>({...photo,id:b.id+'-source-'+i,origin:'verified' as const})),...b.photos.slice(0,Math.max(0,3-photos.length))]
  if(detail?.rate)b.rates=[{...detail.rate,id:b.id+'-source-rate',origin:'illustrative'}]
 }
 const byId=(id:string)=>baths.find(x=>x.id===id)
 const occasions=[{...C.occasions[0],title:'Выбрать формат',sub:baths[0].name,target:baths[0].id},{...C.occasions[1],title:'Для компании',sub:'Обсудить состав',target:'group'},{...C.occasions[2],title:'Перед визитом',sub:'Уточнить условия',target:'visit'},{...C.occasions[3],title:'Дата и время',sub:'Перенос встречи',target:'move'}]
 const questions=[{...C.questions[0],id:'visit',title:p.ask,body:p.lead,ask:p.ask,origin:'verified' as const},{...C.questions[1],id:'group',title:'Как выбрать формат для компании?',body:'Назовите число гостей и длительность визита. Эти сведения останутся в вашем черновике.',ask:'Какой вариант подойдёт для указанного числа гостей?'},...C.questions.filter(x=>['children','food','extend','move'].includes(x.id))]
 const highlights=[{...C.about.highlights[0],title:'Площадка',body:p.branch},{...C.about.highlights[1],title:'Для визита',body:p.direction},{...C.about.highlights[2],title:'Вопрос заранее',body:p.ask}]
 const zones=[...new Set([...p.features,...p.offers])].slice(0,12)
 const about={desc:p.lead,zones:[...zones,...['* Комната отдыха','* Душевая','* Зона для встречи','* Место для вещей'].slice(0,Math.max(0,4-zones.length))],highlights}
 const mainCopy={...C.mainCopy,about:'Что выбрать перед визитом',catalog:p.unit==='day'?'Какой дом выбрать?':'Какой формат подойдёт?',price:'Как сравнить условия',steps:'Как подготовить запрос',reviews:'Примеры отзывов',contacts:'Где находится площадка'}
 if(p.format==='rental-platform'){mainCopy.about='Как выбрать дом с баней';mainCopy.catalog='Три дома из каталога';mainCopy.contacts='Где сверить объявление';mainCopy.form='На какие даты нужен дом?';project.inquiry='Подготовить запрос';project.imageNote='Иллюстрация, не фотография объявления.'}
 const local=!!p.format&&p.format!=='rental-platform'
 if(local){
  const stay=p.format==='stay',program=p.format==='program',table=p.format==='table';
  mainCopy.about=table?'Как выбрать места за столом':program?'Что входит в программу':stay?'Что уточнить до заезда':'Как спланировать посещение';mainCopy.catalog=table?'Как разместиться в бане?':program?'Какой формат поездки выбрать?':stay?'Что выбрать для проживания?':'Какой вариант выбрать?';mainCopy.price='Как прикинуть бюджет';mainCopy.form=stay||program?'На какие даты планируете заезд?':'Когда вы хотите приехать?';
  for(const b of baths){
   b.kind=b.origin==='verified'?(stay?'Проживание':program?'Программа с проживанием':table?'Размещение за столом':'Вариант визита'):'Пример формата';
   const r=b.rates[0]; if(table||program){r.basis=table?'guest-visit':'guest-day';r.min=table?3:1;r.amount=table?1100:4100;r.caption=table?'Пример бюджета: посещение на три часа, на одного гостя':'Пример бюджета: один гость, сутки проживания'}
  }
  for(const q of questions){if(q.id==='extend'){q.title='Можно ли изменить длительность?';q.ask='Можно ли изменить время и как это повлияет на стоимость?';q.body='Уточните у администратора условия выбранного формата и наличие мест.'}}
 }
 const service=p.format==='delivery'||p.format==='master'
 if(service){
  const delivery=p.format==='delivery'
  mainCopy.about=delivery?'Как заказать баню на колёсах':'Как проходит индивидуальное парение'
  mainCopy.catalog=delivery?'Что доставить к месту отдыха?':'Какой формат парения выбрать?'
  mainCopy.contacts=delivery?'Куда доставить баню?':'Где договориться о встрече?'
  mainCopy.form=delivery?'Куда и когда доставить баню?':'Когда вам удобно попариться?'
  for(const b of baths){b.beds=0;b.kind=b.origin==='verified'?(delivery?'Выездная аренда':'Программа парения'):'Пример формата';b.rates[0].requiresBeds=false;b.rates[0].openCapacity=true;if(delivery&&b.origin==='verified'&&!/чан/i.test(b.name)){b.table=6;b.rates[0].openCapacity=false}if(b.rates[0].origin==='illustrative'){b.rates[0].amount=delivery?6000:3000;b.rates[0].caption=delivery?'Условная ставка за сутки, доставка отдельно':'Условный пример бюджета программы';b.rates[0].min=1}}
 }
 const spa=p.format==='spa-visit'
 if(spa){
  mainCopy.about='Как устроен визит';mainCopy.catalog='Что вас интересует?';mainCopy.price='Бюджет на человека';mainCopy.form='Когда хотите прийти?';
  for(const b of baths){
   if(b.origin==='illustrative'){b.name='Пример: маршрут отдыха';b.lead='Иллюстративный план визита, не услуга площадки.'}
   b.kind=b.origin==='verified'?'Для обсуждения визита':'Пример маршрута';
   const q=b.rates[0];q.basis='guest-entry';q.amount=1000;q.min=1;q.caption='Условный пример: 1 000 ₽ за визит одного гостя, не цена доступа в выбранную зону.';
   b.conditions=[p.ask,'Вопрос о времени и условиях попадёт в черновик.','Доступность уточняется отдельно.'];b.beds=0;
   b.photos.forEach((f,j)=>{f.title='Иллюстрация для обсуждения визита · кадр '+(j+1)})
  }
  questions.forEach(q=>{if(q.id==='move'){q.title='Как изменить дату визита?';q.body='Уточните правила изменения даты у площадки. Правки черновика не меняют согласованную запись.';q.ask='Можно ли изменить согласованную дату визита?'}})
 }
 const locations=[{id:'main',arrival:p.brand,address:p.branch,phone:p.phone??null,hours:p.hours}]
 const navigation=base.navigation.map(([label,id])=>[id==='baths'?(p.format==='stay'||p.format==='rental-platform'?'Дома':local?'Варианты':'Бани'):id==='rates'?'Стоимость':label,id] as const)
 const stories=spa||service?[{...C.stories[0],body:'Заранее обсудили, какой формат отдыха подойдёт компании.'},{...C.stories[1],body:'Собрали вопросы о времени и условиях в одном сообщении.'}]:p.unit==='hour'?[C.stories[0],{...C.stories[1],body:'Сравнили продолжительность визита и условия разных вариантов.'}]:C.stories
 return {...base,navigation,areaNames:p.features.length?p.features:C.areaNames,stories,project,baths,byId,occasions,questions,about,mainCopy,locations,defaultRoom:baths[0],subjectRoom:baths[0],examples:[{...C.examples[0],bathId:baths[0].id,hours:p.unit==='day'?1:3}],noteTopics:[...questions.map(({id,ask})=>({id,ask})),{id:'road',ask:service?'Как согласовать место встречи или доставки?':'Как подъехать к площадке: '+p.branch+'?'}]}
}
