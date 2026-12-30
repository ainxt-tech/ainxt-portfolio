/* Photographic scroll film. All images are original generated photographic
   concepts; the camera path is an authored sequence of matched visual passages.
   A single canvas samples the film continuously from native scroll position.
   No WebGL, external libraries, streaming service, or image fetching is needed. */
(function(){
'use strict';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=x=>x*x*(3-2*x);const ease=x=>smooth(clamp(x));
const max=200;
const asset=(name)=>'assets/film/'+name+'.webp';
const frames=[
 // Seven destinations, joined by short views through the actual thresholds.
 // Each focus is in source-image coordinates; no independent random parallax.
 {name:'facade',s:0,e:14,z0:1,z1:3.75,x0:.50,y0:.50,x1:.505,y1:.70,cut:'match'},
 {name:'gate-closed',s:14,e:21,z0:1.05,z1:1.95,x0:.50,y0:.54,x1:.50,y1:.52,cut:'door'},
 {name:'gate-open',s:21,e:30,z0:1.28,z1:2.25,x0:.50,y0:.50,x1:.505,y1:.53,cut:'arch'},
 {name:'courtyard',s:30,e:43,z0:1.02,z1:1.36,x0:.52,y0:.50,x1:.29,y1:.60,cut:'left'},
 {name:'sikka',s:43,e:56,z0:1,z1:2.30,x0:.50,y0:.5,x1:.50,y1:.49,cut:'arch'},
 {name:'workshop',s:56,e:68,z0:1,z1:1.12,x0:.47,y0:.51,x1:.49,y1:.51,cut:'right'},
 {name:'sikka',s:68,e:77,z0:1.38,z1:1.02,x0:.50,y0:.50,x1:.51,y1:.52,cut:'arch'},
 {name:'courtyard',s:77,e:88,z0:1.12,z1:1.48,x0:.35,y0:.54,x1:.82,y1:.53,cut:'right'},
 {name:'knowledge',s:88,e:108,z0:1,z1:1.12,x0:.50,y0:.50,x1:.53,y1:.51,cut:'left'},
 {name:'courtyard',s:108,e:125,z0:1.17,z1:1.27,x0:.72,y0:.51,x1:.56,y1:.43,cut:'right'},
 {name:'sikka',s:125,e:138,z0:1.03,z1:2.0,x0:.50,y0:.51,x1:.50,y1:.48,cut:'arch'},
 {name:'majlis',s:138,e:152,z0:1,z1:1.09,x0:.52,y0:.51,x1:.54,y1:.50,cut:'left'},
 {name:'sikka',s:152,e:165,z0:1.55,z1:1,x0:.5,y0:.49,x1:.5,y1:.53,cut:'right'},
 {name:'stairs',s:165,e:184,z0:1,z1:2.25,x0:.50,y0:.52,x1:.50,y1:.31,cut:'arch'},
 {name:'roof-entry',s:184,e:194,z0:1,z1:1.88,x0:.50,y0:.50,x1:.50,y1:.43,cut:'open'},
 {name:'terrace',s:194,e:200,z0:1.12,z1:1,x0:.51,y0:.48,x1:.50,y1:.50,cut:'none'}
];
const mapRoute=[
 [0,0,-36],[14,0,-5],[25,0,3],[36,0,12],[50,-8,13],[62,-14,13],[77,0,13],[88,8,13],[101,14,13],[118,0,14],[138,0,23],[145,0,27],[165,7,21],[184,7,29],[200,11,33]
];
function camera(s){s=clamp(s,0,max);let j=mapRoute.findIndex(p=>p[0]>=s);if(j<=0)return{x:mapRoute[0][1],z:mapRoute[0][2]};let a=mapRoute[j-1],b=mapRoute[j],u=(s-a[0])/(b[0]-a[0]);return{x:mix(a[1],b[1],u),z:mix(a[2],b[2],u)}}
function create(canvas,opt={}){
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas unavailable');
 const maskCanvas=document.createElement('canvas'),mask=maskCanvas.getContext('2d');
 const images=new Map();let width=0,height=0,lastS=0,lastName='',lastQ=null,readyCount=0,lastLoaded=null,lastRendered=null;
 const all=[...new Set(frames.map(f=>f.name))];
 const poster=canvas.parentElement;
 const load=name=>{if(images.has(name))return images.get(name);let im=new Image();im.decoding='async';im.onload=()=>{readyCount++;lastLoaded=im;opt.onAsset?.()};im.onerror=()=>{im.failed=true;console.warn('Film shot could not load:',name);opt.onAsset?.()};im.src=asset(name);images.set(name,im);return im};
 const ready=im=>im&&im.complete&&im.naturalWidth>0;
 const directPhoto={entrance:'gate-open',courtyard:'courtyard',innovation:'workshop',knowledge:'knowledge',majlis:'majlis',tower:'terrace'}[location.hash.slice(1)];
 if(directPhoto)load(directPhoto);
 load('facade');if(innerWidth/innerHeight<.75)load('facade-mobile');load('gate-closed');load('gate-open');load('courtyard');load('wall');
 // Stagger preloading after the gateway; rapidly scrolling still initiates the current shot immediately.
 all.filter(n=>!images.has(n)).forEach((name,i)=>setTimeout(()=>load(name),300+i*145));
 function resize(){const dpr=Math.min(1.5,devicePixelRatio||1);let w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);if(w!==width||h!==height){width=canvas.width=Math.max(1,w);height=canvas.height=Math.max(1,h);maskCanvas.width=width;maskCanvas.height=height}}
 function crop(im,z,x,y){
  // On a tall phone retain the point of entry in the centre instead of
  // stretching the photograph; on wide screens preserve the whole composition.
  const base=Math.max(width/im.naturalWidth,height/im.naturalHeight);
  let dw=im.naturalWidth*base*z,dh=im.naturalHeight*base*z;
  let dx=clamp(width*.5-dw*x,width-dw,0),dy=clamp(height*.49-dh*y,height-dh,0);
  return{dx,dy,dw,dh}
 }
 function draw(im,z,x,y,a=1,offset=0,vertical=0,extra=0){
  if(!ready(im))return;
  const c=crop(im,z,x,y);ctx.globalAlpha=a;
  ctx.drawImage(im,c.dx+offset-extra,c.dy+vertical-extra,c.dw+extra*2,c.dh+extra*2);ctx.globalAlpha=1;
 }
 function shot(f,u,yaw,pitch){
  const t=clamp(u),k=ease(t);
  let z=mix(f.z0,f.z1,k),x=mix(f.x0,f.x1,k)+yaw*.028,y=mix(f.y0,f.y1,k)+pitch*.12,im=load(f.name);
  if(f.name==='facade'&&width/height<.75){
   const mobile=load('facade-mobile');if(ready(mobile)){im=mobile;y=mix(.47,.61,k);z=mix(1,3.1,k)}
  }
  if(width/height<.75&&f.name==='workshop')x=mix(.415,.43,k);
  return{im,z,x:clamp(x,.10,.90),y:clamp(y,.12,.88)}
 }
 function drawShot(q,alpha=1){draw(q.im,q.z,q.x,q.y,alpha)}
 function threshold(q,n,u,kind){
   // The old view occludes the new one. At the end, precisely the first
   // crop of the next shot is displayed, so a frame boundary cannot jump.
   const k=ease(u);
   if(u<=.001){drawShot(q);return}if(u>=.999){drawShot(n);return}
   if(kind==='door'){
     // A close-up of the real timber leaves recedes to its hinges.
     // Reveal the passage by moving the wood outwards, not fading scenes.
     drawShot(n);
     const remain=1-k,half=width*.5, c=crop(q.im,q.z,q.x,q.y);
     for(const side of [-1,1]){
       ctx.save();
       const edge=side===-1?0:width-half*remain;
       ctx.beginPath();ctx.rect(edge,0,half*remain+.5,height);ctx.clip();
       ctx.translate(side===-1?0:width,0);ctx.scale(remain,1);ctx.translate(side===-1?0:-width,0);
       ctx.drawImage(q.im,c.dx,c.dy,c.dw,c.dh);ctx.restore();
       const g=ctx.createLinearGradient(side===-1?half*remain-12:edge,0,side===-1?half*remain:edge+12,0);
       g.addColorStop(0,side===-1?'transparent':'#1e140ca0');g.addColorStop(1,side===-1?'#1e140ca0':'transparent');
       ctx.fillStyle=g;ctx.fillRect(side===-1?half*remain-12:edge,0,12,height);
     }
     return;
   }
   if(kind==='left'||kind==='right'){
     // A near sarooj pier travels completely across the lens as we turn.
     // Full occlusion at the midpoint makes the change of perspective invisible.
     const dir=kind==='left'?-1:1,first=u<.5;
     const phase=first?ease(u*2):ease((u-.5)*2);
     const size=width*(first?phase:1-phase);
     const x=first?(dir===1?width-size:0):(dir===1?0:width-size);
     drawShot(first?q:n);
     ctx.save();ctx.beginPath();ctx.rect(x,0,size+1,height);ctx.clip();
     const wall=load('wall');
     if(ready(wall)){
       // The wall always covers the viewport; no uncovered edge during a turn.
       const c=crop(wall,1.05,.5,.5);ctx.drawImage(wall,c.dx,c.dy,c.dw,c.dh);
     }else{ctx.fillStyle='#987253';ctx.fillRect(x,0,size+1,height)}
     const edge=first?(dir===1?x:x+size):(dir===1?x+size:x);
     const grad=ctx.createLinearGradient(edge-38,0,edge+38,0);
     grad.addColorStop(0,'#2f1e1260');grad.addColorStop(.5,'#2f1e1208');grad.addColorStop(1,'#2f1e1260');
     ctx.fillStyle=grad;ctx.fillRect(edge-38,0,76,height);
     ctx.restore();return;
   }
   if(kind==='match'){
     // Both shots share the same axis of the timber portal. The tightly
     // matched door grain is exposed inside the expanding doorway.
   }
   // Follow the arch as an actual opening: a rounded lintel, upright jambs,
   // and the floor extending below the frame. Only its interior reveals
   // the next perspective. A short soft edge imitates optical focus.
   drawShot(q);
   const c=crop(n.im,n.z,n.x,n.y);
   mask.clearRect(0,0,width,height);mask.globalCompositeOperation='source-over';
   mask.drawImage(n.im,c.dx,c.dy,c.dw,c.dh);
   mask.globalCompositeOperation='destination-in';
   const cx=width*.5, cy=height*(kind==='open'?.43:kind==='match'?.53:.48);
   const rw=mix(width*.035,width*1.2,k),rh=mix(height*.045,height*1.45,k);
   mask.save();mask.fillStyle='#fff';
   if('filter'in mask)mask.filter='blur('+Math.max(1,Math.min(14,width*.009))+'px)';
   mask.beginPath();mask.moveTo(cx-rw,cy+rh);
   mask.lineTo(cx-rw,cy-.17*rh);mask.quadraticCurveTo(cx-rw,cy-.72*rh,cx,cy-rh);
   mask.quadraticCurveTo(cx+rw,cy-.72*rh,cx+rw,cy-.17*rh);
   mask.lineTo(cx+rw,cy+rh);mask.closePath();mask.fill();mask.restore();
   mask.globalCompositeOperation='source-over';ctx.drawImage(maskCanvas,0,0);
 }
 function render(s,yaw=0,pitch=0,warm=.14){
  resize();lastS=s;s=clamp(s,0,max);
  let i=frames.findIndex(f=>s<=f.e);if(i<0)i=frames.length-1;const f=frames[i],next=frames[i+1],u=clamp((s-f.s)/(f.e-f.s));
  const q=shot(f,u,yaw,pitch),im=q.im;
  if(!ready(im)){
   // Never flash a blank canvas on a slower connection.
   if(lastRendered&&ready(lastRendered.im))drawShot(lastRendered);
   else{const front=images.get(width/height<.75?'facade-mobile':'facade');if(ready(front))draw(front,1,.5,.5);else{ctx.fillStyle='#38291d';ctx.fillRect(0,0,width,height)}}
   // Keep links accessible even if a photograph has genuinely failed,
   // but avoid presenting a room title over an unrelated loading image.
   return !!im.failed
  }
  const transition=next&&ready(load(next.name))?clamp((u-.70)/.30):0;
  ctx.fillStyle='#2b2018';ctx.fillRect(0,0,width,height);
  if(transition>0){
    const n=shot(next,0,yaw,pitch);threshold(q,n,transition,f.cut);
  }else drawShot(q);
  lastName=transition>.05?'':f.name;lastQ=q;lastRendered=q;
  if(poster)poster.dataset.shot=f.name;
  if(warm>.4){ctx.fillStyle='rgba(223,153,72,.075)';ctx.fillRect(0,0,width,height)}
  return true;
 }
 function projectPhoto(name,x,y){
  if(lastName!==name||!lastQ||!ready(lastQ.im))return null;
  const c=crop(lastQ.im,lastQ.z,lastQ.x,lastQ.y);
  return{x:(c.dx+x*c.dw)/width*100,y:(c.dy+y*c.dh)/height*100}
 }
 return{render,camera,projectPhoto,max,get ready(){return readyCount},photographic:true}
}
window.FortWorld={create,camera,max,frames};
})();
