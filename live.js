'use strict';
const LiveWorks=(()=>{
 const root=document.getElementById('live-demo');
 let current='',scene=-1,language='ar',page='',query='',filter='',source='',savedOnly=false,limit=12,detail=null,scrollY=0,manual=false,forceGuide=false;
 const saved={madar:new Set(),afaaq:new Set()};
 let role='admin',vaultSeq=2,activeVault=1,openFile=-1,lockPage='home',lockError='',deleteTarget=null;
 const vaults=[{id:1,name:['خزنة المعلم','Teacher’s vault'],files:[['خطط الدروس','Lesson plans'],['أوراق العمل','Worksheets'],['ملفات التقويم','Assessment files'],['مصادر التدريس','Teaching resources']]}];
 const t=(ar,en)=>language==='ar'?ar:en;
 const val=x=>Array.isArray(x)?t(x[0],x[1]):String(x??'');
 const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const safeUrl=x=>{try{const u=new URL(x);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return''}};
 const srcLink=(u,label)=>safeUrl(u)?'<a class="live-link" href="'+esc(safeUrl(u))+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':'';
 const B=(text,action,value='',cls='live-btn',extra='')=>'<button type="button" class="'+cls+'" data-live="'+action+'" data-value="'+esc(value)+'" '+extra+'>'+esc(text)+'</button>';
 const icon='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 5 10v12c0 12 7 20 19 24 12-4 19-12 19-24V10L24 3Zm1 6 12 4v9c0 8-4 14-12 18V9Z"/></svg>';
 const labels={
   madar:{home:['الرئيسية','Home'],teacher:['عالم المعلم','Teacher'],study:['عالم الطالب','Student'],lab:['المختبر العالمي','Labs'],opportunity:['الفرص والفعاليات','Opportunities'],research:['الأبحاث','Research'],innovation:['الابتكار','Innovation'],news:['المرصد العالمي','News'],family:['عالم الأسرة','Family'],visual:['المكتبة','Library']},
   afaaq:{home:['الرئيسية','Home'],news:['أخبار التقنية','News'],explore:['المجالات التقنية','Fields'],tools:['أدوات وتطبيقات','Tools & apps'],papers:['أبحاث وابتكارات','Research']}
 };
 const bridgeButton=(label,end,start)=>'<button type="button" class="live-btn primary" data-tourgo="'+end+'" data-tourbridge="yes" data-bridge-start="'+start+'">'+esc(label)+'</button>';
 const homeUrls={madar:'https://ainxt-tech.github.io/madar-knowledge/',afaaq:'https://ainxt-tech.github.io/radar/',social:'https://www.instagram.com/ai.nxt/'};
 const pageName=s=>val(labels[current]?.[s]||s);
 function setManual(value){
  manual=!!value&&current!=='social';
  root.classList.toggle('manual-mode',manual);
  const button=root.querySelector('[data-live-mode]');
  if(button){
   button.textContent=manual?t('متابعة الجولة','Continue tour'):t('جرّب بنفسك','Try it yourself');
   button.setAttribute('aria-pressed',String(manual));
   button.title=manual?t('العودة إلى التمرير بين مراحل المشروع','Return to scrolling through the journey'):t('تفعيل التمرير والتفاعل داخل المشروع','Enable scrolling and interaction inside the project');
  }
 }
 function interaction(){if(current!=='social')setManual(true);document.dispatchEvent(new CustomEvent('tour-interact'))}
 function viewport(){return root.querySelector('.live-scroll')}
 function keepPosition(){scrollY=viewport()?.scrollTop||0}
 function restorePosition(){if(viewport())viewport().scrollTop=scrollY}
 function navHtml(){
   const items=current==='madar'?['home','teacher','lab','opportunity','study','research','innovation','news']:['home','news','explore','tools','papers'];
   return '<div class="live-nav" role="navigation" aria-label="'+t('أقسام المشروع','Project sections')+'"><label class="live-mobile-nav"><span>'+t('القسم','Section')+'</span><select id="live-nav-select" aria-label="'+t('اختر قسم المشروع','Choose project section')+'">'+items.map(k=>'<option value="'+esc(k)+'" '+(page===k&&!savedOnly?'selected':'')+'>'+esc(pageName(k))+'</option>').join('')+'<option value="saved" '+(savedOnly?'selected':'')+'>'+t('المحفوظات','Saved')+' ('+saved[current].size+')</option></select></label><div class="live-desktop-nav">'+items.map(k=>B(pageName(k),'nav',k,'live-btn','aria-current="'+(page===k&&!savedOnly)+'"')).join('')+B(t('المحفوظات','Saved')+' '+saved[current].size,'saved','','live-btn','aria-current="'+savedOnly+'"')+'</div></div>'

 }
 function shell({name,logo='',body,foot='',nav='',badge=t('جرّب بنفسك','Try it yourself'),cls=''}) {
   return '<div class="live-shell '+cls+'" dir="'+(language==='ar'?'rtl':'ltr')+'"><div class="live-toolbar"><div class="live-brand">'+(logo?'<img src="'+esc(logo)+'" alt="">':'')+esc(name)+'</div>'+(current==='social'?'<span class="live-badge">'+esc(badge)+'</span>':'<button type="button" class="live-badge live-mode" data-live-mode aria-pressed="false">'+esc(t('جرّب بنفسك','Try it yourself'))+'</button>')+'</div>'+nav+'<div class="live-scroll" tabindex="0" aria-label="'+t('محتوى التجربة','Demo content')+'">'+body+'</div>'+(foot?'<div class="live-foot">'+foot+'</div>':'')+'</div>'
 }
 function resetFilters(){query='';filter='';source='';savedOnly=false;limit=12;detail=null;scrollY=0}
 function setPage(v){page=v;resetFilters();paint()}
 function defaultPage(id,i){if(id==='madar')return ({4:'home',5:'teacher',6:'opportunity',7:'lab'})[i]||'home';if(id==='afaaq')return ({8:'home',9:'news',10:'tools',11:'news'})[i]||'home';return 'home'}
 function allEntries(){
  return current==='madar'?[...LIVE_DATA.madar.items,...LIVE_DATA.madar.news]:LIVE_DATA.radar.items
 }
 function pool(){
  const all=allEntries();
  if(savedOnly)return all.filter(x=>saved[current].has(x.id));
  if(current==='madar'){
    if(page==='teacher')return all.filter(x=>['lab','teacher'].includes(x.kind));
    if(page==='home')return all.filter(x=>['lab','study','teacher','innovation'].includes(x.kind));
    return all.filter(x=>x.kind===page)
  }
  if(page==='tools')return all.filter(x=>['tool','repo','model','release'].includes(x.kind));
  if(page==='papers')return all.filter(x=>x.kind==='paper');
  return all.filter(x=>x.kind==='news');
 }
 function norm(s){return String(s||'').normalize('NFKD').toLowerCase().replace(/[\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا')}
 function matches(x){return (!filter||x.category===filter)&&(!source||(x.source||x.country)===source)&&(!query||norm([x.title,x.desc,x.category,x.source,x.country,x.access].join(' ')).includes(norm(query.trim())))}
 function options(values,selected){return '<option value="">'+t('الكل','All')+'</option>'+[...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar')).map(x=>'<option value="'+esc(x)+'" '+(x===selected?'selected':'')+'>'+esc(x)+'</option>').join('')}
 function filtersHtml(){
  const items=pool();
  return '<div class="live-filters"><label>'+t('ابحث داخل المشروع','Search this project')+'<input id="live-query" type="search" value="'+esc(query)+'" placeholder="'+t('عنوان، موضوع، مصدر…','Title, topic, source…')+'" autocomplete="off"></label><label>'+t('المجال','Topic')+'<select id="live-filter">'+options(items.map(x=>x.category),filter)+'</select></label><label>'+t(current==='madar'?'الدولة أو المصدر':'المصدر',current==='madar'?'Country or source':'Source')+'<select id="live-source">'+options(items.map(x=>x.source||x.country),source)+'</select></label></div>'
 }
 function card(x){
  const held=saved[current].has(x.id);
  return '<article class="live-card"><div class="live-card-meta"><span class="live-chip">'+esc(x.category||'')+'</span><span>'+esc(x.source||x.country||'')+'</span></div><h4 dir="auto">'+esc(x.title)+'</h4><p dir="auto">'+esc(x.desc||'')+'</p><div class="live-card-actions">'+B(t('التفاصيل','Details'),'detail',x.id,'live-btn')+B(held?t('✓ محفوظ','✓ Saved'):t('حفظ','Save'),'toggle-save',x.id,'live-save','aria-pressed="'+held+'"')+'</div></article>'
 }
 function resultMarkup(){
  const all=pool().filter(matches);
  return '<div class="live-results-head"><span>'+all.length+' '+t('نتيجة من بيانات المشروع','results from project data')+'</span>'+(query||filter||source?B(t('مسح الفلاتر','Clear filters'),'clear','','live-btn'):'')+'</div>'+
    (all.length?'<div class="live-grid">'+all.slice(0,limit).map(card).join('')+'</div>':'<p class="sub">'+t('لا توجد نتائج مطابقة. جرّب كلمة أخرى.','No matching results. Try another word.')+'</p>')+
    (all.length>limit?B(t('عرض المزيد','Show more'),'more','','live-btn live-load'):'')
 }
 function detailMarkup(){
   const x=allEntries().find(v=>v.id===detail);if(!x)return '';
   const held=saved[current].has(x.id);
   return '<div class="live-detail" role="region" aria-label="'+t('التفاصيل','Details')+'">'+B(t('العودة إلى النتائج','Back to results'),'close-detail')+'<span class="live-chip">'+esc(x.category||'')+'</span><h3 dir="auto">'+esc(x.title)+'</h3><p dir="auto">'+esc(x.desc||'')+'</p><p>'+esc([x.source,x.country,x.language,x.access,x.date?.slice(0,10)].filter(Boolean).join(' · '))+'</p>'+(x.kind==='opportunity'?'<p class="sub">'+t('تحقق من المواعيد وشروط المشاركة لدى الجهة المنظمة.','Confirm dates and participation with the organizer.')+'</p>':'')+'<div class="live-card-actions">'+srcLink(x.url,t('افتح المصدر الأصلي','Open original source'))+B(held?t('إزالة من المحفوظات','Remove from saved'):t('احفظ','Save'),'toggle-save',x.id,'live-save','aria-pressed="'+held+'"')+B(t('نسخ رابط المصدر','Copy source link'),'copy',x.id,'live-btn')+'</div><p class="live-status" aria-live="polite"></p></div>'
 }
 function portal(){
  const madar=current==='madar',name=madar?t('مدار المعرفة','Madar Knowledge'):t('آفاق التقنية','Afaaq Tech');
  const start=page==='home'&&!savedOnly;
  let body='';
  if(start){
    body+='<div class="live-hero '+current+'"><h3>'+esc(name)+'</h3><p>'+esc(madar?t('مرصد عالمي للعلوم والتعليم والابتكار والفرص','Global science, learning and innovation observatory'):t('بوابتك اليومية إلى عالم التقنية','Your daily gateway to technology'))+'</p>'+B(madar?t('اكتشف عالم المعلم','Explore teacher resources'):t('تصفّح أخبار التقنية','Browse tech news'),'nav',madar?'teacher':'news')+'</div>'
    if(madar)body+='<div class="live-content"><div class="live-roles">'+['teacher','study','lab','opportunity'].map(k=>B(pageName(k),'nav',k)).join('')+'</div></div>';
  }
  if(!madar&&page==='explore'&&!savedOnly){
    body+='<div class="live-content"><h3>'+t('استكشف المجالات التقنية','Explore technology fields')+'</h3><div class="live-roles">'+[...new Set(pool().map(x=>x.category))].map(k=>B(k,'category',k)).join('')+'</div></div>';
  }else{
    body+='<div class="live-content"><h3>'+esc(savedOnly?t('قائمة القراءة','Reading list'):start?t('استكشف المحتوى','Explore content'):pageName(page))+'</h3>'+filtersHtml()+'<div id="live-results">'+resultMarkup()+'</div></div>';
  }
  if(!savedOnly&&((madar&&['teacher','lab'].includes(page))||(!madar&&['news','tools'].includes(page)))){
    body+='<div class="live-content">'+bridgeButton(madar?t('التقنية — انتقل إلى آفاق التقنية','Technology — Explore Afaaq Tech'):t('التواصل الاجتماعي — اكتشف ai.nxt','Social media — Explore ai.nxt'),madar?.713:.969,madar?.602:.825)+'</div>';
  }
  const foot='<span>'+t('لقطة بيانات حقيقية · 30 ديسمبر 2026','Real data snapshot · Dec 30, 2026')+'</span><a href="'+homeUrls[current]+'" target="_blank" rel="noopener noreferrer">'+t('النسخة المحدّثة','Live platform')+'</a>';
  return shell({name,logo:madar?'':'assets/afaaq-live-logo.webp',body,nav:navHtml(),foot})+detailMarkup()
 }
 function selectedVault(){return vaults.find(v=>v.id===activeVault)||vaults[0]}
 function allowed(v){return role==='admin'||v.id===1}
 function actionLock(){
  let body='<div class="lock-window">';
  if(lockPage==='home'){
   body+='<div class="lock-intro">'+icon+'<h3>'+t('بيت القفل','Lock House')+'</h3><p>'+t('خزائن رقمية مستقلة','Independent digital vaults')+'</p></div>';
   body+='<div class="lock-role"><span>'+t('الدور التجريبي','Demo role')+'</span><div>'+B(t('المدير','Admin'),'role','admin','live-tab','aria-pressed="'+(role==='admin')+'"')+B(t('الموظف','Employee'),'role','employee','live-tab','aria-pressed="'+(role==='employee')+'"')+'</div></div>';
   body+=B(t('＋  إنشاء خزنة جديدة','＋ Create vault'),'lock-nav','create','lock-action primary',role==='admin'?'':'disabled')+B(t('فتح خزنة موجودة','Open existing vault'),'lock-nav','list','lock-action')+B(t('حذف خزنة — للأدمن فقط','Delete vault — admin only'),'lock-nav','delete','lock-action danger',role==='admin'?'':'disabled')
  }else {
   body+=B(t('القائمة الرئيسية','Main menu'),'lock-nav','home')+'<div class="lock-section">';
   if(lockPage==='create'){
    body+='<h3>'+t('إنشاء خزنة تجريبية','Create a demo vault')+'</h3><p class="sub">'+t('اكتب اسمًا لخزنة افتراضية. لا تدخل أي كلمة مرور أو بيانات شخصية.','Name a sample vault. Do not enter passwords or personal data.')+'</p><form class="lock-form" id="vault-form"><label>'+t('اسم الخزنة','Vault name')+'<input id="vault-name" maxlength="50" required autocomplete="off" placeholder="'+t('مثال: خزنة المعلم','Example: Teacher’s vault')+'"></label><button type="submit" class="lock-action primary">'+t('إنشاء الخزنة','Create vault')+'</button></form><div class="lock-error" aria-live="polite">'+esc(lockError)+'</div>';
   }else if(lockPage==='list'||lockPage==='delete'){
    body+='<h3>'+t(lockPage==='delete'?'إدارة الخزائن':'اختر خزنة',lockPage==='delete'?'Manage vaults':'Choose a vault')+'</h3><div class="lock-role"><span>'+t('جرّب الصلاحيات','Try permissions')+'</span><div>'+B(t('المدير','Admin'),'role','admin','live-tab','aria-pressed="'+(role==='admin')+'"')+B(t('الموظف','Employee'),'role','employee','live-tab','aria-pressed="'+(role==='employee')+'"')+'</div></div><div class="lock-list">';
    body+=vaults.map(v=>'<div class="lock-item"><b>'+esc(val(v.name))+'</b>'+B(lockPage==='delete'?t('حذف','Delete'):allowed(v)?t('فتح','Open'):t('غير متاح','Locked'),lockPage==='delete'?'delete-vault':'open-vault',v.id,'live-btn',(!allowed(v)||lockPage==='delete'&&role!=='admin')?'disabled':'')+'</div>').join('');
    if(!vaults.length)body+='<p>'+t('لا توجد خزائن تجريبية.','No sample vaults.')+'</p>';
    body+='</div>';
    if(deleteTarget!==null)body+='<div class="lock-confirm">'+t('حذف هذه الخزنة التجريبية فقط؟','Delete this sample vault only?')+' '+B(t('تأكيد','Confirm'),'confirm-delete',deleteTarget,'live-btn')+B(t('إلغاء','Cancel'),'cancel-delete','','live-btn')+'</div>';
   }else if(lockPage==='open'){
    const v=selectedVault();
    if(v){body+='<h3>'+esc(val(v.name))+'</h3><p class="sub">'+t('افتح أحد المجلدات النموذجية:','Open a sample folder:')+'</p><div class="lock-files">'+v.files.map((f,i)=>'<button class="lock-file" data-live="file" data-value="'+i+'">▰ '+esc(val(f))+'<span>'+t('مجلد تجريبي','Sample folder')+'</span></button>').join('')+'</div>';
    if(openFile>=0&&v.files[openFile])body+='<div class="lock-note"><b>'+esc(val(v.files[openFile]))+'</b><p>'+t('هذا المجلد توضيحي. في التطبيق الفعلي ستظهر الملفات التي أضفتها إلى خزنتك.','This is a sample folder. The actual program displays the files added to your vault.')+'</p>'+B(t('إغلاق المعاينة','Close preview'),'close-file')+'</div>';
    body+=B(t('العودة للخزائن','Return to vaults'),'lock-nav','list')+bridgeButton(t('المعلّم — اكتشف مدار المعرفة','Teacher — Explore Madar Knowledge'),.510,.415);
    }else body+='<p>'+t('أنشئ خزنة أولًا.','Create a vault first.')+'</p>';
   }
   body+='</div>';
  }
  body+='<div class="lock-note">'+t('محاكاة آمنة داخل الموقع: بيانات مؤقتة فقط، ولا تشفير فعلي ولا وصول لملفات جهازك.','Safe in-page simulation: temporary demo data only. No actual encryption or access to your device files.')+'</div></div>';
  return shell({name:t('بيت القفل','Lock House'),body,badge:t('محاكاة تفاعلية','Interactive simulation'),cls:'live-lock',foot:'<span>'+t('مسعود العبدلي · يونس العامري','Masoud Al Abdali · Younis Al Amri')+'</span>'})
 }
 function social(){
  return shell({name:'ai.nxt',cls:'live-social',badge:t('حساب تعليمي','Educational account'),body:'<div class="social-profile"><img src="assets/afaaq-live-logo.webp" alt="ai.nxt"><h3 dir="ltr">@ai.nxt</h3>'+srcLink(homeUrls.social,t('زيارة حساب إنستغرام','Visit Instagram profile'))+'</div>'})
 }

 function paint(preserve=false){
  if(preserve)keepPosition();
  root.innerHTML=current==='lock'?actionLock():current==='social'?social():portal();
  if(detail&&root.querySelector('.live-detail'))root.querySelector('.live-shell').inert=true;
  setManual(manual);restorePosition()
 }
 function updateResults(){const results=root.querySelector('#live-results');if(results)results.innerHTML=resultMarkup()}
 function render(id,i,l,opacity){
  root.hidden=false;root.style.opacity=String(opacity);root.style.pointerEvents=opacity>.9?'auto':'none';root.inert=opacity<.9;
  const projectChanged=current!==id,stageChanged=scene!==i,languageChanged=language!==l;
  if(!projectChanged&&!stageChanged&&!languageChanged&&!forceGuide)return;
  // Crossing a story boundary means the visitor is continuing the journey.
  // Personal vaults and saved entries remain intact; only the displayed scene changes.
  const guided=projectChanged||forceGuide||stageChanged;
  if(guided)setManual(false);
  forceGuide=false;
  current=id;scene=i;language=l;
  if(guided){
   resetFilters();page=defaultPage(id,i);
   if(id==='lock'){
    lockPage=({0:'home',1:'create',2:'list',3:'open'})[i]||'home';lockError='';deleteTarget=null;openFile=-1;
    if(i===1)role='admin';if(i===3){activeVault=vaults.find(v=>v.id===1)?.id||vaults[0]?.id||0}
   }
  }
  if(guided)paint();
  else if(languageChanged)paint(true);
 }
 function hide(){root.hidden=true;root.inert=true;current='';scene=-1;setManual(false)}
 function resumeGuidance(){setManual(false);forceGuide=true}
 // In guided mode the page is the only scroller. In exploration mode, native
 // inner scrolling is allowed until its edge, where the wheel continues the story.
 const isControl=target=>target.closest('button:not([data-live-mode]),a,input,select,textarea');
 root.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  if(detail&&e.target.closest('.live-detail'))return;
  const box=e.target.closest('.live-scroll');
  if(manual&&box){
   const max=Math.max(0,box.scrollHeight-box.clientHeight);
   if((e.deltaY<0&&box.scrollTop>1)||(e.deltaY>0&&box.scrollTop<max-1))return;
  }
  // Explicit forwarding also works when a sticky ancestor would otherwise
  // consume the wheel gesture. Non-cancelable events keep native scroll chaining.
  if(e.cancelable){
   e.preventDefault();
   const units=e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1;
   window.scrollBy({top:e.deltaY*units,behavior:'auto'});
  }
 },{passive:false});
 root.addEventListener('pointerdown',e=>{if(isControl(e.target))interaction()},{passive:true});
 root.addEventListener('focusin',e=>{if(isControl(e.target))interaction()});
 root.addEventListener('click',e=>{
  const toggle=e.target.closest('[data-live-mode]');
  if(toggle){if(manual){setManual(false);if(detail){detail=null;paint()}else{scrollY=0;if(viewport())viewport().scrollTop=0}}else interaction();return}
  const b=e.target.closest('[data-live]');if(!b||b.disabled)return;interaction();const action=b.dataset.live,v=b.dataset.value;
  if(action==='nav'){setPage(v);return}
  if(action==='category'){page='news';resetFilters();filter=v;paint();return}
  if(action==='saved'){resetFilters();savedOnly=true;paint();return}
  if(action==='clear'){query='';source='';filter='';limit=12;paint();return}
  if(action==='more'){limit+=12;updateResults();return}
  if(action==='detail'){keepPosition();detail=v;paint();root.querySelector('.live-detail button')?.focus({preventScroll:true});return}
  if(action==='close-detail'){detail=null;paint();return}
  if(action==='toggle-save'){const s=saved[current];if(s.has(v))s.delete(v);else s.add(v);paint(true);return}
  if(action==='copy'){
   const x=allEntries().find(y=>y.id===v);const status=root.querySelector('.live-status');
   if(x&&safeUrl(x.url)&&navigator.clipboard?.writeText)navigator.clipboard.writeText(safeUrl(x.url)).then(()=>{if(status)status.textContent=t('تم نسخ الرابط','Link copied')}).catch(()=>{if(status)status.textContent=t('افتح المصدر لنسخ الرابط','Open source to copy URL')});else if(status)status.textContent=t('افتح المصدر لنسخ الرابط','Open source to copy URL');return
  }
  if(action==='role'){role=v;deleteTarget=null;if(role!=='admin'&&['create','delete'].includes(lockPage))lockPage='home';paint();return}
  if(action==='lock-nav'){lockPage=v;scrollY=0;lockError='';deleteTarget=null;openFile=-1;paint();return}
  if(action==='open-vault'){const x=vaults.find(y=>y.id===Number(v));if(x&&allowed(x)){activeVault=x.id;lockPage='open';openFile=-1;scrollY=0;paint()}return}
  if(action==='file'){openFile=Number(v);paint(true);return}
  if(action==='close-file'){openFile=-1;paint(true);return}
  if(action==='delete-vault'&&role==='admin'){deleteTarget=Number(v);paint(true);return}
  if(action==='cancel-delete'){deleteTarget=null;paint(true);return}
  if(action==='confirm-delete'&&role==='admin'&&deleteTarget===Number(v)){const n=vaults.findIndex(x=>x.id===Number(v));if(n>=0)vaults.splice(n,1);deleteTarget=null;paint(true)}
 });
 root.addEventListener('submit',e=>{
  if(e.target.id!=='vault-form')return;e.preventDefault();interaction();
  if(role!=='admin')return;const name=root.querySelector('#vault-name')?.value.trim();
  if(!name)return;
  if(vaults.some(v=>val(v.name)===name)){lockError=t('اختر اسمًا مختلفًا للخزنة.','Choose a different vault name.');paint();return}
  vaults.push({id:vaultSeq++,name,files:[['مستندات','Documents'],['خطط العمل','Work plans'],['مصادر','Resources']]});lockPage='list';lockError='';scrollY=0;paint()
 });
 root.addEventListener('input',e=>{if(e.target.id==='live-query'){interaction();query=e.target.value;limit=12;updateResults()}});
 root.addEventListener('change',e=>{if(e.target.id==='live-nav-select'){interaction();if(e.target.value==='saved'){resetFilters();savedOnly=true;paint()}else setPage(e.target.value);return}if(e.target.id==='live-filter'||e.target.id==='live-source'){interaction();if(e.target.id==='live-filter')filter=e.target.value;else source=e.target.value;limit=12;updateResults()}});
 return {render,hide,resumeGuidance,enterManual:()=>setManual(true)};
})();
