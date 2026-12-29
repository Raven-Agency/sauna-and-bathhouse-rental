import {Art,Brand,Courtyard,Evening,Facade,Interior,Landscape} from './Art'
import {Arrow,Icon,Note,Title} from './Marks'
import {Add,AreaLink,Channels,Fold,MenuLayer,NavMenu,Occasion,Pick,View,Zones} from './Actions'
import {GalleryLayer} from './Gallery'
import {Inquiry,Messaging} from './Request'
import {catalogue,type Profile} from './profile'
import {ProfileScope} from './ProfileScope'
import {Airlock} from './motion/Airlock'
import {Motion} from './motion/Motion'
import {currency,minimum,rateText,slots,process,extraAbout,type Bath} from './catalog'
import {choose,empty,inspect} from './logic'
function local(p?:Profile){return !!p?.format&&p.format!=='rental-platform'}
type PP={profile?:Profile}



function Header({profile}:PP){
 const {occasions,project,navigation:nav}=catalogue(profile)
 return <header id="site-header">
  <Brand slug={profile?.slug} name={profile?.brand}/>
  <nav aria-label="Разделы" id="main-nav">{nav.slice(0,slots.navigation).map(([label,id])=><a href={'#'+id} key={id}>{label}</a>)}
   {(nav.length>slots.navigation||occasions.length>slots.occasions)&&<NavMenu extra/>}
  </nav>
  <a className="links" href="#contacts">Способы связи</a>
  <a className="pill light header-cta" href="#visit-request">{project.inquiry}</a><NavMenu/>
 </header>
}
function Hero({profile}:PP){
 const {occasions,project}=catalogue(profile)
 return <>
 <section id="hero" aria-labelledby="hero-heading">
  <Landscape slug={profile?.slug} heroPhoto={profile?.heroPhoto?.src} heroIllustration={profile?.heroIllustration}/><Header profile={profile}/>
  <div className="hero-copy"><h1 id="hero-heading"><Art art="headline" source={profile?"/client-art/"+profile.slug+"/headline.svg":undefined} alt={project.heading} sizes="(max-width:700px) 72vw, 31vw" early/></h1>
   <p>{project.tagline}</p>
   <a className="pill light" href="#baths" id="choose-bath">{profile?.format==="rental-platform"?"Выбрать дом":local(profile)?"Выбрать формат":"Выбрать баню"} <Arrow/></a>
  </div>
  {profile&&<small className="hero-visual-caption">{profile.heroPhoto?profile.heroPhoto.title:'Иллюстрация · не фото объекта'}</small>}
  <div id="visit-types" role="group" aria-label="Выберите повод">
   {occasions.slice(0,slots.occasions).map(o=><Occasion key={o.id} target={o.target}>
    <Icon id={o.icon} className="etching"/><span><strong>{o.title}</strong><small>{o.sub}</small></span><Arrow straight/>
   </Occasion>)}
  </div>
 </section>
 <div className="hero-notes">{profile&&<small className="note">Демонстрация для «{profile.brand}». {profile.heroPhoto?profile.heroPhoto.title+'. Фоновый пейзаж — иллюстрация.':'Пейзаж и интерьеры — иллюстрации, не виды площадки.'}</small>}<span id="note-visit-types"><Note id="hero" photo={!profile?.heroPhoto}/></span></div>
 </>
}
function About({profile}:PP){
 const {mainCopy,about,subjectRoom}=catalogue(profile)
 return <section id="about-complex" className="block">
  <div className="about-grid"><div className="about-intro"><Title cap={profile?.format==="rental-platform"?"О подборке":local(profile)?"О визите":"О комплексе"} text={mainCopy.about}/><p>{about.desc}</p></div>
   <Courtyard client={!!profile}/>
   <div className="about-list"><Zones/>{subjectRoom&&<View id={subjectRoom.id} tone="pill dark">{local(profile)?'Посмотреть формат':'Посмотреть помещения'} <Arrow/></View>}</div>
   <div className="highlights"><Fold id="highlight-list" limit={slots.highlights} label="Весь состав">
   {about.highlights.map(h=><div className="highlight" key={h.id}><Icon id={h.icon}/><div><strong>{h.title}</strong><p>{h.body}</p></div></div>)}
   </Fold></div>
  </div>
  {extraAbout.length>0&&<details className="more-about"><summary>Весь состав<Icon id="plus"/><Icon id="minus"/></summary>
   {extraAbout.map(a=><div key={a.id}><h3>{a.title}</h3><p>{a.description}</p></div>)}
  </details>}
  <Note id="about-complex" photo>{profile?"* — демонстрационные зоны, не подтверждённые площадкой.":undefined}</Note>
 </section>
}
function Card({bath:b,profile}:{bath:Bath;profile?:Profile}){
 const {project}=catalogue(profile)
 const price=b.rates[0]
 return <article id={'bath-'+b.id} className="bath-card">
 <View id={b.id} tone="see">
  {b.photos[0]?.origin==='verified'?<><Interior src={b.photos[0].src} card/><small className="source-caption">{b.photos[0].title}</small></>:<Facade theme={b.art}/>}
  <span className="card-details">
   <span className="room-name"><strong>{b.name}</strong> {b.kind}</span>
   <span className="capacity">{profile?.format==='spa-visit'||profile?.format==='master'?<><span>{profile.format==='master'?'Программа парения':'Визит в комплекс'}</span><span>Условия по запросу</span></>:profile?.format==='delivery'?<><span>Доставка к месту отдыха</span><span>Срок и адрес по запросу</span></>:<><span>{profile?"* Пример. ":""}За столом: {b.table}</span><span>В парной: {b.steam}</span><span>{b.beds?'На ночь: '+b.beds:'Без ночёвки'}</span></>}</span>
   <span className="card-price"><strong>{price?rateText(price):'Уточнить стоимость'}</strong> {price&&minimum(price)} <Arrow straight/></span>
   <span className="sr">{profile?.format==="rental-platform"?"Посмотреть дом":local(profile)?"Посмотреть вариант":"Посмотреть зал"}</span>
  </span>
 </View>
 {(b.origin==='illustrative'||price?.origin==='illustrative')&&<small>{b.origin==='illustrative'?'Иллюстрация. ':''}{price?.origin==='illustrative'?project.priceNote:''}</small>}
 </article>
}
function Catalog({profile}:PP){
 const {mainCopy,baths}=catalogue(profile)
 return <section id="baths" className="block ruled">
  <div className="section-lead"><Title cap={profile?.format==="rental-platform"?"Дома с баней":local(profile)?"Варианты визита":"Бани и сауны"} text={mainCopy.catalog}/><a href="#rates" className="pill line">Сравнить цены <Arrow/></a></div>
  <Fold id="bath-grid" className="catalog" label="Показать ещё" limit={slots.baths} batched>{baths.map(b=><Card key={b.id} bath={b} profile={profile}/>)}</Fold>
  <Note id="baths" photo={!profile?.gallery?.length} price>{profile?"* Названия с пометкой «Пример», числа мест и ставки условны. Фото подписаны отдельно; остальные изображения иллюстративные. Уточните реальные условия у площадки.":undefined}</Note>
 </section>
}
function Example({profile}:PP){
 const {examples,byId,project}=catalogue(profile)
 return <section id="group-example" className="block">
 <h2 className="sr">Пример для компании</h2>
 <Fold id="evenings" limit={slots.examples} label="Другие примеры">
 {examples.map(x=>{
  const b=byId(x.bathId),rate=b?.rates[0]
  if(!b)return null
  const length=Math.max(rate?.min??1,x.hours)
  const choice=choose({...empty,guests:'2'},b.id,rate?.id,byId)
  const budget=inspect({...choice,duration:rate?.basis==='guest-entry'?'':String(length)},new Date(),byId).total
  const exampleFormat=profile?.format==='delivery'?'Доставка':profile?.format==='master'?'Парение':profile?.format==='stay'||profile?.format==='rental-platform'?'Проживание':'Визит'
  return <div key={x.id} className="example" data-room={b.id}>
  <dl>{(profile?[['people','гостей','2'],['bench','вариант',exampleFormat],['clock','срок',rate?.basis==='guest-entry'?'По запросу':length+(rate?.unit==='day'?' сут.':' ч')],['tag','пример бюджета',budget==null?'Уточнить':currency(budget)]]:[
   ['table','за столом',String(b.table)],['bench','в парной',String(b.steam)],['clock',local(profile)?'длительность':'срок аренды',profile&&rate?.unit==='day'?x.hours+' сут.':x.hours+(x.hours===3?' часа':' ч')],['tag',local(profile)?'пример бюджета':'за весь зал',rate?.amount?currency(rate.amount*(rate.basis==='guest-visit'?1:x.hours)):'Уточнить']
  ]).map(([icon,t,v])=><div key={icon}><Icon id={icon}/><dt>{t}</dt><dd>{v}</dd></div>)}</dl>
  <small>«{b.name}». {project.priceNote}</small>
  </div>
 })}
 </Fold><Note id="group-example">{profile?.format==='spa-visit'?'* Бюджет показан на условной ставке за гостя и не подтверждает стоимость билета.':profile?"* Числа мест и сумма показывают принцип расчёта, а не условия аренды.":undefined}</Note>
 </section>
}
function Rates({profile}:PP){
 const {mainCopy,baths,project}=catalogue(profile)
 return <section id="rates" className="block ruled">
  <Title cap={local(profile)?"Пример бюджета":"Цены за весь зал"} text={mainCopy.price}/>
  {profile?.terms?.length?<details className="more-about"><summary>Подтверждённые условия площадки <Icon id="plus"/><Icon id="minus"/></summary>{profile.terms.map(t=><p key={t}>{t}</p>)}</details>:null}
  <Fold id="rate-list" limit={slots.rates} label="Все тарифы">
  {baths.flatMap(b=>b.rates.map(r=><article key={r.id} id={'rate-'+r.id} className="rate">
   <h3>{b.name}</h3>
   <div className="term"><strong>{minimum(r)}</strong><p>{r.caption}</p></div>
   <div className="fee"><strong>{rateText(r)}</strong>{r.origin==='illustrative'&&<small>{project.priceNote}</small>}</div>
   <Pick id={b.id} rate={r.id}/>
  </article>))}
  </Fold>
  <p className="tail">{local(profile)?"Итоговую стоимость, состав и доступность уточняют у администратора.":"Продление, дополнительную растопку и принадлежности стоит обсудить отдельно."}</p>
  <Note id="rates" price/>
 </section>
}
function Steps({profile}:PP){
 const {mainCopy}=catalogue(profile)
 return <section className="block ruled" id="visit-steps">
  <Title cap="Порядок запроса" text={mainCopy.steps}/>
  <Fold id="steps" className="steps" limit={slots.steps} label="Все шаги">
  {process.map(([title,text,icon],i)=><div className="step" key={title}>
   <span className="order">{String(i+1).padStart(2,'0')}</span><Icon id={icon}/>
   <div><strong>{local(profile)&&i===0?"Выбрать формат":title}</strong><p>{profile?.format==='spa-visit'&&i===0?'Выберите нужную зону или услугу.':profile?.format==='spa-visit'&&i===2?'Уточните время посещения.':text}</p></div>
   {i<process.length-1&&<Icon id="right" className="joint"/>}
  </div>)}
  </Fold>
  <Note id="visit-steps">Дату, цену и бронирование подтверждает администратор вне сайта.</Note>
 </section>
}
function Features({profile}:PP){
 const {mainCopy,areaNames,project}=catalogue(profile)
 return <div className="features">
  <section id="between-sessions" className="feature left">
   <div className="feature-copy"><Title cap={areaNames[0]+' и отдых'} text={mainCopy.areas}/><AreaLink/></div>
   <Interior src="kamen-0" feature/>
   <Note id="between-sessions" photo/>
  </section>
  <section id="what-to-bring" className="feature right">
   <div className="feature-copy">
    <Title cap="Перед поездкой" text={mainCopy.essentials}/>
    <p>{profile?.format==='delivery'?'Укажите место доставки и проверьте, где можно разместить передвижную баню.':profile?.format==='master'?'Опишите пожелания по парению, число гостей и место встречи.':'Возьмите нескользящие тапочки, полотенце и сменную одежду.'}</p>
    <p>{profile?.format==='delivery'?'Уточните стоимость доставки и состав принадлежностей.':profile?.format==='master'?'Согласуйте программу и необходимые принадлежности с мастером.':profile?.format==='spa-visit'?'Спросите, что входит в посещение и когда открыты интересующие вас зоны.':'Если хотите попариться с веником, уточните, можно ли принести свой.'}</p>
    <a className="pill dark" href="#visit-request">{project.inquiry} <Arrow/></a>
   </div>
   <Interior src="lipa-2" feature/>
   <Note id="what-to-bring" photo/>
  </section>
 </div>
}
function Reviews({profile}:PP){
 const {mainCopy,stories}=catalogue(profile)
 return <section id="guest-stories" className="block ruled">
  <Title cap="Впечатления гостей" text={mainCopy.reviews}/>
  <Fold id="review-pair" limit={slots.stories} label="Ещё отзывы" batched>
   {stories.map(r=><figure key={r.id} id={'story-'+r.id}>{r.origin==='illustrative'&&<figcaption className="cap">Вымышленный отзыв</figcaption>}<blockquote>«{r.body}»</blockquote></figure>)}
  </Fold>
  <Note id="guest-stories">{profile?"Вымышленные примеры отзывов для демонстрации оформления, не отзывы реальных гостей.":undefined}</Note>
 </section>
}
function Faq({profile}:PP){
 const {mainCopy,questions}=catalogue(profile)
 return <section id="faq" className="block ruled">
  <Title cap="Полезно знать" text={mainCopy.faq}/>
  <div><Fold id="faq-rows" label="Все вопросы" limit={slots.faq}>
   {questions.map(q=><details id={'faq-'+q.id} key={q.id}>
    <summary>{q.title}<Icon id="plus"/><Icon id="minus"/></summary>
    <div><p>{q.body}</p><Add topic={q.id}/>{q.origin==='illustrative'&&<small>Пример вопроса, не правило площадки.</small>}</div>
   </details>)}
  </Fold></div>
  <Note id="faq"/>
 </section>
}
function Contacts({profile}:PP){
 const {mainCopy,locations}=catalogue(profile)
 return <section className="block" id="contacts">
  <Title cap="Контакты" text={mainCopy.contacts}/>
  <div><Fold id="arrival" limit={slots.locations} label="Все площадки">
   {locations.map(c=><div key={c.id}><p>{c.arrival}</p>{c.address&&<p>{c.address}</p>}{c.hours&&<p>{c.hours}</p>}{c.phone&&<p>{c.phone}</p>}</div>)}
  </Fold>{profile?.map&&<a className="under" href={profile.map} target="_blank" rel="noopener noreferrer">Открыть карточку площадки</a>} {profile?.official&&<a className="under" href={profile.official} target="_blank" rel="noopener noreferrer">{profile.format==="rental-platform"?"Открыть каталог посредника":"Информация от площадки"}</a>} <Add topic="road" label="Уточнить дорогу"/></div>
  <Note id="contacts">{profile?'Личные данные не запрашиваются. Запрос останется в вашем браузере.':'Адрес, телефон и часы работы не подтверждены. В демо можно составить сообщение и отправить его самостоятельно.'}</Note>
 </section>
}
function Footer({profile}:PP){
 const {project,baths,navigation:nav}=catalogue(profile)
 return <footer id="site-footer">
  <div id="demo-notes"><Brand footer slug={profile?.slug} name={profile?.brand}/><p>{project.concept}. Черновик запроса остаётся в вашем браузере.</p><a href="#hero">К началу <Icon id="up"/></a></div>
  <div><strong>Разделы</strong><Fold id="footer-main" label="Ещё" limit={slots.footer}>{nav.slice(0,3).map(([title,id])=><a key={id} href={'#'+id}>{title}</a>)}</Fold></div>
  <div><strong>{profile?.format==="rental-platform"?"Дома":local(profile)?"Варианты":"Бани"}</strong><Fold id="footer-rooms" label="Ещё" limit={slots.footer}>{baths.map(b=><View key={b.id} id={b.id}>{b.name}</View>)}</Fold></div>
  <div><strong>Перед визитом</strong><Fold id="footer-visit" label="Ещё" limit={slots.footer}>{nav.slice(3).map(([title,id])=><a key={id} href={'#'+id}>{title}</a>)}</Fold></div>
  <div><strong>Способы связи</strong><a href="#visit-request">{project.inquiry}</a><Channels/></div>
  <Note id="site-footer"/>
 </footer>
}
export function Site({profile}:PP){
 const {mainCopy}=catalogue(profile)
 return <ProfileScope key={profile?.key??"reference"} profile={profile}><>{profile?.palette&&<style>{'html:has(main[data-customer-root="'+profile.slug+'"]){'+Object.entries(profile.palette).filter(([k,v])=>['coal','action','action-over','selected','focus','paper','panel','surface','border','strong-border','inverted','light-action'].includes(k)&&/^#[0-9a-f]{6}$/.test(v)).map(([k,v])=>'--'+k+':'+v).join(';')+'}'}</style>}</><Airlock official={!!profile?.logo} brand={profile?.brand} mask={profile?"/client-art/"+profile.slug+"/brand.svg":undefined}/><a href="#baths" className="skip">{local(profile)?"Перейти к выбору формата":"Перейти к выбору бани"}</a>
 <main data-customer-root={profile?.slug} data-brand-palette={profile?.palette?true:undefined}><Hero profile={profile}/><About profile={profile}/>
 <div id="comparison">
  <button type="button" className="skip read-inline">Читать разделы подряд без закрепления</button>
  <div className="compare-stage"><Catalog profile={profile}/><Example profile={profile}/><Rates profile={profile}/></div>
 </div>
 <div className="preparation"><Steps profile={profile}/><Features profile={profile}/></div>
 <Reviews profile={profile}/><Faq profile={profile}/>
 <section id="visit-request" className="request">
  <Evening/><div className="request-intro"><h2>{mainCopy.form}</h2><p>Предложите дату и время. Можно пока без даты.</p></div>
  <Inquiry/><Note id="visit-request" price/>
 </section>
 <Contacts profile={profile}/></main>
 <Footer profile={profile}/><MenuLayer/><GalleryLayer/><Messaging/><Motion/>
 </ProfileScope>
}
