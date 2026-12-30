'use strict';
/* The visitor owns the scroll: camera position is sampled from one physical route. */
const stations=[
 {id:'gate',s:0,short:t('أمام الحصن','Outside the fort'),title:t('من الفكرة إلى الإبداع','From idea to creation'),lead:t('أصمّم أدوات تساعدك على تنظيم ملفاتك، ومتابعة التقنية، واكتشاف فرص التعلّم.','I design tools to help you organize files, follow technology and discover learning opportunities.'),image:'facade',note:'sarooj',px:50,py:90},
 {id:'entrance',s:25,short:t('دهليز البوابة','Entrance passage'),title:t('عبور العتبة','Across the threshold'),lead:t('عبر الباب الخشبي الضخم والدهليز المسقوف نصل إلى قلب الحصن. اكتشف لماذا يغيّر الممر الضيق إحساسك بالمكان.','The timber gate and sheltered passage lead to the heart of the fort. Discover why a narrow passage changes your perception of space.'),image:'gate-open',note:'door',px:50,py:55},
 {id:'courtyard',s:36,short:t('فناء الحصن','Courtyard'),title:t('ثلاثة مشاريع، رؤية واحدة','Three projects, one vision'),lead:t('أنا مسعود العبدلي، مدرب معتمد بوزارة التعليم. اختر الحل الذي يناسب احتياجك، أو واصل الجولة.','I am Masoud Al Abdali, an accredited Ministry of Education trainer. Choose a solution that suits your needs, or continue the tour.'),image:'courtyard',note:'court',px:50,py:40},
 {id:'knowledge',s:62,short:t('قاعة المعرفة','Knowledge hall'),title:t('مرصدان لعالمٍ متجدد','Two gateways to discovery'),lead:t('من أخبار التقنية إلى العلوم والفرص التعليمية. اختر المرصد الذي تحتاجه.','From technology news to science and educational opportunities. Choose your observatory.'),image:'knowledge',projects:['madar','afaaq'],note:'sources',px:82,py:40},
 {id:'innovation',s:101,short:t('معمل الابتكار','Innovation workshop'),title:t('بيت القفل','Lock House'),lead:t('حل برمجي لتنظيم الملفات في خزائن مستقلة وإدارة صلاحيات الوصول.','A software project for organizing files into separate vaults and managing access roles.'),image:'workshop',projects:['lock'],note:'problem',px:17,py:40},
 {id:'majlis',s:145,short:t('مجلس ai.nxt','ai.nxt majlis'),title:t('المعرفة للجميع','Knowledge for everyone'),lead:t('تعلّم أفكارًا عملية في التقنية والذكاء الاصطناعي، واكتشف مفاهيم علمية وثقافية عبر حساب ai.nxt التعليمي.','Learn practical technology and AI ideas, and discover science and cultural concepts on the ai.nxt educational account.'),image:'majlis',note:'learn',px:50,py:22},
 {id:'tower',s:200,short:t('سطح الحصن','Fort terrace'),title:t('لكل فكرة أفق جديد','Every idea has a new horizon'),lead:t('رحلتك لا تنتهي هنا؛ اختر ما تريد استكشافه من أعمالي أو تابع ai.nxt لمواصلة التعلّم.','Your journey continues here: explore my projects or follow ai.nxt to keep learning.'),image:'terrace',note:'future',px:68,py:11}
];
const notes={
 sarooj:{title:t('سرّ الصاروج','The story of sarooj'),text:t('الصاروج مادة تقليدية عُمانية تُحضَّر من طين محروق، ويخلط عادة بالجير والماء لتكوين ملاط متين. استُخدم في ربط البناء وكسوة الجدران والأفلاج؛ لذلك نراه بملمس مطفأ وترابي تختلف درجاته باختلاف الخامات المحلية.','Sarooj is a traditional Omani material made from fired clay, often mixed with lime and water. Used for masonry, plaster and aflaj, its matte earthy appearance varies with local materials.'),action:t('راقب اختلاف اللون والظل على الجدار بدل الاعتماد على لون واحد في التصميم.','Observe how material, variation and shadow change a surface rather than relying on one flat colour.'),source:'https://squ.elsevierpure.com/en/publications/the-omani-artificial-pozzolans-sarooj/'},
 door:{title:t('حرفة الباب العُماني','Omani door craftsmanship'),text:t('تميزت بوابة حصن جبرين بالزخارف النباتية والمسامير المخروطية. في هذا الحصن الرقمي استلهمنا المصراعين من ألواح الخشب والعوارض البارزة والمسامير المعدنية، والدهليز المظلل وراء البوابة.','Jabreen’s entrance is known for floral ornament and conical studs. The photographic concept evokes two carved timber leaves, raised crossbars, metal studs and a sheltered passage.'),action:t('تجربة المستخدم مثل المدخل: اجعل أول خطوة واضحة وذات معنى، ثم اكشف المعلومات تدريجيًا.','A first interaction is like an entrance: make the initial step clear and reveal information progressively.'),source:'https://experienceoman.om/ar/وجهات/محافظة-الداخلية/حصن-جبرين'},
 court:{title:t('الفناء قلب العمارة','The courtyard as the architectural heart'),text:t('في جبرين تتوزع مرافق عديدة حول فنائين داخليين، مع آبار وشرفات خشبية ونوافذ. الفناء يوصل بين الغرف ويتيح الضوء؛ والسكيك الضيقة في نسيج حارة البلاد تُبرز الانتقال بين الظل والفراغ.','Jabreen’s rooms surround two inner courtyards with wells, wooden galleries and windows. The courtyard links spaces and brings light; the narrow sikka lanes of Harat Al Bilad emphasize the transition between shade and openness.'),action:t('رتّب محتوى أي موقع حول مركز واضح يربط المستخدم بالأقسام بدل إغراقه بالروابط.','Organize a site around a clear central place rather than a flood of links.'),source:'https://jabreencastle.com/about-us-en/'},
 sources:{title:t('مهارة التحقق من المعرفة','Verify what you learn'),text:t('عندما تجد خبرًا أو فرصة، تحقق من المصدر الأصلي وتاريخ النشر، واقرأ التفاصيل قبل مشاركتها أو تطبيقها في التعليم.','When you discover a story or opportunity, check its primary source and publication date, and read the details before sharing or applying it.'),action:t('جرّب ذلك اليوم في مدار المعرفة أو آفاق التقنية: اختر خبرًا وافتح المصدر الأصلي.','Try it today in Madar or Afaaq: choose a story and open its original source.')},
 problem:{title:t('ابدأ بالمشكلة لا بالأداة','Start with the problem, not the tool'),text:t('الحل الرقمي الجيد يبدأ بفهم احتياج محدد: من المستخدم؟ ما العائق؟ وما النتيجة التي نريدها؟ ثم نختار الأداة ونختبر المخرج.','Good digital solutions begin with a concrete need: who is the user, what is the obstacle, and what result matters? Then select a tool and test its output.'),action:t('جرّب محاكاة بيت القفل لفهم الفرق بين صلاحية الموظف والمدير.','Try the Lock House simulation to understand employee and administrator access.')},
 learn:{title:t('التعلّم بالممارسة','Learning by doing'),text:t('التجربة التعليمية الهادفة تبدأ بهدف قابل للملاحظة، ثم نشاط يرتبط بالهدف، وتغذية راجعة تساعد المتعلم على التحسين.','Purposeful learning starts with an observable objective, an aligned activity, and feedback that helps the learner improve.'),action:t('تابع ai.nxt واختر موضوعًا علميًا أو تقنيًا لتتعلم عنه، ثم تحقّق من مصدر المعلومة.','Follow ai.nxt, choose a science or technology topic, and verify its source.')},
 future:{title:t('من الفكرة إلى الإنجاز','From idea to achievement'),text:t('الفكرة تكتسب قيمتها بالتجربة والمراجعة. ابدأ بنموذج صغير، جرّبه مع مستخدمين، ثم حسّنه وفق ما تتعلمه.','An idea gains value through testing and revision. Start with a small prototype, try it with users, then improve it based on what you learn.'),action:t('اختر فكرة واحدة من دفتر الرحلة وحوّلها إلى خطوة يمكنك تنفيذها هذا الأسبوع.','Choose one notebook insight and turn it into something you can do this week.')}
};
const strings={
 map:t('خريطة الحصن','Fort map'),book:t('دفتر الرحلة','Field notebook'),options:t('خيارات الجولة','Tour settings'),read:t('دليل القراءة','Reading guide'),close:t('إغلاق','Close'),start:t('افتح البوابة','Open the gate'),continue:t('واصل المسير','Keep walking'),revisit:t('ابدأ جولة جديدة','Begin again'),discover:t('اكتشف','Discover'),view:t('اعرف أكثر','Learn more'),note:t('اكتشف معرفة','Discover an insight'),saved:t('محفوظ في الدفتر','Saved to notebook'),save:t('احفظ في دفتر الرحلة','Save to notebook'),visit:t('انتقل إلى المكان','Visit location'),prompt:t('جرّب مختبر التوجيه','Try the prompt lab'),quiz:t('اختبر فكرتك','Test your idea'),visitProject:t('زيارة المشروع','Visit the project'),about:t('حول التصميم وعمارة الحصن','About the architecture'),back:t('العودة إلى الجولة','Return to the tour'),readmode:t('عرض دليل قراءة خفيف','Open lightweight reading guide'),'3d':t('العودة إلى الجولة السينمائية','Return to the cinematic tour')
};
let lang='ar',mode='3d',warm=false,visited=new Set(),saved=new Set(),world=null,webglFailed=false,s=0,lookYaw=0,lookPitch=0,raf=0,walking=0,dialogKind=null,dialogId=null,lastFocus=null,panelKey='',resizeTimer=0;
const L=x=>typeof x==='string'?x:(x&&x[lang])||'';
const tr=k=>L(strings[k]);const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
try{lang=localStorage.getItem('ainxt-lang')==='en'?'en':'ar';warm=localStorage.getItem('fort-warm')==='1';const n=JSON.parse(localStorage.getItem('fort-notes-v3')||'[]'),v=JSON.parse(localStorage.getItem('fort-visits-v3')||'[]');saved=new Set(Array.isArray(n)?n.filter(x=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(notes,x)):[]);visited=new Set(Array.isArray(v)?v.filter(x=>stations.some(st=>st.id===x)):[]);const pref=localStorage.getItem('fort-mode-v3');mode=['reader','3d'].includes(pref)?pref:(motion.matches?'reader':'3d')}catch(_){mode=motion.matches?'reader':'3d'}
const dialog=$('#overlay'),panel=$('#station-panel'),hot=$('#hotspots');let canvas=$('#fort-canvas');
function persist(){try{localStorage.setItem('fort-notes-v3',JSON.stringify([...saved]));localStorage.setItem('fort-visits-v3',JSON.stringify([...visited]));localStorage.setItem('ainxt-lang',lang);localStorage.setItem('fort-mode-v3',mode);localStorage.setItem('fort-warm',warm?'1':'0')}catch(_){}}
function updateLabels(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=lang==='ar'?'من الفكرة إلى الإبداع | ai.nxt — مسعود العبدلي':'From idea to creation | ai.nxt — Masoud Al Abdali';$$('[data-ar][data-en]').forEach(el=>el.textContent=el.dataset[lang]);$('#language').textContent=lang==='ar'?'EN':'ع';$('#language').setAttribute('aria-label',lang==='ar'?'Switch to English':'الانتقال إلى العربية');$('#map-open').setAttribute('aria-label',tr('map'));$('#book-open').setAttribute('aria-label',tr('book'));$('.top-actions').setAttribute('aria-label',L(t('الجولة','Tour')));$('#hotspots').setAttribute('aria-label',L(t('نقاط الاستكشاف','Discovery points')));$('#product-nav').setAttribute('aria-label',L(t('المنتجات والحساب التعليمي','Products and educational account')));$('.social-nav').setAttribute('aria-label',L(t('إنستغرام ai.nxt — حساب تعليمي للثقافة والعلوم','Instagram ai.nxt — science and culture')));$('#mode-open').setAttribute('aria-label',tr('options'));$('#mode-open').title=tr('options');$('#close-dialog').setAttribute('aria-label',tr('close'));$('#book-count').textContent=saved.size+'/'+Object.keys(notes).length;document.body.classList.toggle('warm',warm);panelKey='';if(mode==='reader')renderReader();else schedule();if(dialogKind)renderDialog(dialogKind,dialogId)}
function initWorld(){
 if(world)return true;if(webglFailed)return false;
 try{world=FortWorld.create(canvas,{onAsset:()=>schedule()});return true}
 catch(e){console.warn('Film rendering unavailable; using reading guide.',e);webglFailed=true;return false}
}
const maxS=FortWorld.max;
function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function currentS(){return Math.max(0,Math.min(maxS,scrollY/maxScroll()*maxS))}
function stationAt(x=s){let near=stations.reduce((a,b)=>Math.abs(b.s-x)<Math.abs(a.s-x)?b:a);return Math.abs(near.s-x)<=((near.id==='gate'||near.id==='tower')?5.8:5.4)?near:null}
function lastStation(x=s){return [...stations].reverse().find(a=>a.s<=x+2.6)||stations[0]}
function nextStation(x=s){return stations.find(a=>a.s>x+3.0)||stations[stations.length-1]}
function priorStation(x=s){return [...stations].reverse().find(a=>a.s<x-3)||stations[0]}
function scrollToS(x){window.scrollTo(0,x/maxS*maxScroll())}
function stopWalking(){if(walking){cancelAnimationFrame(walking);walking=0}}
function walkTo(x){if(mode==='reader'){let st=stations.find(a=>a.s===x);if(st)document.getElementById('reader-'+st.id)?.scrollIntoView({behavior:'auto'});return}
 stopWalking();const start=currentS(),delta=x-start;lookYaw=lookPitch=0;
 if(motion.matches||Math.abs(delta)<.3){scrollToS(x);schedule();return}
 const now=performance.now(),duration=Math.min(10000,Math.max(1100,Math.abs(delta)*137));
 function step(time){let u=Math.min(1,(time-now)/duration);const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;scrollToS(start+delta*e);schedule();if(u<1)walking=requestAnimationFrame(step);else walking=0}
 walking=requestAnimationFrame(step)
}
function go(id){const st=stations.find(a=>a.id===id);if(!st)return;closeDialog(false);if(mode==='reader'){if(id==='gate')window.scrollTo(0,0);else document.getElementById('reader-'+id)?.scrollIntoView({behavior:'auto'});visited.add(id);persist();return}walkTo(st.s)}
const whatsappUrl='https://wa.me/96894050877';
const instagramUrl='https://www.instagram.com/ai.nxt/';
const projectOrder=['lock','afaaq','madar'];
const shortValue={
 lock:t('نظّم ملفاتك في خزائن رقمية','Organize files in digital vaults'),
 afaaq:t('تابع جديد التقنية والذكاء الاصطناعي','Follow the latest technology and AI news'),
 madar:t('اكتشف العلوم والأبحاث والفرص التعليمية','Discover science, research and learning opportunities')
};
function projectButton(id){const p=projects.find(x=>x.id===id);if(!p)return '';return '<button class="project-pill" data-project="'+id+'" type="button"><span class="project-emblem '+id+'" aria-hidden="true"></span><span>'+esc(L(p.name))+'</span></button>'}
function noteButton(id){return '<button type="button" data-note="'+id+'" class="secondary note-action">'+esc(saved.has(id)?tr('saved'):tr('note'))+'</button>'}
function igLink(label,cls='primary'){return '<a class="'+cls+'" href="'+instagramUrl+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"><span class="instagram-icon" aria-hidden="true"></span>'+esc(label)+'</a>'}
// Reveal the three destinations together only after the visitor reaches the courtyard.
function courtyardProjects(){
 return '<section class="hero-projects" aria-label="'+esc(L(t('اختر مشروعك','Choose your project'))) +'"><h2>'+esc(L(t('اختر مشروعك','Choose your project')))+'</h2><div class="hero-project-list">'+projectOrder.map(id=>{
  const p=projects.find(x=>x.id===id);
  return '<button type="button" class="hero-project" data-project="'+id+'"><span class="project-emblem '+id+'" aria-hidden="true"></span><span class="hero-project-copy"><strong>'+esc(L(p.name))+'</strong><small>'+esc(L(shortValue[id]))+'</small></span></button>';
 }).join('')+'</div></section>';
}
function contactBlock(){
 return '<section class="contact-block"><h3>'+esc(L(t('تعاون معي','Work with me')))+'</h3><p>'+esc(L(t('لنتبادل الأفكار ونبني فرصًا جديدة للتعلّم والابتكار.','Let’s exchange ideas and build new opportunities for learning and innovation.')))+'</p><div class="panel-actions"><a class="contact-whatsapp primary" href="'+whatsappUrl+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+esc(L(t('تواصل عبر واتساب','Contact via WhatsApp')))+'</a></div></section>';
}
function projectCard(id,expanded=false){
 const p=projects.find(x=>x.id===id);if(!p)return '';
 const action=p.link?'<a class="product-action" href="'+esc(p.link)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+esc(L(t('زيارة المنصة','Visit platform')))+'</a>':'<button type="button" class="product-action" data-open="vault">'+esc(L(t('جرّب المحاكاة','Try simulation')))+'</button>';
 return '<article class="product-card '+id+(expanded?' expanded':'')+'"><button type="button" class="product-identity" data-project="'+id+'" aria-label="'+esc(L(t('تعرّف على ','About '))+L(p.name))+'"><img src="assets/'+esc(p.image)+'" alt="" loading="lazy" decoding="async"><span><strong>'+esc(L(p.name))+'</strong><small>'+esc(L(shortValue[id]))+'</small></span></button><div class="product-card-actions">'+action+'<button type="button" class="product-details" data-project="'+id+'">'+esc(L(t('التفاصيل','Details')))+'</button></div></article>';
}
function productGrid(ids,expanded=false){return '<div class="product-grid '+(ids.length===1?'single':'')+(expanded?' catalog-grid':'')+'">'+ids.map(id=>projectCard(id,expanded)).join('')+'</div>'}
function igFeature(){return '<div class="instagram-feature"><div class="ig-avatar" aria-hidden="true"><span class="instagram-icon"></span></div><div class="ig-copy"><strong dir="ltr">@ai.nxt</strong><p>'+esc(L(t('علوم · ثقافة · تقنية · ذكاء اصطناعي','Science · Culture · Tech · AI')))+'</p></div>'+igLink(L(t('تابع الحساب','Follow account')),'ig-action')+'</div>'}
function renderPanel(st){document.body.classList.toggle('at-gate',st?.id==='gate');document.body.classList.toggle('at-courtyard',st?.id==='courtyard');const key=st?st.id+'|'+lang+'|'+saved.has(st.note):'transit|'+transit(s).id+'|'+lang;if(key===panelKey)return;panelKey=key;
 if(!st){const z=transit(s);panel.className='station-panel transit';panel.innerHTML='<h2>'+esc(L(z.title))+'</h2>';return}
 panel.className='station-panel '+st.id+(st.id==='gate'?' hero':'')+(st.projects?' product-station':'');
 let html='<p class="panel-kicker">'+esc(st.id==='gate'?L(t('مسعود العبدلي','Masoud Al Abdali')):L(st.short))+'</p><'+(st.id==='gate'?'h1':'h2')+'>'+esc(L(st.title))+'</'+(st.id==='gate'?'h1':'h2')+'>';
 html+='<p class="panel-desc">'+esc(L(st.lead))+'</p>';
 if(st.id==='gate'){
  html+='<button class="scroll-entry" type="button" data-go="entrance"><span class="scroll-mouse" aria-hidden="true"></span><span>'+esc(L(t('مرّر لاستكشاف الحصن','Scroll to explore the fort')))+'</span></button>';
  panel.innerHTML=html;return;
 }
 if(st.id==='courtyard')html+=courtyardProjects();
 if(st.projects)html+=productGrid(st.projects);
 if(st.id==='majlis')html+=igFeature();
 html+='<div class="panel-actions">';
 if(st.id==='tower')html+='<button class="primary" data-open="catalog">'+esc(L(t('استعرض المنتجات','Explore the products')))+'</button>'+igLink(L(t('تابع ai.nxt التعليمي','Follow ai.nxt')),'secondary');
 else if(st.id==='knowledge')html+='<button class="secondary note-action" data-note="sources">'+esc(L(t('مهارة التحقق من المصادر','Verify your sources')))+'</button>';
 else if(st.id==='innovation')html+='<button class="secondary note-action" data-note="problem">'+esc(L(t('فكرة الحل الرقمي','The digital solution')))+'</button>';
 else if(st.id==='majlis')html+='<button class="secondary" data-open="instagram">'+esc(L(t('اكتشف محتوى الحساب','Discover the account')))+'</button>';
 else if(st.id==='courtyard')html+='<button class="primary" data-go="knowledge">'+esc(L(t('واصل الجولة','Continue the tour')))+'</button>'+noteButton(st.note);
 else if(st.id==='entrance')html+=noteButton(st.note);
 if(st.id==='tower')html+='<button class="secondary note-action" data-open="book">'+esc(tr('book'))+'</button>';
 html+='</div>';if(st.id==='tower')html+=contactBlock();panel.innerHTML=html;
}
function transit(x){
 const values=[
 [19,'approach',t('المسار الخارجي','Approach'),t('تقترب من بوابة الحصن','Approaching the gate')],
 [34,'gate',t('الدهليز','Gate passage'),t('اعبر الظل نحو الضوء','Step from shade into light')],
 [46,'court',t('الفناء','Courtyard'),t('اتجه إلى قاعة المعرفة','Turn toward the knowledge hall')],
 [62,'east',t('الممر الشرقي','East passage'),t('اعبر القوس إلى قاعة المعرفة','Walk through the arch')],
 [79,'return-east',t('ممر العودة','Return passage'),t('من القاعة إلى الفناء','Back into the courtyard')],
 [101,'west',t('الممر الغربي','West passage'),t('اتجه إلى معمل الابتكار','Toward the innovation workshop')],
 [123,'return-west',t('ممر العودة','Return passage'),t('غادر المعمل عائدًا إلى الفناء','Leave the workshop for the courtyard')],
 [145,'north',t('الممر الشمالي','North passage'),t('اعبر نحو مجلس التعلّم','Enter the learning majlis')],
 [172,'turn',t('إلى الدرج','Toward the stair'),t('عد عبر الفناء نحو الصعود','Return to the courtyard stair')],
 [201,'stairs',t('درج الحصن','Fort stairs'),t('اصعد إلى السطح','Climb to the terrace')]
 ];const z=values.find(v=>x<v[0])||values[values.length-1];return {id:z[1],kicker:z[2],title:z[3]}
}
const photoAnchors={
 innovation:{photo:'workshop',xy:[.415,.49],kind:'open',id:'vault',label:t('جرّب القفل','Try the lock')},
 knowledge:{photo:'knowledge',xy:[.50,.47],kind:'open',id:'radar',radar:'madar',label:t('استكشف المعرفة','Explore knowledge')},
 majlis:{photo:'majlis',xy:[.605,.735],kind:'open',id:'instagram',label:t('مجلس ai.nxt','ai.nxt majlis')}
};
let hotKey='';
function renderHotspots(st){
 const anchor=photoAnchors[st?.id],key=(st?.id||'')+'|'+lang;
 if(key!==hotKey){hotKey=key;hot.innerHTML=anchor?'<button type="button" class="hotspot photo-hotspot" data-'+anchor.kind+'="'+anchor.id+'" '+(anchor.radar?'data-radar="'+anchor.radar+'"':'')+' aria-label="'+esc(L(anchor.label))+'">'+esc(L(anchor.label))+'</button>':''}
 if(!anchor)return;
 const btn=hot.firstElementChild;
 const point=world.projectPhoto(anchor.photo,...anchor.xy);
 if(!btn||!point||point.x<7||point.x>93||point.y<16||point.y>83){if(btn)btn.hidden=true;return}
 const r=panel.getBoundingClientRect(),px=point.x*innerWidth/100,py=point.y*innerHeight/100;
 btn.hidden=false;btn.style.left=point.x+'%';btn.style.top=point.y+'%';
 const bw=btn.offsetWidth,bh=btn.offsetHeight;
 btn.hidden=px<bw/2+10||px>innerWidth-bw/2-10||py<bh/2+8||py>innerHeight-bh/2-8||(px>=r.left-bw/2&&px<=r.right+bw/2&&py>=r.top-bh/2&&py<=r.bottom+bh/2);
}
// The introduction is a clean vista. Controls follow the tour, and the
// project index is revealed after the first project-selection scene.
function syncTourChrome(position){
 const cinematic=mode==='3d';
 document.body.classList.toggle('opening',cinematic&&position<=5.8);
 document.body.classList.toggle('before-discovery',cinematic&&position<41.4);
 panel.style.setProperty('--intro-opacity',String(Math.max(0,1-position/5.8)));
}
function updateTour(){
 if(mode!=='3d'||!world)return;
 const target=currentS();s=Math.abs(target-s)<.10?target:s+(target-s)*.38;const st=stationAt(s),prev=lastStation(s),next=nextStation(s);
 syncTourChrome(s);
 if(st&&!visited.has(st.id)){visited.add(st.id);persist()}
 if(st&&Math.abs(s-st.s)<1.5&&!dialog.open&&!location.hash.startsWith('#project-'))history.replaceState(null,'','#'+st.id);
 const where=st?L(st.short):L(transit(s).kicker);
 $('#location-name').textContent=where;$('#step-name').textContent=where;$('#station-index').textContent=(stations.indexOf(prev)+1)+' / '+stations.length;$('#route-progress').style.transform='scaleX('+(s/maxS).toFixed(4)+')';$('#wayfinding').style.setProperty('--travel-progress',(s/maxS*100).toFixed(2)+'%');
 $('#back').disabled=s<3;$('#next-label').textContent=s<4?tr('start'):s>=maxS-3?tr('revisit'):L(t('إلى '+L(next.short),'To '+L(next.short)));
 $('#recenter').hidden=true;
 renderPanel(st);$$('.product-nav-item').forEach(b=>b.classList.toggle('current-room',!!(st?.projects?.includes(b.dataset.project)||(st?.id==='majlis'&&b.dataset.open==='instagram'))));world.render(s,lookYaw,lookPitch,warm?.8:.14);renderHotspots(st);if(Math.abs(target-s)>.10)schedule();
}
function schedule(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;updateTour()})}
function isOpen(){return dialog.hasAttribute('open')}
function closeDialog(restore=true){if(!isOpen())return;if(typeof dialog.close==='function'&&!dialog.classList.contains('fallback-dialog'))dialog.close();else{dialog.removeAttribute('open');dialog.classList.remove('fallback-dialog');onClose()}if(restore&&lastFocus?.isConnected)try{lastFocus.focus({preventScroll:true})}catch(_){lastFocus.focus()}}
function onClose(){document.body.classList.remove('dialog-fallback');document.body.style.overflow='';dialogKind=null;dialogId=null;if(location.hash.startsWith('#project-'))history.replaceState(null,'','#'+lastStation().id);schedule()}
dialog.addEventListener('close',onClose);dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});$('#close-dialog').addEventListener('click',()=>closeDialog());
function openDialog(kind,id){stopWalking();if(typeof demoReset==='function')demoReset(kind,id);if(!isOpen())lastFocus=document.activeElement;dialogKind=kind;dialogId=id;renderDialog(kind,id);if(!isOpen()){if(typeof dialog.showModal==='function'){try{dialog.showModal()}catch(_){dialog.setAttribute('open','');dialog.classList.add('fallback-dialog');document.body.classList.add('dialog-fallback')}}else{dialog.setAttribute('open','');dialog.classList.add('fallback-dialog');document.body.classList.add('dialog-fallback')}}document.body.style.overflow='hidden';dialog.scrollTop=0;$('#close-dialog').focus({preventScroll:true})}
function dialogHead(title,kicker=''){return '<div class="dialog-padded">'+(kicker?'<p class="dialog-kicker">'+esc(kicker)+'</p>':'')+'<h2 id="dialog-title">'+esc(title)+'</h2>'}
function renderMap(){const p=world?world.camera(s):FortWorld.camera(s);let x=Math.max(5,Math.min(95,(p.x+20)/40*100)),y=Math.max(5,Math.min(94,90-(p.z+36)/71*83));
 let body=dialogHead(tr('map'),L(t('اختر مكانًا أو واصل الجولة','Choose a location or continue walking')))+'<p>'+esc(L(t('خريطة إرشادية لمسار الحكاية: ابدأ بالبوابة، ثم الفناء والقاعات والدرج حتى السطح. اختيار محطة يشغّل بقية المشاهد المؤدية إليها.','An itinerary from the gate through the courtyard, halls and stairs to the terrace. Selecting a stop plays the intervening shots.')))+'</p>';
 body+='<div class="map-layout"><div><div class="floorplan" aria-label="'+esc(tr('map'))+'"><div class="plan-fort"></div><div class="plan-room plan-court"></div><div class="plan-room plan-knowledge"></div><div class="plan-room plan-innovation"></div><div class="plan-room plan-majlis"></div><div class="plan-room plan-stairs"></div><div class="plan-room plan-tower"></div><div class="plan-room plan-entry"></div><div class="plan-turret one"></div><div class="plan-turret two"></div><div class="route-line"></div>';
 body+=stations.map(st=>'<button type="button" class="plan-node '+(visited.has(st.id)?'visited ':'')+(lastStation().id===st.id?'current':'')+'" style="left:'+st.px+'%;top:'+st.py+'%" data-go="'+st.id+'">'+esc(L(st.short))+'</button>').join('')+'<span class="plan-position" aria-hidden="true" style="left:'+x+'%;top:'+y+'%"></span></div><p class="map-caption">'+esc(L(t('مخطط تصميم أصلي، وليس مخططًا أثريًا مطابقًا.','Original design plan; not a surveyed historic floor plan.')))+'</p></div><div class="map-list">'+stations.map(st=>'<button type="button" data-go="'+st.id+'">'+esc(L(st.short))+' <small>'+esc(visited.has(st.id)?L(t('زرت','Visited')):'')+'</small></button>').join('')+'</div></div><button class="secondary" data-open="about">'+esc(tr('about'))+'</button></div>';
 return body;
}
function renderBook(){let body=dialogHead(tr('book'),L(t('حصيلتك المعرفية','Your discoveries')))+'<p>'+esc(L(t('اجمع الملاحظات عبر نقاط الاستكشاف في الحصن، واحتفظ بخطوات عملية تستخدمها في أفكارك ومشاريعك.','Collect notes from discovery points and keep practical steps to use in your own ideas and projects.')))+'</p><div class="notebook-list">';
 for(let st of stations){let n=notes[st.note],ok=saved.has(st.note);body+='<article class="notebook-card '+(ok?'':'locked')+'"><h3>'+esc(ok?L(n.title):L(st.short))+'</h3><p>'+esc(ok?L(n.action):L(t('لم تكتشف هذه المعرفة بعد.','Not yet discovered.')))+'</p><button class="secondary" data-'+(ok?'note':'go')+'="'+(ok?st.note:st.id)+'">'+esc(ok?tr('view'):tr('visit'))+'</button></article>'}
 body+='</div><div class="panel-actions"><button class="primary" id="download-notes" '+(!saved.size?'disabled':'')+'>'+esc(L(t('حفظ ملاحظاتي في ملف','Save my notes to a file')))+'</button><button class="secondary" data-close>'+esc(tr('back'))+'</button></div></div>';return body}
function renderNote(id){let n=notes[id];if(!n)return '';return dialogHead(L(n.title),L(t('معلومة من الرحلة','An insight from the journey')))+'<p>'+esc(L(n.text))+'</p><article class="notebook-card"><h3>'+esc(L(t('طبّق الفكرة','Apply the idea')))+'</h3><p>'+esc(L(n.action))+'</p></article><div class="panel-actions" style="margin-top:17px"><button class="primary" data-save="'+id+'" '+(saved.has(id)?'disabled':'')+'>'+esc(saved.has(id)?tr('saved'):tr('save'))+'</button><button class="secondary" data-open="book">'+esc(tr('book'))+'</button>'+(n.source?'<a class="secondary" href="'+esc(n.source)+'" target="_blank" rel="noopener noreferrer">'+esc(L(t('المرجع','Source')))+'</a>':'')+'</div></div>'}
function renderProject(id){let p=projects.find(x=>x.id===id);if(!p)return '';const parts=[[t('التحدي','The challenge'),p.problem],[t('الحل','The solution'),p.solution],[t('المساهمة','Contribution'),p.role],[t('القيمة','Value'),p.value]];
 let action=p.id==='lock'?'<button class="primary" data-open="vault">'+esc(L(t('جرّب المحاكاة التعليمية','Try the educational simulation')))+'</button>':'<a class="primary" href="'+esc(p.link)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+esc(L(t('زيارة المنصة','Visit platform')))+'</a><button class="secondary" data-open="radar" data-radar="'+p.id+'">'+esc(L(t('حدد مسار بحثك','Choose your research path')))+'</button>';
 return dialogHead(L(p.name),L(categories[p.cat]))+'<p>'+esc(L(p.desc))+'</p><div class="panel-actions project-top">'+action+'</div><figure class="project-photo"><img class="case-image '+p.id+'" src="assets/'+esc(p.image.replace('.webp','.jpg'))+'" alt="'+esc(L(p.imageNote))+'"><figcaption>'+esc(L(p.imageNote))+'</figcaption></figure><div class="case-grid">'+parts.map(([title,desc])=>'<section><h3>'+esc(L(title))+'</h3><p>'+esc(L(desc))+'</p></section>').join('')+'</div><div class="tags">'+p.tags.map(a=>'<span>'+esc(a)+'</span>').join('')+'</div><button class="secondary" data-close>'+esc(tr('back'))+'</button></div>'
}
function renderCatalog(){return dialogHead(L(t('الأعمال الرقمية','Digital products')))+
 '<p>'+esc(L(t('ثلاثة حلول صممت لتسهيل الوصول إلى المعرفة وتنظيم العمل. اختر منتجًا للتعرّف عليه أو الانتقال إليه مباشرة.','Three digital solutions designed to improve access to knowledge and organize work. Choose a product to explore or visit directly.')))+'</p>'+productGrid(projectOrder,true)+
 '<div class="catalog-social"><h3>'+esc(L(t('المعرفة تستمر مع ai.nxt','Keep learning with ai.nxt')))+'</h3>'+igFeature()+'<button class="secondary" data-open="instagram">'+esc(L(t('عن الحساب التعليمي','About the educational account')))+'</button></div><div class="panel-actions"><button class="secondary" data-close>'+esc(tr('back'))+'</button></div></div>'}
function renderInstagram(){
 const topics=[[t('الثقافة العلمية','Scientific culture'),t('تبسيط المفاهيم العلمية وتوسيع آفاق المعرفة','Making scientific concepts accessible')],[t('التقنية والذكاء الاصطناعي','Technology and AI'),t('فهم التقنيات واستخدامها بشكل واعٍ وعملي','Understanding and applying technology thoughtfully')],[t('التعلّم الرقمي','Digital learning'),t('أفكار معرفية تساعد المتعلم والمعلم على الاستكشاف','Ideas to help learners and educators explore')]];
 return dialogHead(L(t('مجلس المعرفة · ai.nxt','Knowledge majlis · ai.nxt')))+
 '<p>'+esc(L(t('حساب تعليمي يهدف إلى نشر الثقافة والعلوم والمعرفة التقنية، وليس مجرد وسيلة للتواصل.','An educational account devoted to culture, science and technology, not merely a contact channel.')))+'</p>'+igFeature()+'<div class="ig-topic-grid">'+topics.map(([a,b])=>'<article><h3>'+esc(L(a))+'</h3><p>'+esc(L(b))+'</p></article>').join('')+'</div><p class="dialog-note">'+esc(L(t('يتم فتح الحساب على إنستغرام في تبويب منفصل؛ لا يحمّل الموقع منشورات أو أدوات تتبع من إنستغرام.','The account opens in a separate Instagram tab. This site does not load Instagram posts or tracking tools.')))+'</p><button class="secondary" data-close>'+esc(tr('back'))+'</button></div>'
}
function renderPrivacy(){return dialogHead(L(t('الخصوصية والأمان','Privacy and safety')))+
 '<p>'+esc(L(t('معرض أعمال ثابت، لا يطلب الموقع نفسه تسجيل حساب أو إرسال بيانات أو رفع ملفات. النسخة المنشورة على GitHub Pages عامة.','The portfolio itself does not request registrations, data submissions or uploads. The GitHub Pages edition is public.')))+'</p><div class="notebook-list">'+
 [[t('بيانات الجولة','Tour data'),t('تُحفظ اللغة ونمط العرض والمحطات والملاحظات المختارة في متصفحك فقط. يمكنك مسحها أدناه.','Language, display mode, visited stations and chosen notes are stored only in your browser. You can clear them below.')],[t('الروابط الخارجية','External links'),t('لا تُضمّن منصات التواصل داخل الصفحة. عند فتح رابط منصة خارجية، تطبق سياسة خصوصيتها الخاصة.','Social platforms are not embedded. When you open a third-party link, its own privacy policy applies.')],[t('بيت القفل','Lock House'),t('المحاكاة توضيحية فقط: لا تستخدم كلمة مرور حقيقية، ولا تتعامل مع الملفات أو تشفّرها.','The simulation is illustrative only; it uses no real passwords, files or encryption.')]].map(([a,b])=>'<article class="notebook-card"><h3>'+esc(L(a))+'</h3><p>'+esc(L(b))+'</p></article>').join('')+
 '</div><div class="panel-actions"><button class="primary" data-clear-tour>'+esc(L(t('امسح بيانات الجولة المحلية','Clear local tour data')))+'</button><button class="secondary" data-close>'+esc(tr('back'))+'</button></div><p role="status" id="privacy-status"></p></div>'}
function renderMenu(){
 const links=[['map',tr('map')],['book',tr('book')+' · '+saved.size+'/'+Object.keys(notes).length],['options',tr('options')],['instagram',L(t('الحساب التعليمي ai.nxt','ai.nxt educational account'))],['privacy',L(t('الخصوصية والأمان','Privacy and safety'))]];
 return dialogHead(L(t('قائمة الجولة','Tour menu')))+'<div class="menu-list">'+links.map(([id,label])=>'<button type="button" class="secondary" data-open="'+id+'">'+esc(label)+'</button>').join('')+'<button type="button" class="secondary" data-language>'+esc(lang==='ar'?'English — Change language':'العربية — تغيير اللغة')+'</button><button type="button" class="secondary" data-mode="'+(mode==='reader'?'3d':'reader')+'" '+(mode==='reader'&&webglFailed?'disabled':'')+'>'+esc(mode==='reader'?tr('3d'):tr('readmode'))+'</button></div></div>';
}
function renderOptions(){return dialogHead(tr('options'))+'<p>'+esc(L(t('اختر طريقة الجولة التي تناسب جهازك. تعمل الجولة من صور محلية، ويتيح الدليل قراءة المحتوى دون حركة.','Choose the tour mode that suits your device. The tour uses local images; the reading guide gives motion-free access to the content.')))+'</p><div class="notebook-list"><article class="notebook-card"><h3>'+esc(L(t('وضع الزيارة','Visit mode')))+'</h3><p>'+esc(mode==='reader'?tr('read'):L(t('جولة سينمائية فوتوغرافية','Photographic cinematic tour')))+'</p><button class="primary" data-mode="'+(mode==='reader'?'3d':'reader')+'" '+(webglFailed?'disabled':'')+'>'+esc(mode==='reader'?tr('3d'):tr('readmode'))+'</button>'+(webglFailed?'<p>'+esc(L(t('تعذر عرض المشاهد في هذا المتصفح.','This browser could not render the film.')))+'</p>':'')+'</article><article class="notebook-card"><h3>'+esc(L(t('إضاءة المشهد','Scene light')))+'</h3><p>'+esc(L(t('إضاءة دافئة تستلهم درجات الصاروج عند الغروب.','Warm light inspired by sarooj at sunset.')))+'</p><button class="secondary" data-warm>'+esc(warm?L(t('العودة إلى النهار','Return to daylight')):L(t('إضاءة دافئة','Warm light')))+'</button></article><article class="notebook-card"><h3>'+esc(L(t('الخصوصية والأمان','Privacy and safety')))+'</h3><button class="secondary" data-open="privacy">'+esc(L(t('اطّلع على سياسة الخصوصية','View privacy information')))+'</button></article><article class="notebook-card"><h3>'+esc(tr('about'))+'</h3><button class="secondary" data-open="about">'+esc(tr('view'))+'</button></article></div></div>'}
function renderAbout(){return dialogHead(L(t('من عمارة عُمان إلى تجربة رقمية','From Omani architecture to a digital journey')),L(t('مرجع التصميم','Design references')))+'<p>'+esc(L(t('هذه حكاية بصرية داخل حصن ساحلي عُماني متخيّل. المشاهد صور مولّدة بواقعية فوتوغرافية، وليست تسجيلًا لقلعة محددة. استُلهمت العمارة من الميراني والجلالي وجبرين ونخل وحارة البلاد، مع انتقالات تصويرية مرتبطة بتمرير الصفحة.','This visual story unfolds inside an imagined Omani coastal fort. The scenes are generated photographic concepts, not footage of a specific fort. Architecture draws on Al Mirani, Al Jalali, Jabreen, Nakhal and Harat Al Bilad, with scroll-driven camera transitions.')))+'</p><div class="notebook-list">'+[
 [t('حصن جبرين','Jabreen Castle'),t('الساحات الداخلية والغرف المنظمة حولها، البوابة المزخرفة، والسقوف والنوافذ الخشبية.','Inner courtyards, rooms around them, a decorated gate and timber ceilings and windows.'),'https://experienceoman.om/en/destinations/al-dakhiliyah/jabreen-castle'],
 [t('قلعة نخل','Nakhl Fort'),t('الكتل المتينة المتصلة بالتضاريس، والأبراج والإطلالة على الجبال والنخيل.','Robust masses tied to terrain, towers, and mountain and palm-grove views.'),'https://experienceoman.om/en/destinations/al-batinah-south/nakhl-fort'],
 [t('حارة البلاد، منح','Harat Al Bilad, Manah'),t('الممرات الساترة والسكيك الضيقة وملمس البناء الترابي.','Sheltered passages, narrow sikka lanes and earthen building texture.'),'https://www.atheer.om/archive/466713/'],
 [t('الصاروج العُماني','Omani sarooj'),t('مادة بناء وترميم تقليدية. حاكى النموذج درجاتها الترابية غير المتجانسة، وليس وصفة تصنيع محددة.','A traditional construction and restoration material. The model evokes its varied earthen tones, not a specific manufacturing recipe.'),'https://squ.elsevierpure.com/en/publications/the-omani-artificial-pozzolans-sarooj/']
 ].map(([ttl,d,url])=>'<article class="notebook-card"><h3>'+esc(L(ttl))+'</h3><p>'+esc(L(d))+'</p><a class="secondary" href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(L(t('قراءة المرجع','Read source')))+'</a></article>').join('')+'</div><button class="primary" data-close>'+esc(tr('back'))+'</button></div>'}
function renderDialog(kind,id){let b='';switch(kind){case 'menu':b=renderMenu();break;case 'map':b=renderMap();break;case 'book':b=renderBook();break;case 'note':b=renderNote(id);break;case 'project':b=renderProject(id);break;case 'catalog':b=renderCatalog();break;case 'instagram':b=renderInstagram();break;case 'privacy':b=renderPrivacy();break;case 'options':b=renderOptions();break;case 'about':b=renderAbout();break;case 'vault':b=renderVault();break;case 'radar':b=renderRadar(id||'madar');break;}$('#dialog-body').innerHTML=b}
function renderReader(){let body='<header><p class="dialog-kicker">'+esc(L(t('مسعود العبدلي','Masoud Al Abdali')))+'</p><h1 class="reader-title">'+esc(L(stations[0].title))+'</h1><p class="reader-intro">'+esc(L(t('استكشف المنتجات الثلاثة والحساب التعليمي، أو اقرأ مسار الجولة دون حركة.','Explore the three products and the educational account, or read the tour without motion.')))+'</p>'+productGrid(projectOrder,true)+igFeature()+'<div class="panel-actions"><button type="button" class="primary" data-mode="3d" '+(webglFailed?'disabled':'')+'>'+esc(tr('3d'))+'</button><button type="button" class="secondary" data-open="privacy">'+esc(L(t('الخصوصية والأمان','Privacy and safety')))+'</button></div></header>';
 for(let st of stations){if(st.id==='gate')continue;body+='<article class="reader-stop" id="reader-'+st.id+'"><img src="assets/film/'+st.image+'.webp" loading="lazy" alt="'+esc(L(st.short))+'"><div><p class="dialog-kicker">'+esc(L(st.short))+'</p><h2>'+esc(L(st.title))+'</h2><p>'+esc(L(st.lead))+'</p>'+(st.projects?productGrid(st.projects):'')+(st.id==='majlis'?igFeature():'')+'<div class="panel-actions">'+noteButton(st.note)+(st.id==='tower'?'<button class="primary" data-open="catalog">'+esc(L(t('عرض المنتجات','Explore products')))+'</button>':'')+'</div>'+(st.id==='tower'?contactBlock():'')+'</div></article>'}
 $('#reader').innerHTML=body;
}
function changeMode(m,keep=true){stopWalking();closeDialog(false);let old=lastStation(),pos=s;mode=m;if(m==='3d'&&!initWorld())mode='reader';document.body.classList.toggle('reader-mode',mode==='reader');$('#reader').hidden=mode!=='reader';syncTourChrome(keep?pos:0);
 if(mode==='reader'){renderReader();if(keep)requestAnimationFrame(()=>old.id==='gate'?scrollTo(0,0):document.getElementById('reader-'+old.id)?.scrollIntoView());else scrollTo(0,0)}
 else {requestAnimationFrame(()=>{scrollToS(keep?pos:0);schedule()})}persist();updateLabels()}
function saveNote(id){if(!notes[id])return;saved.add(id);persist();$('#book-count').textContent=saved.size+'/'+Object.keys(notes).length;panelKey='';if(dialogKind)renderDialog(dialogKind,dialogId);if(mode==='reader')renderReader();else schedule()}
function downloadNotes(){const txt=[L(t('دفتر رحلة ai.nxt — مسعود العبدلي','ai.nxt field notebook — Masoud Al Abdali')),'',...Object.keys(notes).filter(id=>saved.has(id)).flatMap(id=>[L(notes[id].title),L(notes[id].text),L(notes[id].action),''])].join('\n');let blob=new Blob([txt],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ainxt-journey-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;if(typeof demoClick==='function'&&demoClick(b))return;
 if(b.hasAttribute('data-go')){e.preventDefault();go(b.dataset.go);return}
 if(b.dataset.project&&projects.some(p=>p.id===b.dataset.project)){e.preventDefault();history.replaceState(null,'','#project-'+b.dataset.project);openDialog('project',b.dataset.project);return}
 if(b.hasAttribute('data-language')){lang=lang==='ar'?'en':'ar';persist();updateLabels();document.querySelector('[data-language]')?.focus({preventScroll:true});return}
 if(b.dataset.note){openDialog('note',b.dataset.note);return}
 if(b.dataset.open){openDialog(b.dataset.open,b.dataset.radar);return}
 if(b.hasAttribute('data-close')){closeDialog();return}
 if(b.dataset.save){saveNote(b.dataset.save);return}
 if(b.dataset.mode){changeMode(b.dataset.mode);return}
 if(b.hasAttribute('data-warm')){warm=!warm;persist();updateLabels();return}
 if(b.hasAttribute('data-clear-tour')){saved.clear();visited.clear();try{['fort-notes-v3','fort-visits-v3','ainxt-lang','fort-mode-v3','fort-warm'].forEach(k=>localStorage.removeItem(k))}catch(_){}$('#book-count').textContent='0/'+Object.keys(notes).length;panelKey='';$('#privacy-status').textContent=L(t('مُسحت بيانات الجولة المحفوظة.','Saved tour data cleared.'));return}
 if(b.id==='download-notes')downloadNotes();
});
$('#map-open').addEventListener('click',()=>openDialog('map'));$('#book-open').addEventListener('click',()=>openDialog('book'));$('#mode-open').addEventListener('click',()=>openDialog('options'));
$('#language').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';persist();updateLabels()});$('#brand').addEventListener('click',e=>{e.preventDefault();go('gate')});
$('#skip').addEventListener('click',e=>{e.preventDefault();changeMode('reader',false);$('#reader').setAttribute('tabindex','-1');$('#reader').focus()});
$('#next').addEventListener('click',()=>walkTo(s>=maxS-3?0:nextStation().s));$('#back').addEventListener('click',()=>walkTo(priorStation().s));$('#recenter').addEventListener('click',()=>{lookYaw=lookPitch=0;schedule()});
window.addEventListener('scroll',()=>{if(mode==='3d'){if(!walking&&Math.abs(currentS()-s)>1.2){lookYaw*=.75;lookPitch*=.75}schedule()}},{passive:true});
window.addEventListener('wheel',stopWalking,{passive:true});window.addEventListener('touchstart',stopWalking,{passive:true});window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(schedule,60)},{passive:true});
document.addEventListener('keydown',e=>{if(isOpen()){if(e.key==='Escape'){closeDialog();return}if(e.key==='Tab'&&dialog.classList.contains('fallback-dialog')){let els=$$('button:not([disabled]),a[href],textarea,select,input',dialog),a=els[0],b=els[els.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}return}if(mode==='3d'&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))stopWalking();});
window.addEventListener('hashchange',()=>{let id=location.hash.slice(1);if(id.startsWith('project-')&&projects.some(p=>p.id===id.slice(8)))openDialog('project',id.slice(8));else if(stations.some(a=>a.id===id))go(id)});
const initial=location.hash.slice(1);try{history.scrollRestoration='manual'}catch(_){}changeMode(mode,false);updateLabels();
if(stations.some(st=>st.id===initial)&&initial!=='gate')requestAnimationFrame(()=>{if(mode==='3d'){scrollToS(stations.find(st=>st.id===initial).s);schedule()}else go(initial)});
else if(initial.startsWith('project-')&&projects.some(p=>p.id===initial.slice(8)))requestAnimationFrame(()=>openDialog('project',initial.slice(8)));
