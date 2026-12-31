'use strict';
/* A single reversible scroll timeline: the safe opens, a protected file
   releases a page, an illustrated book opens and closes, knowledge forms a network, then the technological story becomes a phone. */
const StoryTour=(()=>{
 const $=id=>document.getElementById(id),root=$('tour'),visual=$('tour-visual'),layer=$('tour-layers'),title=$('tour-title'),description=$('tour-description'),chapterLabel=$('tour-chapter'),actions=$('tour-actions'),next=$('tour-next'),previous=$('tour-prev');
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,e=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
 const tr=(a,b)=>[a,b],labels={lock:tr('بيت القفل','Lock House'),madar:tr('مدار المعرفة','Madar Knowledge'),afaaq:tr('آفاق التقنية','Afaaq Tech'),social:tr('ai.nxt','ai.nxt')};
 const instagram='https://www.instagram.com/ai.nxt/',whatsapp='https://wa.me/96894050877',madar='https://ainxt-tech.github.io/madar-knowledge/',afaaq='https://ainxt-tech.github.io/radar/';
 const scenes=[
  {at:.266,hold:.288,id:'lock',demo:0,h:tr('برنامج لصنع خزنة للملفات.','Create digital file vaults.'),d:tr('أنشئ خزنة لملفاتك الخاصة، واحمِها بكلمة مرور مستقلة.','Create a vault for your private files and protect it with its own password.'),n:tr('افتح الخزنة','Open the vault')},
  {at:.310,hold:.347,id:'lock',demo:2,h:tr('احمِ ملفاتك الخاصة بأرقام سرية.','Protect your private files.'),d:tr('أنشئ خزائن لصورك ومستنداتك وملفات العمل، واجعل لكل خزنة كلمة مرور خاصة لا يفتحها إلا من يملكها.','Create vaults for photos, documents and work files, each requiring its own password.'),n:tr('استكشف الملفات الخاصة','Explore private files')},
  {at:.375,hold:.415,id:'lock',demo:3,h:tr('ملفاتك تحت سيطرتك.','Your files, your control.'),d:tr('احتفظ بملفاتك في خزائن منفصلة، وافتح كل خزنة بكلمة مرورها. ومن تنظيم الملفات ننتقل إلى اكتشاف المعرفة.','Keep files in separate vaults, each with its own password. From organizing files, we move to discovering knowledge.'),n:tr('افتح مدار المعرفة','Open Madar Knowledge')},
  {at:.462,hold:.510,id:'madar',demo:4,h:tr('نافذتك على العلوم والتعلّم.','Your window into science and learning.'),d:tr('مرصد عالمي للعلوم والتعليم والأبحاث والابتكار. امسح الرمز لزيارة الموقع، أو افتح الكتاب لتكتشف ما يقدّمه.','A global observatory of science, education, research and innovation. Scan the QR code or open the book to discover it.'),n:tr('افتح كتاب المعرفة','Open the knowledge book')},
  {at:.533,hold:.581,id:'madar',demo:6,h:tr('من الفضول إلى الاكتشاف.','From curiosity to discovery.'),d:tr('يجد المعلم تجارب وأفكارًا للدرس، ويكتشف الطالب الأبحاث والمسابقات والفرص التعليمية من مصادرها الأصلية.','Teachers find experiments and lesson ideas, while learners discover research, competitions and opportunities from original sources.'),n:tr('أغلق الكتاب واستكشف الشبكة','Close the book and explore the network')},
  {at:.607,hold:.669,id:'madar',demo:7,h:tr('المعرفة شبكة مترابطة.','Knowledge is a connected network.'),d:tr('تتصل العلوم والتعليم والابتكار بالتقنية؛ ومن هذه الشبكة ننتقل إلى مرصد آفاق التقنية.','Science, education and innovation connect through technology; follow the network into Afaaq Tech.'),n:tr('اكتشف آفاق التقنية','Discover Afaaq Tech')},
  {at:.685,hold:.713,id:'afaaq',demo:8,h:tr('بوابتك اليومية إلى عالم التقنية.','Your daily gateway to technology.'),d:tr('تابع أخبار التقنية والذكاء الاصطناعي والروبوتات والابتكار من مصادر عالمية. امسح رمز QR لزيارة الموقع.','Follow global technology, AI, robotics and innovation news. Scan the QR code to visit the website.'),n:tr('اكتشف التقنيات الذكية','Explore smart technologies')},
  {at:.737,hold:.770,id:'afaaq',demo:9,h:tr('التقنية من الفكرة إلى الواقع.','Technology from idea to reality.'),d:tr('تعرّف إلى تطبيقات الذكاء الاصطناعي وإنترنت الأشياء، واستكشف الأدوات والابتكارات التي تغيّر حياتنا.','Explore AI, the Internet of Things, new tools and innovations changing our daily lives.'),n:tr('من الأرض إلى الفضاء','From Earth to space')},
  {at:.794,hold:.825,id:'afaaq',demo:10,h:tr('عالم يتصل كل يوم.','A world growing more connected.'),d:tr('تابع مستجدات التقنية والاتصالات والأمن السيبراني والأبحاث، وصفّ الأخبار حسب المجال والمصدر وافتح المصدر الأصلي.','Follow technology, communications, cybersecurity and research, filter news by topic and source, and open original sources.'),n:tr('شارك المعرفة','Share knowledge')},
  {at:.889,hold:.969,id:'social',demo:12,h:tr('المعرفة تصل إليك.','Knowledge reaches you.'),d:tr('ai.nxt حساب تعليمي وثقافي على إنستغرام. أشارك مفاهيم الذكاء الاصطناعي، الثقافة العلمية، التقنية وأفكارًا قابلة للتطبيق.','ai.nxt is an educational and cultural Instagram account sharing AI concepts, science, technology and practical ideas.'),n:tr('لنتعاون','Let’s collaborate')},
  {at:.980,hold:1,id:'social',demo:13,h:tr('الفكرة تستمر معك.','The idea continues with you.'),d:tr('تابع المحتوى التعليمي، أو تواصل معي لتبادل الأفكار والتعاون في صناعة حلول جديدة.','Follow educational content or contact me to exchange ideas and collaborate on new solutions.')}
 ];
 layer.innerHTML=`<div id="photo-stage" class="photo-stage" aria-hidden="true">
  <div class="photo-scene" id="photo-open"><img src="assets/motion/open-v2.webp" alt=""><span class="photo-label open-label" data-photo-label></span><div id="vault-labels"></div></div>
  <div class="photo-scene" id="photo-closed"><img src="assets/motion/closed.webp" alt=""><div class="safe-name"><span data-t="safeProgram"></span><strong data-t="safeName"></strong><small data-t="safeTag"></small></div></div><div class="photo-scene" id="photo-left"><img src="assets/motion/closed.webp" alt=""></div><div class="door-photo" id="photo-door"><div class="safe-name"><span data-t="safeProgram"></span><strong data-t="safeName"></strong><small data-t="safeTag"></small></div></div>
  <div class="photo-scene" id="photo-macro"><img src="assets/motion/macro-v2.webp" alt=""><span class="photo-label macro-label" data-photo-label></span></div>
  <div id="folder-cavity"></div><div id="folder-flap"><span data-photo-label></span></div>
  <div id="folder-documents"><div class="folder-document back" id="doc-back"><small data-t="docB"></small><b data-t="docB2"></b><i></i><i></i></div><div class="folder-document middle" id="doc-mid"><small data-t="docM"></small><b data-t="docM2"></b><i></i><i></i></div><div class="folder-document front" id="doc-front"><small data-t="docF"></small><b data-t="docF2"></b><div class="document-lines"><i></i><i></i><i></i></div><span data-t="docF3"></span></div></div>
  <div class="photo-scene" id="book-desk"><img src="assets/motion/madar-desk.webp" alt=""></div>
  <div class="photo-scene" id="madar-cover"><img src="assets/motion/madar-cover.webp" alt=""><div class="cover-typography" id="cover-typography"><strong data-t="madarName"></strong><span data-t="madarTag"></span><img class="madar-qr" src="assets/motion/madar-qr.png" alt=""><small data-t="scanQR"></small></div></div>
  <div class="photo-scene" id="photo-book"><img src="assets/motion/book.webp" alt="">
   <div class="illustrated-page page-left"><h3 data-t="scienceHead"></h3><p data-t="scienceBody"></p><span data-t="scienceTopics"></span></div>
   <div class="illustrated-page page-right"><h3 data-t="learningHead"></h3><p data-t="learningBody"></p><span data-t="learningTopics"></span></div>
   <div class="page-title left-title" data-t="bookHeadingLeft"></div><div class="page-title right-title" data-t="bookHeadingRight"></div>
  </div>
  <div id="cover-swing"><div class="swing-face swing-front"><div class="cover-typography"><strong data-t="madarName"></strong><span data-t="madarTag"></span><img class="madar-qr" src="assets/motion/madar-qr.png" alt=""><small data-t="scanQR"></small></div></div><div class="swing-face swing-back"><div class="page-title" data-t="bookHeadingLeft"></div><div class="illustrated-page"><h3 data-t="scienceHead"></h3><p data-t="scienceBody"></p><span data-t="scienceTopics"></span></div></div></div>
  <div id="information-network" class="information-network"><div id="network-lines"></div><div id="network-nodes"></div><div class="network-hub"><i></i><strong data-t="networkHub"></strong></div></div>
  <div class="photo-scene tech-photo" id="afaaq-robot"><img src="assets/motion/afaaq-robot.webp" alt=""><div class="tech-photo-copy robot-caption"><h3 data-t="afaaqName"></h3><p data-t="afaaqIntro"></p><span data-t="robotTopics"></span></div><div class="afaaq-qr-plate"><img src="assets/motion/afaaq-qr.png" alt=""><small data-t="scanQR"></small></div><div id="robot-pulse" class="object-pulse"></div></div>
  <div class="photo-scene tech-photo" id="afaaq-car"><img src="assets/motion/afaaq-car.webp" alt=""><div class="tech-photo-copy car-caption"><small data-t="afaaqName"></small><h3 data-t="carTitle"></h3><p data-t="carBody"></p><span data-t="carTopics"></span></div><div id="car-pulse" class="object-pulse"></div></div>
  <div class="photo-scene tech-photo" id="afaaq-satellite"><img src="assets/motion/afaaq-satellite.webp" alt=""><div class="tech-photo-copy satellite-caption"><small data-t="afaaqName"></small><h3 data-t="satTitle"></h3><p data-t="satBody"></p><span data-t="satTopics"></span></div></div>
  <div id="signal-particles"></div>
  <div id="share-card" class="share-card"><div class="share-mark"></div><b data-t="share"></b><small data-t="shareSub"></small></div>
  <div class="photo-scene" id="photo-phone"><img src="assets/motion/phone.webp" alt=""><div class="phone-screen" id="photo-phone-ui"><div class="insta-mark"><i></i></div><b class="phone-logo" dir="ltr">ai.nxt</b><p data-t="phoneTag"></p><div class="phone-link" data-t="phoneLink"></div><div class="phone-grid"></div><small data-t="phoneNote"></small></div></div>
 </div>`;
 const photo=$('photo-stage'),open=$('photo-open'),closed=$('photo-closed'),left=$('photo-left'),door=$('photo-door'),macro=$('photo-macro'),book=$('photo-book'),desk=$('book-desk'),cover=$('madar-cover'),swing=$('cover-swing'),network=$('information-network'),robot=$('afaaq-robot'),car=$('afaaq-car'),satellite=$('afaaq-satellite'),phone=$('photo-phone'),phoneUI=$('photo-phone-ui'),cavity=$('folder-cavity'),flap=$('folder-flap'),docs=$('folder-documents'),docBack=$('doc-back'),docMid=$('doc-mid'),docFront=$('doc-front'),share=$('share-card');
 const techPhotos=[robot,car,satellite],networkNodes=[
  {x:23,y:24,label:tr('العلوم','Science')},{x:77,y:24,label:tr('التعليم','Education')},
  {x:15,y:53,label:tr('الأبحاث','Research')},{x:85,y:53,label:tr('الابتكار','Innovation')},
  {x:28,y:78,label:tr('ذكاء اصطناعي','Artificial intelligence')},{x:72,y:78,label:tr('الروبوتات','Robotics')}
 ];
 for(const node of networkNodes){
   const dx=node.x-50,dy=node.y-49,ln=document.createElement('div'),n=document.createElement('div');
   ln.className='network-line';ln.style.width=Math.hypot(dx,dy)+'%';ln.style.setProperty('--angle',Math.atan2(dy,dx)*180/Math.PI+'deg');$('network-lines').append(ln);node.line=ln;
   n.className='network-node';n.style.left=node.x+'%';n.style.top=node.y+'%';$('network-nodes').append(n);node.el=n;
 }
 const particles=Array.from({length:12},(_,i)=>{const el=document.createElement('i');$('signal-particles').append(el);return {el,x:31+(i%4)*10+Math.floor(i/4)*3,y:36+Math.floor(i/4)*15+(i%3)*4}});
 const topicPairs=[tr('ذكاء اصطناعي','AI'),tr('تقنية','Technology'),tr('علوم','Science'),tr('ثقافة','Culture'),tr('أدوات','Tools'),tr('أفكار','Ideas')];
 const phoneGrid=phoneUI.querySelector('.phone-grid');for(const _ of topicPairs)phoneGrid.append(document.createElement('span'));
 const phoneCards=Array.from(phoneGrid.children);
 // Actual source examples are drawn from the local snapshot already used in the interactive preview.
 const strings={
  safeProgram:tr('برنامج','Application'),safeName:tr('بيت القفل','Lock House'),safeTag:tr('لصنع خزنة للملفات','Create secure file vaults'),
  docB:tr('ملفات خاصة','Private files'),docB2:tr('صور شخصية','Personal photos'),docM:tr('ملفات خاصة','Private files'),docM2:tr('مستندات خاصة','Private documents'),docF:tr('بيت القفل','Lock House'),docF2:tr('احمِ ملفاتك الخاصة','Protect your private files'),docF3:tr('بأرقام سرية · خزائن مستقلة','Passwords · Separate vaults'),
  madarName:tr('موقع مدار المعرفة','Madar Knowledge'),madarTag:tr('علوم · تعليم · أبحاث · ابتكار','Science · Education · Research · Innovation'),scanQR:tr('امسح الرمز لزيارة الموقع','Scan to visit the website'),
  bookHeadingLeft:tr('مرصد العلوم والأبحاث','Science and research'),bookHeadingRight:tr('التعلّم والابتكار','Learning and innovation'),
  scienceHead:tr('اكتشف العالم من حولك','Discover the world around you'),scienceBody:tr('معارف علمية وأبحاث وتجارب تساعدك على طرح الأسئلة والاستكشاف.','Science, research and experiments help you ask questions and explore.'),scienceTopics:tr('علوم · أبحاث · مختبرات','Science · Research · Labs'),
  learningHead:tr('تعلّم بالتجربة','Learn through experience'),learningBody:tr('أدوات تعليمية، أفكار مشاريع ومسابقات وفرص للمعلم والطالب.','Learning tools, project ideas, competitions and opportunities.'),learningTopics:tr('تعليم · ابتكار · فرص','Education · Innovation · Opportunities'),
  networkHub:tr('المعرفة','Knowledge'),
  afaaqName:tr('موقع آفاق التقنية','Afaaq Tech'),afaaqIntro:tr('مرصد عالمي لمستجدات التقنية والابتكار.','A global technology and innovation observatory.'),robotTopics:tr('الروبوتات · الذكاء الاصطناعي','Robotics · AI'),
  carTitle:tr('تقنيات ذكية','Smart technologies'),carBody:tr('اكتشف تطبيقات الذكاء الاصطناعي وأجهزة إنترنت الأشياء.','Explore applied AI and Internet of Things devices.'),carTopics:tr('إنترنت الأشياء · الابتكار','IoT · Innovation'),
  satTitle:tr('عالم متصل','A connected world'),satBody:tr('مصادر عالمية، أخبار وأبحاث في مكان واحد.','Global sources, news and research in one place.'),satTopics:tr('تقنية · اتصالات · أبحاث','Technology · Communications · Research'),
  share:tr('شارك المعرفة','Share knowledge'),shareSub:tr('من الخبر إلى فكرة مفيدة','From news to useful ideas'),phoneTag:tr('المعرفة للجميع','Knowledge for everyone'),phoneLink:tr('تابع على إنستغرام','Follow on Instagram'),phoneNote:tr('مجالات المحتوى التعليمي','Educational content themes')
 };
 const ready=Promise.all(Array.from(photo.querySelectorAll('img'),im=>typeof im.decode==='function'?im.decode().catch(()=>{}):new Promise(resolve=>{if(im.complete)resolve();else{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true})}})));
 let lang='ar',last=-1,lastLang='',demoId=null,demoStart=0,lastProgress=0,photoSide=0,tourOn=false;
 const stage=root.closest('.stage'),phaseMemo=[];
 function changedPhase(i,p,lo,hi){const q=clamp(p,lo,hi);if(phaseMemo[i]===q)return false;phaseMemo[i]=q;return true}
 const T=v=>v[lang==='ar'?0:1],opacity=(x,a)=>{x.style.opacity=clamp(a).toFixed(3)},tx=(x,a,b,z)=>{x.style.transform='translate('+a.toFixed(3)+'%,'+b.toFixed(3)+'%) scale('+z.toFixed(4)+')'},inset=(x,t,r,b,l)=>{x.style.clipPath='inset('+[t,r,b,l].map(v=>v.toFixed(3)+'%').join(' ')+')'},rect=(x,l,t,w,h)=>{x.style.left=l+'%';x.style.top=t+'%';x.style.width=w+'%';x.style.height=h+'%'};
 const projectLink=(href,t,primary=false)=>'<a class="'+(primary?'solid-button':'outline-button')+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+T(t)+'</a>';
 const demoButton=()=>'<button type="button" class="solid-button" data-photo-demo>'+T(tr('جرّب بنفسك','Try it yourself'))+'</button>';
 const exit=document.createElement('button');exit.id='photo-close';exit.type='button';exit.hidden=true;exit.setAttribute('data-photo-exit','');visual.append(exit);
 // Physical label positions are aligned to the new photographed storage objects.
 const vaultLabels=[
 {x:31.4,y:16.4,w:4.5,h:8.7,label:tr('خاص','Private')},
 {x:39.6,y:16.4,w:4.5,h:8.7,label:tr('العمل','Work')},
 {x:47.7,y:16.4,w:4.3,h:8.7,label:tr('صور','Photos')},
 {x:64.0,y:29.5,w:5.6,h:2.4,label:tr('مستندات','Records')},
 {x:31.7,y:39.9,w:4.1,h:9.0,label:tr('تقارير','Reports')},
 {x:72.5,y:39.9,w:4.1,h:9.0,label:tr('سجلات','Records')},
 {x:36.3,y:66.9,w:7.1,h:2.1,label:tr('صور','Photos')},
 {x:36.3,y:72.7,w:7.1,h:2.1,label:tr('خاص','Private')},
 {x:36.3,y:78.7,w:7.1,h:2.1,label:tr('وثائق','Documents')},
 {x:55.0,y:70.8,w:5.7,h:2.1,label:tr('أرشيف','Archive')},
 {x:68.9,y:70.8,w:5.8,h:2.1,label:tr('شخصي','Personal')}
 ];
 for(const item of vaultLabels){const tag=document.createElement('span');tag.className='vault-label';rect(tag,item.x,item.y,item.w,item.h);$('vault-labels').append(tag);item.el=tag}
 function copyLanguage(){
  photo.querySelectorAll('[data-photo-label]').forEach(el=>el.textContent=T(tr('ملفات خاصة','Private files')));
  photo.querySelectorAll('[data-t]').forEach(el=>{el.textContent=T(strings[el.dataset.t])});
  vaultLabels.forEach(x=>x.el.textContent=T(x.label));networkNodes.forEach(x=>x.el.textContent=T(x.label));phoneCards.forEach((c,i)=>c.textContent=T(topicPairs[i]));
  exit.textContent=T(tr('العودة إلى الرحلة','Return to the journey'));
 }
 function size(){const s=Math.max(0,Math.floor(Math.min(visual.clientWidth,visual.clientHeight)));if(s&&s!==photoSide){photoSide=s;photo.style.width=s+'px';photo.style.height=s+'px'}}
 function entryRect(){const r=visual.getBoundingClientRect(),b=root.closest('.stage').getBoundingClientRect(),s=Math.max(1,Math.floor(Math.min(visual.clientWidth,visual.clientHeight)));return{x:r.left-b.left+(r.width-s)/2,y:r.top-b.top+(r.height-s)/2,w:s,h:s}}
 function sceneAt(p){let i=0;for(let j=1;j<scenes.length;j++)if(p>=scenes[j].at)i=j;return i}
 function chapter(p){return p<.266?'':scenes[sceneAt(p)].id}
 function closeDemo(){if(!demoId)return;demoId=null;root.classList.remove('show-demo');exit.hidden=true;LiveWorks.hide()}
 function setupCopy(i){
  const s=scenes[i];chapterLabel.textContent=T(labels[s.id]);title.textContent=T(s.h);description.textContent=T(s.d);root.classList.toggle('tour-social',s.id==='social');$('tour-step').hidden=true;
  if(s.id==='lock')actions.innerHTML=demoButton()+'<button class="outline-button" data-project="lock">'+T(tr('عن البرنامج','About the app'))+'</button>';
  if(s.id==='madar')actions.innerHTML=demoButton()+projectLink(madar,tr('زيارة المنصة','Visit platform'));
  if(s.id==='afaaq')actions.innerHTML=demoButton()+projectLink(afaaq,tr('زيارة المنصة','Visit platform'));
  if(s.id==='social')actions.innerHTML=projectLink(instagram,tr('تابع ai.nxt','Follow ai.nxt'),true)+projectLink(whatsapp,tr('واتساب','WhatsApp'));
  previous.dataset.tourgo=String(i?scenes[i-1].hold:.143);previous.dataset.tourbridge='yes';previous.dataset.tourd='1800';previous.textContent=T(tr('السابق','Previous'));
  next.hidden=!s.n;if(s.n){next.dataset.tourgo=String(scenes[i+1].hold);next.dataset.tourbridge='yes';next.dataset.tourd=String(s.id!==scenes[i+1].id?2650:2000);next.textContent=T(s.n)}
  $('tour-info').hidden=true;if(lastLang!==lang)copyLanguage();size();
 }
 function draw(p){
  if(changedPhase(0,p,.266,.496)){
  const a=e(p,.295,.340),front=e(a,0,.63),side=e(a,.55,1),initial=1-e(a,0,.075);
  opacity(closed,initial);opacity(left,(1-side)*(1-initial));inset(left,0,74+26*side,0,0);opacity(door,(1-initial)*(1-e(a,.60,.72)));door.style.transform='perspective(1150px) rotateY('+(-90*front)+'deg)';
  const move=e(p,.351,.396),z=1+1.57*move;
  open.style.transformOrigin='54.5% 43.6%';tx(open,-4.5*move,-4.3*move,z);opacity(open,1-e(p,.407,.426));opacity(open.querySelector('.open-label'),e(p,.34,.359));opacity($('vault-labels'),e(p,.335,.35)*(1-e(p,.36,.385)));
  const mi=e(p,.378,.407);opacity(macro,mi*(1-e(p,.469,.496)));tx(macro,0,0,mix(1.06,1,mi));
  // The photographed flap is lifted away from its real hinge. Documents emerge
  // from the visible pocket; the selected protected sheet grows to the new page.
  const f=e(p,.420,.443),paper=e(p,.433,.458),sheet=e(p,.456,.481),leave=e(p,.475,.494);
  opacity(cavity,e(p,.419,.425)*(1-e(p,.470,.49)));opacity(flap,e(p,.419,.425)*(1-e(p,.467,.488)));
  flap.style.transform='perspective(900px) rotateX('+(112*f)+'deg)';
  opacity(docs,e(p,.433,.44)*(1-leave));
  docBack.style.transform='translate('+mix(0,-39,paper)+'%,'+mix(40,-35,paper)+'%) rotate('+mix(0,-12,paper)+'deg)';
  docMid.style.transform='translate('+mix(0,36,paper)+'%,'+mix(44,-25,paper)+'%) rotate('+mix(0,12,paper)+'deg)';
  docFront.style.transform='translate(0,'+mix(42,-29,paper)+'%) scale('+mix(1,1.74,sheet)+') rotate('+mix(-3,0,sheet)+'deg)';
  opacity(docBack,1-sheet);opacity(docMid,1-sheet);
  }
  if(changedPhase(1,p,.469,.660)){
  // The extracted protected document reveals the closed, photographed book.
  // The front cloth cover rotates around its actual hinge; its reverse is the
  // illustrated page, and the two full photographic pages settle in place.
  const rev=e(p,.470,.501),opening=e(p,.532,.567),closing=e(p,.605,.634),
        turnAngle=opening*(1-closing),swingPos=e(p,.520,.532)*(1-e(p,.635,.643)),
        coverIn=e(p,.469,.481),inHinge=(p>=.520&&p<.569)||(p>=.603&&p<.643),
        fullyOpen=p>=.569&&p<.603;
  // Keep a solid clean background and explicitly select the visible leaf face:
  // no ghosting of the QR or doubling of the page during rotation.
  opacity(cover,(p<.520||p>=.643)?coverIn*(1-e(p,.659,.660)):0);
  inset(cover,24*(1-rev),26*(1-rev),22*(1-rev),26*(1-rev));
  opacity(desk,inHinge?1:0);
  opacity(book,fullyOpen||(inHinge&&turnAngle>.02)?1:0);
  if(fullyOpen)inset(book,0,0,0,0);
  else inset(book,19.5,1.2,15.7,Math.max(1.1,50*(1-e(turnAngle,.48,1))));
  tx(book,0,0,1);
  rect(swing,mix(22.6,50,swingPos),19.45,mix(54.2,47.8,swingPos),64.6);
  swing.style.transform='perspective(1150px) rotateY('+(-180*turnAngle)+'deg)';
  opacity(swing,inHinge?1:0);
  swing.querySelector('.swing-front').style.visibility=turnAngle<.5?'visible':'hidden';
  swing.querySelector('.swing-back').style.visibility=turnAngle>=.5?'visible':'hidden';
  }
  if(changedPhase(2,p,.643,.708)){
  // A solid geometric reveal grows from the book into the information network.
  const networkIn=e(p,.643,.659),grow=e(p,.644,.666);
  opacity(network,p>=.643&&p<.708?1:0);
  network.style.clipPath='circle('+mix(0,145,networkIn)+'% at 50% 55%)';
  network.querySelector('.network-hub').style.transform='translate(-50%,-50%) scale('+mix(.19,1,grow)+')';
  for(let i=0;i<networkNodes.length;i++){
   const node=networkNodes[i],g=e(p,.643+i*.0016,.661+i*.0016);
   node.line.style.transform='rotate(var(--angle)) scaleX('+g+')';opacity(node.line,g);
   node.el.style.transform='translate(-50%,-50%) scale('+mix(.22,1,g)+')';opacity(node.el,e(g,.45,1));
  }
  }
  if(changedPhase(3,p,.688,.917)){
  // A circular reveal grows from the hub into a robot, followed by a match
  // cut at the robot sensor and the car's sensor. The car signal becomes orbit.
  const ri=e(p,.688,.707),rc=e(p,.735,.756),cs=e(p,.789,.811),st=e(p,.885,.917);
  opacity(robot,ri>0&&p<.756?1:0);robot.style.clipPath='circle('+mix(0,145,ri)+'% at 50% 49%)';tx(robot,0,0,mix(1.05,1,ri));
  opacity(car,rc>0&&p<.811?1:0);car.style.clipPath='circle('+mix(0,145,rc)+'% at 37% 42%)';tx(car,0,0,mix(1.07,1,rc));
  opacity(satellite,cs>0?(1-st):0);satellite.style.clipPath='circle('+mix(0,145,cs)+'% at 36% 42%)';tx(satellite,0,0,mix(1.065,1,cs));
  const robotRing=e(p,.721,.735),carRing=e(p,.778,.789);
  opacity($('robot-pulse'),robotRing*(1-rc));$('robot-pulse').style.transform='translate(-50%,-50%) scale('+mix(.35,4,robotRing)+')';
  opacity($('car-pulse'),carRing*(1-cs));$('car-pulse').style.transform='translate(-50%,-50%) scale('+mix(.35,4,carRing)+')';
  for(const [i,el] of techPhotos.entries()){
    const x=[ri,rc,cs][i];const cp=el.querySelector('.tech-photo-copy');opacity(cp,e(x,.34,1));cp.style.transform='translateY('+mix(2,0,x)+'cqw)';
  }
  }
  if(changedPhase(4,p,.824,.969)){
  // Satellite signals gather into a textured share card. Preserve the
  // previously approved Instagram colors, screen and closing scene.
  const converge=e(p,.832,.864),burst=e(p,.824,.840),packetOut=e(p,.856,.881);
  opacity($('signal-particles'),burst*(1-packetOut));
  for(const [i,o] of particles.entries()){
   const q=e(converge,i*.022,.78+i*.018);
   o.el.style.left=mix(o.x,50,q)+'%';o.el.style.top=mix(o.y,54,q)+'%';o.el.style.transform='translate(-50%,-50%) scale('+mix(1,.24,q)+')';o.el.style.backgroundColor=q>.5?'#d94b92':'#b3e3de';
  }
  const lift=e(p,.846,.869),expand=e(p,.865,.906),out=e(p,.898,.933);
  rect(share,mix(45,30.3,expand),mix(49,8.3,expand),mix(12,39.4,expand),mix(10,84,expand));
  share.style.transform='perspective(900px) translateY('+mix(11,0,lift)+'%) rotateY('+mix(-12,0,lift)+'deg)';
  share.style.setProperty('--share-color',String(expand));share.classList.toggle('colored',expand>.48);opacity(share,lift*(1-out));
  const pi=e(p,.899,.935);opacity(phone,pi);inset(phone,8.3*(1-pi),30.3*(1-pi),7.7*(1-pi),30.3*(1-pi));tx(phone,0,0,mix(1.06,1,pi));
  opacity(phoneUI,e(p,.927,.943));for(let i=0;i<6;i++){const u=e(p,.936+i*.003,.953+i*.003);opacity(phoneCards[i],u);phoneCards[i].style.transform='translateY('+(.6*(1-u))+'cqw)'}
  }
 }
 function render(p,l){
  lang=l;const active=p>=.266;if(active!==tourOn){tourOn=active;root.classList.toggle('active',active);stage.classList.toggle('tour-active',active);root.inert=!active;size()}
  if(!active){closeDemo();last=-1;return}
  const i=sceneAt(p),s=scenes[i];lastProgress=p;if(demoId&&(demoId!==s.id||Math.abs(p-demoStart)>.014))closeDemo();
  if(last!==i||lastLang!==l){setupCopy(i);last=i;lastLang=l}
  if(!window.ResizeObserver)size();draw(p);if(demoId)LiveWorks.render(s.id,s.demo,lang,1);
 }
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-photo-demo],[data-photo-exit]');if(!b||root.inert)return;if(b.hasAttribute('data-photo-exit')){closeDemo();root.querySelector('[data-photo-demo]')?.focus({preventScroll:true});return}
  const s=scenes[sceneAt(lastProgress)];if(s.id==='social')return;document.dispatchEvent(new CustomEvent('tour-interact'));if($('dialog').open)$('dialog').close();demoId=s.id;demoStart=lastProgress;root.classList.add('show-demo');exit.hidden=false;LiveWorks.render(s.id,s.demo,lang,1);LiveWorks.enterManual();exit.focus({preventScroll:true});
 });
 document.addEventListener('click',ev=>{if(ev.target.closest('[data-tourgo],[data-jump],#brand'))closeDemo()},true);
 if(window.ResizeObserver)new ResizeObserver(size).observe(visual);
 return{render,chapter,entryRect,ready,detail:()=>({title:title.textContent,description:description.textContent,actions:actions.innerHTML})};
})();
