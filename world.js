/* Continuous camera over one photograph. Screen overlays have their own high-resolution
   tiles, and activate in sequence; no wipe, replacement shot or hidden camera cut. */
'use strict';
const LabWorld=(()=>{
 const SW=1672,SH=941,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const mix=(a,b,t)=>a+(b-a)*t;
 const ease=(a,b,p)=>{let t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
 const imgs={};
 for(const [id,file] of Object.entries({room:'room-ainxt.webp',lock:'lock.jpg',safe:'motion/closed.webp',madar:'madar.webp',afaaq:'afaaq.webp'})){const im=new Image();im.src='assets/'+file;imgs[id]=im}
 const tiles={};let built=false,lockPlate,lockLanguage;
 const quads={
  lock:[[96,479],[434,476],[449,688],[95,704]],
  madar:[[762,35],[1341,33],[1341,311],[762,311]],
  afaaq:[[667,483],[884,488],[860,650],[646,637]],
  social:[[615,605],[674,607],[654,739],[595,732]]
 };
 function plate(im,w,h,mode){
  const p=document.createElement('canvas');p.width=w;p.height=h;const g=p.getContext('2d');
  g.fillStyle='#f0f0eb';g.fillRect(0,0,w,h);
  const s=mode==='contain'?Math.min(w/im.naturalWidth,h/im.naturalHeight):Math.max(w/im.naturalWidth,h/im.naturalHeight);
  const iw=im.naturalWidth*s,ih=im.naturalHeight*s;
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih);
  return p;
 }
 function rounded(g,x,y,w,h,r){g.beginPath();if(g.roundRect){g.roundRect(x,y,w,h,r)}else{g.rect(x,y,w,h)}}
 function phone(){
  const p=document.createElement('canvas');p.width=420;p.height=940;const g=p.getContext('2d');
  g.fillStyle='#f5f1e8';g.fillRect(0,0,p.width,p.height);
  g.fillStyle='#075955';g.fillRect(0,0,420,300);
  g.strokeStyle='#fff';g.lineWidth=7;rounded(g,178,35,64,64,15);g.stroke();g.beginPath();g.arc(210,67,15,0,Math.PI*2);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(228,48,4,0,Math.PI*2);g.fill();
  g.textAlign='center';g.font='900 68px Arial';g.fillText('ai.nxt',210,178);
  g.font='700 33px Arabic, Arial';g.direction='rtl';g.fillText('معرفة للجميع',210,237);
  g.fillStyle='#075955';g.font='700 27px Arabic, Arial';g.fillText('محتوى تعليمي',210,356);
  const groups=[['ذكاء اصطناعي','#deebe3'],['علوم وتجارب','#eadfc9'],['ثقافة وتقنية','#d8e8e5']];
  groups.forEach(([name,col],i)=>{
   const y=390+i*145;g.fillStyle=col;rounded(g,36,y,348,116,10);g.fill();
   g.fillStyle='#075955';g.font='700 32px Arabic, Arial';g.fillText(name,210,y+72);
  });
  g.fillStyle='#075955';g.font='700 25px Arial';g.direction='ltr';g.fillText('@ai.nxt',210,873);
  return p;
 }
 const qpoint=(q,u,v)=>[mix(mix(q[0][0],q[1][0],u),mix(q[3][0],q[2][0],u),v),mix(mix(q[0][1],q[1][1],u),mix(q[3][1],q[2][1],u),v)];
 function triangle(g,img,src,dst){
  const [a,b,c]=src,[A,B,C]=dst;
  const ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],det=ux*vy-uy*vx;if(Math.abs(det)<1e-6)return;
  const Ux=B[0]-A[0],Uy=B[1]-A[1],Vx=C[0]-A[0],Vy=C[1]-A[1];
  const m00=(Ux*vy-Vx*uy)/det,m01=(Vx*ux-Ux*vx)/det,m10=(Uy*vy-Vy*uy)/det,m11=(Vy*ux-Uy*vx)/det;
  const tx=A[0]-m00*a[0]-m01*a[1],ty=A[1]-m10*a[0]-m11*a[1];
  const mid=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  g.save();g.beginPath();dst.forEach((v,i)=>{const x=v[0]+(v[0]-mid[0])*.018,y=v[1]+(v[1]-mid[1])*.018;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.clip();
  g.transform(m00,m10,m01,m11,tx,ty);g.drawImage(img,0,0);g.restore()
 }
 function polygon(g,q){g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()}
 function tile(img,q,occlusion=[]){
  const x=Math.floor(Math.min(...q.map(v=>v[0])))-1,y=Math.floor(Math.min(...q.map(v=>v[1])))-1;
  const w=Math.ceil(Math.max(...q.map(v=>v[0])))-x+2,h=Math.ceil(Math.max(...q.map(v=>v[1])))-y+2;
  const ratio=3,b=document.createElement('canvas');b.width=w*ratio;b.height=h*ratio;const g=b.getContext('2d');
  g.setTransform(ratio,0,0,ratio,-x*ratio,-y*ratio);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.save();polygon(g,q);g.clip();
  const n=8;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const u=i/n,v=j/n,u2=(i+1)/n,v2=(j+1)/n;
   const s1=[u*img.width,v*img.height],s2=[u2*img.width,v*img.height],s3=[u2*img.width,v2*img.height],s4=[u*img.width,v2*img.height];
   const d1=qpoint(q,u,v),d2=qpoint(q,u2,v),d3=qpoint(q,u2,v2),d4=qpoint(q,u,v2);
   triangle(g,img,[s1,s2,s3],[d1,d2,d3]);triangle(g,img,[s1,s3,s4],[d1,d3,d4]);
  }
  if(occlusion.length){g.save();g.globalCompositeOperation='destination-out';polygon(g,occlusion);g.fill();g.restore()}
  g.restore();return {b,x,y,w,h}
 }
 // Put the name on the photographed door BEFORE the laptop perspective mapping.
 // The very same labelled plate is used for the approach and the straightening shot.
 function updateLockPlate(language){
  const lang=language==='en'?'en':'ar';
  if(lockLanguage===lang&&lockPlate)return;
  const ar=lang==='ar',p=plate(imgs.safe,1050,660,'contain'),g=p.getContext('2d');
  const side=660,x=(1050-side)/2+.495*side,top=.26*side,max=.41*side;
  const titleSize=side*(ar?.0645:.051),tagSize=side*(ar?.037:.030);
  g.direction=ar?'rtl':'ltr';g.textAlign='center';g.textBaseline='middle';
  g.shadowColor='#071e1d9e';g.shadowOffsetY=.0015*side;g.shadowBlur=.003*side;
  g.fillStyle='#f9edd2';g.font='900 '+titleSize+'px Arabic, Arial, sans-serif';
  g.fillText(ar?'بيت القفل':'Lock House',x,top+titleSize*1.18/2,max);
  g.fillStyle='#f0e2c3';g.font='700 '+tagSize+'px Arabic, Arial, sans-serif';
  const words=(ar?'برنامج يصنع خزنة لحماية ملفاتك':'A program that creates vaults to protect your files').split(' ');
  const lines=[];let line='';
  for(const word of words){
   const combined=line?line+' '+word:word;
   if(line&&g.measureText(combined).width>max){lines.push(line);line=word}else line=combined;
  }
  if(line)lines.push(line);
  const y=top+titleSize*1.18+.015*side;
  lines.forEach((text,i)=>g.fillText(text,x,y+(i+.5)*tagSize*1.30,max));
  lockPlate=p;tiles.lock=tile(lockPlate,quads.lock);lockLanguage=lang;
 }
 function build(){
  if(![imgs.room,imgs.safe].every(im=>im.complete&&im.naturalWidth))return false;
  updateLockPlate(document.documentElement.lang);
  built=true;return true
 }
 function buildLegacyTiles(){
  if(tiles.madar||![imgs.madar,imgs.afaaq].every(im=>im.complete&&im.naturalWidth))return;
  // The boy's real silhouette is physically in front of the large display.
  const boy=[[1173,238],[1177,211],[1194,189],[1226,171],[1261,158],[1301,152],[1341,155],[1370,169],[1391,199],[1402,268],[1422,294],[1426,327],[1222,352],[1197,321],[1184,290]];
  tiles.madar=tile(plate(imgs.madar,1440,720,'contain'),quads.madar,boy);
  // Preserve the foreground phone where it overlaps the tablet.
  const ph=[[615,588],[668,590],[682,598],[684,615],[667,695],[654,749],[587,749],[590,718],[596,677],[605,620]];
  tiles.afaaq=tile(plate(imgs.afaaq,900,680,'contain'),quads.afaaq,ph);
  tiles.social=tile(phone(),quads.social);
  built=true;return true
 }
 const ready=Promise.all([...[imgs.room,imgs.safe].map(im=>typeof im.decode==='function'?im.decode().catch(()=>{}):new Promise(resolve=>{if(im.complete)resolve();else{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true})}})),document.fonts?.load('900 42px Arabic','بيت القفل برنامج يصنع خزنة لحماية ملفاتك').catch(()=>{})]).then(build);
 // Source-coordinate camera path: boy -> near laptop -> monitor -> tablet/robot -> phone.
 // Each hold is generous and smooth, with a wide establishing view between devices.
 const keyframes=[
  {p:.25,start:true},
  {p:.284,x:690,y:555,cw:1320,ch:900},
  {p:.345,x:275,y:635,cw:625,ch:740},
  {p:.438,x:275,y:635,cw:625,ch:740},
  {p:.472,x:585,y:467,cw:1110,ch:860},
  {p:.536,x:974,y:230,cw:695,ch:630},
  {p:.615,x:974,y:230,cw:695,ch:630},
  {p:.649,x:904,y:409,cw:870,ch:765},
  {p:.701,x:725,y:570,cw:475,ch:530},
  {p:.791,x:725,y:570,cw:475,ch:530},
  {p:.826,x:680,y:648,cw:395,ch:440},
  {p:.887,x:635,y:666,cw:240,ch:300},
  {p:1,x:635,y:666,cw:240,ch:300}
 ];
 function pose(k,w,h,base){
  if(k.start)return {x:(base.vw/2-base.x)/base.s,y:(base.vh/2-base.y)/base.s,s:base.s};
  return {x:k.x,y:k.y,s:Math.max(w/SW,h/SH,Math.min(w/k.cw,h/k.ch))};
 }
 function cam(p,w,h,base){
  if(p<=keyframes[0].p)return pose(keyframes[0],w,h,base);
  for(let i=1;i<keyframes.length;i++){const a=keyframes[i-1],b=keyframes[i];if(p<=b.p){const u=pose(a,w,h,base),v=pose(b,w,h,base),f=ease(a.p,b.p,p);return{x:mix(u.x,v.x,f),y:mix(u.y,v.y,f),s:Math.exp(mix(Math.log(u.s),Math.log(v.s),f))}}}
  return pose(keyframes[keyframes.length-1],w,h,base)
 }
 function render(c,p,w,h,base,language=document.documentElement.lang){
  if(!built)return;
  updateLockPlate(language);buildLegacyTiles();
  const o=cam(p,w,h,base),s=Math.max(o.s,w/SW,h/SH);
  const ox=clamp(w*.5-o.x*s,w-SW*s,0),oy=clamp(h*.5-o.y*s,h-SH*s,0);
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(imgs.room,ox,oy,SW*s,SH*s);
  for(const [id,a] of Object.entries({lock:ease(.28,.33,p),madar:ease(.47,.53,p),afaaq:ease(.65,.70,p),social:ease(.81,.875,p)})){
   if(a<.002)continue;const t=tiles[id];if(!t)continue;const dx=ox+t.x*s,dy=oy+t.y*s,dw=t.w*s,dh=t.h*s;
   if(dx+dw<0||dy+dh<0||dx>w||dy>h)continue;
   c.globalAlpha=a;c.drawImage(t.b,dx,dy,dw,dh);
  }
  c.restore()
 }
 function enter(c,p,w,h,base,rect,language=document.documentElement.lang){
  if(!built)return;
  updateLockPlate(language);
  // Start with exactly the final pullback pose, then pan across the SAME desk.
  const x0=(w*.5-base.x)/base.s,y0=(h*.5-base.y)/base.s;
  const pan=ease(.163,.206,p),approach=ease(.193,.238,p);
  const destScale=Math.max(w/352,h/224)*1.18;
  const s=Math.exp(mix(Math.log(base.s),Math.log(destScale),approach));
  const x=mix(x0,270,pan),y=mix(y0,590,pan);
  const ox=clamp(w/2-x*s,w-SW*s,0),oy=clamp(h/2-y*s,h-SH*s,0);
  const alpha=1-ease(.238,.263,p);
  c.save();c.globalAlpha=alpha;c.drawImage(imgs.room,ox,oy,SW*s,SH*s);
  let t=tiles.lock;c.globalAlpha=alpha*ease(.143,.175,p);c.drawImage(t.b,ox+t.x*s,oy+t.y*s,t.w*s,t.h*s);c.restore();
  if(p<.222||!rect)return;
  // The source quadrilateral is the actual laptop LCD. We straighten its perspective
  // only after the edges approach the viewport, keeping the UI at the same coordinates.
  const f=ease(.238,.266,p),q0=quads.lock.map(([a,b])=>[ox+a*s,oy+b*s]);
  const scale=rect.h/660,rw=1050*scale,rx=rect.x+(rect.w-rw)/2,ry=rect.y;
  const q1=[[rx,ry],[rx+rw,ry],[rx+rw,ry+rect.h],[rx,ry+rect.h]];
  const q=q0.map((pt,i)=>[mix(pt[0],q1[i][0],f),mix(pt[1],q1[i][1],f)]);
  c.save();c.globalAlpha=ease(.222,.232,p);polygon(c,q);c.clip();
  // On the final frame retain the original full resolution screenshot inside the LCD.
  const n=4;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const u=i/n,v=j/n,U=(i+1)/n,V=(j+1)/n;
   const a=[u*1050,v*660],b=[U*1050,v*660],d=[U*1050,V*660],e=[u*1050,V*660];
   const A=qpoint(q,u,v),B=qpoint(q,U,v),D=qpoint(q,U,V),E=qpoint(q,u,V);
   triangle(c,lockPlate,[a,b,d],[A,B,D]);triangle(c,lockPlate,[a,d,e],[A,D,E]);
  }
  c.restore();
 }
 return {ready,render,enter,isReady:()=>built};
})();
