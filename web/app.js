const root=document.querySelector('main'), ids=bank.map((_,i)=>i)
// Old attempts refer to different prompts and shuffled answer indexes.
const previous=JSON.parse(localStorage.getItem('ruta1')||'null')
const state=JSON.parse(localStorage.getItem('ruta-pdf-2019')||'null')||{
 counts:Object.fromEntries(Object.entries(previous?.counts||{}).filter(([id])=>!bank[id]?.ref)),
 history:[],s:null
}
state.currentCounts??={}
const countsFor=current=>current?state.currentCounts:state.counts
const archiveIds=ids.filter(id=>!bank[id].currentOnly)
const currentPool=[...currentInfo.keys()]
const answer=id=>bank[id].ref?bank[id].key:0
const correct=item=>answer(item.id)!==null && item.pick===answer(item.id)
const orderFor=id=>bank[id].options.map((_,i)=>i)
const escapeText=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

const pool=ids.filter(i=>bank[i].ref)
const topics=[
 [1,16,'Безопасность на дороге'],[17,74,'Город, пешеходы и велосипеды'],
 [75,114,'ДТП, документы и техосмотр'],[115,154,'Внимание, алкоголь и усталость'],
 [155,188,'Сигналы и разметка'],[189,248,'Приоритет и манёвры'],
 [249,285,'Скорость и дистанция'],[286,311,'Парковка и остановка'],
 [312,329,'Световые сигналы'],[330,359,'Погода и сложные ситуации'],
 [360,406,'Автомобиль и пассажиры'],[407,460,'Дорожные знаки']
].map(([lo,hi,name])=>({name,list:pool.filter(i=>bank[i].ref>=lo&&bank[i].ref<=hi)}))
topics.push({name:'Дополнительные вопросы по пособию',list:archiveIds.filter(i=>!bank[i].ref)})
function byNumber(){
 const input=document.getElementById('number')
 if(!input.reportValidity())return
 const id=pool[input.valueAsNumber-1]
 if(id===undefined||state.s)return
 state.s={exam:false,end:0,pos:0,items:[{id,order:orderFor(id),pick:null}]}
 resume()
}
function topicMenu(){
 show(btn('← Главная','home()','chip')+'<h1>Выберите тему</h1><form class="row" onsubmit="byNumber();return false"><input aria-label="Номер вопроса" id="number" placeholder="№ 1–460" required min="1" max="460" type="number" inputmode="numeric"><button class="chip">Открыть</button></form><small>Пройдено вопросов по каждой теме</small>'+
 topics.map(({list,name},i)=>btn('<span>'+name+'</span><small>'+list.filter(k=>state.counts[k]).length+' / '+list.length+'</small>','start(0,'+i+')','topic')).join(''))
}
function enlarge(){
 if(document.querySelector('.zoom'))return
 let box=document.createElement('div')
 box.className='zoom'
 box.appendChild(document.querySelector('.scene').cloneNode())
 box.insertAdjacentHTML('beforeend',btn(ru?'Закрыть':'Cerrar','this.parentNode.remove()','chip'))
 box.onclick=()=>box.remove()
 root.appendChild(box)
}
let ru=0,review=false
function save(){localStorage.setItem('ruta-pdf-2019',JSON.stringify(state))}
function shuffled(a){
 a=a.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
const errors=(current=false)=>(current?currentPool:archiveIds).filter(i=>countsFor(current)[i]?.wrong)
const btn=(text,action,cls='',off=false)=>`<button class="${cls}" onclick="${action}" ${off?'disabled':''}>${text}</button>`
const mode=(title,sub,act,c='',off=false)=>btn(`<span>${title}<small>${sub}</small></span>↗`,act,'mode '+c,off)
function show(html){root.innerHTML=html;window.scrollTo(0,0)}
const logo='<header><b class="logo"><svg width="34" height="34" viewBox="0 0 36 36"><path fill="#103c37" d="M18 0L36 18 18 36 0 18Z"/><path fill="#bdf584" d="M12 26V18Q12 12 19 12V8L26 14 19 20V16Q16 16 16 19V26Z"/></svg>Ruta B1</b><small>BUENOS AIRES</small></header>'
const road='<svg viewBox="0 0 160 160" preserveAspectRatio="xMidYMax meet"><circle cx="110" cy="54" r="34" fill="#f9d07a"/><path d="M0 140L32 76L50 90L94 56L160 94V160H0" fill="#377965"/><path d="M0 160L0 90L92 127L160 83V160" fill="#66a77c"/><path d="M33 175C38 117 163 132 86 87" fill="none" stroke="#103c37" stroke-width="34"/><path d="M33 175C38 117 163 132 86 87" fill="none" stroke="white" stroke-width="2" stroke-dasharray="9 7"/></svg>'
function home(){
 const s=state.s
 const rows=Object.values(state.counts),total=rows.reduce((n,x)=>n+x.n,0),hits=rows.reduce((n,x)=>n+x.ok,0)
 show(logo+`<section>${road}<small>Точность по архиву и пособию</small><strong>${total?Math.round(100*hits/total)+'%':'—'}</strong><small>Пройдено ${rows.length} из ${archiveIds.length}</small></section>`+
 (s?mode('Продолжить',s.exam?'Экзамен · Архив 2019 · время идёт':s.current?'Актуальные ПДД':'Тренировка','resume()','go')+btn(s.exam?'Завершить экзамен':'Завершить тренировку','askEnd()'):
 mode('Актуальные ПДД',currentPool.length+' проверенных заданий · отдельный прогресс','currentMenu()','go')+
 mode('Тренировка','10 вопросов · оригинал CABA 2019','start(0)')+
 mode('По темам','По номеру, по разделам или по пособию','topicMenu()')+
 mode('Экзамен','Архив 2019 · 40 вопросов · 45 минут · от 34','start(1)')+
 mode('Работа над ошибками · архив и пособие',errors().length?'Осталось повторить · '+errors().length:'Ошибок пока нет','start(2)',errors().length?'':'disabled',!errors().length)+
 btn('Статистика <span></span> →','stats()'))+
 '<details><summary>О вопросах и источниках</summary><p>Буэнос-Айрес · CABA · B1. Испанские вопросы и варианты в тренировке и экзамене взяты из Preguntas de examen, Categoría B (июнь 2019). Ответы проверяются по архиву. Отдельные правила изменились. Перевод и комментарии отделены от оригинала. В № 385 отмечены оба варианта, оценка не выставляется. Источник иллюстраций — тот же PDF. Номера присвоены по порядку. В разделе тем доступны ещё 70 заданий по пособию GCBA. В отдельном режиме «Актуальные ПДД» используются только задания, сверенные с указанными официальными источниками; это неполная подборка, а не действующий экзаменационный банк. Это учебная база. Совпадение с действующим экзаменом не подтверждено. Для загородных дорог указан федеральный контекст. Местные правила могут отличаться.</p>29.12.2026 · Версия 0.3.0<br>Данные сохраняются на устройстве.</details>')
}
function currentMenu(){
 const rows=Object.values(state.currentCounts),total=rows.reduce((n,x)=>n+x.n,0),hits=rows.reduce((n,x)=>n+x.ok,0)
 show(btn('← Главная','home()','chip')+'<h1>Актуальные ПДД</h1><section><small>Точность ответов</small><strong>'+
  (total?Math.round(100*hits/total)+'%':'—')+'</strong><small>Пройдено '+rows.length+' из '+currentPool.length+'</small></section>'+
  '<p>Проверенная подборка на '+reviewedOn+'. Это учебные задания, а не полный действующий банк экзамена. Источники указаны после ответа. Статистика не смешивается с архивом.</p>'+
  mode('Тренироваться','10 вопросов из проверенной подборки','startCurrent(false)','go')+
  mode('Работа над ошибками',errors(true).length?'Осталось повторить · '+errors(true).length:'Ошибок пока нет','startCurrent(true)','',!errors(true).length)+
  '<details><summary>Официальные источники</summary><p>'+Object.values(currentSources).map(src=>escapeText(src.title)+'<br><small>'+escapeText(src.url)+'</small>').join('</p><p>')+'</p></details>')
}
function startCurrent(repeat){
 if(state.s)return
 const list=shuffled(repeat?errors(true):currentPool)
 if(!repeat)list.sort((a,b)=>(state.currentCounts[a]?.n||0)-(state.currentCounts[b]?.n||0))
 if(!list.length)return
 state.s={current:true,exam:false,end:0,pos:0,items:list.slice(0,repeat?list.length:10).map(id=>({id,order:bank[id].ref?orderFor(id):shuffled(orderFor(id)),pick:null}))}
 resume()
}
function start(type,topic){
 if(state.s)return
 let list=shuffled(type===2?errors():topic===undefined?pool:topics[topic].list)
 if(type===1)list=list.filter(id=>answer(id)!==null)
 if(type===0)list.sort((a,b)=>(state.counts[a]?.n||0)-(state.counts[b]?.n||0))
 if(!list.length)return
 state.s={exam:type===1,end:type===1?Date.now()+2700000:0,pos:0,
 items:list.slice(0,[10,40,bank.length][type]).map(id=>({id,order:bank[id].ref?orderFor(id):shuffled(orderFor(id)),pick:null}))}
 resume()
}
function resume(){ru=0;review=false;save();question()}
function record(item){
 const counts=countsFor(!!state.s?.current)
 const c=counts[item.id]||(counts[item.id]={n:0,ok:0})
 if(answer(item.id)===null){c.viewed=true;return}
 c.n++;c.wrong=!correct(item)
 if(!c.wrong)c.ok++
}
function expired(){
 if(state.s?.exam&&Date.now()>=state.s.end){finish(true);return true}
 return false
}
function tick(){
 if(expired())return
 let clock=document.querySelector('#clock')
 if(clock&&state.s?.exam){
  let sec=Math.ceil((state.s.end-Date.now())/1000)
  clock.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 }
}
function pick(value){
 if(expired()||review)return
 let s=state.s,item=s.items[s.pos]
 if(!s.exam&&item.pick!==null)return
 item.pick=value
 if(!s.exam)record(item)
 save();question()
}
function move(d){
 if(expired())return
 let s=review?state.last:state.s
 if(s.pos+d===s.items.length)return review?result():finish(false)
 s.pos+=d;ru=0;save();question()
}
function toggleTranslation(){
 if(expired())return
 ru=1-ru
 question()
 const heading=root.querySelector('h2')
 if(heading && root.scrollHeight>window.innerHeight)
  heading.scrollIntoView({block:'start'})
}
function question(){
 if(expired())return
 const s=review?state.last:state.s, item=s.items[s.pos], data=bank[item.id]
 const t=(es,r)=>ru?r:es, answered=item.pick!==null,feedback=review||(!s.exam&&answered)
 const last=s.pos===s.items.length-1
 let title=review?t('Repaso','Разбор'):s.exam?t('Examen · Archivo 2019','Экзамен · Архив 2019'):t('Práctica','Тренировка')
 if(s.current)title+=t(' · Normas vigentes',' · Актуальные ПДД')
 const changed=archiveOnly[data.ref]
 const info=s.current?currentInfo.get(item.id):changed
 const source=info&&currentSources[info.source]
 const sourceText=source?'<small>'+t('Fuente revisada','Проверенный источник')+' '+reviewedOn+' · '+escapeText(source.title)+'</small>':''
 const note=changed&&!s.current?changed.note:data.note
 const warning=changed&&!s.current?'<aside>'+t('Solo archivo: la normativa cambió. La respuesta se evalúa con la clave de 2019.','Только архив: правила изменились. Ответ оценивается по ключу 2019 года.')+'</aside>':''
 show(`<header>${btn('← '+t('Volver','Назад'),review?'result()':'home()','chip')}</header>
 <div class="row"><b>${title}</b><span id="clock"></span>${s.pos+1} / ${s.items.length}</div>
 <progress value="${s.pos+1}" max="${s.items.length}"></progress>
 ${data.ref?'<div class="ref">'+t('Archivo 2019 · pág. ','Архив 2019 · стр. ')+data.page+' · № '+data.ref+'</div>':s.current?'<div class="ref">'+t('Ejercicio didáctico','Учебное задание')+'</div>':''}
 ${warning}
 <h2>${escapeText(data.q[ru])}</h2>
 ${pictures[data.ref-1]?'<img class="scene" onclick="enlarge()" alt="'+t('Ampliar imagen','Увеличить изображение')+'" src="data:image/webp;base64,'+pictures[data.ref-1]+'">':''}${data.shape?'<svg class="sign" viewBox="0 0 100 100">'+data.shape+'</svg>':''}`+
 item.order.map((v,i)=>{
  const cls=feedback&&v===answer(item.id)?'ok':item.pick===v?(feedback&&answer(item.id)!==null?'bad':'picked'):''
  const mark=cls==='ok'?'✓':cls==='bad'?'×':''
  const prefix=data.ref?(mark?'<i>'+mark+'</i>':''):'<i>'+(mark||'123'[i])+'</i>'
  return btn(prefix+'<span>'+escapeText(data.options[v][ru])+'</span>','pick('+v+')','opt '+cls,feedback)
 }).join('')+
 btn(t('На русский','Español'),'toggleTranslation()','translate')+
 (feedback?`<p><b>${answer(item.id)===null?t('Sin puntaje','Без оценки'):!answered?t('Sin respuesta','Нет ответа'):correct(item)?t('Correcto','Верно'):t('Incorrecto','Ошибка')}</b><small>${s.current?t('Respuesta contrastada con una fuente oficial','Ответ сверён с официальным источником'):data.ref?t('Clave del PDF de 2019 · pág.','По ключу PDF 2019 · стр.'):t('Manual GCBA · página PDF','Пособие GCBA · страница PDF')} ${!s.current?data.page:''}</small>${sourceText}</p>${note?'<aside>'+t('Nota de la aplicación','Комментарий приложения')+'<br>'+escapeText(note[ru])+'</aside>':""}`:'')+
 '<div class="row">'+((s.exam||review)&&s.pos?btn('←','move(-1)','chip'):'')+
 btn(last?t('Ver resultado','К результату'):t('Siguiente →','Далее →'),'move(1)','go',!review&&!answered)+'</div>')
 tick()
}
function askEnd(){
 show(logo+'<h2>Завершить досрочно?</h2><p>'+(state.s.exam?'Пропущенные вопросы будут засчитаны как ошибки.':'Сохранятся только данные по отвеченным вопросам.')+'</p>'+btn('Продолжить','resume()','go')+btn('Завершить','finish(false)'))
}
function finish(timeout){
 const s=state.s
 if(!s)return
 if(s.exam)s.items.forEach(record)
 else s.items=s.items.filter(x=>x.pick!==null)
 state.s=null
 if(!s.items.length){save();return home()}
 s.score=s.items.filter(correct).length
 s.graded=s.items.filter(x=>answer(x.id)!==null).length
 s.timeout=timeout;s.pos=0;state.last=s
 state.history.unshift({date:Date.now(),exam:s.exam,current:!!s.current,score:s.score,n:s.graded})
 save();result()
}
function result(){
 review=false
 const s=state.last
 show(logo+'<section><small>'+(s.timeout?'Время вышло · ':'')+(s.exam?(s.score>=34?'Экзамен сдан · Архив 2019':'Экзамен не сдан · Архив 2019'):s.current?'Актуальные ПДД · Тренировка завершена':'Архив и пособие · Тренировка завершена')+'</small><strong>'+(s.graded?s.score+' / '+s.graded:'Без оценки')+'</strong>'+(s.graded?'Правильных ответов':'')+(s.graded<s.items.length?'<small>№ 385 не учитывается</small>':'')+'</section>'+
 btn('Разобрать ответы','review=true;state.last.pos=0;ru=0;question()','go')+
 (errors(!!s.current).length?btn('Повторить все ошибки · '+errors(!!s.current).length,s.current?'startCurrent(true)':'start(2)'):'')+btn('На главную','home()'))
}
function stats(){
 const ex=state.history.filter(x=>x.exam)
 show(btn('← Главная','home()','chip')+'<h1>Статистика</h1><section><small>Сдано экзаменов · Архив 2019</small><strong>'+ex.filter(x=>x.score>=34).length+' / '+ex.length+'</strong>Ошибок архива и пособия · '+errors().length+'<br>Ошибок актуальных ПДД · '+errors(true).length+'</section>'+
 (state.last?btn('Разбор последней попытки','result()'):(previous?'История прежних версий сохранена. Для оригинальных вопросов статистика ведётся отдельно.':'Пока нет завершённых занятий.'))+
 [...state.history,...(previous?.history||[]).map(x=>({...x,legacy:true}))].map(x=>`<article class="row"><span>${x.legacy?'До обновления · ':''}${x.exam?'Экзамен · Архив 2019':x.current?'Актуальные ПДД':'Тренировка · архив и пособие'}<small>${new Date(x.date).toLocaleString('ru-RU')}</small></span><b>${x.n?x.score+' / '+x.n:'—'}</b></article>`).join(''))
}
setInterval(tick,500)
document.addEventListener('visibilitychange',tick)
if(!expired())home()
