const { chromium, firefox, webkit } = require('playwright');
const assert = require('node:assert/strict');
const engine = process.argv[2];
const urls = {madar:'https://ainxt-tech.github.io/madar-knowledge/',afaaq:'https://ainxt-tech.github.io/radar/',social:'https://www.instagram.com/ai.nxt/'};
const steps = [
  ['cover', .510, '#madar-cover'],
  ['opening', .545, '#cover-swing'],
  ['spread', .581, '#photo-book'],
  ['closing', .620, '#cover-swing'],
  ['network', .669, '#information-network'],
  ['robot', .713, '#afaaq-robot'],
  ['car', .770, '#afaaq-car'],
  ['satellite', .825, '#afaaq-satellite'],
  ['signals', .864, '#share-card'],
  ['instagram', .969, '#photo-phone']
];
const dimensions = [[320,568],[360,640],[375,667],[390,844],[412,915],[430,932],[768,1024],[844,390],[1280,800],[1440,900]];
async function progress(page,p) {
  await page.evaluate(p=>{const film=document.querySelector('#film'),stage=document.querySelector('#stage');window.scrollTo({top:film.offsetTop+p*(film.offsetHeight-stage.offsetHeight),behavior:'auto'})},p);
  await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.0015,p,{timeout:6000});
  await page.waitForTimeout(100);
}
async function checkpoint(page,name,p,selector){
  await progress(page,p);
  return page.evaluate(({name,selector})=>{
    const issues=[],e=document.querySelector(selector),box=document.querySelector('#tour'),stage=document.querySelector('#stage'),photo=document.querySelector('#photo-stage'),r=photo.getBoundingClientRect();
    if(!box.classList.contains('active'))issues.push('tour inactive');
    if(Number(getComputedStyle(e).opacity)<.5)issues.push('scene not visible');
    if(r.width<110||r.height<110)issues.push('scene too small');
    if(document.documentElement.scrollWidth>innerWidth+2)issues.push('horizontal page overflow');
    if(stage.scrollWidth>stage.clientWidth+2)issues.push('horizontal stage overflow');
    for(const b of [...document.querySelectorAll('#tour-copy button:not([hidden]), #tour-copy a')].filter(b=>b.getClientRects().length&&getComputedStyle(b).display!=='none')){
      const a=b.getBoundingClientRect();
      if(a.top<-2||a.bottom>innerHeight+2||a.left<-2||a.right>innerWidth+2)issues.push('control clipped: '+b.textContent);
      if(a.height<43.5)issues.push('touch target under 44px');
      const h=document.elementFromPoint(a.x+a.width/2,a.y+a.height/2);
      if(!h||!(h===b||b.contains(h)))issues.push('control blocked: '+b.textContent);
    }
    if(name==='cover'){const qr=e.querySelector('.madar-qr');if(!qr.complete||!qr.naturalWidth)issues.push('QR not loaded')}
    if(name==='opening'||name==='closing'){if(!getComputedStyle(e).transform.startsWith('matrix3d'))issues.push('3D hinge not applied')}
    return issues;
  },{name,selector})
}
(async()=>{
  const browser=await ({chromium,firefox,webkit}[engine]).launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
    const errors=[],failed=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>{if(r.url().startsWith('http://127.0.0.1:8000'))failed.push(r.url()+': '+r.failure()?.errorText)});
    await page.goto('http://127.0.0.1:8000/?qa=browser#madar',{waitUntil:'load'});
    await page.locator('#tour.active').waitFor({timeout:15000});
    const failures=[];
    for(const [width,height] of dimensions){
      await page.setViewportSize({width,height});
      for(const [name,p,selector] of steps){try{let issues=await checkpoint(page,name,p,selector);for(const issue of issues)failures.push(width+'x'+height+' '+name+': '+issue)}catch(e){failures.push(width+'x'+height+' '+name+': '+e.message)}}
      console.log(engine,width+'×'+height,failures.filter(x=>x.startsWith(width+'x'+height+' ')).length?'FAIL':'PASS 10 checkpoints');
    }
    await page.setViewportSize({width:390,height:844});
    await progress(page,.510);
    for(const [from,to,button] of [[.510,.581,'#tour-next'],[.581,.669,'#tour-next'],[.669,.713,'#tour-next'],[.713,.770,'#tour-next'],[.770,.825,'#tour-next'],[.825,.969,'#tour-next'],[.969,.825,'#tour-prev']]){
      await page.locator(button).click();
      await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.0015,to,{timeout:7000});
      await page.waitForTimeout(100);
      console.log(engine,'navigation',from,'→',to,'PASS');
    }
    // Test orientation change and real touch-style portrait viewport separately.
    await page.setViewportSize({width:844,height:390});await page.waitForTimeout(150);
    await page.setViewportSize({width:390,height:844});await page.waitForTimeout(150);
    await progress(page,.969);
    assert.equal(await page.locator('#tour-actions a').first().getAttribute('href'),urls.social);
    const hrefs=await page.locator('#guide-madar a').all();assert.equal(await hrefs[0].getAttribute('href'),urls.madar);assert.equal(await page.locator('#guide-afaaq a').first().getAttribute('href'),urls.afaaq);
    assert.deepEqual(await page.evaluate(()=>[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)),[]);
    const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await reduced.goto('http://127.0.0.1:8000/#madar',{waitUntil:'load'});
    assert.equal(await reduced.locator('html').evaluate(e=>e.classList.contains('motion')),false);
    assert.equal(await reduced.locator('#guide-madar a').first().getAttribute('href'),urls.madar);
    await reduced.close();
    console.log(engine,'reduced motion and direct links PASS');
    if(failures.length)console.log(failures.join('\n'));
    assert.deepEqual(failures,[]);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
    console.log(engine,'COMPLETE: 100 stage checkpoints, 7 guided navigation checks; zero page errors');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
