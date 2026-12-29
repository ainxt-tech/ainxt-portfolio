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
 // name, start, finish, starting scale, ending scale, start focus, end focus, splice.
 {name:'facade',s:0,e:14,z0:1,z1:2.8,x0:.50,y0:.50,x1:.505,y1:.61,cut:'push'},
 {name:'gate-closed',s:14,e:21,z0:1.06,z1:1.48,x0:.50,y0:.52,x1:.50,y1:.52,cut:'door'},
 {name:'gate-open',s:21,e:30,z0:1.00,z1:2.0,x0:.50,y0:.50,x1:.50,y1:.49,cut:'arch'},
 {name:'courtyard',s:30,e:43,z0:1.03,z1:1.37,x0:.50,y0:.50,x1:.77,y1:.58,cut:'right'},
 {name:'sikka',s:43,e:56,z0:1.0,z1:2.45,x0:.50,y0:.51,x1:.50,y1:.47,cut:'arch'},
 {name:'knowledge',s:56,e:68,z0:1.00,z1:1.10,x0:.54,y0:.50,x1:.57,y1:.51,cut:'turn'},
 {name:'sikka',s:68,e:77,z0:1.45,z1:1.03,x0:.50,y0:.49,x1:.51,y1:.52,cut:'arch'},
 {name:'courtyard',s:77,e:88,z0:1.15,z1:1.26,x0:.69,y0:.52,x1:.33,y1:.51,cut:'left'},
 {name:'workshop',s:88,e:108,z0:1.00,z1:1.16,x0:.50,y0:.51,x1:.53,y1:.53,cut:'turn'},
 {name:'courtyard',s:108,e:125,z0:1.17,z1:1.25,x0:.34,y0:.51,x1:.56,y1:.43,cut:'right'},
 {name:'sikka',s:125,e:138,z0:1.03,z1:1.74,x0:.50,y0:.51,x1:.50,y1:.48,cut:'arch'},
 {name:'majlis',s:138,e:152,z0:1.0,z1:1.09,x0:.50,y0:.51,x1:.56,y1:.50,cut:'turn'},
 {name:'sikka',s:152,e:165,z0:1.55,z1:1.0,x0:.5,y0:.49,x1:.5,y1:.53,cut:'left'},
 {name:'stairs',s:165,e:184,z0:1.0,z1:2.0,x0:.50,y0:.52,x1:.50,y1:.32,cut:'arch'},
 {name:'roof-entry',s:184,e:194,z0:1.0,z1:1.76,x0:.50,y0:.50,x1:.50,y1:.42,cut:'open'},
 {name:'terrace',s:194,e:200,z0:1.12,z1:1.0,x0:.51,y0:.48,x1:.50,y1:.50,cut:'none'}
];
const mapRoute=[
 [0,0,-36],[14,0,-5],[25,0,3],[36,0,12],[50,8,13],[62,14,13],[77,0,13],[88,-8,13],[101,-14,13],[118,0,14],[138,0,23],[145,0,27],[165,7,21],[184,7,29],[200,11,33]
];
function camera(s){s=clamp(s,0,max);let j=mapRoute.findIndex(p=>p[0]>=s);if(j<=0)return{x:mapRoute[0][1],z:mapRoute[0][2]};let a=mapRoute[j-1],b=mapRoute[j],u=(s-a[0])/(b[0]-a[0]);return{x:mix(a[1],b[1],u),z:mix(a[2],b[2],u)}}
function create(canvas,opt={}){
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas unavailable');
 const maskCanvas=document.createElement('canvas'),mask=maskCanvas.getContext('2d');
 const images=new Map();let width=0,height=0,lastS=0,lastName='',lastQ=null,readyCount=0,lastLoaded=null;
 const all=[...new Set(frames.map(f=>f.name))];
 const poster=canvas.parentElement;
 const load=name=>{if(images.has(name))return images.get(name);let im=new Image();im.decoding='async';im.onload=()=>{readyCount++;lastLoaded=im;opt.onAsset?.()};im.onerror=()=>{console.warn('Film shot could not load:',name);opt.onAsset?.()};im.src=asset(name);images.set(name,im);return im};
 const ready=im=>im&&im.complete&&im.naturalWidth>0;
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
 function shot(f,u,yaw,pitch){const t=clamp(u);let k=ease(t),z=mix(f.z0,f.z1,k),x=mix(f.x0,f.x1,k)+yaw*.066,y=mix(f.y0,f.y1,k)+pitch*.30;let im=load(f.name);if(f.name==='facade'&&width/height<.75){const mobile=load('facade-mobile');if(ready(mobile)){im=mobile;y=mix(.47,.49,k);z=mix(1,2.7,k)}}return{im,z,x:clamp(x,.16,.84),y:clamp(y,.18,.82)}}
 function drawShot(q,alpha=1,offset=0,extra=0){draw(q.im,q.z,q.x,q.y,alpha,offset,0,extra)}
 function portal(q,n,u,kind){
   const k=ease(u);
   // The outgoing view keeps moving forwards through a real architectural
   // threshold. The next photo is revealed within the expanding doorway,
   // never a full-screen slide or a jump to an unrelated background.
   if(kind==='door'){
     drawShot(n,1);
     // Both leaves swing out from the centre, with the visible width
     // shrinking towards the hinges as the illuminated passage is revealed.
     const remain=1-k;
     if(remain>.001){
       ctx.save();ctx.scale(remain,1);ctx.beginPath();ctx.rect(0,0,width/2+.5,height);ctx.clip();drawShot(q);ctx.restore();
       ctx.save();ctx.translate(width,0);ctx.scale(remain,1);ctx.translate(-width,0);ctx.beginPath();ctx.rect(width/2,0,width/2+.5,height);ctx.clip();drawShot(q);ctx.restore();
     }
     return
   }
   if(kind==='turn'||kind==='left'||kind==='right'){
     // Travel behind a close sarooj wall. The two views never overlap.
     const dir=kind==='left'?-1:1,first=u<.5;
     const travel=first?ease(u*2):ease((u-.5)*2);
     const size=width*(first?travel:1-travel);
     if(first)drawShot(q,1,-dir*width*.13*travel,width*.14*travel);
     else drawShot(n,1,dir*width*.13*(1-travel),width*.14*(1-travel));
     const x=first?(dir===1?width-size:0):(dir===1?0:width-size);
     ctx.save();ctx.beginPath();ctx.rect(x,0,size,height);ctx.clip();
     const wall=load('wall');
     if(ready(wall)){
       const c=crop(wall,1,.5,.5);
       const offset=first?(dir===1?width-size:size-width):(dir===1?size-width:width-size);
       ctx.drawImage(wall,c.dx+offset,c.dy,c.dw,c.dh);
     }else{ctx.fillStyle='#926a4d';ctx.fillRect(x,0,size,height)}
     ctx.restore();
     return
   }
   if(kind==='push'){
      // Match the size and centre of the gate before the close-up.
      drawShot(q);drawShot(n,ease((u-.35)/.30));return
   }
   // Feathered portal wipe: the new perspective is first visible behind
   // the opening, rather than an unmotivated full-screen cut. Use a
   // soft expanding luminance mask so there is no visible circular border.
   if(u>=.94){drawShot(n);return}
   drawShot(q);
   const reveal=ease(u),rad=mix(.02,1.70,reveal);
   const cy=height*(kind==='open'?.43:.48);
   const c=crop(n.im,n.z,n.x,n.y);
   mask.clearRect(0,0,width,height);
   mask.globalCompositeOperation='source-over';
   mask.drawImage(n.im,c.dx,c.dy,c.dw,c.dh);
   mask.globalCompositeOperation='destination-in';
   let g=mask.createRadialGradient(width*.5,cy,Math.max(0,Math.max(width,height)*rad*.87),width*.5,cy,Math.max(width,height)*rad);
   g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.76,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');
   mask.fillStyle=g;mask.fillRect(0,0,width,height);mask.globalCompositeOperation='source-over';
   ctx.drawImage(maskCanvas,0,0);

 }
 function render(s,yaw=0,pitch=0,warm=.14){
  resize();lastS=s;s=clamp(s,0,max);
  let i=frames.findIndex(f=>s<=f.e);if(i<0)i=frames.length-1;const f=frames[i],next=frames[i+1],u=clamp((s-f.s)/(f.e-f.s));
  const q=shot(f,u,yaw,pitch),im=q.im;
  if(!ready(im)){
   // Never flash a blank canvas on a slower connection.
   if(ready(lastLoaded))draw(lastLoaded,1,.5,.5);else{ctx.fillStyle='#38291d';ctx.fillRect(0,0,width,height)}
   return
  }
  const transition=next&&ready(load(next.name))?clamp((u-.71)/.29):0;
  ctx.fillStyle='#2b2018';ctx.fillRect(0,0,width,height);
  if(transition>0){
    const n=shot(next,0,yaw*.5,pitch*.5);portal(q,n,transition,f.cut);
  }else drawShot(q);
  lastName=transition>.05?'':f.name;lastQ=q;
  if(poster)poster.dataset.shot=f.name;
  if(warm>.4){ctx.fillStyle='rgba(223,153,72,.075)';ctx.fillRect(0,0,width,height)}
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
