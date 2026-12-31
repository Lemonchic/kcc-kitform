'use strict';
const by=id=>document.getElementById(id);
const mk=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!=null)a.textContent=txt;return a};
const glyph={
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M5 5l14 14M19 5 5 19',
 pointer:'M4 3l16 9-7 1-3 7z',hand:'M6 12V6a1.6 1.6 0 0 1 3.2 0v5-7a1.6 1.6 0 0 1 3.2 0v7-6a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v7a7 7 0 0 1-13 3l-3.5-6a1.6 1.6 0 1 1 2.8-1.6L6 12',
 upload:'M4 15v5h16v-5M12 3v12M6 9l6-6 6 6',download:'M4 15v5h16v-5M12 15V3M6 9l6 6 6-6',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3V5Zm7-3v17m6-14v17',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3v.2',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0Zm-2.2 5.3L21 21',
 more:'M5 12h.2M12 12h.2M19 12h.2',fit:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',play:'M7 4.5v15L20 12z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 grip:'M8 5h.02M8 12h.02M8 19h.02M16 5h.02M16 12h.02M16 19h.02',link:'M9 15l6-6M6 11l-2 2a5 5 0 0 0 7 7l2-2m-2-12 2-2a5 5 0 0 1 7 7l-2 2',
 undo:'M9 5l-6 6 6 6M3 11h10q7 0 7 8',redo:'M15 5l6 6-6 6m6-6H11q-7 0-7 8',
 art:'M3 3h18v18H3zM3 16l5-5 5 5 3-3 5 5M16 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
 block:'M4 4h16v16H4z',type:'M4 7V4h16v3m-8-3v16m-4 0h8',edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 up:'M5 12l7-7 7 7M12 5v15',down:'M5 12l7 7 7-7m-7 7V4',
 copy:'M8 8h13v13H8zM4 16H3V3h13v1',trash:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0'
};
function icon(k){
 const a=mk('i');a.dataset.icon=k;a.setAttribute('aria-hidden','true');
 a.innerHTML='<svg viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(['grip','more'].includes(k)?3.5:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyph[k]+'"/></svg>';
 return a
}
for(const i of document.querySelectorAll('i[data-icon]'))i.replaceWith(icon(i.dataset.icon));
function btn(caption,k,cb,cls='',a){const b=mk(a?'a':'button',cls);if(k)b.append(icon(k));if(caption)b.append(caption);if(cb)b.onclick=cb;if(a)b.href=a;return b}
function ico(caption,k,cb,cls='icon'){const b=btn('',k,cb,cls);b.title=caption;b.setAttribute('aria-label',caption);return b}
const clamp=(a,b,c)=>Math.min(c,Math.max(a,b));
const view=by('view'), paper=by('paper'), box=by('viewport'), upload=by('files');
const storageKey=collection.offline?'kcc-reports-v1:':'kcc-board-v1:';
const memory=(k,d)=>{try{return JSON.parse(localStorage.getItem(storageKey+k))??d}catch{return d}};
const retain=(k,d)=>{try{localStorage.setItem(storageKey+k,JSON.stringify(d))}catch{say('Changes will last until you close this tab.')}};
let noteTimer;
function say(txt){clearTimeout(noteTimer);const m=by('message');(document.querySelector('dialog[open]:last-of-type')||[...document.querySelectorAll('dialog[open]')].pop()||document.body).append(m);m.textContent=txt;noteTimer=setTimeout(()=>{m.textContent=''},3700)}
function ask(title,txt,action){
 by('confirmTitle').textContent=title;by('confirmText').textContent=txt;by('approve').textContent=action;
 const q=by('confirm');q.returnValue='';q.showModal();
 return new Promise(res=>q.addEventListener('close',()=>res(q.returnValue==='yes'),{once:true}))
}
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const d of document.querySelectorAll('dialog:not(#editor)'))d.addEventListener('click',e=>{if(e.target===d&&e.clientX>=0){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
const state={db:null,local:[],items:[],focus:null,pos:memory('offsets',{}),z:0,zoom:1,hand:false,space:false,filter:'all',width:0,q:''};
function openStorage(){
 return new Promise((ok,no)=>{
  const req=indexedDB.open(collection.offline?'KCC.local.reports':'KCC.club.board',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('art',{keyPath:'id'});
  req.onerror=()=>no(req.error);
  req.onsuccess=()=>{state.db=req.result;ok(state.db)}
 })
}
function db(method,val){
 return new Promise((ok,no)=>{
  if(!state.db)return no(Error('Storage unavailable'));
  const t=state.db.transaction('art',method==='getAll'?'readonly':'readwrite');
  const q=t.objectStore('art')[method](val);
  t.oncomplete=()=>ok(q.result);t.onabort=()=>no(t.error)
 })
}
function localItem(record){
 const src=URL.createObjectURL(record.blob);
 return {...record,src,preview:src,local:true,group:'added',format:record.blob.type.split('/')[1].toUpperCase()}
}
function localId(){return 'my-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)}
function all(){return [...state.local,...collection.items]}
const find=id=>all().find(a=>a.id===id);
// Only a previously saved project can refer to a retired cutting.
const sourceFor=id=>find(id)||collection.pieces?.find(a=>a.id===id)
 ||collection.inserts?.find(a=>a.id===id)||collection.savedPieces?.find(a=>a.id===id);
function assetURL(a,path=a.src){return path+(a.revision&&!collection.offline?'?v='+encodeURIComponent(a.revision):'')}
function imageURL(a){return assetURL(a,a.preview||a.src)}
async function remember(record){
 let stored=true;
 try{await db('put',record)}catch{stored=false}
 const i=state.local.findIndex(a=>a.id===record.id);
 if(i>=0){const x=state.local.splice(i,1)[0];URL.revokeObjectURL(x.src)}
 const a=localItem(record);state.local.unshift(a);
 return [a,stored]
}
function loadImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Could not load artwork.'));im.src=src})}
async function pin(files){
 const f=[...files].filter(f=>['image/png','image/jpeg','image/webp','image/gif'].includes(f.type));
 if(!f.length)return say('Choose a PNG, JPEG, GIF or WebP.');
 let n=0,allStored=true;
 for(const file of f){
  const u=URL.createObjectURL(file);
  try{
   const im=await loadImage(u);
   const [,stored]=await remember({id:localId(),blob:file,name:(file.name||'Pasted artwork').replace(/\.[^.]+$/,'').slice(0,100),w:im.naturalWidth,h:im.naturalHeight,updated:Date.now()});
   if(!stored)allStored=false;n++
  }catch{say('This image could not be opened.')}finally{URL.revokeObjectURL(u)}
 }
 if(n){select('added');say(allStored?'Added to My board on this device.':'Added for this session. Storage is unavailable.')}
}
by('upload').onclick=()=>upload.click();upload.onchange=()=>{pin(upload.files);upload.value=''};
document.addEventListener('paste',e=>{
 if(e.target.matches('input,textarea,[contenteditable]')||!e.clipboardData.files.length)return;
 e.preventDefault();if(by('editor').open){studio.insertFile(e.clipboardData.files[0]);return}
 if(!document.querySelector('dialog[open]'))pin(e.clipboardData.files);
});
window.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();if(!document.querySelector('dialog[open]'))box.classList.add('over')}};
window.ondragleave=e=>{if(!e.relatedTarget)box.classList.remove('over')};
window.ondrop=e=>{e.preventDefault();box.classList.remove('over');if(by('editor').open)return studio.insertFile(e.dataTransfer.files[0]);if(!document.querySelector('dialog[open]'))pin(e.dataTransfer.files)};
// The original media paths remain permanent, including links in old posts.
const saveAs=path=>path.split('/').pop().split('?')[0].replace(/^KCC-/, 'Killorglin-');
function download(a,mini=false){
 const movie=a.kind==='film',url=a.master||assetURL(a);
 const b=btn(mini?'':movie?'HD video':(a.format||'PNG'),'download',null,'btn '+(mini?'':'dark'),url);
 if(!a.master)b.download=a.local?a.name+'.'+a.format.toLowerCase():saveAs(a.filename||a.src);
 b.title='Download '+a.name;b.setAttribute('aria-label',b.title);return b
}
function makeCard(a,group){
 const wrap=mk('article','card');wrap.dataset.id=a.id;
 const playable=a.kind==='film'||!!a.clip;
 const tile=mk('button','tile'+(a.w===a.h?' square':''));tile.setAttribute('aria-label',(playable?'Play ':'Open ')+a.name+(a.clip?' · 4 second silent loop':''));
 if(a.clip)tile.classList.add('moving-print');
 const im=mk('img');im.alt=a.alt||a.name;im.draggable=false;im.loading='lazy';im.decoding='async';im.src=imageURL(a);
 if(group==='identity')im.fetchPriority='high';
 if(a.layered||a.template)wrap.classList.add('editable');
 tile.style.setProperty('--ratio',group==='added'?'1':a.aspect||a.w+'/'+a.h);
 if(a.bg)tile.style.setProperty('--base',a.bg);
 if(a.scene)tile.classList.add('paper-film');
 tile.append(im);if(playable){const play=mk('span','play');play.append(icon('play'));tile.append(play,mk('span','stamp',a.length))}
 tile.onclick=e=>{if(!state.hand&&!state.space)show(a,true)};
 const caption=mk('div','tagline');
 const grip=mk('span','grip');grip.title='Drag to move';grip.append(icon('grip'));
 caption.append(grip,mk('strong','',a.name),mk('small','',a.detail||a.w+' × '+a.h));
 const quick=mk('div','quick');
 if(a.kind!=='film')quick.append(ico(a.template?'Edit template':a.project?'Edit design':a.layered?'Edit layers':'Edit a copy','edit',()=>studio.open(a)));
 quick.append(download(a,true));wrap.append(tile,caption,quick);restorePosition(wrap);return wrap
}
function categoryNav(){
 const row=by('categories');row.replaceChildren();
 const cats=[...collection.categories];
 const g=collection.groups.find(g=>g.id===state.filter);if(g&&!cats.some(([k])=>k===g.id))cats.push([g.id,g.name]);
 if(state.local.length)cats.push(['added','My board']);
 for(const [id,title] of cats){const b=btn(title,null,()=>select(id));b.setAttribute('aria-pressed',String(state.filter===id&&!state.q));row.append(b)}
}
function keyFor(n){return state.filter+(box.clientWidth<=700?'m.':'.')+n.dataset.id}
function restorePosition(n){
 const [x,y,z]=state.pos[keyFor(n)]||[0,0,0];n.style.setProperty('--x',x+'px');n.style.setProperty('--y',y+'px');n.style.zIndex=z||'';state.z=Math.max(state.z,z)
}
function render(){
 categoryNav();paper.replaceChildren();state.items=[];
 const groups=[...collection.groups];if(state.local.length)groups.push({id:'added',name:'My board',cols:4});
 const list=all();
 for(const group of groups){
  let items=list.filter(a=>a.group===group.id);
  if(state.q)items=items.filter(a=>[a.name,a.note,a.keywords,a.detail,group.name,a.tags?.join(' ')].join(' ').toLowerCase().includes(state.q));
  else if(state.filter!=='all')items=items.filter(a=>a.group===state.filter||a.tags?.includes(state.filter));
  if(!items.length)continue;
  const section=mk('section','group '+group.id),title=mk('h2','',group.name);
  title.append(mk('span','',String(items.length).padStart(2,'0')));
  const wall=mk('div','wall');wall.style.setProperty('--cols',group.cols||3);
  if(group.id==='identity'){if(items.length===1)wall.classList.add('single');else if(items.length===2)wall.classList.add('pair')}
  for(const a of items){wall.append(makeCard(a,group.id));state.items.push(a)}
  section.append(title,wall);paper.append(section)
 }
 by('empty').hidden=!!state.items.length;paper.hidden=!state.items.length;
 layout();
}
function setHash(id){
 const suffix=id&&id!=='all'?'#'+encodeURIComponent(id):'';
 if(location.hash!==suffix)try{history.replaceState(null,'',location.pathname+location.search+suffix)}catch{}
}
function select(cat,keep=false){
 setHash(cat);
 state.filter=cat;state.q='';by('query').value='';by('searchbar').hidden=true;
 if(!keep)state.zoom=1;
 render();if(!keep)box.scrollTo(0,0);
 by('categories').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function layout(){
 const w=box.clientWidth;
 const margin=w<700?16:Math.max(32,Math.round(w*.055));
 state.width=Math.min(1480,w-2*margin);
 paper.style.width=state.width+'px';
 paper.style.left=(margin*state.zoom)+'px';paper.style.top=((w<700?23:33)*state.zoom)+'px';
 paper.style.transform='scale('+state.zoom+')';
 const bounds=by('bounds');
 bounds.style.width=Math.floor((state.width+2*margin)*state.zoom)+'px';
 bounds.style.height=(paper.offsetHeight+55)*state.zoom+70+'px';
 by('zoom').textContent=Math.round(state.zoom*100)+'%';
}
function zoom(z,X=box.clientWidth/2,Y=box.clientHeight/2){
 z=clamp(z,.08,3.8);
 const f=z/state.zoom,old=by('bounds').getBoundingClientRect(),bx=box.getBoundingClientRect();
 const x=X+bx.left-old.left,y=Y+bx.top-old.top;
 state.zoom=z;layout();
 box.scrollLeft=x*f-X;box.scrollTop=y*f-Y
}
function hand(v){state.hand=v;box.classList.toggle('hand',v||state.space);by('pointer').setAttribute('aria-pressed',!v);by('pan').setAttribute('aria-pressed',v)}
by('pan').onclick=()=>hand(true);by('pointer').onclick=()=>hand(false);
by('less').onclick=()=>zoom(state.zoom/1.2);by('more').onclick=()=>zoom(state.zoom*1.2);by('zoom').onclick=()=>zoom(1);
by('fit').onclick=()=>{zoom(Math.min(1,(box.clientHeight-85)/(paper.offsetHeight+56)));box.scrollTo(0,0)};
box.onwheel=e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();const r=box.getBoundingClientRect();zoom(state.zoom*Math.exp(-.008*clamp(e.deltaY,-40,40)),e.clientX-r.left,e.clientY-r.top)}};
box.ondblclick=e=>{if(!e.target.closest('.card'))zoom(1)};
let gesture=null;
box.addEventListener('pointerdown',e=>{
 if(e.button!==0&&e.button!==1||e.target.closest('.quick'))return;
 const grab=state.hand||state.space||e.button===1;
 const node=grab?null:e.target.closest('.card');
 if(!grab&&!node)return;
 if(e.pointerType==='touch'&&!e.target.closest('.grip')&&!grab)return;
 const [x,y]=node?(state.pos[keyFor(node)]||[0,0]):[box.scrollLeft,box.scrollTop];
 gesture={node,x,y,tx:e.clientX,ty:e.clientY,id:e.pointerId};
 if(grab)e.preventDefault()
});
window.addEventListener('pointermove',e=>{
 const g=gesture;if(!g||e.pointerId!==g.id)return;
 const dx=e.clientX-g.tx,dy=e.clientY-g.ty;
 if(!g.going){
  if(Math.abs(dx)+Math.abs(dy)<5)return;
  g.going=true;box.setPointerCapture(g.id);box.classList.add('moving');
  if(g.node){g.node.classList.add('lift');g.depth=++state.z}
 }
 if(!g.node){box.scrollTo(g.x-dx,g.y-dy);return}
 const n=g.node;
 const x=clamp(g.x+dx/state.zoom,-n.offsetLeft,state.width-n.offsetLeft-n.offsetWidth);
 const gy=n.offsetTop+n.closest('section').offsetTop;
 const y=clamp(g.y+dy/state.zoom,-gy,paper.offsetHeight-gy-n.offsetHeight);
 state.pos[keyFor(n)]=[Math.round(x),Math.round(y),g.depth];restorePosition(n);
});
function endDrag(){
 if(!gesture)return;
 const {node,going}=gesture;gesture=null;
 if(node&&going){node.classList.remove('lift');retain('offsets',state.pos)}
 box.classList.remove('moving')
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])box.addEventListener(ev,endDrag);
window.addEventListener('pointerup',endDrag);
function openMenu(open){by('pop').hidden=!open;by('options').setAttribute('aria-expanded',open)}
by('options').onclick=()=>openMenu(by('pop').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('#options'))openMenu(false)});
by('restore').onclick=()=>{
 const prefix=state.filter+(box.clientWidth<=700?'m.':'.');
 for(const k in state.pos)if(k.startsWith(prefix))delete state.pos[k];
 retain('offsets',state.pos);render();zoom(1);say('Positions reset in this view.')
};
by('help').onclick=()=>by('info').showModal();
by('find').onclick=()=>{by('searchbar').hidden=false;by('query').focus()};
by('query').oninput=e=>{state.q=e.target.value.trim().toLowerCase();render();box.scrollTop=0};
by('findclose').onclick=()=>select(state.filter);by('clear').onclick=()=>select('all');
window.addEventListener('resize',()=>{layout();document.querySelectorAll('.card').forEach(restorePosition)});
function linkFor(a){return location.href.split('#')[0]+'#'+encodeURIComponent(a.id)}
function routeTo(a){
 setHash(a&&!a.local?a.id:state.filter)
}
// On a narrow preview, keep navigation clear of the picture and player.
const narrow=matchMedia('(max-width:700px)');
function placeArrows(){
 const nodes=[by('prev'),by('next')];
 if(narrow.matches)by('share').before(...nodes);
 else by('media').after(...nodes)
}
narrow.addEventListener('change',placeArrows);placeArrows();
function show(a,play=false){
 if(!a)return;
 state.focus=a;
 const media=by('media'),clip=!!a.clip&&play,video=a.kind==='film'||clip;
 const clipURL=a.clip&&assetURL({revision:a.clipRevision},a.clip);
 const size=clip?'1080 × 1350':a.w+' × '+a.h;
 const current=media.querySelector('video');
 if(current)current.pause();
 by('assetName').textContent=a.name;
 by('assetInfo').textContent=[a.detail,size,clip?a.length+' · Silent':video?a.length:a.format,a.local?'On this device':''].filter(Boolean).join('  ·  ');
 by('share').hidden=!!a.local||!!collection.offline;
 const img=mk(video?'video':'img');
 img.src=clip?clipURL:assetURL(a);
 img.onerror=()=>say('This file did not load. Check the connection and try again.');
 if(video){
  img.setAttribute('aria-label',a.name);img.playsInline=true;img.controls=true;img.preload='metadata';img.poster=(a.cover&&find(a.cover)?.preview)||imageURL(a);
  if(clip){
   img.muted=true;img.loop=!matchMedia('(prefers-reduced-motion: reduce)').matches;
   img.setAttribute('aria-label',a.alt+' The goat hops and looks back at you. Silent loop.');
  }else{
   img.onvolumechange=()=>{if(!img.muted&&img.volume>0)retain('volume',img.volume)};
   img.volume=memory('volume',.76);
  }
 }else img.alt=a.alt||a.name;
 media.replaceChildren(img);media.style.background=a.bg||'';
 const actions=by('assetActions');actions.replaceChildren(mk('p','',a.note||''));
 if(a.clip){
  const swap=btn(clip?'View poster':'Play 4s',clip?'art':'play',()=>{
   show(a,!clip);by('posterMode').focus({preventScroll:true})
  },'btn');
  swap.id='posterMode';actions.append(swap)
 }
 if(a.cover)actions.append(btn('Cover','art',()=>show(find(a.cover))));
 if(a.post)actions.append(btn('Facebook post',null,()=>show(find(a.post))));
 if(a.caption)actions.append(btn('Caption','type',()=>{
  by('captionText').textContent=a.caption;
  by('caption').showModal()
 }));
 for(const [label,url] of a.extras||[]){
  const link=btn(label,'download',null,'btn',url);
  if(url.startsWith('media/'))link.download=saveAs(url);
  actions.append(link)
 }
 if(video&&a.scene){
  const cue=btn('Watch 3D route','map',()=>{
   img.currentTime=a.scene.routeAt;img.play().catch(()=>say('Press play to watch the route.'))
  });
  actions.append(cue)
 }
 if(a.study&&!collection.offline)actions.append(btn('Compare cuts','play',null,'btn','../motion/?film='+encodeURIComponent(a.id)+'#films'));
 if(a.object&&!collection.offline)actions.append(btn('Turn in 3D','art',null,'btn','../motion/?object='+encodeURIComponent(a.object)));
 if(a.map)actions.append(btn('Route','map',()=>show(find(a.map))));
 // A course may belong to more than one Sunday film.
 const rides=collection.items.filter(item=>item.kind==='film'&&item.map===a.id);
 if(rides.length>1){
  for(const ride of rides)actions.append(btn(ride.name,'play',()=>show(ride,true)));
 }else if(a.film)actions.append(btn('Reel','play',()=>show(find(a.film),true)));
 if(a.gpx){
   const url=assetURL({revision:a.gpxRevision},a.gpx)
   const b=btn('GPX',null,null,'btn',url)
   b.download=saveAs(a.gpx)
   actions.append(b)
 }
 if(a.kind!=='film')actions.append(btn(a.template?'Edit template':a.project?'Edit design':a.layered?'Edit layers':'Edit a copy','edit',()=>{view.close();studio.open(a)}));
 if(a.local){
  const trash=ico('Remove from this device','trash',async()=>{
   if(!await ask('Remove this local copy?','The public collection will stay as it is. Download a copy first if you still need it.','Remove'))return;
   try{if(state.db)await db('delete',a.id)}catch{return say('Could not remove this copy.')}
   state.local=state.local.filter(x=>x.id!==a.id);view.close();URL.revokeObjectURL(a.src);select(state.local.length?'added':'all')
  });
  actions.prepend(trash)
 }
 if(a.clip){
  const file=btn('MP4','download',null,'btn',clipURL);
  file.download=saveAs(a.clip);file.setAttribute('aria-label','Download silent MP4');actions.append(file)
 }
 actions.append(download(a));
 if(!view.open)view.showModal();
 if(play&&video){img.muted=clip;img.play().catch(()=>{if(img.isConnected)say(clip?'Press play to watch the loop.':'Press play to hear this film.')})}
 routeTo(a);
 by('next').hidden=by('prev').hidden=state.items.length<=1
}
function step(n){
 const deck=state.items.includes(state.focus)?state.items:all();
 const a=deck[(deck.indexOf(state.focus)+n+deck.length)%deck.length];show(a,false)
}
by('copyCaption').onclick=async()=>{
 const caption=by('captionText');
 try{await navigator.clipboard.writeText(caption.textContent);say('Caption copied.')}
 catch{
  const range=document.createRange(),selection=window.getSelection();
  range.selectNodeContents(caption);selection.removeAllRanges();selection.addRange(range);
  say('Select Copy to keep the caption.')
 }
};
by('prev').onclick=()=>step(-1);by('next').onclick=()=>step(1);
by('share').onclick=async()=>{try{await navigator.clipboard.writeText(linkFor(state.focus));say('Link copied.')}catch{window.prompt('Copy this link',linkFor(state.focus))}};
view.addEventListener('close',()=>{
 if(view.open)return;
 // Dialog close is queued. A new shared URL may already be awaiting hashchange.
 const current=state.focus;
 by('media').replaceChildren();state.focus=null;
 if(current&&location.hash==='#'+encodeURIComponent(current.id))routeTo(null)
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')){if(e.key==='Escape'&&e.target.id==='query')select(state.filter);return}
 if(view.open&&!by('confirm').open&&!by('caption').open){
  if(e.target.tagName!=='VIDEO'&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1);
  return
 }
 if(document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return;
 const key=e.key.toLowerCase();
 if(key===' '&&!e.target.closest('button,a')){e.preventDefault();state.space=true;box.classList.add('hand')}
 else if(key==='escape'){openMenu(false);hand(false);if(!by('searchbar').hidden)select(state.filter)}
 else if(key==='/'){e.preventDefault();by('find').click()}
 else if(key==='f')by('fit').click();
 else if(key==='v'||key==='h')hand(key==='h');
 else if(key==='='||key==='+')by('more').click();
 else if(key==='-')by('less').click();
 else if(key==='0')zoom(1)
});
function releaseHand(){state.space=false;box.classList.toggle('hand',state.hand)}
window.addEventListener('keyup',e=>{if(e.key===' ')releaseHand()});
window.addEventListener('blur',()=>{releaseHand();endDrag()});
function follow(){
 const hash=location.hash.slice(1);
 const reveal=find(collection.reveal);
 // Keep old film shares working without introducing duplicate cards.
 const links=new Map([['paper-crown',reveal?.id],['paper-cover',reveal?.cover],['launch',reveal?.group],
  ['missing-o','mark-above'],['cut-logo','cut-club']]);
 const id=links.get(hash)||hash;
 if(collection.categories.some(q=>q[0]===id)||collection.groups.some(g=>g.id===id)||(id==='added'&&state.local.length)){if(view.open)view.close();select(id);return}
 const a=find(id);if(a)show(a,false);else if(view.open)view.close();else if(state.filter!=='all'||id==='added')select('all')
}
window.addEventListener('hashchange',follow);
render();
(async()=>{
 try{await openStorage();const rows=await db('getAll');state.local=rows.sort((a,b)=>b.updated-a.updated).map(localItem);if(state.local.length)render()}
 catch{state.db=null}
 follow()
})();
