const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const engine=process.argv[2];
const dims=[[320,568],[390,844],[412,915],[768,1024],[844,390],[1280,800],[1440,900]];
const scenes=[['safe',.288,'بيت القفل','#photo-closed'],['open',.347,'بيت القفل','#photo-open'],['files',.457,'بيت القفل','#folder-documents'],['book',.510,'مدار المعرفة','#madar-cover'],['spread',.581,'مدار المعرفة','#photo-book'],['robot',.713,'آفاق التقنية','#afaaq-robot'],['car',.770,'آفاق التقنية','#afaaq-car'],['satellite',.825,'آفاق التقنية','#afaaq-satellite'],['social',.969,'ai.nxt','#photo-phone']];
(async()=>{
 const browser=await ({chromium,firefox,webkit}[engine]).launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1});
 const errors=[],issues=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8000/#lock',{waitUntil:'load'});
 await page.locator('#tour.active').waitFor({timeout:15000});
 for(const [width,height] of dims){
  await page.setViewportSize({width,height});
  await page.waitForTimeout(120);
  for(const [name,p,label,selector] of scenes){
   try{
    const sceneP=name==='files'?.447:p;
    await page.evaluate(p=>{const f=document.querySelector('#film'),s=document.querySelector('#stage');window.scrollTo({top:f.offsetTop+p*(f.offsetHeight-s.offsetHeight),behavior:'auto'})},sceneP);
    await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.002,p===.457?.447:p,{timeout:5000});
    await page.waitForTimeout(130);
    const list=await page.evaluate(({name,label,selector})=>{
     let a=[],h=document.querySelector('#tour-chapter'),sub=document.querySelector('#tour-title'),photo=document.querySelector('#photo-stage'),r=photo.getBoundingClientRect();
     if(document.querySelector('#tour-prev,#tour-next,.tour-navigation'))a.push('previous/next controls still present');
     if(h.textContent!==label&&name!=='files')a.push('chapter '+h.textContent);
     if(parseFloat(getComputedStyle(h).fontSize)<=parseFloat(getComputedStyle(sub).fontSize)*1.3)a.push('title not dominant');
     if(r.width<110||r.height<110)a.push('photo too small '+r.width);
     if(document.documentElement.scrollWidth>innerWidth+2)a.push('horizontal overflow');
     for(const b of [...document.querySelectorAll('#tour-copy button:not([hidden]), #tour-copy a')].filter(x=>x.getClientRects().length&&getComputedStyle(x).display!=='none')){
      const v=b.getBoundingClientRect();
      if(v.top<-2||v.bottom>innerHeight+2||v.left<-2||v.right>innerWidth+2)a.push('control clipped '+b.textContent+' '+JSON.stringify(v.toJSON()));
      if(v.height<43.5)a.push('touch target under 44px');
      const hit=document.elementFromPoint(v.x+v.width/2,v.y+v.height/2);
      if(!hit||!(hit===b||b.contains(hit)))a.push('control blocked '+b.textContent);
     }
     if(name==='robot'){
      const q=document.querySelector('.afaaq-qr-plate>img');if(!q.complete||!q.naturalWidth)a.push('QR missing');
      if(q.getBoundingClientRect().width<26)a.push('QR tiny');
      if(![...document.querySelectorAll('#tour-actions a')].some(a=>a.href==='https://ainxt-tech.github.io/radar/'))a.push('bad Afaaq link');
     }
     if(name==='safe'&&!document.querySelector('#photo-closed .safe-name').textContent.includes('برنامج يصنع خزنة لحماية ملفاتك'))a.push('safe title missing');
     if(name==='files'&&!document.querySelector('#doc-front').textContent.includes('احمِ ملفاتك الخاصة'))a.push('file text missing');
     return a
    },{name,label,selector});
    issues.push(...list.map(x=>width+'x'+height+' '+name+': '+x));
   }catch(e){issues.push(width+'x'+height+' '+name+': '+e.message)}
  }
  console.log(engine,width+'x'+height,issues.filter(x=>x.startsWith(width+'x'+height+' ')).length?'FAIL':'PASS 9 scenes');
 }
 assert.equal(await page.locator('#guide-afaaq .guide-qr-link').getAttribute('href'),'https://ainxt-tech.github.io/radar/');
 console.log('issues',JSON.stringify(issues));assert.deepEqual(issues,[]);assert.deepEqual(errors,[]);console.log('PASS all project headings, QR, and touch control checkpoints');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
