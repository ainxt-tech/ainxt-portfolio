'use strict';
const StoryTour=(()=>{
 const el=id=>document.getElementById(id),root=el('tour'),visual=el('tour-visual'),layerBox=el('tour-layers'),example=el('tour-example'),bridge=el('tour-bridge'),copy=el('tour-copy');
 const title=el('tour-title'),description=el('tour-description'),chapterLabel=el('tour-chapter'),step=el('tour-step'),actions=el('tour-actions'),next=el('tour-next'),previous=el('tour-prev');
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=(a,b,v)=>{const f=clamp((v-a)/(b-a));return f*f*(3-2*f)};
 const captures={lock:['lock.jpg',722,791],madar:['madar.webp?v=20261230-r2',1332,926],teacher:['madar-teacher.jpg',1348,926],opportunity:['madar-opportunity.jpg',1348,926],afaaq:['afaaq.webp?v=20261230-r2',1332,926],news:['afaaq-news.jpg',1348,926],tools:['afaaq-tools.jpg',1348,926]};
 const layers={};
 for(const [id,[src,w,h]] of Object.entries(captures)){
   const div=document.createElement('div');div.className='tour-capture';div.style.display='none';
   const im=new Image();im.src='assets/'+src;im.alt='';im.decoding='async';div.append(im);
   const mark=document.createElement('i');mark.className='tour-highlight';div.append(mark);layerBox.append(div);layers[id]={div,im,mark,w,h};
 }
 const ready=Promise.all(Object.values(layers).map(x=>x.im.decode().catch(()=>{})));
 const tr=(a,b)=>[a,b];
 const labels={lock:tr('بيت القفل','Lock House'),madar:tr('مدار المعرفة','Madar Knowledge'),afaaq:tr('آفاق التقنية','Afaaq Tech'),social:tr('@ai.nxt','@ai.nxt')};
 const scenes=[
  {a:.266,b:.303,id:'lock',img:'lock',title:tr('ملفاتك في مكانها الصحيح','A place for your files'),desc:tr('بيت القفل برنامج مكتبي ينظّم ملفات المؤسسة داخل خزائن رقمية مستقلة، بدل تشتّتها في مجلدات عديدة.','Lock House organizes institutional files into separate digital vaults instead of scattered folders.'),focus:[.5,.48,1],mark:null},
  {a:.303,b:.344,id:'lock',img:'lock',title:tr('أنشئ خزنة مستقلة','Create a separate vault'),desc:tr('ينشئ المدير خزنة خاصة لكل موظف أو قسم. لكل خزنة كلمة مرور مستقلة، ويمكن إدارة الإنشاء والحذف من البرنامج.','An administrator creates a vault for each employee or department. Each has its own password; creation and deletion are managed through the app.'),focus:[.5,.445,1.18],mark:[.087,.402,.817,.09]},
  {a:.344,b:.385,id:'lock',img:'lock',title:tr('صلاحيات واضحة','Clear access roles'),desc:tr('يفتح الموظف خزنته بكلمة مرورها، بينما يختص المدير بإدارة الخزائن. كلمة مرور المدير لا تفتح محتويات الخزائن الأخرى وحدها.','An employee opens their vault with its password. The administrator manages vaults; the administrator password alone does not unlock other vault contents.'),focus:[.5,.57,1.23],mark:[.087,.513,.817,.174]},
  {a:.385,b:.431,id:'lock',img:'vault',title:tr('خزنة المعلم','The teacher’s vault'),desc:tr('يمكن للمعلم تخصيص خزنة لخطط الدروس وأوراق العمل وملفات التقويم. بعد تنظيمها، يبقى السؤال: أين يكتشف موارد تعليمية جديدة؟','A teacher can dedicate a vault to lesson plans, worksheets and assessment files. Once organized, where can they discover new teaching resources?'),focus:[.5,.5,1]},
  {a:.475,b:.515,id:'madar',img:'madar',title:tr('معرفةٌ أقرب للمعلم والطالب','Knowledge for teachers and students'),desc:tr('مدار المعرفة مرصد مفتوح للعلوم والتعليم والأبحاث والابتكار. اختر المسار المناسب لك لتكتشف الموارد والفرص.','Madar Knowledge is an open observatory for science, education, research and innovation. Choose a path to discover resources and opportunities.'),focus:[.78,.515,1.13],mark:[.667,.477,.205,.084]},
  {a:.515,b:.568,id:'madar',img:'teacher',title:tr('عالم المعلم','The teacher’s world'),desc:tr('تصفّح الأدلة وأدوات التدريس والمختبرات الافتراضية، مثل PhET وCircuitJS. تساعدك الأفكار التطبيقية على توظيف التجارب في الدرس.','Browse teaching guides, tools and virtual labs such as PhET and CircuitJS. Practical ideas help you use experiments in your lessons.'),focus:[.82,.68,1.42],mark:[.66,.45,.307,.51]},
  {a:.568,b:.611,id:'madar',img:'opportunity',title:tr('فرص تستحق الاكتشاف','Find learning opportunities'),desc:tr('تصفّح المسابقات والأولمبيادات والفعاليات والمؤتمرات. استخدم التصنيفات للبحث عن فرصة تناسب اهتمامات طلابك.','Explore competitions, olympiads, events and conferences. Use categories to find opportunities suited to your students.'),focus:[.75,.40,1.23],mark:[.037,.359,.917,.095]},
  {a:.611,b:.652,id:'madar',img:'teacher',title:tr('من التعليم إلى التقنية','From education to technology'),desc:tr('المختبرات الرقمية وأدوات المحاكاة مثال على توظيف التقنية في التعليم. فكيف نتابع جديد التقنية نفسها؟','Digital labs and simulation tools illustrate how technology supports education. How can we stay up to date with technology itself?'),focus:[.176,.69,1.45],mark:[.022,.445,.309,.49]},
  {a:.700,b:.740,id:'afaaq',img:'afaaq',title:tr('عالم التقنية يتجدّد','Technology keeps evolving'),desc:tr('آفاق التقنية مرصد يجمع أخبار التقنية والذكاء الاصطناعي والروبوتات والابتكار من مصادر عالمية في مكان واحد.','Afaaq Tech brings technology, AI, robotics and innovation news from global sources into one place.'),focus:[.5,.5,1],mark:[.298,.137,.418,.056]},
  {a:.740,b:.786,id:'afaaq',img:'news',title:tr('اختر المجال الذي يهمك','Choose your technology field'),desc:tr('ابحث عن خبر أو رشّحه حسب المجال والمصدر، ثم افتح تفاصيله أو احفظه في قائمة القراءة.','Search or filter by field and source, then open details or save to your reading list.'),focus:[.83,.44,1.36],mark:[.769,.394,.182,.054]},
  {a:.786,b:.832,id:'afaaq',img:'tools',title:tr('اكتشف أدوات وتطبيقات','Discover tools and apps'),desc:tr('تعرّف إلى أدوات رقمية ومشروعات مفتوحة المصدر، واحفظ ما يفيدك أو افتح المصدر للاطلاع على التفاصيل.','Discover digital tools and open-source projects, save useful items or open the source to learn more.'),focus:[.81,.57,1.35],mark:[.651,.424,.302,.28]},
  {a:.832,b:.866,id:'afaaq',img:'news',title:tr('المعرفة التي نشاركها','Knowledge worth sharing'),desc:tr('يمكن مشاركة الأخبار مع الآخرين، ويقودك رابط ai.nxt في أعلى المرصد إلى المحتوى التعليمي عبر التواصل الاجتماعي.','You can share news with others; the ai.nxt link at the top leads to educational content on social media.'),focus:[.79,.09,1.48],mark:[.707,.047,.242,.06]},
  {a:.914,b:.957,id:'social',img:'social',title:tr('المعرفة للجميع','Knowledge for everyone'),desc:tr('ai.nxt حساب تعليمي وثقافي؛ أشارك فيه تبسيط مفاهيم الذكاء الاصطناعي والتقنية والعلوم وأفكارًا قابلة للتطبيق.','ai.nxt is an educational and cultural account sharing accessible explanations of AI, technology and science, plus practical ideas.'),focus:[.5,.5,1]},
  {a:.957,b:1.01,id:'social',img:'social',title:tr('تعلّم، شارك، وابتكر','Learn, share and create'),desc:tr('تابع ai.nxt لتكتشف أفكارًا وتجارب ومعارف جديدة، أو تواصل معي للتعاون وتبادل الأفكار.','Follow ai.nxt to discover ideas, experiments and knowledge, or contact me to collaborate and exchange ideas.'),focus:[.5,.5,1]}
 ];
 const bridges=[
  {a:.431,b:.475,from:3,to:4,pre:tr('ملفات منظمة تساعد','Organized files support'),word:tr('المعلّم','the teacher'),post:tr('إلى عالم المعلم في مدار المعرفة','To the teacher’s world in Madar Knowledge')},
  {a:.652,b:.700,from:7,to:8,pre:tr('أدوات التعليم تفتح لنا عالم','Learning tools open a world of'),word:tr('التقنية','technology'),post:tr('من مدار المعرفة إلى آفاق التقنية','From Madar Knowledge to Afaaq Tech')},
  {a:.866,b:.914,from:11,to:12,pre:tr('نشارك المعرفة عبر','We share knowledge on'),word:tr('التواصل الاجتماعي','social media'),post:tr('من آفاق التقنية إلى ai.nxt','From Afaaq Tech to ai.nxt')}
 ];
 let last=-1,lastLang='',lastEx='',lang='ar';
 const T=v=>v[lang==='ar'?0:1];
 const link=(h,t)=>'<a class="solid-button" href="'+h+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
 const secondary=(h,t)=>'<a class="outline-button" href="'+h+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
 function entryRect(){
  const r=visual.getBoundingClientRect(),b=root.closest('.stage').getBoundingClientRect();
  const scale=Math.min(visual.clientWidth/722,visual.clientHeight/791);
  const w=722*scale,h=791*scale;return {x:r.left-b.left+(r.width-w)/2,y:r.top-b.top+(r.height-h)/2,w,h};
 }
 function chapter(p){
  if(p<.266)return '';
  let s=scenes.find(v=>p>=v.a&&p<v.b);
  if(s)return s.id;
  const b=bridges.find(v=>p>=v.a&&p<v.b);return b?scenes[p<(b.a+b.b)/2?b.from:b.to].id:'social';
 }
 function setupCopy(i){
   const s=scenes[i];chapterLabel.textContent=T(labels[s.id]);root.classList.toggle('tour-social',s.id==='social');
   const group=scenes.filter(v=>v.id===s.id);step.textContent=(group.indexOf(s)+1)+' / '+group.length;
   title.textContent=T(s.title);description.textContent=T(s.desc);
   if(s.id==='lock')actions.innerHTML='<button class="outline-button" data-project="lock">'+T(tr('عن البرنامج','About the application'))+'</button>';
   if(s.id==='madar')actions.innerHTML=link('https://ainxt-tech.github.io/madar-knowledge/'+(s.img==='teacher'?'#teacher':s.img==='opportunity'?'#opportunity':''),T(tr('افتح مدار المعرفة','Open Madar Knowledge')));
   if(s.id==='afaaq')actions.innerHTML=link('https://ainxt-tech.github.io/radar/'+(s.img==='tools'?'#/tools':s.img==='news'?'#/news':''),T(tr('افتح آفاق التقنية','Open Afaaq Tech')));
   if(s.id==='social')actions.innerHTML=secondary('https://wa.me/96894050877',T(tr('تواصل عبر واتساب','Contact on WhatsApp')));
   const b=bridges.find(v=>v.from===i);next.hidden=i===scenes.length-1;
   const prior=i>0?scenes[i-1]:null;
   previous.dataset.tourgo=String(prior?prior.a+(prior.b-prior.a)*.50:.143);
   previous.dataset.tourbridge='no';
   previous.textContent=T(tr('السابق','Previous'));
   previous.setAttribute('aria-label',prior?T(tr('السابق: ','Previous: '))+T(prior.title):T(tr('العودة إلى المختبر','Back to the laboratory')));
   if(!next.hidden){next.dataset.tourgo=String(b?b.b+.017:scenes[i+1].a+(scenes[i+1].b-scenes[i+1].a)*.50);next.dataset.tourbridge=b?'yes':'no';next.textContent=b?T(labels[scenes[b.to].id]):T(tr('التالي','Next'));next.setAttribute('aria-label',b?T(b.word)+' — '+T(labels[scenes[b.to].id]):T(tr('التالي: ','Next: '))+T(scenes[i+1].title))}
 }
 function drawImage(s,progress,opacity=1,oldFocus=null,transition=1){
   const l=layers[s.img];if(!l)return;
   l.div.style.display='block';l.div.style.opacity=String(opacity);l.div.style.zIndex=transition<1?'2':'1';
   const W=visual.clientWidth,H=visual.clientHeight;
   const base=Math.min(W/l.w,H/l.h),portrait=W<H;
   // On mobile a close crop keeps the selected original control readable.
   const [cx,cy,z]=s.focus;
   let zoom=z;if(portrait&&s.img!=='lock'&&s.mark)zoom=Math.max(z,1.7);
   const old=oldFocus||[.5,.5,1],f=ease(0,.68,progress);
   const zz=mix(old[2],zoom,f),x=mix(old[0],cx,f),y=mix(old[1],cy,f);
   const w=l.w*base,h=l.h*base,scale=zz;
   let dx=W/2-x*w*scale,dy=H/2-y*h*scale;
   if(w*scale>=W)dx=clamp(dx,W-w*scale,0);else dx=(W-w*scale)/2;
   if(h*scale>=H)dy=clamp(dy,H-h*scale,0);else dy=(H-h*scale)/2;
   l.div.style.width=w+'px';l.div.style.height=h+'px';l.div.style.transform='translate('+dx+'px,'+dy+'px) scale('+scale+')';
   l.div.style.clipPath=transition<1?'inset('+((1-transition)*100)+'% 0 0 0)':'none';
   if(s.mark){const [mx,my,mw,mh]=s.mark;l.mark.style.cssText='left:'+(mx*100)+'%;top:'+(my*100)+'%;width:'+(mw*100)+'%;height:'+(mh*100)+'%;opacity:'+ease(.12,.38,progress)}
   else l.mark.style.opacity='0';
 }
 function icon(i){
  const paths=['<path d="M7 9h10v10H7zM9 5v4m6-4v4M5 12h2m-2 4h2m10-4h2m-2 4h2m-10 3v3m6-3v3"/><path d="M10 12h4v4h-4z"/>','<path d="M9 3h6M10 3v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 16h10"/><circle cx="12" cy="18" r=".6"/>','<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14"/>'];
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[i]+'</svg>';
 }
 function drawExample(s,q,i){
   example.style.display='block';
   const key=s.img+'-'+lang;
   if(key!==lastEx){lastEx=key;
      if(s.img==='vault'){
       const labels=[tr('خطط الدروس','Lesson plans'),tr('أوراق العمل','Worksheets'),tr('ملفات التقويم','Assessment files'),tr('مصادر التدريس','Teaching resources')];
       example.innerHTML='<div class="example-vault"><div class="example-label">'+T(tr('مثال توضيحي لطريقة الاستخدام · ليس شاشة فعلية','Illustrative use case · not an actual screen'))+'</div><h3>'+T(tr('خزنة المعلّم','Teacher’s vault'))+'</h3><p>'+T(tr('مجلدات شخصية مرتبة حسب الحاجة','Personal folders organized by purpose'))+'</p><div class="example-folders">'+labels.map(l=>'<div class="example-folder"><i class="folder-icon"></i>'+T(l)+'</div>').join('')+'</div><p class="example-rule">'+T(tr('لكل خزنة كلمة مرور مستقلة','A separate password for each vault'))+'</p></div>';
      }else{
       const topics=[[tr('الذكاء الاصطناعي','Artificial intelligence'),tr('مفاهيم وأدوات عملية','Concepts and practical tools')],[tr('العلوم والتجارب','Science & experiments'),tr('أفكار تساعد على التعلّم','Ideas that support learning')],[tr('الثقافة والتقنية','Culture & technology'),tr('معرفة قريبة من حياتنا','Knowledge for everyday life')]];
       example.innerHTML='<div class="social-board"><div class="social-head"><b dir="ltr">ai.nxt<span style="color:#168078">.</span></b><small>'+T(tr('حساب تعليمي وثقافي','Educational & cultural account'))+'</small></div><div class="social-topics">'+topics.map((x,j)=>'<div class="social-topic">'+icon(j)+'<b>'+T(x[0])+'</b><span>'+T(x[1])+'</span></div>').join('')+'</div><p>'+T(tr('مجالات محتوى الحساب · وليست معاينة لمنشورات فعلية','Account content themes · not previews of actual posts'))+'</p></div>';
      }
   }
   example.style.opacity=String(.65+.35*ease(0,.26,q));example.style.transform='scale('+mix(.98,1,ease(0,.4,q))+')';
   if(s.img==='social')example.querySelectorAll('.social-topic').forEach((v,j)=>v.classList.toggle('focus',i===13||j===Math.min(2,Math.floor(q*3))));
 }
 function render(p,l){
  lang=l;
  const active=p>=.266;root.classList.toggle('active',active);root.closest('.stage').classList.toggle('tour-active',active);root.inert=!active;
  if(!active){LiveWorks.hide();return;}
  for(const x of Object.values(layers))x.div.style.display='none';example.style.display='none';
  const b=bridges.find(v=>p>=v.a&&p<v.b);
  let i=scenes.findIndex(v=>p>=v.a&&p<v.b),q;
  if(b){const f=clamp((p-b.a)/(b.b-b.a));i=f<.5?b.from:b.to;q=f<.5?1:0;
    const a=ease(0,.30,f)*(1-ease(.69,1,f));
    bridge.style.opacity=String(a);
    bridge.style.clipPath='circle('+mix(5,145,ease(0,.45,f))+'% at 50% 50%)';
    el('bridge-word').textContent=T(b.word);el('bridge-pre').textContent=T(b.pre);el('bridge-post').textContent=T(b.post);
    el('bridge-word').style.transform='scale('+mix(.56,1,ease(0,.45,f))+')';
    copy.style.opacity=String(1-a*.92);
  }else{bridge.style.opacity='0';copy.style.opacity='1';if(i<0)i=scenes.length-1;q=clamp((p-scenes[i].a)/(scenes[i].b-scenes[i].a));}
  if(i!==last||l!==lastLang){setupCopy(i);last=i;lastLang=l}
  const s=scenes[i],prev=scenes[i-1],same=prev&&prev.img===s.img;
  if(s.id!=='social'){
    // Only the first few entry frames match the photographed LCD; the workspace is interactive DOM.
    const intro=i===0&&!b?ease(0,.055,q):1;
    if(intro<1)drawImage(s,0,1,null,1);
    LiveWorks.render(s.id,i,lang,intro);return;
  }
  LiveWorks.render('social',i,lang,1);return;
  if(layers[s.img]){
    if(!b&&prev&&!same&&layers[prev.img]&&prev.id===s.id&&q<.23){
       drawImage(prev,1,1-ease(0,.23,q));drawImage(s,q,1,null,ease(0,.23,q));
    }else drawImage(s,q,1,same?prev.focus:null);
  }else drawExample(s,q,i);
 }
 return{render,chapter,entryRect,ready,detail:()=>({title:title.textContent,description:description.textContent,actions:actions.innerHTML})};
})();
