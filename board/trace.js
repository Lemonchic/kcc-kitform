'use strict';
// A single open cut across the source picture. Store its closed outline
// in the same 1280 × 960 proportional coordinates as the handmade original.
function tracedLayer(source,iw,ih,points){
 if(points.length<2||Math.abs(points.at(-1)[0]-points[0][0])<256)return null;
 const line=points[0][0]>points.at(-1)[0]?[...points].reverse():points;
 const outline=[[0,line[0][1]],...line,[1280,line.at(-1)[1]],[1280,960],[0,960]];
 const top=line.reduce((y,p)=>Math.min(y,p[1]),960)/960;
 const fallback=source.replacement||Object.fromEntries(
   ['x','y','w','h','angle','fx','fy','fit','zoom','border'].map(key=>[key,source[key]]));
 // The crown of the group sits below the headline. Anchor the near edge
 // under the green footer, even on a panoramic camera image.
 const w=1096,h=w*ih/iw,y=Math.max(1190-h/2,618+(.5-top)*h);
 return {...source,x:540,y,w,h,angle:0,outline,edge:false,border:7,
   replacement:fallback,fit:'Fill',fx:.5,fy:.5,zoom:1,crop:true}
}

const cutGroup=(()=>{
 const modal=by('trace'),canvas=by('sourceShot'),proof=by('cutPreview');
 const undo=by('traceUndo'),reset=by('traceReset'),apply=by('useTrace');
 let job,points=[],segments=[],active=null,next=0;
 function resize(canvas,w,h){
  const host=canvas.parentElement;
  const scale=Math.min(host.clientWidth/w,host.clientHeight/h);
  if(!scale)return;
  const width=Math.max(1,Math.floor(w*scale)),height=Math.max(1,Math.floor(h*scale));
  const device=Math.min(2,window.devicePixelRatio||1);
  canvas.style.width=width+'px';canvas.style.height=height+'px';
  canvas.width=Math.ceil(width*device);canvas.height=Math.ceil(height*device)
 }
 function update(){
  if(!modal.open||!job)return;
  const {doc,index,art,im}=job,source=doc.layers[index],iw=im.naturalWidth,ih=im.naturalHeight;
  const W=canvas.width,H=canvas.height,unit=W/Math.max(1,canvas.clientWidth),ctx=canvas.getContext('2d');
  ctx.drawImage(im,0,0,W,H);
  const target=tracedLayer(source,iw,ih,points);
  const projection=([x,y])=>[x*W/1280,y*H/960];
  ctx.save();
  if(target){
   ctx.beginPath();ctx.rect(0,0,W,H);
   const coords=target.outline.map(projection);
   ctx.moveTo(...coords[0]);for(const p of coords.slice(1))ctx.lineTo(...p);
   ctx.closePath();ctx.fillStyle='#0a322993';ctx.fill('evenodd')
  }
  if(points.length){
   ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();
   for(const p of points)ctx.lineTo(...projection(p));
   ctx.lineWidth=4.5*unit;ctx.strokeStyle='#03221d';ctx.stroke();
   ctx.lineWidth=2.2*unit;ctx.strokeStyle='#ffdb0a';ctx.stroke();
   const [x,y]=projection(points.at(-1));
   ctx.beginPath();ctx.arc(x,y,4.7*unit,0,2*Math.PI);
   ctx.fillStyle='#ffdb0a';ctx.fill();ctx.strokeStyle='#062d22';ctx.stroke()
  }
  ctx.restore();
  job.target=target;
  const c=proof.getContext('2d');c.save();c.scale(proof.width/doc.w,proof.height/doc.h);
  drawPrint(c,{...doc,layers:doc.layers.map((l,i)=>i===index&&target?target:l)},art);
  c.restore();
  apply.disabled=!target;undo.disabled=reset.disabled=!segments.length;
  by('traceHint').textContent=target?'Check each face in the preview.':points.length?'Continue across the photo.':'Start at either side of the group.'
 }
 function schedule(){
  if(!next)next=requestAnimationFrame(()=>{next=0;update()})
 }
 function layout(){
  if(!modal.open||!job)return;
  resize(canvas,job.im.naturalWidth,job.im.naturalHeight);
  resize(proof,job.doc.w,job.doc.h);schedule()
 }
 const observer=new ResizeObserver(layout);
 observer.observe(canvas.parentElement);observer.observe(proof.parentElement);
 function add(e){
  const r=canvas.getBoundingClientRect();
  const x=clamp((e.clientX-r.left)/r.width,0,1)*1280,y=clamp((e.clientY-r.top)/r.height,0,1)*960;
  const prev=points.at(-1);
  if(prev&&Math.hypot((x-prev[0])*r.width/1280,(y-prev[1])*r.height/960)<1.9)return;
  points.push([Math.round(x*10)/10,Math.round(y*10)/10]);schedule()
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0||active!==null||!job)return;
  segments.push(points.length);active=e.pointerId;canvas.setPointerCapture(active);add(e)
 };
 canvas.onpointermove=e=>{if(active===e.pointerId)add(e)};
 canvas.onpointerup=e=>{if(active===e.pointerId){add(e);active=null;update()}};
 canvas.onpointercancel=canvas.onlostpointercapture=()=>{active=null};
 undo.onclick=()=>{if(segments.length){points.length=segments.pop();update()}};
 reset.onclick=()=>{segments=[];points=[];update()};
 modal.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo.click()}
 });
 apply.onclick=()=>{
  if(!job?.target)return;
  const {target,finish}=job;
  modal.close();finish(target)
 };
 modal.addEventListener('close',()=>{
  if(modal.open)return;
  job=null;active=null;points=[];segments=[];
  if(next)cancelAnimationFrame(next);next=0;
  canvas.width=proof.width=1;canvas.height=proof.height=1
 });
 return (doc,index,art,finish)=>{
  if(modal.open||!doc.layers[index]?.traceable)return;
  const im=art.get(doc.layers[index].src);
  if(!im)return;
  job={doc,index,art,im,finish};active=null;segments=[];points=[];
  modal.showModal();layout();update()
 }
})();
