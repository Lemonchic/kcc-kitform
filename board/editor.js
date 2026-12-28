'use strict';
const studio=(()=>{
 const editor=by('editor'), paper=by('canvas'), bench=paper.parentElement, title=by('title');
 const picker=by('choose'), newBox=by('new'), scroll=by('settings'), details=by('details');
 let quick=false;
 const inks=['#121610','#082e21','#075338','#39a33a','#ffda12','#ff781b','#f6eed5','#ffffff'];
 async function loadType(){
  if(!document.fonts)return;
  const result=await Promise.allSettled([600,700].map(w=>document.fonts.load(w+' 160px "Oswald"')));
  if(doc.layers.some(l=>l.font?.startsWith('Club '))&&result.some(r=>r.status==='rejected')){
   say('The club font could not load. The preview uses a fallback font.')
  }
 }
 const fonts=['Club semibold','Club bold','Bold','Serif','Italic','Mono','Regular'];
 const sin=Math.sin,cos=Math.cos,rad=Math.PI/180;
 const sizes=[['Portrait',1080,1350],['Square',1080,1080],['Story',1080,1920],['Landscape',1920,1080]];
 let art=new Map(), files={}, doc, savedId, index=-1, drag, pending, last, dirty=false, busy=false;
 let past=[], future=[], pristine='';
 const selected=()=>doc.layers[index], display=l=>l.kind==='text'?l.text||'Text':l.name||l.form;
 const copy=d=>({...d,layers:d.layers.map(l=>({...l}))});
 const snap=()=>({doc:copy(doc),index});
 function buttons(){
  by('undo').disabled=!past.length||busy;by('redo').disabled=!future.length||busy;
  by('export').disabled=by('save').disabled=busy;
  editor.querySelector('aside').inert=busy;title.readOnly=busy;
  by('size').textContent=doc.w+' × '+doc.h+(busy?'  ·  Loading…':dirty?'  ·  Unsaved':'');
 }
 function checkpoint(group){
  if(!group||group!==last){past.push(snap());if(past.length>45)past.shift()}
  future=[];dirty=true;last=group;buttons()
 }
 function historyStep(src,dest){
  if(!src.length||busy)return;
  dest.push(snap());({doc,index}=src.pop());last=null;dirty=JSON.stringify(doc)!==pristine;
  title.value=doc.name; refresh()
 }
 function layout(){
  if(!editor.open||!doc)return;
  const scale=Math.min((bench.clientWidth-34)/doc.w,(bench.clientHeight-58)/doc.h);
  paper.style.width=Math.max(1,doc.w*scale)+'px';paper.style.height=Math.max(1,doc.h*scale)+'px';draw()
 }
 new ResizeObserver(layout).observe(bench);
 function paintDoc(c){drawPrint(c,doc,art)}
 const unit=()=>doc.w/Math.max(1,paper.getBoundingClientRect().width);
 function draw(){
  if(!editor.open)return;
  const ctx=paper.getContext('2d');paintDoc(ctx);
  const a=selected();if(quick||!a||a.locked)return;
  const u=unit(),d=8*u;
  ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.angle*rad);
  ctx.strokeStyle='#008765';ctx.lineWidth=1.6*u;ctx.fillStyle='#fff';
  ctx.shadowColor='#fafbf9';ctx.shadowBlur=u*1.2;
  ctx.strokeRect(-a.w/2,-a.h/2,a.w,a.h);
  for(const x of [-a.w/2,a.w/2])for(const y of [-a.h/2,a.h/2]){
   ctx.fillRect(x-d/2,y-d/2,d,d);ctx.strokeRect(x-d/2,y-d/2,d,d)
  }
  ctx.beginPath();ctx.moveTo(0,-a.h/2);ctx.lineTo(0,-a.h/2-u*23);ctx.stroke();
  ctx.beginPath();ctx.arc(0,-a.h/2-u*23,u*5,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore()
 }
function recolour(row,l,k,label,none=false){
  const rack=mk('div','palette');
  const labelNode=mk('span','hint',label);
  const c=mk('input');c.type='color';c.value=l[k]||inks[1];c.title='Custom '+label.toLowerCase();c.setAttribute('aria-label',c.title);
  function paint(value,g){checkpoint(g);l[k]=value;draw();c.value=value||inks[1];[...rack.children].forEach(el=>{if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',el.dataset.ink===l[k])})}
  for(const col of none?['',...inks]:inks){
   const b=btn('',null,()=>paint(col),'chip');
   b.title=col||'Transparent';b.setAttribute('aria-label',label+' '+b.title);b.dataset.ink=col;
   if(col)b.style.backgroundColor=col;else b.classList.add('clear');
   b.setAttribute('aria-pressed',col===l[k]);rack.append(b)
  }
  c.oninput=()=>paint(c.value,c);c.onchange=()=>last=null;
  rack.append(c);row.append(labelNode,rack)
 }
 function field(label,el){
  const b=mk('label','field');b.append(mk('span','',label),el);el.setAttribute('aria-label',label);return b
 }
 function dropdown(l,k,label,options,rerender=false){
  const m=mk('select');
  for(const s of options){const o=mk('option','',s);o.selected=l[k]===s;m.append(o)}
  m.onchange=()=>{checkpoint();l[k]=m.value;if(rerender)refresh();else draw()};
  return field(label,m)
 }
 function deleteSelected(){
  if(!selected()||selected().locked)return;
  checkpoint();doc.layers.splice(index,1);index=-1;refresh()
 }
 function duplicate(){
  const l=selected();if(!l)return;
  checkpoint();doc.layers.splice(++index,0,{...l,x:l.x+26,y:l.y+28,locked:false});refresh()
 }
 function shift(delta){
  if(!selected()||selected().locked||index+delta<0||index+delta>=doc.layers.length)return;
  checkpoint();const [l]=doc.layers.splice(index,1);index+=delta;doc.layers.splice(index,0,l);refresh()
 }
 function selectLayer(i,reset=true){
  index=i;last=null;refresh();if(reset)scroll.scrollTop=0
 }
 function layerList(){
  const deck=by('layers');deck.replaceChildren();
  for(let i=doc.layers.length-1;i>=0;i--){
   const l=doc.layers[i],r=mk('div','layer'+(i===index?' on':''));
   const main=btn('',l.kind==='image'?'art':l.kind==='shape'?'block':'type',()=>selectLayer(i));
   const span=mk('span','',display(l));main.append(span);main.setAttribute('aria-pressed',i===index);
   const lock=ico((l.locked?'Unlock ':'Lock ')+display(l),l.locked?'lock':'unlock',()=>{checkpoint();l.locked=!l.locked;index=i;refresh()});
   r.append(main,lock);deck.append(r)
  }
  if(!doc.layers.length)deck.append(mk('p','muted','Your first layer will appear here.'))
 }
 function properties(){
  const p=by('properties');p.replaceChildren();const l=selected();
  if(!l){p.append(mk('p','muted','Select a layer to edit. Drag its corners to resize.'));return}
  const actions=mk('div','row action');
  const raise=ico('Move forward','up',()=>shift(1)),lower=ico('Move backward','down',()=>shift(-1));
  raise.disabled=index===doc.layers.length-1||l.locked;lower.disabled=!index||l.locked;
  const remove=ico('Delete layer','trash',deleteSelected);remove.disabled=l.locked;
  actions.append(mk('strong','',l.kind==='text'?'Type':l.kind==='image'?'Image':'Shape'),mk('span','spacer'),raise,lower,ico('Duplicate','copy',duplicate),remove);
  p.append(actions);
  if(l.locked){p.append(btn('Unlock layer','unlock',()=>{checkpoint();l.locked=false;refresh()},'mutebtn'));return}
  if(l.kind==='text'){
   const t=mk('textarea');t.value=l.text;t.maxLength=260;t.rows=Math.min(5,Math.max(2,l.text.split('\n').length));t.setAttribute('aria-label','Edit text');
   t.oninput=()=>{checkpoint(t);l.text=t.value;draw();layerList()};t.onblur=()=>last=null;
   const opts=mk('div','row');
   opts.append(dropdown(l,'font','Font',fonts),dropdown(l,'style','Style',['Cut paper','Block','Plain'],true));
   p.append(t,opts);recolour(p,l,'color','Ink');if(l.style!=='Plain')recolour(p,l,'bg','Strip')
  }else if(l.kind==='shape'){
   p.append(dropdown(l,'form','Shape',['Rectangle','Paper','Circle','Torn','Checks','Halftone','Postmark'],true));recolour(p,l,'color','Fill')
  }else{
   if(l.slot){
    p.append(btn('Choose photo','upload',()=>{pending=index;pickFile(index)},'dark'));
    if(l.traceable)p.append(cutTools(index));
    const controls=mk('div','row');
    if(!l.outline)controls.append(dropdown(l,'fit','Photo size',['Fill','Fit'],true));
    controls.append(btn('Board art','art',()=>choose(index),'mutebtn'));
    p.append(controls);
    if(!l.outline&&l.fit!=='Fit'){
     for(const [prop,label,max] of [['zoom','Zoom',3],['fx','Left to right',1],['fy','Top to bottom',1]]){
      const slider=mk('input');slider.type='range';slider.min=prop==='zoom'?1:0;slider.max=max;slider.step=.01;
      slider.value=l[prop]??(prop==='zoom'?1:.5);
      slider.oninput=()=>{checkpoint(slider);l[prop]=+slider.value;draw()};slider.onchange=()=>last=null;
      p.append(field(label,slider))
     }
    }
   }else p.append(btn('Replace image','art',()=>choose(index),'mutebtn'));
  }
  const sizes=mk('div','row');
  for(const [k,caption] of [['w','Width'],['h','Height'],['angle','Angle']]){
   const v=mk('input');v.type='number';v.value=Number(l[k].toFixed(1));v.min=k==='angle'?-360:1;v.max=k==='angle'?360:10000;v.step='any';v.inputMode=k==='angle'?'text':'numeric';v.id='input-'+k;
   v.onchange=()=>{
    if(!v.value||!Number.isFinite(+v.value)){v.value=l[k];return}
    const n=clamp(+v.value,+v.min,+v.max);checkpoint();
    if(l.kind==='image'&&(!l.crop||l.outline)&&k!=='angle'){const other=k==='w'?'h':'w';l[other]*=n/l[k]}
    l[k]=n;syncSize();draw()
   };
   sizes.append(field(caption,v))
  }
  p.append(sizes);
  const slider=mk('input');slider.type='range';slider.min=-180;slider.max=180;slider.step=.1;slider.value=l.angle;slider.id='turn';slider.setAttribute('aria-label','Rotate layer');
  slider.oninput=()=>{checkpoint(slider);l.angle=+slider.value;syncSize();draw()};slider.onchange=()=>last=null;p.append(slider);
 }
 function syncSize(){
  const l=selected();if(!l||l.locked)return;
  for(const k of ['angle','w','h'])by('input-'+k).value=Number(l[k].toFixed(1));
  by('turn').value=l.angle
 }
 function mode(enabled){
  quick=!!(enabled&&doc.report);
  by('mode').hidden=!doc.report;
  by('simple').setAttribute('aria-pressed',String(quick));
  by('layersMode').setAttribute('aria-pressed',String(!quick));
  editor.querySelector('.tools').hidden=scroll.hidden=quick;
  details.hidden=!quick
 }
 function showMode(flag){
  mode(flag);refresh();scroll.scrollTop=details.scrollTop=0
 }
 by('simple').onclick=()=>showMode(true);
 by('layersMode').onclick=()=>showMode(false);
 function removeCut(l){
  if(l.replacement)Object.assign(l,l.replacement);
  delete l.replacement;delete l.outline;l.edge=true
 }
 function cutTools(i){
  const l=doc.layers[i],tools=mk('div','row');
  tools.append(btn(l.outline?'Trace again':'Trace edge','edit',()=>{
   index=i;
   cutGroup(doc,i,art,layer=>{checkpoint();doc.layers[i]=layer;selectLayer(i)})
  },'mutebtn'));
  if(l.outline)tools.append(btn('Use frame',null,()=>{
   checkpoint();removeCut(l);selectLayer(i)
  },'mutebtn'));
  return tools
 }
 function quickFields(){
  details.replaceChildren();
  const slots=doc.layers.filter(l=>l.slot&&!l.locked);
  for(const [j,l] of slots.entries()){
   const i=doc.layers.indexOf(l),r=mk('div','row');
   const label='Choose photo'+(slots.length>1?' '+(j+1):'');
   r.append(btn(label,'upload',()=>{index=i;pickFile(i)},'dark'));
   if(!l.outline)r.append(btn('Position',null,()=>{index=i;showMode(false)},'mutebtn'));
   details.append(r);
   if(l.traceable)details.append(cutTools(i))
  }
  if(slots.length)details.append(mk('p','muted','Photos stay on this device. New photos fit in full. Move the paper and type in Layers.'));
  if(slots.some(l=>l.traceable))details.append(mk('p','muted framehint',
   slots.some(l=>l.outline)?'The cut follows this photo only. Trace a fresh edge after a swap.':'Choose a new photo to restore the full frame.'));
  const text=doc.layers.filter(l=>l.kind==='text'&&!l.locked);
  const seen={};
  for(const l of text){
   const label=l.label||'Text',n=seen[label]=(seen[label]||0)+1;
   const fieldName=text.filter(q=>(q.label||'Text')===label).length>1?label+' '+n:label;
   const t=mk(l.text.includes('\n')?'textarea':'input');t.maxLength=260;
   t.value=l.text;
   t.oninput=()=>{checkpoint(t);l.text=t.value;draw()};
   t.onblur=()=>last=null;
   details.append(field(fieldName,t))
  }
 }
 function refresh(){
  if(quick){quickFields();buttons();draw();return}
  layerList();properties();buttons();draw();
  const el=by('papercolor');el.replaceChildren();recolour(el,doc,'bg','Background',true)
 }
 async function bitmap(id){
  if(art.has(id))return art.get(id);
  const file=files[id];
  const src=file?URL.createObjectURL(file):sourceFor(id)?.src;
  if(!src)throw Error('Missing artwork');
  try{const im=await loadImage(src);art.set(id,im);return im}finally{if(file)URL.revokeObjectURL(src)}
 }
 function push(layer){
  checkpoint();doc.layers.push(layer);selectLayer(doc.layers.length-1)
 }
 function choose(replace=-1){
  if(busy)return;
  pending=replace;const choices=by('picks');choices.replaceChildren();
  const order=['photos','marks','cutouts','labels','press','art','identity','launch','kit','prints','facebook','maps','posters','templates','reports'];
  const candidates=[...state.local,...order.flatMap(g=>collection.items.filter(a=>a.group===g&&a.kind!=='film'&&a.id!=='cut-club'))];
  for(const a of candidates){
   // The green paper belongs to the logo proof. Place the transparent cut on other designs.
   const print=a.insertId?sourceFor(a.insertId):a;
   const b=btn('',null,()=>{picker.close();insert(print,pending)},'artpick');
   const im=mk('img');im.loading='lazy';im.src=imageURL(a);im.alt=a.name;
   b.title=a.name;b.append(im);choices.append(b)
  }
  picker.showModal();picker.scrollTop=0
 }
 async function insert(a,replace=-1){
  if(!a||busy)return;
  busy=true;buttons();
  try{
   const src=a.local?localId():a.id;if(a.local)files[src]=a.blob;
   const im=await bitmap(src);const ratio=im.naturalWidth/im.naturalHeight;
   const prev=doc.layers[replace];
   if(prev){
    checkpoint();Object.assign(prev,{src,name:a.name});
    if(prev.slot){
     if(prev.outline)removeCut(prev);
     prev.fx=.5;prev.fy=.5;prev.zoom=1;
     // A portrait should not lose most of its height inside a wide slot.
     if(a.local)fitMemberPhoto(prev);
     else if(Math.max(ratio*prev.h/prev.w,prev.w/(ratio*prev.h))>1.46)prev.fit='Fit';
    }
    if(!prev.crop)prev.h=prev.w/ratio;
    selectLayer(replace)
   }else{
    const w=.63*Math.min(doc.w,doc.h*ratio);
    push({kind:'image',src,name:a.name,x:doc.w/2,y:doc.h/2,w,h:w/ratio,angle:0})
   }
  }catch{say('Could not open this artwork. Try another image.')}finally{busy=false;buttons()}
 }
 function insertFile(file,replace=-1){
  if(by('trace').open)return;
  if(!file||!/^image\/(png|jpeg|webp|gif)$/.test(file.type))return say('Choose a PNG, JPEG, GIF or WebP.');
  if(picker.open){replace=pending;picker.close()}
  else if(replace<0&&selected()?.slot&&!selected().locked)replace=index
  return insert({name:file.name.replace(/\.[^.]+$/,''),local:true,blob:file},replace)
 }
function point(e){
  const r=paper.getBoundingClientRect();
  return {x:(e.clientX-r.left)*doc.w/r.width,y:(e.clientY-r.top)*doc.h/r.height}
 }
 function relative(p,l){
  const a=-l.angle*rad,x=p.x-l.x,y=p.y-l.y;
  return {x:x*cos(a)-y*sin(a),y:x*sin(a)+y*cos(a)}
 }
 // Skip clear paper around cuttings. Sample an alpha mask once per image.
 const masks=new WeakMap();
 function touchesInk(l,x,y){
  if(l.kind==='shape'&&l.form==='Circle')return (x/l.w)**2+(y/l.h)**2<=.25;
  if(l.kind!=='image'||l.crop||files[l.src])return true;
  const im=art.get(l.src);
  if(!im)return false;
  let data=masks.get(im);
  const n=192;
  if(!data){
   const buffer=document.createElement('canvas');
   buffer.width=buffer.height=n;
   const ctx=buffer.getContext('2d');
   ctx.drawImage(im,0,0,n,n);
   data=ctx.getImageData(0,0,n,n).data;
   masks.set(im,data)
  }
  const i=clamp(Math.floor(n*(x/l.w+.5)),0,n-1),j=clamp(Math.floor(n*(y/l.h+.5)),0,n-1);
  return data[4*(j*n+i)+3]>=32
 }
 function hit(p){
  const k=unit()*(matchMedia('(pointer:coarse)').matches?15:9);
  let l=selected();
  if(!quick&&l&&!l.locked){
   const {x,y}=relative(p,l);
   if(Math.abs(x)<k&&Math.abs(y+l.h/2+23*unit())<k)return [index,'rotate'];
   if(Math.abs(Math.abs(x)-l.w/2)<k&&Math.abs(Math.abs(y)-l.h/2)<k)return [index,'size']
  }
  for(let i=doc.layers.length-1;i>=0;i--){
   l=doc.layers[i];if(l.locked)continue;
   const {x,y}=relative(p,l);
   if(Math.abs(x)<=l.w/2&&Math.abs(y)<=l.h/2&&touchesInk(l,x,y))return [i,'move']
  }
  return [-1,'']
 }
 paper.onpointerdown=e=>{
  if(busy||drag||e.button!==0)return;
  paper.focus({preventScroll:true});const p=point(e),[i,op]=hit(p);
  if(quick){if(i>=0){index=i;showMode(false)}return}
  if(i!==index)selectLayer(i);
  if(i<0)return;
  const start={...selected()};
  drag={...p,start,op,id:e.pointerId};
  paper.setPointerCapture(e.pointerId)
 };
 paper.onpointermove=e=>{
  if(busy)return;
  const p=point(e);
  if(!drag){
   const op=hit(p)[1];paper.style.cursor=op==='size'?'nwse-resize':op==='rotate'?'grab':op||'default';return
  }
  if(e.pointerId!==drag.id)return;
  const {start:l,x,y,op}=drag, s=selected();
  if(!drag.moved){
   if(Math.hypot(p.x-x,p.y-y)<unit()*2)return;
   checkpoint();drag.moved=true
  }
  if(op==='move'){
   s.x=clamp(l.x+p.x-x,-l.w*.47,doc.w+l.w*.47);s.y=clamp(l.y+p.y-y,-l.h*.47,doc.h+l.h*.47);
   if(!e.altKey){
    if(Math.abs(s.x-doc.w/2)<unit()*4)s.x=doc.w/2;
    if(Math.abs(s.y-doc.h/2)<unit()*4)s.y=doc.h/2
   }
  }else if(op==='size'){
   const k=clamp(Math.hypot(p.x-l.x,p.y-l.y)/Math.max(1,Math.hypot(x-l.x,y-l.y)),12/Math.max(l.w,l.h),10000/Math.max(l.w,l.h));
   s.w=l.w*k;s.h=l.h*k
  }else{
   const a=Math.atan2(p.x-l.x,l.y-p.y)/rad;
   s.angle=e.shiftKey?Math.round(a/15)*15:Math.round(a*2)/2
  }
  syncSize();draw()
 };
 paper.onlostpointercapture=paper.onpointerup=paper.onpointercancel=()=>{drag=null};
 paper.ondblclick=()=>{const t=by('properties').querySelector('textarea');if(t){t.focus();t.select()}};
 function addText(){
  push({kind:'text',x:doc.w/2,y:doc.h/2,w:doc.w*.61,h:doc.w*.14,angle:-3,text:'Sunday Ride',font:'Bold',bg:inks[0],color:inks[6],align:'Center',style:'Cut paper'});
  paper.ondblclick()
 }
 function addShape(){
  push({kind:'shape',x:doc.w/2,y:doc.h/2,w:doc.w*.44,h:doc.w*.21,angle:0,color:inks[4],form:'Paper'})
 }
 async function open(asset){
  if(editor.open||busy)return;
  if(newBox.open)newBox.close();if(view.open)view.close();
  savedId=asset.project?asset.id:null;
  files={...(asset.project?.files||{})};art=new Map();
  if(asset.project)doc=copy(asset.project);
  else if(layouts[asset.id])doc=copy(layouts[asset.id]);
  else if(asset.blank)doc={name:'Club '+asset.name.toLowerCase(),w:asset.w,h:asset.h,bg:inks[6],layers:[]};
  else{
   let {id,name,w,h}=asset;
   const ratio=Math.min(1,4096/Math.max(w,h));
   w=Math.max(1,Math.round(w*ratio));h=Math.max(1,Math.round(h*ratio));
   if(asset.local)files[id]=asset.blob;
   doc={name,w,h,bg:['cutouts','labels','press','kit'].includes(asset.group)||asset.local?'':inks[6],layers:[{kind:'image',src:id,name,x:w/2,y:h/2,w,h,angle:0}]}
  }
  mode(doc.report);details.scrollTop=0;
  delete doc.files;pristine=JSON.stringify(doc);
  index=doc.layers.findIndex(l=>l.slot&&!l.locked);
  if(index<0)index=doc.layers.findIndex(l=>l.kind==='text'&&!l.locked);
  if(index<0)index=doc.layers.findIndex(l=>!l.locked);
  dirty=false;last=null;past=[];future=[];drag=null;busy=true;
  title.value=doc.name;by('save').querySelector('span').hidden=!!savedId;paper.width=doc.w;paper.height=doc.h;
  editor.showModal();paper.focus({preventScroll:true});layout();refresh();scroll.scrollTop=0;
  try{
   const sources=new Set(doc.layers.filter(l=>l.kind==='image').map(l=>l.src));
   await Promise.all([loadType(),...Array.from(sources,bitmap)]);
   busy=false;refresh()
  }catch{
   busy=false;editor.close();say('Artwork did not load. Check your connection and reopen the design.')
  }
 }
 function flat(){
  const output=document.createElement('canvas');output.width=doc.w;output.height=doc.h;
  paintDoc(output.getContext('2d'));
  return new Promise((ok,no)=>output.toBlob(blob=>blob?ok(blob):no(Error('PNG export failed')),'image/png'))
 }
 async function save(){
  if(busy)return;
  busy=true;buttons();
  try{
   const used={};for(const l of doc.layers)if(l.kind==='image'&&files[l.src])used[l.src]=files[l.src];
   const project={...copy(doc),name:title.value.trim()||'Club design',files:used};
   const blob=await flat(),id=savedId||localId();
   const [,stored]=await remember({id,blob,name:project.name,w:doc.w,h:doc.h,updated:Date.now(),project});
   dirty=false;editor.close();select('added');
   say(stored?'Saved to My board on this device.':'Saved for this session. Download before closing the tab.')
  }catch{say('Save failed. Try downloading the PNG.')}finally{busy=false}
 }
 async function png(){
  if(busy)return;
  busy=true;buttons();
  try{
   const url=URL.createObjectURL(await flat());const a=mk('a');
   a.download=(title.value.trim().replace(/[^\p{L}\p{N}\-_. ]+/gu,'').replace(/\s+/g,'-')||'Club-design')+'.png';a.href=url;
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
  }catch{say('Could not export a PNG. Try a smaller picture.')}finally{busy=false;buttons()}
 }
 async function leave(){
  if(busy)return;
  if(dirty&&JSON.stringify(doc)!==pristine&&!await ask('Leave without saving?','Your edits will be discarded. Save to My board to keep editing later.','Discard'))return;
  dirty=false;editor.close()
 }
 editor.addEventListener('cancel',e=>{e.preventDefault();leave()});
 editor.addEventListener('close',()=>{art.clear();files={};past=[];future=[];doc=undefined;drag=null;paper.width=paper.height=1});
 window.addEventListener('beforeunload',e=>{if(dirty&&editor.open){e.preventDefault();e.returnValue=true}});
 title.oninput=()=>{checkpoint(title);doc.name=title.value};title.onblur=()=>last=null;
 by('type').onclick=addText;by('rect').onclick=addShape;by('photo').onclick=()=>choose();
 by('undo').onclick=()=>historyStep(past,future);by('redo').onclick=()=>historyStep(future,past);
 by('back').onclick=leave;by('save').onclick=save;by('export').onclick=png;
 by('fromfile').onclick=()=>pickFile(pending);
 function pickFile(target){
  const f=mk('input');f.type='file';f.accept=upload.accept;
  f.onchange=()=>{if(f.files.length)insertFile(f.files[0],target)};f.click()
 };
 editor.addEventListener('keydown',e=>{
  if(busy||drag)return;
  const key=e.key.toLowerCase(),cmd=e.metaKey||e.ctrlKey;
  if(cmd&&key==='s'){e.preventDefault();save();return}
  if(e.target.matches('input,textarea,select'))return;
  if(cmd&&key==='d'&&quick){e.preventDefault();return}
  if(cmd&&['z','y','d'].includes(key)){
   e.preventDefault();if(key==='d')duplicate();else by(key==='y'||e.shiftKey?'redo':'undo').click();return
  }
  if(quick)return;
  const l=selected();if(!l||l.locked||cmd)return;
  if(['backspace','delete'].includes(key)){e.preventDefault();deleteSelected();return}
  const move={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[key];
  if(move){e.preventDefault();checkpoint('nudge');const n=e.shiftKey?10:1;l.x+=move[0]*n;l.y+=move[1]*n;draw()}
 });
 by('create').onclick=()=>{
  const list=by('starters');list.replaceChildren();
  for(const a of collection.items){
   const d=layouts[a.id];if(!d)continue;
   const b=btn('',null,()=>open(a),'starter');
   const img=mk('img');img.src=imageURL(a);img.alt='';b.append(img,mk('span','',d.name));list.append(b)
  }
  newBox.showModal()
 };
 for(const [name,w,h] of sizes){
  const b=btn(name,null,()=>open({name,w,h,blank:true}));b.append(mk('small','',w+' × '+h));by('sizes').append(b)
 }
 return {open,insertFile}
})();
