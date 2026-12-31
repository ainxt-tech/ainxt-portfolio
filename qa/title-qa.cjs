const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const engine=process.argv[2], dims=[[320,568],[360,740],[390,844],[412,915],[768,1024],[844,390],[1280,800],[1440,900]];
const stops=[.288,.347,.447,.510,.581,.669,.713,.770,.825,.969,.999];
(async()=>{
 const browser=await ({chromium,firefox,webkit}[engine]).launch({headless:true});
 const issues=[],errors=[];
 try{
  const boot=await browser.newPage({viewport:{width:390,height:844}});
  await boot.route('**/assets/motion/**',async r=>{await new Promise(f=>setTimeout(f,1200));await r.continue()});
  await boot.addInitScript(()=>{window.bootHistory=[];const observer=new MutationObserver(()=>{if(document.documentElement){const c=document.documentElement.className;if(bootHistory.at(-1)!==c)bootHistory.push(c)}});observer.observe(document,{subtree:true,attributes:true,attributeFilter:['class'],childList:true})});
  await boot.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
  assert.equal(await boot.locator('#guide').evaluate(e=>getComputedStyle(e).display),'none','static guide flashed during boot');
  await boot.locator('html.motion:not(.booting)').waitFor({timeout:20000});
  assert.equal(await boot.locator('#guide').evaluate(e=>getComputedStyle(e).display),'none','guide flashed after boot');
  assert.equal(await boot.evaluate(()=>scrollY),0);
  console.log('BOOT PASS',await boot.evaluate(()=>bootHistory.filter(x=>x.split(' ').includes('motion'))));
  await boot.close();
  for(const lang of ['ar','en']){
   const useDims=lang==='ar'?dims:dims.filter(d=>[320,390,844,1280].includes(d[0]));
   const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
   await page.addInitScript(l=>localStorage.setItem('ainxt-language',l),lang);
   page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('http://127.0.0.1:8000/#lock',{waitUntil:'load'});
   await page.locator('#tour.active').waitFor({timeout:20000});
   for(const [w,h] of useDims){
    await page.setViewportSize({width:w,height:h});await page.waitForTimeout(120);
    for(const p of stops){
     const t=Date.now();
     await page.evaluate(p=>{const f=document.querySelector('#film'),s=document.querySelector('#stage');window.scrollTo({top:f.offsetTop+p*(f.offsetHeight-s.offsetHeight),behavior:'auto'})},p);
     try{await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.002,p,{timeout:2500})}catch(e){issues.push(lang+' '+w+'x'+h+' '+p+' scroll timeout');continue}
     const elapsed=Date.now()-t;
     const a=await page.evaluate(()=>{
      const d=document.querySelector('#tour-description'),v=document.querySelector('#photo-stage'),copy=document.querySelector('#tour-copy'),r=v.getBoundingClientRect(),font=parseFloat(getComputedStyle(d).fontSize),cr=copy.getBoundingClientRect(),out=[];
      if(font<16.7)out.push('description too small '+font);
      if(r.width<115||r.height<115)out.push('photo too small '+r.width);
      if(document.documentElement.scrollWidth>innerWidth+2)out.push('horizontal overflow');
      for(const el of [...copy.querySelectorAll('h2,h3,#tour-description,#tour-actions button,#tour-actions a')].filter(e=>e.getClientRects().length)){
       const q=el.getBoundingClientRect();
       if(q.bottom>innerHeight+2||q.top<0||q.right>innerWidth+2||q.left<-2)out.push('clipped '+el.tagName+' '+el.textContent.slice(0,24)+' '+JSON.stringify(q.toJSON()));
       if(el.matches('button,a')&&q.height<43.5)out.push('small touch target');
       if(el.matches('button,a')){const hit=document.elementFromPoint(q.x+q.width/2,q.y+q.height/2);if(!hit||!(hit===el||el.contains(hit)))out.push('blocked button '+el.textContent)}
      }
      return out;
     });
     issues.push(...a.map(x=>lang+' '+w+'x'+h+' '+p+': '+x));
     if(elapsed>1800)issues.push(lang+' '+w+'x'+h+' '+p+' response '+elapsed+'ms');
    }
    console.log(engine,lang,w+'x'+h,issues.filter(x=>x.startsWith(lang+' '+w+'x'+h+' ')).length?'FAIL':'PASS');
   }
   await page.close();
  }
  console.log('issues',JSON.stringify(issues));console.log('page errors',JSON.stringify(errors));assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
