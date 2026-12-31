const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const engine=process.argv[2];
const stages=[[.510,.581,'#tour-next','Book opening'],[.581,.669,'#tour-next','Book closing to knowledge network'],[.669,.713,'#tour-next','Network to robot'],[.713,.770,'#tour-next','Robot to smart car'],[.770,.825,'#tour-next','Car to satellite'],[.825,.969,'#tour-next','Satellite to Instagram'],[.969,.825,'#tour-prev','Reverse navigation']];
(async()=>{
 const browser=await ({chromium,firefox,webkit}[engine]).launch();
 try{
  for(const config of [{name:'mobile',viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,...(engine==='firefox'?{}:{isMobile:true})},{name:'desktop',viewport:{width:1280,height:800},deviceScaleFactor:1}]){
   const {name,...options}=config;const page=await browser.newPage(options);const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto('http://127.0.0.1:8000/#madar',{waitUntil:'load'});
   await page.waitForFunction(()=>Math.abs(Number(document.querySelector('#scrub').value)/1000-.510)<.0015,{},{timeout:15000});
   for(const [from,to,selector,label] of stages){
    await page.evaluate(()=>{const m={active:true,times:[],values:[]};window.__motionProbe=m;const probe=t=>{if(!m.active)return;m.times.push(t);m.values.push(Number(document.querySelector('#scrub').value)/1000);requestAnimationFrame(probe)};requestAnimationFrame(probe)});
    if(name==='mobile')await page.locator(selector).tap();else await page.locator(selector).click();
    await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.0015,to,{timeout:7000});
    const result=await page.evaluate(({from,to})=>{const m=window.__motionProbe;m.active=false;const times=m.times,values=m.values;let relevant=values.map((v,i)=>({v,i})).filter(x=>Math.abs(x.v-from)>.001 && Math.abs(x.v-to)>.001);const gaps=times.slice(1).map((t,i)=>t-times[i]).sort((a,b)=>a-b);const unique=new Set(relevant.map(x=>x.v)).size;return{frames:times.length,positions:unique,p95Ms:Math.round(gaps[Math.floor(gaps.length*.95)]||0),medianMs:Math.round(gaps[Math.floor(gaps.length*.5)]||0),maxMs:Math.round(gaps.at(-1)||0),reversals:values.filter((v,i)=>i&&((to>from&&v<values[i-1]-.002)||(to<from&&v>values[i-1]+.002))).length}}, {from,to});
    console.log(engine,name,label,JSON.stringify(result));
    assert.ok(result.positions>=12,'too few actual animated positions: '+label);
    assert.ok(result.p95Ms<=100,'slow 95th percentile frame interval: '+label);
    assert.equal(result.reversals,0,'unexpected motion reversal: '+label);
    await page.waitForTimeout(80);
   }
   assert.deepEqual(errors,[]);
   console.log(engine,name,'PASS: all seven timed transitions');
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
