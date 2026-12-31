'use strict';
/* A single reversible scroll timeline: the safe opens, the teacher's file
   releases a page, a book turns, a page becomes the tablet and data becomes a phone. */
const StoryTour=(()=>{
 const $=id=>document.getElementById(id),root=$('tour'),visual=$('tour-visual'),layer=$('tour-layers'),title=$('tour-title'),description=$('tour-description'),chapterLabel=$('tour-chapter'),actions=$('tour-actions'),next=$('tour-next'),previous=$('tour-prev');
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,e=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
 const tr=(a,b)=>[a,b],labels={lock:tr('بيت القفل','Lock House'),madar:tr('مدار المعرفة','Madar Knowledge'),afaaq:tr('آفاق التقنية','Afaaq Tech'),social:tr('ai.nxt','ai.nxt')};
 const instagram='https://www.instagram.com/ai.nxt/',whatsapp='https://wa.me/96894050877',madar='https://ainxt-tech.github.io/madar-knowledge/',afaaq='https://ainxt-tech.github.io/radar/';
 const scenes=[
  {at:.266,hold:.288,id:'lock',demo:0,h:tr('لكل ملف مكان آمن.','A place for every file.'),d:tr('نظّم مستندات المؤسسة في خزائن رقمية مستقلة، لكل خزنة كلمة مرور خاصة بها.','Organize institutional documents in separate digital vaults, each with its own password.'),n:tr('افتح الخزنة','Open the vault')},
  {at:.310,hold:.347,id:'lock',demo:2,h:tr('تنظيمٌ وصلاحيات.','Keep access organized.'),d:tr('خصّص خزائن للإدارة والموظفين والمراسلات. المدير يدير الإنشاء والحذف، والموظف يفتح خزنته فقط.','Create vaults for administration, employees and correspondence. Administrators manage creation and deletion; employees access their own vault.'),n:tr('افتح ملفات المعلّم','Open teacher files')},
  {at:.375,hold:.415,id:'lock',demo:3,h:tr('من الملف إلى الدرس.','From a file to a lesson.'),d:tr('خزنة المعلم تجمع خطط الدروس وأوراق العمل والتقويم. لكن أين يجد موارد وأفكارًا جديدة؟','A teacher’s vault organizes lesson plans, worksheets and assessments. But where can teachers find new ideas and resources?'),n:tr('افتح مدار المعرفة','Open Madar Knowledge')},
  {at:.462,hold:.510,id:'madar',demo:4,h:tr('معرفة تتجاوز الصف.','Knowledge beyond the classroom.'),d:tr('مرصد عالمي يجمع العلوم والتعليم والأبحاث والابتكار؛ للمعلم والطالب والتربوي والأسرة.','A global observatory of science, education, research and innovation for teachers, students, educators and families.'),n:tr('قلّب صفحات المعرفة','Turn the pages')},
  {at:.545,hold:.594,id:'madar',demo:6,h:tr('اكتشف. جرّب. شارك.','Discover. Experiment. Share.'),d:tr('ابحث عن مسابقة لطلابك، تجربة تفاعلية للدرس، بحث علمي أو فكرة مشروع؛ انتقل مباشرة إلى مصادرها.','Find student competitions, interactive experiments, research or project ideas, and open their original sources.'),n:tr('من العلوم إلى التقنية','From science to technology')},
  {at:.631,hold:.662,id:'madar',demo:7,h:tr('العلم يقودنا إلى التقنية.','Science leads to technology.'),d:tr('المختبرات والمحاكاة والابتكار تطبيقات للعلم. تابع الآن ما يستجد في عالم الأدوات والتقنيات.','Labs, simulations and innovation put science to work. Now explore emerging tools and technology.'),n:tr('اكتشف آفاق التقنية','Discover Afaaq Tech')},
  {at:.705,hold:.744,id:'afaaq',demo:8,h:tr('العالم التقني في نافذة.','A window into the tech world.'),d:tr('آفاق التقنية مرصد عربي يجمع مستجدات التقنية من مصادر عالمية؛ الذكاء الاصطناعي والروبوتات والأمن السيبراني وإنترنت الأشياء.','Afaaq Tech brings global technology sources together: AI, robotics, cybersecurity and the Internet of Things.'),n:tr('استكشف الأخبار والمجالات','Explore news and topics')},
  {at:.773,hold:.824,id:'afaaq',demo:9,h:tr('من الخبر إلى الفائدة.','From news to knowledge.'),d:tr('رشّح الأخبار حسب المجال والمصدر، اكتشف أدوات وأبحاثًا، وافتح الخبر من مصدره الأصلي أو احفظه للقراءة.','Filter news by topic and source, discover tools and research, and open the original source or save it for later.'),n:tr('شارك المعرفة','Share knowledge')},
  {at:.889,hold:.969,id:'social',demo:12,h:tr('المعرفة تصل إليك.','Knowledge reaches you.'),d:tr('ai.nxt حساب تعليمي وثقافي على إنستغرام. أشارك مفاهيم الذكاء الاصطناعي، الثقافة العلمية، التقنية وأفكارًا قابلة للتطبيق.','ai.nxt is an educational and cultural Instagram account sharing AI concepts, science, technology and practical ideas.'),n:tr('لنتعاون','Let’s collaborate')},
  {at:.980,hold:1,id:'social',demo:13,h:tr('الفكرة تستمر معك.','The idea continues with you.'),d:tr('تابع المحتوى التعليمي، أو تواصل معي لتبادل الأفكار والتعاون في صناعة حلول جديدة.','Follow educational content or contact me to exchange ideas and collaborate on new solutions.')}
 ];
 layer.innerHTML=`<div id="photo-stage" class="photo-stage" aria-hidden="true">
  <div class="photo-scene" id="photo-open"><img src="assets/motion/open-v2.webp" alt=""><span class="photo-label open-label" data-photo-label></span><div id="vault-labels"></div></div>
  <div class="photo-scene" id="photo-closed"><img src="assets/motion/closed.webp" alt=""></div><div class="photo-scene" id="photo-left"><img src="assets/motion/closed.webp" alt=""></div><div class="door-photo" id="photo-door"></div>
  <div class="photo-scene" id="photo-macro"><img src="assets/motion/macro-v2.webp" alt=""><span class="photo-label macro-label" data-photo-label></span></div>
  <div id="folder-cavity"></div><div id="folder-flap"><span data-photo-label></span></div>
  <div id="folder-documents"><div class="folder-document back" id="doc-back"><small data-t="docB"></small><b data-t="docB2"></b><i></i><i></i></div><div class="folder-document middle" id="doc-mid"><small data-t="docM"></small><b data-t="docM2"></b><i></i><i></i></div><div class="folder-document front" id="doc-front"><small data-t="docF"></small><b data-t="docF2"></b><div class="document-lines"><i></i><i></i><i></i></div><span data-t="docF3"></span></div></div>
  <div class="photo-scene" id="photo-book"><img src="assets/motion/book.webp" alt=""><div class="book-copy book-left"><strong data-t="bookL"></strong><span data-t="bookLS"></span></div><div class="book-copy book-right"><strong data-t="bookR"></strong><span data-t="bookRS"></span></div>
   <div id="book-spread" class="book-editorial">
    <div class="paper-page"><small data-t="world"></small><h3 data-t="resources"></h3><div class="book-resource"><span class="resource-symbol">✦</span><div><b data-t="lab"></b><small data-t="labD"></small><em dir="ltr">PhET</em></div></div><div class="book-resource"><span class="resource-symbol">◎</span><div><b data-t="ideas"></b><small data-t="ideasD"></small><em dir="ltr">Science Buddies</em></div></div><div class="book-resource"><span class="resource-symbol">◉</span><div><b data-t="research"></b><small data-t="researchD"></small></div></div></div>
    <div class="paper-page"><small data-t="forPeople"></small><h3 data-t="learn"></h3><div class="book-resource"><span class="resource-symbol">▤</span><div><b data-t="teacher"></b><small data-t="teacherD"></small></div></div><div class="book-resource"><span class="resource-symbol">◇</span><div><b data-t="student"></b><small data-t="studentD"></small><em dir="ltr">World Robot Olympiad</em></div></div><div class="book-resource"><span class="resource-symbol">⌂</span><div><b data-t="family"></b><small data-t="familyD"></small></div></div></div>
   </div>
   <div id="book-turn"><div class="turn-face"><small data-t="bookL"></small><strong data-t="nextPage"></strong><div class="turn-line"></div></div></div>
   <div id="technology-page" class="technology-page"><span data-t="science"></span><img src="assets/afaaq-live-hero.webp" alt=""><b data-t="techKey"></b><small data-t="techSub"></small></div>
  </div>
  <div id="technology-leaf" class="technology-page"><span data-t="science"></span><img src="assets/afaaq-live-hero.webp" alt=""><b data-t="techKey"></b><small data-t="techSub"></small></div>
  <div class="photo-scene" id="photo-tech"><img src="assets/motion/tech.webp" alt="">
   <div id="tech-screen"><img id="tech-original" src="assets/afaaq.webp" alt="">
    <div id="radar-view" class="radar-view"><div class="radar-head"><strong data-t="radarName"></strong><small data-t="radarLive"></small></div><div class="radar-categories"><span data-t="ai"></span><span data-t="robot"></span><span data-t="cyber"></span><span data-t="iot"></span></div>
    <div class="radar-news"><article data-news="ai"><span data-t="ai"></span><b data-t="aiNews"></b><small>Google AI</small></article><article data-news="robot"><span data-t="robot"></span><b data-t="robotNews"></b><small>Pandaily</small></article><article data-news="iot"><span data-t="iot"></span><b data-t="iotNews"></b><small>Tahawul Tech</small></article></div>
    <div class="radar-foot"><span data-t="radarDate"></span><b data-t="sources"></b></div></div>
   </div>
  </div>
  <div id="share-card" class="share-card"><div class="share-mark"></div><b data-t="share"></b><small data-t="shareSub"></small></div>
  <div class="photo-scene" id="photo-phone"><img src="assets/motion/phone.webp" alt=""><div class="phone-screen" id="photo-phone-ui"><div class="insta-mark"><i></i></div><b class="phone-logo" dir="ltr">ai.nxt</b><p data-t="phoneTag"></p><div class="phone-link" data-t="phoneLink"></div><div class="phone-grid"></div><small data-t="phoneNote"></small></div></div>
 </div>`;
 const photo=$('photo-stage'),open=$('photo-open'),closed=$('photo-closed'),left=$('photo-left'),door=$('photo-door'),macro=$('photo-macro'),book=$('photo-book'),tech=$('photo-tech'),phone=$('photo-phone'),phoneUI=$('photo-phone-ui'),cavity=$('folder-cavity'),flap=$('folder-flap'),docs=$('folder-documents'),docBack=$('doc-back'),docMid=$('doc-mid'),docFront=$('doc-front'),spread=$('book-spread'),turn=$('book-turn'),techPage=$('technology-page'),leaf=$('technology-leaf'),original=$('tech-original'),radar=$('radar-view'),share=$('share-card');
 const topicPairs=[tr('ذكاء اصطناعي','AI'),tr('تقنية','Technology'),tr('علوم','Science'),tr('ثقافة','Culture'),tr('أدوات','Tools'),tr('أفكار','Ideas')];
 const phoneGrid=phoneUI.querySelector('.phone-grid');for(const _ of topicPairs)phoneGrid.append(document.createElement('span'));
 const phoneCards=Array.from(phoneGrid.children);
 // Actual source examples are drawn from the local snapshot already used in the interactive preview.
 const strings={
  docB:tr('ملفات المعلم','Teacher files'),docB2:tr('التقويم','Assessment'),docM:tr('ملفات المعلم','Teacher files'),docM2:tr('أوراق العمل','Worksheets'),docF:tr('خطة درس','Lesson plan'),docF2:tr('مصادر التعلّم','Learning resources'),docF3:tr('أبحاث · تجارب · فرص','Research · Labs · Opportunities'),
  bookL:tr('مدار المعرفة','Madar Knowledge'),bookLS:tr('علوم · أبحاث · تجارب','Science · Research · Labs'),bookR:tr('فرص التعلّم','Learning opportunities'),bookRS:tr('للمعلم والطالب','For teachers and students'),
  world:tr('المرصد العالمي','Global observatory'),resources:tr('اكتشف المعرفة','Discover knowledge'),lab:tr('المختبر العلمي','Science labs'),labD:tr('محاكاة وتجارب تفاعلية','Interactive simulations'),ideas:tr('عالم الابتكار','Innovation'),ideasD:tr('أفكار مشاريع علمية','Science project ideas'),research:tr('العلوم والأبحاث','Science & research'),researchD:tr('أخبار ومصادر علمية','News and scientific sources'),
  forPeople:tr('فرص التعلّم','Learning opportunities'),learn:tr('لكل متعلّم مسار','A path for every learner'),teacher:tr('عالم المعلم','Teachers'),teacherD:tr('أدوات وأفكار للتدريس','Teaching tools and ideas'),student:tr('الفرص والفعاليات','Opportunities'),studentD:tr('مسابقات وأولمبيادات','Competitions and olympiads'),family:tr('عالم الأسرة','Families'),familyD:tr('موارد للتعلّم في المنزل','Resources for home learning'),nextPage:tr('المعرفة عمـلٌ وتجربة','Knowledge in action'),
  science:tr('من العلم إلى الابتكار','From science to innovation'),techKey:tr('التقنية','Technology'),techSub:tr('ماذا يحدث في عالم التقنية؟','What is new in technology?'),
  radarName:tr('آفاق التقنية','Afaaq Tech'),radarLive:tr('مرصد عالمي','Global radar'),ai:tr('ذكاء اصطناعي','Artificial intelligence'),robot:tr('روبوتات','Robotics'),cyber:tr('أمن سيبراني','Cybersecurity'),iot:tr('إنترنت الأشياء','Internet of Things'),aiNews:tr('مستجدات Google AI في ديسمبر','Google AI updates in December'),robotNews:tr('نموذج للروبوتات بذاكرة ممتدة','Robotics model with extended memory'),iotNews:tr('اتفاق لتطوير قدرات إنترنت الأشياء','Agreement to advance IoT capabilities'),radarDate:tr('عينة من بيانات 30 ديسمبر 2026','Snapshot · 30 Dec 2026'),sources:tr('المصدر الأصلي','Original sources'),
  share:tr('شارك المعرفة','Share knowledge'),shareSub:tr('من الخبر إلى فكرة مفيدة','From news to useful ideas'),phoneTag:tr('المعرفة للجميع','Knowledge for everyone'),phoneLink:tr('تابع على إنستغرام','Follow on Instagram'),phoneNote:tr('مجالات المحتوى التعليمي','Educational content themes')
 };
 const ready=Promise.all(Array.from(photo.querySelectorAll('img'),im=>im.decode().catch(()=>{})));
 let lang='ar',last=-1,lastLang='',demoId=null,demoStart=0,lastProgress=0,photoSide=0;
 const T=v=>v[lang==='ar'?0:1],opacity=(x,a)=>{x.style.opacity=clamp(a).toFixed(3)},tx=(x,a,b,z)=>{x.style.transform='translate('+a.toFixed(3)+'%,'+b.toFixed(3)+'%) scale('+z.toFixed(4)+')'},inset=(x,t,r,b,l)=>{x.style.clipPath='inset('+[t,r,b,l].map(v=>v.toFixed(3)+'%').join(' ')+')'},rect=(x,l,t,w,h)=>{x.style.left=l+'%';x.style.top=t+'%';x.style.width=w+'%';x.style.height=h+'%'};
 const projectLink=(href,t,primary=false)=>'<a class="'+(primary?'solid-button':'outline-button')+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+T(t)+'</a>';
 const demoButton=()=>'<button type="button" class="solid-button" data-photo-demo>'+T(tr('جرّب بنفسك','Try it yourself'))+'</button>';
 const exit=document.createElement('button');exit.id='photo-close';exit.type='button';exit.hidden=true;exit.setAttribute('data-photo-exit','');visual.append(exit);
 // Physical label positions are aligned to the new photographed storage objects.
 const vaultLabels=[
 {x:31.4,y:16.4,w:4.5,h:8.7,label:tr('إدارة','Admin')},
 {x:39.6,y:16.4,w:4.5,h:8.7,label:tr('موظفون','Staff')},
 {x:47.7,y:16.4,w:4.3,h:8.7,label:tr('مراسلات','Mail')},
 {x:64.0,y:29.5,w:5.6,h:2.4,label:tr('مستندات','Records')},
 {x:31.7,y:39.9,w:4.1,h:9.0,label:tr('تقارير','Reports')},
 {x:72.5,y:39.9,w:4.1,h:9.0,label:tr('سجلات','Records')},
 {x:36.3,y:66.9,w:7.1,h:2.1,label:tr('خطط','Plans')},
 {x:36.3,y:72.7,w:7.1,h:2.1,label:tr('تقويم','Assessment')},
 {x:36.3,y:78.7,w:7.1,h:2.1,label:tr('وثائق','Documents')},
 {x:55.0,y:70.8,w:5.7,h:2.1,label:tr('أرشيف','Archive')},
 {x:68.9,y:70.8,w:5.8,h:2.1,label:tr('ميزانية','Budget')}
 ];
 for(const item of vaultLabels){const tag=document.createElement('span');tag.className='vault-label';rect(tag,item.x,item.y,item.w,item.h);$('vault-labels').append(tag);item.el=tag}
 function copyLanguage(){
  photo.querySelectorAll('[data-photo-label]').forEach(el=>el.textContent=T(tr('ملفات المعلّم','Teacher files')));
  photo.querySelectorAll('[data-t]').forEach(el=>{el.textContent=T(strings[el.dataset.t])});
  vaultLabels.forEach(x=>x.el.textContent=T(x.label));phoneCards.forEach((c,i)=>c.textContent=T(topicPairs[i]));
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
  $('tour-info').hidden=true;copyLanguage();size();
 }
 function draw(p){
  const a=e(p,.295,.340),front=e(a,0,.63),side=e(a,.55,1),initial=1-e(a,0,.075);
  opacity(closed,initial);opacity(left,(1-side)*(1-initial));inset(left,0,74+26*side,0,0);opacity(door,(1-initial)*(1-e(a,.60,.72)));door.style.transform='perspective(1150px) rotateY('+(-90*front)+'deg)';
  const move=e(p,.351,.396),z=1+1.57*move;
  open.style.transformOrigin='54.5% 43.6%';tx(open,-4.5*move,-4.3*move,z);opacity(open,1-e(p,.407,.426));opacity(open.querySelector('.open-label'),e(p,.34,.359));opacity($('vault-labels'),e(p,.335,.35)*(1-e(p,.36,.385)));
  const mi=e(p,.378,.407);opacity(macro,mi*(1-e(p,.469,.496)));tx(macro,0,0,mix(1.06,1,mi));
  // The photographed flap is lifted away from its real hinge. Documents emerge
  // from the visible pocket; the selected learning sheet grows to the new page.
  const f=e(p,.420,.443),paper=e(p,.433,.458),sheet=e(p,.456,.481),leave=e(p,.475,.494);
  opacity(cavity,e(p,.419,.425)*(1-e(p,.470,.49)));opacity(flap,e(p,.419,.425)*(1-e(p,.467,.488)));
  flap.style.transform='perspective(900px) rotateX('+(112*f)+'deg)';
  opacity(docs,e(p,.433,.44)*(1-leave));
  docBack.style.transform='translate('+mix(0,-39,paper)+'%,'+mix(40,-35,paper)+'%) rotate('+mix(0,-12,paper)+'deg)';
  docMid.style.transform='translate('+mix(0,36,paper)+'%,'+mix(44,-25,paper)+'%) rotate('+mix(0,12,paper)+'deg)';
  docFront.style.transform='translate(0,'+mix(42,-29,paper)+'%) scale('+mix(1,1.74,sheet)+') rotate('+mix(-3,0,sheet)+'deg)';
  opacity(docBack,1-sheet);opacity(docMid,1-sheet);
  // From the expanded cream page the photographed book is revealed, not a full-screen fade.
  const rev=e(p,.470,.501);opacity(book,e(p,.469,.478)*(1-e(p,.689,.721)));inset(book,24*(1-rev),26*(1-rev),22*(1-rev),26*(1-rev));tx(book,0,0,1);
  // A genuine perspective page turn, with a second editorial spread visible beneath.
  const pag=e(p,.530,.573),pgOn=e(p,.526,.54),pgOut=e(p,.568,.58);
  opacity(spread,e(p,.548,.558));opacity(turn,pgOn*(1-pgOut));turn.style.transform='perspective(950px) rotateY('+(-163*pag)+'deg)';turn.style.setProperty('--turn-shade',String(.1+.3*Math.sin(Math.PI*pag)));
  // The academic technology page arrives in the right half; its photographed
  // technology illustration and physical cream sheet are carried into the device.
  const tpg=e(p,.620,.646),pull=e(p,.663,.699),fade=e(p,.696,.719);
  opacity(techPage,tpg*(1-e(p,.663,.668)));
  rect(leaf,mix(50,13.45,pull),mix(22,27.91,pull),mix(45,73.1,pull),mix(59,44.65,pull));
  leaf.style.transform='perspective(950px) rotateY('+mix(-2,0,pull)+'deg) rotate('+mix(0,-2*Math.sin(Math.PI*pull),pull)+'deg)';
  opacity(leaf,e(p,.662,.669)*(1-fade));
  const ti=e(p,.689,.724),te=e(p,.879,.917),zi=e(p,.755,.793),zo=e(p,.844,.879);
  opacity(tech,ti*(1-te));inset(tech,27.91*(1-ti),13.45*(1-ti),27.44*(1-ti),13.45*(1-ti));tx(tech,0,0,1+.28*zi*(1-zo));
  opacity(original,1-e(p,.755,.784));opacity(radar,e(p,.756,.790));
  // News summaries reveal in-place, using actual categories and sources.
  const entries=radar.querySelectorAll('article');entries.forEach((el,i)=>{const v=e(p,.779+i*.005,.804+i*.005);opacity(el,v);el.style.transform='translateY('+mix(2,0,v)+'cqw)'});
  // A share tile lifts out of the device and changes to an Instagram-inspired
  // gradient while becoming the phone's vertical screen.
  const lift=e(p,.846,.869),expand=e(p,.865,.906),out=e(p,.898,.933);
  rect(share,mix(49,30.3,expand),mix(57,8.3,expand),mix(29,39.4,expand),mix(12,84,expand));
  share.style.transform='perspective(900px) translateY('+mix(15,0,lift)+'%) rotateY('+mix(-12,0,lift)+'deg)';
  share.style.setProperty('--share-color',String(expand));share.classList.toggle('colored',expand>.48);opacity(share,lift*(1-out));
  const pi=e(p,.899,.935);opacity(phone,pi);inset(phone,8.3*(1-pi),30.3*(1-pi),7.7*(1-pi),30.3*(1-pi));tx(phone,0,0,mix(1.06,1,pi));
  opacity(phoneUI,e(p,.927,.943));for(let i=0;i<6;i++){const u=e(p,.936+i*.003,.953+i*.003);opacity(phoneCards[i],u);phoneCards[i].style.transform='translateY('+(.6*(1-u))+'cqw)'}
 }
 function render(p,l){
  lang=l;const active=p>=.266;root.classList.toggle('active',active);root.closest('.stage').classList.toggle('tour-active',active);root.inert=!active;
  if(!active){closeDemo();last=-1;return}
  const i=sceneAt(p),s=scenes[i];lastProgress=p;if(demoId&&(demoId!==s.id||Math.abs(p-demoStart)>.014))closeDemo();
  if(last!==i||lastLang!==l){setupCopy(i);last=i;lastLang=l}
  size();draw(p);if(demoId)LiveWorks.render(s.id,s.demo,lang,1);
 }
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-photo-demo],[data-photo-exit]');if(!b||root.inert)return;if(b.hasAttribute('data-photo-exit')){closeDemo();root.querySelector('[data-photo-demo]')?.focus({preventScroll:true});return}
  const s=scenes[sceneAt(lastProgress)];if(s.id==='social')return;document.dispatchEvent(new CustomEvent('tour-interact'));if($('dialog').open)$('dialog').close();demoId=s.id;demoStart=lastProgress;root.classList.add('show-demo');exit.hidden=false;LiveWorks.render(s.id,s.demo,lang,1);LiveWorks.enterManual();exit.focus({preventScroll:true});
 });
 document.addEventListener('click',ev=>{if(ev.target.closest('[data-tourgo],[data-jump],#brand'))closeDemo()},true);
 if(window.ResizeObserver)new ResizeObserver(size).observe(visual);
 return{render,chapter,entryRect,ready,detail:()=>({title:title.textContent,description:description.textContent,actions:actions.innerHTML})};
})();
