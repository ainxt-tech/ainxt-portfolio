'use strict';
/* Scroll-linked photographic story. Every pose depends only on scroll position;
   reversing direction retraces the same physical movement, with no timers. */
const StoryTour=(()=>{
 const $=id=>document.getElementById(id),root=$('tour'),visual=$('tour-visual'),layer=$('tour-layers'),title=$('tour-title'),description=$('tour-description'),chapterLabel=$('tour-chapter'),actions=$('tour-actions'),next=$('tour-next'),previous=$('tour-prev');
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,e=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
 const tr=(a,b)=>[a,b],labels={lock:tr('بيت القفل','Lock House'),madar:tr('مدار المعرفة','Madar Knowledge'),afaaq:tr('آفاق التقنية','Afaaq Tech'),social:tr('ai.nxt','ai.nxt')};
 const instagram='https://www.instagram.com/ai.nxt/',whatsapp='https://wa.me/96894050877',madar='https://ainxt-tech.github.io/madar-knowledge/',afaaq='https://ainxt-tech.github.io/radar/';
 // A small number of meaningful beats, separated by physical match cuts.
 const scenes=[
  {at:.266,hold:.288,id:'lock',demo:0,h:tr('لكل ملف مكان آمن.','A place for every file.'),d:tr('نظّم ملفات العمل في خزائن رقمية مستقلة، لكل خزنة كلمة مرور خاصة بها.','Organize work files in separate digital vaults, each with its own password.'),n:tr('افتح الخزنة','Open the vault')},
  {at:.309,hold:.347,id:'lock',demo:2,h:tr('ملفاتك تحت سيطرتك.','Your files, in your control.'),d:tr('ينشئ المدير الخزائن ويديرها، ويفتح الموظف خزنته بكلمة مرورها.','The administrator manages vaults; employees open their own vault with its password.'),n:tr('ادخل إلى الملفات','Explore the files')},
  {at:.375,hold:.420,id:'lock',demo:3,h:tr('ملفّات تُصبح معرفة.','Files become knowledge.'),d:tr('للمعلّم: اجمع خطط الدروس وأوراق العمل وملفات التقويم في خزنة واحدة.','Teachers can gather lesson plans, worksheets and assessments in one vault.'),n:tr('اكتشف المعرفة','Discover knowledge')},
  {at:.453,hold:.510,id:'madar',demo:4,h:tr('العالم يستحق الاكتشاف.','The world is worth discovering.'),d:tr('مدار المعرفة يجمع العلوم والأبحاث والتجارب والفرص التعليمية للمعلم والطالب.','Madar Knowledge brings together science, research, experiments and learning opportunities.'),n:tr('استكشف المجالات','Explore the topics')},
  {at:.553,hold:.608,id:'madar',demo:6,h:tr('من المعرفة إلى الابتكار.','From knowledge to innovation.'),d:tr('اكتشف المسابقات والمختبرات وأفكارًا قابلة للتطبيق. ومنها ننطلق إلى عالم التقنية.','Discover competitions, labs and practical ideas. Then step into the world of technology.'),n:tr('إلى آفاق التقنية','On to Afaaq Tech')},
  {at:.679,hold:.730,id:'afaaq',demo:8,h:tr('واكب عالمًا يتجدّد.','Keep up with a changing world.'),d:tr('آفاق التقنية مرصد لأخبار الذكاء الاصطناعي والروبوتات والابتكار من مصادر عالمية.','Afaaq Tech tracks AI, robotics and innovation news from global sources.'),n:tr('اكتشف وشارك','Discover and share')},
  {at:.775,hold:.836,id:'afaaq',demo:10,h:tr('تقنية تُلهم أفكارك.','Technology that inspires ideas.'),d:tr('تعرّف إلى أدوات وتطبيقات جديدة، وافتح مصادر الأخبار لتستفيد منها وتشاركها.','Discover new tools and apps, open news sources, and share what you learn.'),n:tr('شارك المعرفة','Share knowledge')},
  {at:.898,hold:.966,id:'social',demo:12,h:tr('المعرفة للجميع.','Knowledge for everyone.'),d:tr('ai.nxt حساب تعليمي وثقافي: أفكار وتجارب ومفاهيم في العلوم والتقنية والذكاء الاصطناعي.','ai.nxt shares educational and cultural content: ideas, experiments, science, technology and AI.'),n:tr('لنتعاون','Let’s collaborate')},
  {at:.970,hold:1,id:'social',demo:13,h:tr('الفكرة تستمر معك.','The idea continues with you.'),d:tr('تابع المحتوى التعليمي، أو تواصل معي لتبادل الأفكار والتعاون في صناعة حلول جديدة.','Follow educational content or contact me to exchange ideas and collaborate on new solutions.')}
 ];
 layer.innerHTML='<div id="photo-stage" class="photo-stage" aria-hidden="true"><div class="photo-scene" id="photo-open"><img src="assets/motion/open.webp" alt=""><span class="photo-label open-label" data-photo-label></span></div><div class="photo-scene" id="photo-closed"><img src="assets/motion/closed.webp" alt=""></div><div class="photo-scene" id="photo-left"><img src="assets/motion/closed.webp" alt=""></div><div class="door-photo" id="photo-door"></div><div class="photo-scene" id="photo-macro"><img src="assets/motion/macro.webp" alt=""><span class="photo-label macro-label" data-photo-label></span></div><div class="photo-scene" id="photo-book"><img src="assets/motion/book.webp" alt=""><div class="book-copy book-left"><strong id="book-l"></strong><span id="book-lsub"></span></div><div class="book-copy book-right"><strong id="book-r"></strong><span id="book-rsub"></span></div></div><div id="photo-topics"></div><div class="photo-scene" id="photo-tech"><img src="assets/motion/tech.webp" alt=""><div id="tech-screen"><img src="assets/afaaq.webp" alt=""></div></div><div class="tech-card" id="tech-card"></div><div class="photo-scene" id="photo-phone"><img src="assets/motion/phone.webp" alt=""><div class="phone-screen" id="photo-phone-ui"><b class="phone-logo" dir="ltr">ai.nxt<span>.</span></b><p id="phone-tag"></p><div class="phone-link" id="phone-link"></div><div class="phone-grid"></div><small id="phone-note"></small></div></div></div>';
 const photo=$('photo-stage'),open=$('photo-open'),closed=$('photo-closed'),left=$('photo-left'),door=$('photo-door'),macro=$('photo-macro'),book=$('photo-book'),tech=$('photo-tech'),techCard=$('tech-card'),phone=$('photo-phone'),phoneUI=$('photo-phone-ui');
 const topicPairs=[tr('علوم','Science'),tr('أبحاث','Research'),tr('تجارب','Experiments'),tr('فرص','Opportunities'),tr('تقنية','Technology'),tr('أفكار','Ideas')];
 const topics=$('photo-topics'),phoneGrid=phoneUI.querySelector('.phone-grid');
 for(let i=0;i<6;i++){const tag=document.createElement('span');tag.className='photo-topic';topics.append(tag);const card=document.createElement('span');phoneGrid.append(card)}
 const cards=Array.from(topics.children),phoneCards=Array.from(phoneGrid.children);
 const ready=Promise.all(Array.from(photo.querySelectorAll('img'),im=>im.decode().catch(()=>{})));
 let lang='ar',last=-1,lastLang='',demoId=null,demoStart=0,lastProgress=0,photoSide=0;
 const T=v=>v[lang==='ar'?0:1],opacity=(x,a)=>{x.style.opacity=clamp(a).toFixed(3)},tx=(x,a,b,z)=>{x.style.transform='translate('+a.toFixed(3)+'%,'+b.toFixed(3)+'%) scale('+z.toFixed(4)+')'},inset=(x,t,r,b,l)=>{x.style.clipPath='inset('+[t,r,b,l].map(v=>v.toFixed(3)+'%').join(' ')+')'};
 const projectLink=(href,t,primary=false)=>'<a class="'+(primary?'solid-button':'outline-button')+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+T(t)+'</a>';
 const demoButton=()=>'<button type="button" class="solid-button" data-photo-demo>'+T(tr('جرّب بنفسك','Try it yourself'))+'</button>';
 const exit=document.createElement('button');exit.id='photo-close';exit.type='button';exit.hidden=true;exit.setAttribute('data-photo-exit','');visual.append(exit);
 function copyLanguage(){
  photo.querySelectorAll('[data-photo-label]').forEach(el=>el.textContent=T(tr('ملفات التعلّم','Learning files')));
  $('book-l').textContent=T(tr('مدار المعرفة','Madar Knowledge'));$('book-lsub').textContent=T(tr('علوم · أبحاث · تجارب','Science · Research · Experiments'));
  $('book-r').textContent=T(tr('فرص التعلّم','Learning opportunities'));$('book-rsub').textContent=T(tr('للمعلم والطالب','For teachers and students'));
  cards.forEach((c,i)=>c.textContent=T(topicPairs[i]));phoneCards.forEach((c,i)=>c.textContent=T(topicPairs[i]));
  techCard.textContent=T(tr('شارك المعرفة','Share knowledge'));$('phone-tag').textContent=T(tr('المعرفة للجميع','Knowledge for everyone'));$('phone-link').textContent=T(tr('تابع الحساب','Follow the account'));$('phone-note').textContent=T(tr('مجالات المحتوى التعليمي','Educational content themes'));
  exit.textContent=T(tr('العودة إلى الرحلة ←','Return to the journey →'));
 }
 function size(){
  const s=Math.max(0,Math.floor(Math.min(visual.clientWidth,visual.clientHeight)));
  if(s&&s!==photoSide){photoSide=s;photo.style.width=s+'px';photo.style.height=s+'px'}
 }
 function entryRect(){
  const r=visual.getBoundingClientRect(),b=root.closest('.stage').getBoundingClientRect(),s=Math.max(1,Math.floor(Math.min(visual.clientWidth,visual.clientHeight)));
  return{x:r.left-b.left+(r.width-s)/2,y:r.top-b.top+(r.height-s)/2,w:s,h:s};
 }
 function sceneAt(p){let i=0;for(let j=1;j<scenes.length;j++)if(p>=scenes[j].at)i=j;return i}
 function chapter(p){return p<.266?'':scenes[sceneAt(p)].id}
 function closeDemo(){
  if(!demoId)return;demoId=null;root.classList.remove('show-demo');exit.hidden=true;LiveWorks.hide();
 }
 function setupCopy(i){
  const s=scenes[i];chapterLabel.textContent=T(labels[s.id]);title.textContent=T(s.h);description.textContent=T(s.d);
  root.classList.toggle('tour-social',s.id==='social');
  $('tour-step').textContent='';$('tour-step').hidden=true;
  if(s.id==='lock')actions.innerHTML=demoButton()+'<button class="outline-button" data-project="lock">'+T(tr('عن البرنامج','About the app'))+'</button>';
  if(s.id==='madar')actions.innerHTML=demoButton()+projectLink(madar,tr('زيارة المنصة','Visit platform'));
  if(s.id==='afaaq')actions.innerHTML=demoButton()+projectLink(afaaq,tr('زيارة المنصة','Visit platform'));
  if(s.id==='social')actions.innerHTML=projectLink(instagram,tr('تابع ai.nxt','Follow ai.nxt'),true)+projectLink(whatsapp,tr('واتساب','WhatsApp'));
  previous.dataset.tourgo=String(i?scenes[i-1].hold:.143);previous.dataset.tourbridge='yes';previous.textContent=T(tr('السابق','Previous'));
  next.hidden=!s.n;if(s.n){next.dataset.tourgo=String(scenes[i+1].hold);next.dataset.tourbridge='yes';next.textContent=T(s.n)}
  $('tour-info').hidden=true;
  copyLanguage();size();
 }
 function draw(p){
  // The closed door pivots from its actual photographed hinge; the camera
  // travels into the teacher-folder label, which is the book reveal mask.
  const a=e(p,.295,.340),front=e(a,0,.63),side=e(a,.55,1),initial=1-e(a,0,.075);
  opacity(closed,initial);opacity(left,(1-side)*(1-initial));inset(left,0,74+26*side,0,0);
  opacity(door,(1-initial)*(1-e(a,.60,.72)));door.style.transform='perspective(1150px) rotateY('+(-90*front)+'deg)';
  const move=e(p,.352,.398),z=1+1.57*move;
  open.style.transformOrigin='54.5% 43.6%';tx(open,-4.5*move,-4.3*move,z);opacity(open,1-e(p,.408,.427));opacity(open.querySelector('.open-label'),e(p,.34,.359));
  const mi=e(p,.379,.407);opacity(macro,mi*(1-e(p,.472,.482)));tx(macro,0,0,mix(1.06,1,mi));
  const reveal=e(p,.432,.481);opacity(book,e(p,.432,.440)*(1-e(p,.670,.699)));inset(book,33.3*(1-reveal),34.5*(1-reveal),54.7*(1-reveal),34.5*(1-reveal));tx(book,0,-1.5*e(p,.545,.625),1+.045*e(p,.545,.625));
  // Book topics leave the page; the technology card grows into the tablet screen.
  const from=[[7,68],[20,68],[34,68],[55,68],[69,68],[83,68]],to=[[5,14],[22,12],[39,15],[58,13],[73,15],[84,12]];
  for(let i=0;i<cards.length;i++){
   const q=e(p,.552+i*.003,.596+i*.003),out=e(p,.646+i*.003,.696+i*.003),c=cards[i];let x=mix(from[i][0],to[i][0],q),y=mix(from[i][1],to[i][1],q),w=12,h=6.7;
   if(i===4){const f=e(p,.625,.683);x=mix(x,13,f);y=mix(y,27,f);w=mix(12,74,f);h=mix(6.7,46,f);c.style.fontSize=mix(2.8,5.5,f)+'cqw';}
   else{x=mix(x,48,out);y=mix(y,44,out)}
   c.style.left=x+'%';c.style.top=y+'%';c.style.width=w+'%';c.style.height=h+'%';opacity(c,q*(1-out));
   if(i!==4)c.style.transform='scale('+mix(.88,1,q)*mix(1,.42,out)+')';
  }
  // The technology card becomes a real tablet, with the user's own site on its LCD.
  const ti=e(p,.665,.706),te=e(p,.873,.907);
  opacity(tech,ti*(1-te));inset(tech,27*(1-ti),13*(1-ti),27*(1-ti),13*(1-ti));tx(tech,0,0,mix(1.10,1,ti));
  // Sharing starts in the tablet, grows out of the screen and becomes the phone.
  const sh=e(p,.795,.835),sp=e(p,.842,.894),so=e(p,.883,.918);
  techCard.style.left=mix(49,30.3,sp)+'%';techCard.style.top=mix(58,8.3,sp)+'%';techCard.style.width=mix(28,39.4,sp)+'%';techCard.style.height=mix(9,84,sp)+'%';techCard.style.fontSize=mix(2.7,4.0,sp)+'cqw';opacity(techCard,sh*(1-so));
  const pi=e(p,.885,.927);opacity(phone,pi);inset(phone,8.3*(1-pi),30.3*(1-pi),7.7*(1-pi),30.3*(1-pi));tx(phone,0,0,mix(1.06,1,pi));
  opacity(phoneUI,e(p,.917,.943));for(let i=0;i<6;i++){let u=e(p,.929+i*.003,.949+i*.003);opacity(phoneCards[i],u);phoneCards[i].style.transform='translateY('+(.65*(1-u))+'cqw)'}
 }
 function render(p,l){
  lang=l;const active=p>=.266;root.classList.toggle('active',active);root.closest('.stage').classList.toggle('tour-active',active);root.inert=!active;
  if(!active){closeDemo();last=-1;return}
  const i=sceneAt(p),s=scenes[i];lastProgress=p;
  if(demoId&&(demoId!==s.id||Math.abs(p-demoStart)>.014))closeDemo();
  if(last!==i||lastLang!==l){setupCopy(i);last=i;lastLang=l}
  size();draw(p);
  if(demoId)LiveWorks.render(s.id,s.demo,lang,1);
 }
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-photo-demo],[data-photo-exit]');
  if(!b||root.inert)return;
  if(b.hasAttribute('data-photo-exit')){closeDemo();root.querySelector('[data-photo-demo]')?.focus({preventScroll:true});return}
  const s=scenes[sceneAt(lastProgress)];if(s.id==='social')return;
  document.dispatchEvent(new CustomEvent('tour-interact'));
  if($('dialog').open)$('dialog').close();
  demoId=s.id;demoStart=lastProgress;root.classList.add('show-demo');exit.hidden=false;LiveWorks.render(s.id,s.demo,lang,1);LiveWorks.enterManual();exit.focus({preventScroll:true});
 });
 // Navigation never traps scroll inside a demo. Only intentional exploration opens it.
 document.addEventListener('click',ev=>{if(ev.target.closest('[data-tourgo],[data-jump],#brand'))closeDemo()},true);
 if(window.ResizeObserver)new ResizeObserver(size).observe(visual);
 return{render,chapter,entryRect,ready,detail:()=>({title:title.textContent,description:description.textContent,actions:actions.innerHTML})};
})();
