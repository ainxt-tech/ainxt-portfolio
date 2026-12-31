const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const engine=process.argv[2];
(async()=>{
 const browser=await ({chromium,firefox,webkit}[engine]).launch({headless:true});
 try{
 for(const [width,height] of [[320,568],[390,844],[412,915],[768,1024],[844,390],[1280,800],[1440,900]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.addInitScript(()=>{
   const tagged=new WeakMap(),ctx=CanvasRenderingContext2D.prototype,ft=ctx.fillText,di=ctx.drawImage;
   window.doorTrace={last:0,ar:0,en:0};
   ctx.fillText=function(text,...args){if(text==='بيت القفل'||text==='Lock House')tagged.set(this.canvas,text==='بيت القفل'?'ar':'en');return ft.call(this,text,...args)};
   ctx.drawImage=function(source,...args){const lang=tagged.get(source);if(lang){tagged.set(this.canvas,lang);if(this.canvas.id==='view'){window.doorTrace[lang]++;window.doorTrace.last=performance.now()}}return di.call(this,source,...args)};
  });
  await page.goto('http://127.0.0.1:8000/#lock',{waitUntil:'load'});await page.locator('#tour.active').waitFor({timeout:15000});
  for(const p of [.195,.207,.224,.250,.265,.288,.318]){
   const before=await page.evaluate(()=>doorTrace.ar);
   await page.evaluate(p=>{const f=document.querySelector('#film'),s=document.querySelector('#stage');window.scrollTo({top:f.offsetTop+p*(f.offsetHeight-s.offsetHeight),behavior:'auto'})},p);
   await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#scrub').value)/1000-p)<.0018,p,{timeout:10000});await page.waitForTimeout(160);
   if(p<.266){assert.ok(await page.evaluate(n=>doorTrace.ar>n,before),'labelled plate not drawn at '+p)}
   if(p===.265){
    const n=await page.evaluate(()=>{const canvas=document.querySelector('#view'),r=StoryTour.entryRect(),s=canvas.width/canvas.clientWidth,g=canvas.getContext('2d'),patch=g.getImageData(Math.floor((r.x+.29*r.w)*s),Math.floor((r.y+.26*r.h)*s),Math.floor(r.w*.41*s),Math.floor(r.h*.15*s)).data;let count=0;for(let i=0;i<patch.length;i+=4){if(patch[i]>190&&patch[i+1]>175&&patch[i+2]>110&&patch[i]>patch[i+2]+18)count++}return count});
    assert.ok(n>15,'Canvas title absent near full-safe handoff '+n);console.log('title pixels',n);
   }
   if(p>=.288)assert.ok(await page.locator('#photo-closed .safe-name').textContent().then(x=>x.includes('بيت القفل')));
  }
  assert.deepEqual(errors,[]);console.log('PASS',engine,width,height,'laptop, perspective approach, handoff, physical door');await page.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
