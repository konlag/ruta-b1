from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':360,'height':740})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_default_timeout(2000)
 page.goto((Path('web/index.html').resolve()).as_uri())
 ev=page.evaluate
 assert ev('bank.length===536 && bank.every(x=>[2,3].includes(x.options.length) && [0,1].every(i=>x.q[i] && x.options.every(v=>v[i]) && new Set(x.options.map(v=>v[i])).size===x.options.length))')
 page.screenshot(path='/tmp/ruta.png')
 page.get_by_text("По темам",exact=False).first.click()
 assert page.locator(".topic").count()==13
 ev("home()")
 page.get_by_text('Тренировка',exact=False).first.click()
 ev('state.s.items[0].id=70;state.s.items[0].order=orderFor(70);question()')
 page.locator('.opt').first.click()
 page.get_by_text('На русский').click()
 assert ev("document.querySelector('h2').textContent===bank[state.s.items[0].id].q[1]")
 page.reload()
 page.get_by_text('Продолжить',exact=False).click()
 assert page.locator('.ok').count()==1
 ev('move(1);state.s.items[1]={id:70,order:[0,1],pick:null};pick(1);finish(false);start(2)')
 assert ev('state.s.items.length>0')
 ev('while(state.s){pick(answer(state.s.items[state.s.pos].id));move(1)}')
 assert ev('errors().length===0')
 for score in [33,34]:
  ev('start(1)')
  assert ev('new Set(state.s.items.map(x=>x.id)).size===40')
  assert ev("state.s.items.every(x=>bank[x.id].ref&&answer(x.id)!==null)")
  ev('for(let i=0;i<40;i++){let k=answer(state.s.items[i].id);pick(i<'+str(score)+'?k:(k+1)%2);if(document.querySelector(".ok"))throw Error("feedback");move(1)}')
  assert ('Экзамен сдан' in page.inner_text('main'))==(score==34)
 ev('start(1);state.s.end=Date.now()-1;save()')
 page.reload()
 assert ev('state.last.timeout && errors().length>=40')
 assert not errors,errors
 print('PASS')
 assert ev('pool.length===460 && topics.flatMap(t=>t.list).length===530')
 assert ev('bank.slice(70,530).every((q,i)=>q.ref===i+1 && q.page>=1 && q.page<=153)')
 assert ev('Object.keys(pictures).length===275')
 assert ev("""async ()=>{
   for(let i of ids){
    state.s={exam:false,items:[{id:i,order:orderFor(i),pick:null}],pos:0}
    for(ru of [0,1]){
     question()
     if(document.querySelector('h2').textContent!==bank[i].q[ru]||
       [...document.querySelectorAll('.opt span')].some((el,k)=>el.textContent!==bank[i].options[k][ru]))throw Error('text mismatch '+i)
     let img=document.querySelector('.scene')
     if(img){await img.decode();if(!img.naturalWidth)return false}
     if(!!img!==!!pictures[i-70]||document.querySelectorAll('.opt').length!==bank[i].options.length||document.documentElement.scrollWidth>360)throw Error('render '+i)
    }
   }
   return true
 }""")
 ev('ru=1;state.s.items[0]={id:265,order:orderFor(265),pick:null};question();enlarge()')
 assert page.locator('.zoom img').count()==1
 page.locator('.zoom button').click()
 assert not errors,errors
 print('PASS: 536 tasks x 2 languages, media and zoom')
 ev('state.s=null;start(0,12)')
 assert ev('state.s.items.every(x=>!bank[x.id].ref)')
 ev('state.s=null;start(0,11)')
 assert ev('state.s.items.every(x=>bank[x.id].ref>=407)')
 ev('state.s.items[0]={id:167,order:orderFor(167),pick:null};pick(0);ru=1;question()')
 assert '29/2024' in page.inner_text('main')
 page.screenshot(path='/tmp/feedback.jpg',full_page=True)
 ev('state.s=null;home()')
 page.screenshot(path='/tmp/home.jpg',full_page=True)
 print('PASS: topics, exam pool and translated notes')
 for mode in ('start(0)','start(1)','review=true;state.last.pos=0;ru=0;question()'):
  ev('state.s=null;'+mode)
  assert ev("document.querySelector('.translate').previousElementSibling===[...document.querySelectorAll('.opt')].at(-1)")
  page.locator('.translate').click()
  assert ev("ru===1 && document.querySelector('.translate').textContent==='Español'")
  page.locator('.translate').click()
  assert ev("ru===0")
  if not ev('review'):
   page.locator('.opt').first.click()
   chosen=ev('state.s.items[0].pick')
   page.locator('.translate').click()
   assert ev('state.s.items[0].pick')==chosen
   ev('move(1)')
   assert ev('ru===0')
 ev("review=false;state.s=null;start(0);state.s.items[0]={id:265,order:orderFor(265),pick:null};question()")
 page.screenshot(path='/tmp/quiz.png',full_page=True)
 assert not errors,errors
 print('PASS: translation placement, choice persistence, reset and review')
 ev("state.s=null;topicMenu()")
 page.locator('#number').fill('385')
 page.get_by_text('Открыть',exact=True).click()
 assert page.locator('.opt').count()==2
 page.locator('.opt').first.click()
 assert page.locator('.ok,.bad').count()==0
 ev('move(1)')
 assert ev('state.last.graded===0 && !errors().includes(454)')
 for n,terminal in [(182,'c.'),(446,'D.')]:
  ev('topicMenu()')
  page.locator('#number').fill(str(n))
  page.get_by_text('Открыть',exact=True).click()
  assert page.locator('.opt').last.text_content().startswith(terminal)
  page.screenshot(path=f'/tmp/q{n}.png',full_page=True)
  ev('pick(0);move(1)')
 assert ev("""()=>{
  for(const id of pool){
   const row=bank[id]
   for(const pick of orderFor(id)){
    state.s={exam:false,items:[{id,order:orderFor(id),pick}],pos:0}
    question()
    const el=[...document.querySelectorAll('.opt')]
    if(el.findIndex(x=>x.classList.contains('ok'))!==(row.key??-1))throw Error('key '+row.ref)
   }
  }
  return true
 }""")
 assert not errors,errors
 print('PASS: source numbering, literal text, marks and all 1311 answer positions')

 ev("state.s=null;home()")
 page.get_by_text("Актуальные ПДД",exact=False).first.click()
 assert page.get_by_text("Проверенная подборка",exact=False).count()==1
 assert ev("currentPool.length===22 && currentPool.every(id=>!archiveOnly[bank[id].ref] && answer(id)!==null)")
 assert ev("currentPool.every(id=>!bank[id].ref || bank[id].key!==null) && archiveIds.length===530")
 ev("startCurrent(false)")
 assert ev("state.s.current && state.s.items.length===10 && state.s.items.every(x=>currentPool.includes(x.id))")
 ev("state.s.items[0]={id:530,order:orderFor(530),pick:null};question()")
 assert page.locator('h2').text_content().startswith('En una calle común')
 page.locator('.opt').nth(1).click()
 assert ev("state.currentCounts[530].wrong && !state.counts[530] && errors(true).includes(530) && !errors().includes(530)")
 assert page.get_by_text("GCBA · Normas de estacionamiento",exact=False).count()==1
 page.locator('.translate').click()
 assert 'У обоих бордюров' in page.inner_text('main')
 page.reload()
 assert 'Актуальные ПДД' in page.inner_text('main')
 ev("resume();finish(false);startCurrent(true)")
 assert ev("state.s.current && state.s.items.every(x=>currentPool.includes(x.id))")
 ev("pick(0);finish(false)")
 assert ev("!errors(true).includes(530) && state.history[0].current")
 ev("topicMenu()")
 page.locator('#number').fill('298')
 page.get_by_text('Открыть',exact=True).click()
 assert 'Solo archivo' in page.inner_text('main')
 ev("pick(0)")
 assert ev("bank[state.s.items[0].id].key===2 && state.counts[state.s.items[0].id].wrong && !errors(true).some(id=>bank[id].ref===298)")
 assert '2019' in page.inner_text('main') and 'GCBA · Normas de estacionamiento' in page.inner_text('main')
 ev("finish(false);topicMenu()")
 page.locator('#number').fill('108')
 page.get_by_text('Открыть',exact=True).click()
 ev("pick(0)")
 assert "cinco años" in page.inner_text('main')
 assert "60.000 km" in page.inner_text('main') # original answer is unchanged
 assert not errors,errors
 print('PASS: independent reviewed practice, sources, archive scoring, obsolete parking and VTO, persistence')
