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
 assert ev('bank.length===70 && bank.every(x=>x.options.length===3 && [0,1].every(i=>x.q[i] && x.options.every(v=>v[i]) && new Set(x.options.map(v=>v[i])).size===3))')
 page.screenshot(path='/tmp/ruta.png')
 page.get_by_text('Тренировка',exact=False).first.click()
 page.locator('.opt').first.click()
 page.get_by_text('На русский').click()
 assert ev("document.querySelector('h2').textContent===bank[state.s.items[0].id].q[1]")
 page.reload()
 page.get_by_text('Продолжить',exact=False).click()
 assert page.locator('.ok').count()==1
 ev('move(1);pick(1);finish(false);start(2)')
 assert ev('state.s.items.length>0')
 ev('while(state.s){pick(0);move(1)}')
 assert ev('errors().length===0')
 for score in [33,34]:
  ev('start(1)')
  assert ev('new Set(state.s.items.map(x=>x.id)).size===40')
  ev('for(let i=0;i<40;i++){pick(i<'+str(score)+'?0:1);if(document.querySelector(".ok"))throw Error("feedback");move(1)}')
  assert ('Экзамен сдан' in page.inner_text('main'))==(score==34)
 ev('start(1);state.s.end=Date.now()-1;save()')
 page.reload()
 assert ev('state.last.timeout && errors().length>=40')
 assert not errors,errors
 print('PASS')
