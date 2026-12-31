'use strict';
(() => {
 const root=document.documentElement, stage=document.getElementById('stage'), film=document.getElementById('film'), canvas=document.getElementById('view');
 const c=canvas.getContext('2d',{alpha:false}), opening=document.getElementById('opening'), ending=document.getElementById('ending'), play=document.getElementById('play'), playText=document.getElementById('play-text'), range=document.getElementById('scrub'), restart=document.getElementById('restart'), instruction=document.getElementById('instruction'), brand=document.getElementById('brand');
 const mq=matchMedia('(prefers-reduced-motion:reduce)');
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
 const ease=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x)};
 const logLerp=(a,b,t)=>Math.exp(lerp(Math.log(a),Math.log(b),t));
 const hero=new Image(), lab=new Image(), orb=new Image();
 hero.src='assets/hero.webp';lab.src='assets/room-ainxt.webp';orb.src='assets/orb.webp';
 let W=0,H=0,D=1,shown=0,target=0,raf=0,playing=false,autoStart=0,autoFrom=0,animated=false,isReady=false;
 let mobile=false,labImage,labSpec,chapterMove=0,moveState=null,drawnTour=false;
 let initialized=false,bootExpired=false,pendingJump=null,entryGeometry=null;
 const bootTimeout=setTimeout(()=>{bootExpired=true;root.classList.remove('booting')},15000);
 let scrollStart=0,scrollSpan=1,lastTickAt=0,navChapter=null,oldRange=-1;
 const navButtons=Array.from(document.querySelectorAll('.nav [data-jump]'));
 // Registration landmarks are the measured source pixels of the real photographed glass sphere.
 const heroDot={x:.629,y:.644};
 const desktopSpec={x:1278/1672,y:662/941,r:141/1672};
 const MATCH=.535, INTRO_END=.143, DURATION=110000;
 const panel=document.getElementById('project-panel'),panelContents=document.getElementById('panel-contents'),dialog=document.getElementById('dialog'),dialogBody=document.getElementById('dialog-body');
 const stops={home:0,lock:.288,madar:.510,afaaq:.713,social:.969};
 let lang='ar',currentPanel=null,panelW=0,panelH=0,dialogState=null,lastFocus=null;
 try{if(localStorage.getItem('ainxt-language')==='en')lang='en'}catch{}
 const L=(ar,en)=>lang==='ar'?ar:en;
 const esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function cover(im,px=.5,py=.5){
   const s=Math.max(W/im.naturalWidth,H/im.naturalHeight), w=im.naturalWidth*s,h=im.naturalHeight*s;
   return {s,w,h,x:(W-w)*px,y:(H-h)*py}
 }
 function photoAt(im,x,y,s){c.drawImage(im,x,y,im.naturalWidth*s,im.naturalHeight*s)}
 function details(){
   const base=cover(labImage,mobile?.86:.5,.5);base.vw=W;base.vh=H;
   const sx=labImage.naturalWidth*labSpec.x,sy=labImage.naturalHeight*labSpec.y,sr=labImage.naturalWidth*labSpec.r;
   const finX=base.x+sx*base.s,finY=base.y+sy*base.s;
   // The matching shot fills the view with the sphere's interior. The switch uses identical source pixels.
   const R=Math.hypot(W/2,H/2)*1.13;
   return {base,sx,sy,sr,finX,finY,R,matchScale:R/sr}
 }
 function inkFrame(p,d){
   const b=cover(hero,mobile?.67:.5,.5);
   const hx=hero.naturalWidth*heroDot.x,hy=hero.naturalHeight*heroDot.y;
   const ax=b.x+b.s*hx,ay=b.y+b.s*hy;
   const movement=ease(.075,.51,p), zoom=logLerp(1,4.9,ease(.07,.50,p)), s=b.s*zoom;
   let x=lerp(ax,W/2,movement), y=lerp(ay,H/2,movement);
   const iw=hero.naturalWidth*s,ih=hero.naturalHeight*s;
   const ox=clamp(x-hx*s,W-iw,0),oy=clamp(y-hy*s,H-ih,0);
   x=ox+hx*s;y=oy+hy*s;
   photoAt(hero,ox,oy,s);
   if(p<.13)return;
   const f=ease(.13,MATCH,p),r=logLerp(Math.max(2.65,2.5*b.s),d.R,f);
   // First fill the original ink point, then introduce only the actual sphere texture into that point.
   // The photographic ball and the pullback share the exact same coordinate and image scale at MATCH.
   c.save();
   const shadowFade=1-ease(.36,.50,p); if(shadowFade>.01){c.shadowColor='rgba(27,45,36,'+(shadowFade*.22)+')';c.shadowBlur=Math.min(28,r*.23);c.shadowOffsetX=Math.min(17,r*.12);c.shadowOffsetY=Math.min(25,r*.17)}
   c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='#17645c';c.fill();
   c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;c.shadowOffsetX=0;
   c.clip();
   const tint=ease(.18,.32,p);
   const merge=orb.naturalWidth?ease(.455,.530,p):1;
   if(merge<1){
     c.globalAlpha=tint;
     const os=r/(orb.naturalWidth*(431/1536));
     photoAt(orb,x-orb.naturalWidth*(765/1536)*os,y-orb.naturalHeight*(518/1024)*os,os);
   }
   // Only the texture inside the sphere is matched to the final photograph; the surrounding shot never dissolves.
   c.globalAlpha=tint*merge;
   const ts=r/d.sr;photoAt(labImage,x-d.sx*ts,y-d.sy*ts,ts);
   c.restore();
 }
 function pullback(p,d){
   const f=ease(MATCH,.94,p),s=logLerp(d.matchScale,d.base.s,f);
   const x=lerp(W/2,d.finX,f),y=lerp(H/2,d.finY,f);
   // At MATCH, these coordinates are IDENTICAL to the last fully expanded ink-frame texture.
   const ox=clamp(x-d.sx*s,W-labImage.naturalWidth*s,0),oy=clamp(y-d.sy*s,H-labImage.naturalHeight*s,0);
   photoAt(labImage,ox,oy,s);
 }
 function opacity(el,v){el.style.opacity=String(v);el.style.visibility=v<.012?'hidden':'visible'}
 function panelState(p){
   if(p<.302)return {id:null,a:0,text:0};
   // Keep the physical editorial column in place once the tour enters the workspace.
   // Only its text changes while the single camera moves.
   const a=ease(.302,.345,p);
   const intervals=[['lock',.302,.455],['madar',.455,.637],['afaaq',.637,.813],['social',.813,1.05]];
   for(const [id,from,to] of intervals)if(p<to){
      const text=(id==='lock'?ease(.328,.35,p):ease(from,from+.035,p))*(id==='social'?1:1-ease(to-.022,to,p));
      return {id,a,text}
   }
   return {id:'social',a:1,text:1}
 }
 const summaries={
  lock:{
   label:['تنظيم الملفات','File organization'],name:['بيت القفل','Lock House'],
   desc:['برنامج مكتبي لتنظيم ملفات المؤسسة في خزائن رقمية مستقلة.','A desktop application for organizing institutional files in separate digital vaults.'],
   benefits:[['كلمة مرور خاصة لكل خزنة.','A separate password for each vault.'],['صلاحيات مستقلة للمدير والموظف.','Separate administrator and staff access.']]
  },
  madar:{
   label:['العلوم والتعليم','Science & education'],name:['مدار المعرفة','Madar Knowledge'],
   desc:['مرصد مفتوح يقرّب العلوم والأبحاث والابتكار من المعلم والطالب.','An open observatory connecting teachers and students with science, research and innovation.'],
   benefits:[['مسابقات وفرص وأخبار علمية في مكان واحد.','Competitions, opportunities and science news in one place.'],['أفكار وتجارب يمكن توظيفها في التعليم.','Ideas and experiments to use in teaching.']]
  },
  afaaq:{
   label:['متابعة التقنية','Technology intelligence'],name:['آفاق التقنية','Afaaq Tech'],
   desc:['مرصد يجمع جديد التقنية والذكاء الاصطناعي والروبوتات من مصادر عالمية.','A radar for technology, AI and robotics news from international sources.'],
   benefits:[['أخبار مصنّفة تسهّل متابعة المستجدات.','Categorized news for easier discovery.'],['اختصر وقت التنقل بين مواقع الأخبار.','Spend less time switching between news sites.']]
  },
  social:{
   label:['حساب تعليمي وثقافي','Educational & cultural account'],name:['المعرفة للجميع','Knowledge for everyone'],
   desc:['عبر حساب ai.nxt أشارك أفكارًا وتجارب تجعل التقنية والعلوم أقرب إلى حياتنا.','Through ai.nxt I share ideas and experiments that bring science and technology closer to everyday life.'],
   benefits:[['تبسيط مفاهيم الذكاء الاصطناعي والتقنية.','Accessible explanations of AI and technology.'],['معارف علمية وأفكار وتجارب للاستفادة والتعلّم.','Science insights, ideas and experiments to learn from.']]
  }
 };
 function renderPanel(id){
   if(!id){panelContents.innerHTML='';return}
   const info=summaries[id],p=projects.find(x=>x.id===id);
   const pair=a=>esc(L(...a));
   const benefits='<ul class="panel-benefits">'+info.benefits.map(b=>'<li>'+pair(b)+'</li>').join('')+'</ul>';
   let actions;
   if(id==='social'){
     actions='<a class="solid-button" href="https://www.instagram.com/ai.nxt/" target="_blank" rel="noopener noreferrer">'+L('تابع ai.nxt على إنستغرام','Follow ai.nxt on Instagram')+'</a><a class="outline-button" href="https://wa.me/96894050877" target="_blank" rel="noopener noreferrer">'+L('تواصل عبر واتساب','Contact on WhatsApp')+'</a>';
   }else if(p.link){
     actions='<a class="solid-button" href="'+esc(p.link)+'" target="_blank" rel="noopener noreferrer">'+L('زيارة المنصة','Visit platform')+'</a><button class="text-button" data-project="'+id+'">'+L('التفاصيل والواجهة','Details & preview')+'</button>';
   }else{
     actions='<button class="solid-button" data-project="lock">'+L('استكشف البرنامج','Explore application')+'</button>';
   }
   panelContents.innerHTML='<p class="kicker">'+pair(info.label)+'</p><h2>'+pair(info.name)+'</h2><p class="panel-desc">'+pair(info.desc)+'</p>'+benefits+'<div class="panel-actions">'+actions+'</div>'+(id==='lock'?'<p class="credit">'+L('مشروع مشترك بين مسعود العبدلي ويونس العامري.','Joint project by Masoud Al Abdali and Younis Al Amri.')+'</p>':'');
 }
 function updatePanel(id,a,ta){
   if(id!==currentPanel){currentPanel=id;renderPanel(id)}
   panel.style.setProperty('--panel',a);
   panel.style.setProperty('--content-alpha',ta);
   panel.classList.toggle('visible',a>.004);panel.classList.toggle('ready',a>.90&&ta>.80);panel.inert=a<.90||ta<.80;
   document.querySelectorAll('.nav [data-jump]').forEach(el=>el.classList.toggle('active',id===el.dataset.jump&&a>.5))
 }
 function frame(p){
   if(!animated||!labImage||!W)return;
   const tourNow=p>=.266,ip=clamp(p/INTRO_END);
   // Once the photo-based tour is visible, stop touching the full-screen canvas.
   if(!tourNow||!drawnTour){
    c.setTransform(D,0,0,D,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    c.fillStyle='#f3efe5';c.fillRect(0,0,W,H);
    if(!tourNow){const d=details();
     if(p<.143){if(ip<MATCH)inkFrame(ip,d);else pullback(ip,d)}
     else LabWorld.enter(c,p,W,H,d.base,p>=.222?(entryGeometry||(entryGeometry=StoryTour.entryRect())):null,lang);
    }
   }
   drawnTour=tourNow;
   opacity(opening,p<INTRO_END?1-ease(.015,.115,ip):0);
   opacity(ending,ease(.88,.99,ip)*(1-ease(.160,.181,p)));
   StoryTour.render(p,lang);
   const activeChapter=StoryTour.chapter(p);
   if(navChapter!==activeChapter){navChapter=activeChapter;navButtons.forEach(el=>el.classList.toggle('active',activeChapter===el.dataset.jump))}
   stage.classList.toggle('inside',ip>.39&&ip<.72&&p<INTRO_END);
   const rangeValue=Math.round(p*1000);
   if(oldRange!==rangeValue){oldRange=rangeValue;range.value=String(rangeValue);range.setAttribute('aria-valuetext',Math.round(p*100)+'٪')}
   const label=p>=.995?L('اكتملت الرحلة · أعد التجربة متى شئت','Journey complete · replay whenever you like'):L('مرّر لاكتشاف الرحلة · أو اختر مشروعًا','Scroll to explore · or select a project');
   if(instruction.textContent!==label)instruction.textContent=label;
 }
 // Cache document geometry at resize; scroll sampling must not force a layout each frame.
 function metrics(){scrollStart=film.getBoundingClientRect().top+window.scrollY;scrollSpan=Math.max(1,film.offsetHeight-stage.offsetHeight)}
 function readProgress(){return clamp((window.scrollY-scrollStart)/scrollSpan)}
 function go(p){window.scrollTo({top:scrollStart+clamp(p)*scrollSpan,behavior:'auto'})}
 function schedule(){if(!raf)raf=requestAnimationFrame(tick)}
 function tick(now){
   raf=0;
   if(!animated)return;
   const dt=lastTickAt?clamp(now-lastTickAt,8,120):16.67;lastTickAt=now;
   if(moveState){
     const m=moveState,f=ease(0,m.duration,now-m.t0);
     shown=target=lerp(m.start,m.end,f);
     go(shown);
     frame(shown);
     if(f>=1){moveState=null}else schedule();
     return;
   }
   if(playing){
     const q=clamp(autoFrom+(now-autoStart)/DURATION);
     go(q);target=q;shown=q;
     if(q>=1)stop();
   }else{
     target=readProgress();
     // Time-based easing remains responsive even when a phone misses frames.
     const tau=Math.abs(target-shown)>.12?24:(target>=.266&&shown>=.266?34:66);
     shown=Math.abs(target-shown)<.00065?target:lerp(shown,target,1-Math.exp(-dt/tau));
   }
   frame(shown);
   if(playing||Math.abs(target-shown)>.0006)schedule();
 }
 function resize(){
   if(!initialized)return;
   entryGeometry=null;
   const oldY=scrollStart+target*scrollSpan,actualY=window.scrollY;
   metrics();
   const rect=stage.getBoundingClientRect(),nw=Math.max(1,rect.width),nh=Math.max(1,rect.height),nd=Math.min(devicePixelRatio||1,1.5);
   if(W===nw&&H===nh&&D===nd&&canvas.width===Math.round(nw*nd)&&canvas.height===Math.round(nh*nd))return;
   // A scroll may arrive while the address bar, viewport or orientation is
   // changing. Respect the new scroll rather than sending the visitor back.
   const previousProgress=W&&H&&animated?(Math.abs(actualY-oldY)>8?readProgress():target):null;
   W=nw;H=nh;mobile=W<760&&H>W;
   labImage=lab;labSpec=desktopSpec;
   panelW=panel.offsetWidth;panelH=panel.offsetHeight;
   D=nd;canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);drawnTour=false;
   if(animated&&previousProgress!==null){shown=target=previousProgress;go(previousProgress)}
   else shown=target=readProgress();
   if(animated)frame(shown)
 }
 function setup(){
   if(!initialized)return;
   isReady=hero.complete&&hero.naturalWidth&&lab.complete&&lab.naturalWidth&&LabWorld.isReady();
   animated=!!(c&&isReady&&!mq.matches&&!bootExpired);
   root.classList.toggle('motion',animated);root.classList.toggle('reduce',mq.matches);root.classList.remove('booting');
   entryGeometry=null;
   if(animated){metrics();resize();frame(shown);schedule()}
   else{stop();opacity(opening,1);opacity(ending,0);StoryTour.render(0,lang)}
 }
 function stop(){chapterMove++;moveState=null;playing=false;play.classList.remove('playing');playText.textContent=L('تشغيل','Play');play.setAttribute('aria-label',L('تشغيل الرحلة','Play journey'))}
 function playSequence(){
   if(!animated)return;
   if(playing){stop();return;}
   let from=readProgress();
   if(from>.99){go(0);from=0;shown=0;frame(0)}
   playing=true;autoFrom=from;autoStart=performance.now();play.classList.add('playing');playText.textContent=L('إيقاف','Pause');play.setAttribute('aria-label',L('إيقاف الرحلة','Pause journey'));schedule();
 }
 function reset(){if(!initialized&&!bootExpired)pendingJump="home";stop();LiveWorks.resumeGuidance();if(animated){go(0);shown=0;frame(0)}else window.scrollTo({top:0,behavior:'auto'})}
 function jump(where,updateHash=true){
   if(!initialized&&!bootExpired){pendingJump=where;if(updateHash)history.replaceState(null,'','#'+where);return}
   stop();LiveWorks.resumeGuidance();if(dialog.open)dialog.close();
   if(animated){const p=stops[where]??0;shown=target=p;frame(p);go(p)}
   else if(where==='home'){window.scrollTo({top:0,behavior:'auto'})}
   else{document.getElementById('guide-'+where)?.scrollIntoView({behavior:'auto'})}
   if(updateHash)history.replaceState(null,'','#'+where)
 }
 function translate(){
   root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
   document.querySelectorAll('[data-ar][data-en]').forEach(el=>el.textContent=el.dataset[lang]);
   document.querySelectorAll('[data-ar-label][data-en-label]').forEach(el=>el.setAttribute('aria-label',el.dataset[lang+'Label']));
   document.querySelectorAll('[data-language]').forEach(el=>{el.textContent=L('EN','AR');el.setAttribute('aria-label',L('English','العربية'))});
   document.getElementById('menu').setAttribute('aria-label',L('القائمة','Menu'));
   document.getElementById('close-dialog').setAttribute('aria-label',L('إغلاق','Close'));
   renderPanel(currentPanel);if(dialogState)renderDialog();entryGeometry=null;if(animated)frame(shown)
 }
 function toggleLang(){lang=L('en','ar');try{localStorage.setItem('ainxt-language',lang)}catch{}translate()}
 function demoHtml(s){
   const adm=s.role==='admin',v=s.vault;
   return '<div class="demo-box"><h3>'+L('محاكاة صلاحيات الخزائن','Vault role simulation')+'</h3><p>'+L('تجربة توضيحية فقط؛ لا تطلب كلمة مرور ولا تصل إلى ملفات جهازك.','Illustrative only; no passwords or access to device files.')+'</p><div class="demo-roles"><button data-role="employee" aria-pressed="'+(!adm)+'">'+L('موظف','Employee')+'</button><button data-role="admin" aria-pressed="'+adm+'">'+L('مدير','Administrator')+'</button></div><div class="demo-vaults"><button data-vault="a" aria-pressed="'+(v==='a')+'">'+L('خزنة الموظف','Employee vault')+'</button><button data-vault="b" aria-pressed="'+(v==='b')+'">'+L('خزنة أخرى','Other vault')+'</button></div><button class="solid-button" data-test-access>'+L('اختبر الوصول','Test access')+'</button><div class="demo-result" aria-live="polite">'+(s.tested?(adm||v==='a'?L('الدور يسمح بالوصول. في البرنامج الفعلي تُطلب كلمة مرور الخزنة.','Role allows access. The real application requires the vault password.'):L('الوصول غير مسموح لهذه الخزنة.','Access to this vault is not allowed.')):L('اختر الدور والخزنة.','Select the role and vault.'))+'</div></div>'
 }
 function renderDialog(){
   if(!dialogState)return;
   const s=dialogState;
   if(s.kind==='menu'){
    dialogBody.innerHTML='<div class="dialog-content"><h2 id="dialog-title">'+L('القائمة','Menu')+'</h2><div class="dialog-menu">'+[['home','البداية','Home'],['lock','بيت القفل','Lock House'],['madar','مدار المعرفة','Madar Knowledge'],['afaaq','آفاق التقنية','Afaaq Tech'],['social','ai.nxt والتواصل','ai.nxt & contact']].map(([k,a,b])=>'<button data-jump="'+k+'">'+L(a,b)+'</button>').join('')+'<button data-language>'+L('English','العربية')+'</button><button data-privacy>'+L('الخصوصية','Privacy')+'</button></div></div>';
   }else if(s.kind==='tour'){
    const d=StoryTour.detail();
    dialogBody.innerHTML='<div class="dialog-content"><h2 id="dialog-title">'+esc(d.title)+'</h2><p>'+esc(d.description)+'</p><div class="dialog-actions">'+d.actions+'</div></div>';
   }else if(s.kind==='privacy'){
    dialogBody.innerHTML='<div class="dialog-content"><h2 id="dialog-title">'+L('الخصوصية','Privacy')+'</h2><p>'+L('الموقع ثابت، لا يطلب تسجيل الدخول ولا يجمع بيانات من نموذج. يحفظ اختيار اللغة على جهازك فقط. روابط المنصات وإنستغرام وواتساب تفتح خدمات خارجية وفق سياساتها.','This static portfolio does not collect form data. Your language preference is stored on this device only. Platform, Instagram and WhatsApp links open external services governed by their own policies.')+'</p></div>';
   }else{
    const p=projects.find(p=>p.id===s.id);if(!p)return;
    const T=o=>esc(o[lang]);
    const entries=[[L('التحدي','Challenge'),p.problem],[L('الحل','Solution'),p.solution],[L('دوري','My role'),p.role],[L('القيمة','Value'),p.value]];
    dialogBody.innerHTML='<div class="dialog-content"><p class="dialog-kicker">'+T(categories[p.cat])+'</p><h2 id="dialog-title">'+T(p.name)+'</h2><p>'+T(p.desc)+'</p>'+(p.link?'<div class="dialog-actions"><a class="solid-button" href="'+esc(p.link)+'" target="_blank" rel="noopener noreferrer">'+L('زيارة المنصة','Visit platform')+'</a></div>':'')+'<figure class="project-photo"><img src="assets/'+esc(p.image)+'" alt="'+T(p.imageNote)+'"><figcaption>'+T(p.imageNote)+'</figcaption></figure><div class="case-grid">'+entries.map(([h,b])=>'<section><h3>'+esc(h)+'</h3><p>'+T(b)+'</p></section>').join('')+'</div>'+(p.id==='lock'?demoHtml(s):'')+'</div>'
   }
 }
 function openDialog(kind,id){stop();if(!dialog.open)lastFocus=document.activeElement;dialogState={kind,id,role:'employee',vault:'a',tested:false};renderDialog();if(!dialog.open)dialog.showModal();document.getElementById('close-dialog').focus()}
 document.addEventListener('click',e=>{
   const el=e.target.closest('button,a');if(!el)return;
   if(el.dataset.tourgo){
    e.preventDefault();stop();LiveWorks.resumeGuidance();
    const start=el.dataset.bridgeStart?Math.max(shown,Number(el.dataset.bridgeStart)):shown,end=Number(el.dataset.tourgo),duration=Number(el.dataset.tourd)||(el.dataset.tourbridge==='yes'?1500:650);
    // One animation loop owns scroll progress. This prevents two RAF loops fighting during navigation.
    moveState={start,end,duration,t0:performance.now()};schedule();
   }
   else if(el.dataset.jump){e.preventDefault();jump(el.dataset.jump)}
   else if(el.hasAttribute('data-tour-info'))openDialog('tour');
   else if(el.dataset.project)openDialog('project',el.dataset.project);
   else if(el.id==='menu')openDialog('menu');
   else if(el.hasAttribute('data-language'))toggleLang();
   else if(el.hasAttribute('data-privacy'))openDialog('privacy');
   else if(el.id==='close-dialog')dialog.close();
   else if(dialogState?.kind==='project'){
    if(el.dataset.role){dialogState.role=el.dataset.role;dialogState.tested=false;renderDialog();document.querySelector('[data-role="'+dialogState.role+'"]').focus()}
    if(el.dataset.vault){dialogState.vault=el.dataset.vault;dialogState.tested=false;renderDialog();document.querySelector('[data-vault="'+dialogState.vault+'"]').focus()}
    if(el.hasAttribute('data-test-access')){dialogState.tested=true;renderDialog();document.querySelector('[data-test-access]').focus()}
   }
 });
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{dialogState=null;if(lastFocus?.isConnected&&!lastFocus.closest('[inert]'))lastFocus.focus({preventScroll:true})});
 play.addEventListener('click',playSequence);restart.addEventListener('click',reset);brand.addEventListener('click',e=>{e.preventDefault();reset()});
 range.addEventListener('input',()=>{stop();shown=target=Number(range.value)/1000;go(shown);frame(shown)});
 document.addEventListener('tour-interact',()=>{stop();});
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',resize,{passive:true});
 // Legacy browsers with overflow:hidden may scroll sticky layers when a form gets focus.
 // The demo's own .live-scroll remains the only nested scrollable region.
 [stage,document.getElementById('tour'),document.getElementById('tour-visual')].forEach(box=>box.addEventListener('scroll',()=>{if(box.scrollTop||box.scrollLeft){box.scrollTop=0;box.scrollLeft=0}},{passive:true}));
 window.addEventListener('hashchange',()=>{const key=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(stops,key))jump(key,false)});
 ['wheel','touchstart'].forEach(k=>window.addEventListener(k,e=>{if(!e.target.closest('.controls'))stop()},{passive:true}));
 window.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)&&(playing||moveState)&&e.target!==play)stop()});
 mq.addEventListener?mq.addEventListener('change',setup):mq.addListener(setup);
 
 const decoded=im=>typeof im.decode==='function'?im.decode().catch(()=>{}):new Promise(resolve=>{if(im.complete)resolve();else{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true})}});
 const finishStartup=()=>{if(initialized)return;initialized=true;clearTimeout(bootTimeout);setup();const hash=pendingJump||location.hash.slice(1);if(stops[hash]!==undefined&&hash!=='home')jump(hash,false)};
 Promise.all([decoded(hero),decoded(lab),decoded(orb),LabWorld.ready,StoryTour.ready]).then(finishStartup,()=>{bootExpired=true;finishStartup()});
 translate();
})();
