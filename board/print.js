'use strict';
// A single print routine for the editor, saved copies, proofs and full-size PNGs.
// Photo layers only use the original bitmap. All ink and paper are separate layers.
const drawPrint=(()=>{
 const face={'Club semibold':'600 160px "Oswald", Arial, sans-serif','Club bold':'700 160px "Oswald", Arial, sans-serif',Bold:'900 160px Arial, Helvetica, sans-serif',Serif:'bold 160px Georgia, "Times New Roman", serif',Italic:'italic bold 160px Georgia, "Times New Roman", serif',Mono:'bold 160px "Courier New", monospace',Regular:'500 160px Arial, Helvetica, sans-serif'};
 const sin=Math.sin,rad=Math.PI/180;
 function rng(seed){let k=seed;return ()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296)}
 // Torn paper and specks are drawn from a fixed seed so preview and export agree.
 function edge(c,w,h,rough){
  const r=rng(3919+Math.round(w+h)),amp=Math.min(3.1,h*.023);
  c.beginPath();c.moveTo(0,0);
  for(const [x,y,dx,dy] of [[0,0,w,0],[w,0,0,h],[w,h,-w,0],[0,h,0,-h]]){
   const count=rough?Math.ceil(Math.abs(dx+dy)/4.3):1;
   for(let j=1;j<=count;j++){
    const u=j/count,a=(r()-.47+(r()<.032?1.06:0)+.41*sin(u*13.8+3.1))*amp;
    c.lineTo(x+u*dx+(dy&&rough?a:0),y+u*dy+(dx&&rough?a:0))
   }
  }
  c.closePath()
 }
 function swatch(c,w,h,colour,rough,shadow){
  if(shadow){
   c.save();c.translate(h*.017,h*.042);edge(c,w,h,rough);c.fillStyle='#06161051';c.fill();c.restore()
  }
  edge(c,w,h,rough);c.fillStyle=colour;c.fill();
 }
 function letters(c,l){
  const {w,h,bg,color,font,style,text}=l, strip=style==='Cut paper';
  const lines=text.split('\n'), pad=style==='Plain'?0:Math.min(h*.11,w*.075);
  if(style!=='Plain')swatch(c,w,h,bg,strip,strip);
  c.fillStyle=color;c.font=face[font]||face.Bold;c.textBaseline='alphabetic';
  if('letterSpacing' in c)c.letterSpacing=font==='Mono'?'0px':font==='Italic'?'-4px':'-6px';
  const height=(h-pad*2)/lines.length;
  // Practical details have one optical size per block. Keep natural glyph
  // proportions when a member edits the time or a line of the address.
  if(font==='Club semibold'||font==='Club bold'){
   if('letterSpacing' in c)c.letterSpacing='-2px';
   const metrics=lines.map(t=>c.measureText(t.trim()));
   const width=m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
   const lead=162,ascent=metrics[0].actualBoundingBoxAscent,descent=metrics.at(-1).actualBoundingBoxDescent;
   const span=ascent+(lines.length-1)*lead+descent;
   const scale=Math.min((w-2*pad)/Math.max(1,...metrics.map(width)),(h-2*pad)/Math.max(1,span));
   c.save();c.translate(0,(h-span*scale)/2);c.scale(scale,scale);
   metrics.forEach((m,i)=>{
    const x=l.align==='Left'?pad/scale:l.align==='Right'?(w-pad)/scale-width(m):(w/scale-width(m))/2;
    c.fillText(lines[i].trim(),x+m.actualBoundingBoxLeft,ascent+i*lead)
   });
   c.restore();return
  }
  for(let i=0;i<lines.length;i++){
   const line=lines[i].trim();if(!line)continue;
   const m=c.measureText(line),gw=Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),gh=Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
   const max=height*(lines.length===1?1:.91);
   const sx=Math.min((w-pad*2)/gw,max/gh*1.25),sy=Math.min(max/gh,sx*1.55);
   const x0=l.align==='Left'?pad:l.align==='Right'?w-pad-sx*gw:(w-sx*gw)/2;
   c.save();c.translate(x0,pad+i*height+(height-sy*gh)/2);
   c.scale(sx,sy);c.fillText(line,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
   if(font==='Bold'){c.strokeStyle=color;c.lineWidth=2.8;c.strokeText(line,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)}
   c.restore()
  }
  if(strip){
   const r=rng(Math.round(12*w)+41);c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
   for(let j=0;j<w*h/54;j++){
    c.fillStyle=j%3?'#1f170f50':'#fff4d663';c.fillRect(r()*w,r()*h,r()*1.7+.3,.2+r()*1.47)
   }
   c.restore()
  }
 }
 function torn(c,w,h,amount=4,seed=53) {
  const rand=rng(seed);
  c.beginPath();c.moveTo(0,0);
  for(const [x,y,dx,dy] of [[0,0,w,0],[w,0,0,h],[w,h,-w,0],[0,h,0,-h]]){
   const count=Math.ceil(Math.abs(dx+dy)/2.3);
   let drift=0;
   for(let j=1;j<=count;j++){
    const u=j/count;
    drift=(drift+(rand()-.5)*.49)*.971;
    const d=(drift+(rand()-.5)*1.12+Math.sin(20*u+x+y)*.43)*amount;
    c.lineTo(x+u*dx+(dy?d:0),y+u*dy+(dx?d:0))
   }
  }
  c.closePath()
 }
 function fieldOfInk(c,w,h,l){
  if(l.form==='Postmark'){
   c.save();c.globalAlpha=.88;c.strokeStyle=l.color;c.lineWidth=4;c.lineCap='round';
   const r=h/2,x=r;
   for(const a of [.99,.87]){
    c.beginPath();c.arc(x,r,r*a,0,Math.PI*2);c.stroke()
   }
   for(const dy of [-1,1]){
    c.beginPath();c.moveTo(20,r+dy*26);c.lineTo(2*r-20,r+dy*26);c.stroke();
    c.beginPath();c.arc(x,r+dy*54,6,0,Math.PI*2);c.fillStyle=l.color;c.fill()
   }
   for(const y of [44,70,96,122,148]){
    c.beginPath();
    for(let i=2*r+9;i<w;i+=2)c.lineTo(i,y+6.6*Math.sin(i/15));
    c.stroke()
   }
   c.restore()
  }else if(l.form==='Checks'){
   const n=l.cols||12,dx=w/n,dy=h/2;c.fillStyle=l.color;
   for(let i=0;i<n;i++)c.fillRect(Math.floor(dx*i),i%2*dy,Math.ceil(dx),dy);
  }else if(l.form==='Halftone'){
   const step=l.step||7;
   c.fillStyle=l.color;c.beginPath();
   for(let j=0;j<h/step;j++)for(let i=0;i<w/step;i++){
    const x=(i+.5*(j%2))*step,y=j*step,r=(1-j*step/h)**.9*step*.48;
    c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)
   }
   c.fill()
  }else{
   torn(c,w,h,3.8);c.fillStyle=l.color;c.fill()
  }
 }
 function printPicture(c,l,im,stock) {
  const {w,h}=l,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
  if(l.stamp){
   c.save();
   const perforate=(x,y,len,vertical)=>{
    const count=Math.round(len/19);
    for(let i=0;i<count;i++){
     const along=(i+.5)*len/count,px=x+(vertical?0:along),py=y+(vertical?along:0);
     c.moveTo(px+5,py);c.arc(px,py,5,0,2*Math.PI)
    }
   };
   c.beginPath();c.rect(-14,-14,w+28,h+28);
   for(const x of [-14,w+14])perforate(x,-14,h+28,true);
   for(const y of [-14,h+14])perforate(-14,y,w+28,false);
   c.clip('evenodd');
   c.fillStyle='#fffbec';c.fillRect(-14,-14,w+28,h+28);c.restore();
   c.strokeStyle='#112513';c.lineWidth=3;c.strokeRect(0,0,w,h)
  }
  if(l.outline){
   c.beginPath();
   for(const [x,y] of l.outline)c.lineTo(x*w/1280,y*h/960);
   c.closePath();c.lineJoin='round';c.lineWidth=(l.border||8)*2;c.strokeStyle=stock;c.stroke();
   c.clip()
  }
  if(l.edge){
   if(l.border){
    const t=l.border;
    c.save();c.translate(-t,-t);
    c.shadowColor='#18281b50';c.shadowOffsetX=4;c.shadowOffsetY=8;
    torn(c,w+2*t,h+2*t,2.7,l.seed||53);c.fillStyle=stock;c.fill();c.restore()
   }
   torn(c,w,h,2,l.seed||53);c.clip()
  }
  if(l.round){c.beginPath();c.ellipse(w/2,h/2,w/2,h/2,0,0,2*Math.PI);c.clip()}
  if(l.alpha!==undefined)c.globalAlpha=l.alpha;
  if(l.crop){
   if(l.fit==='Fit'){
    const scale=Math.min(w/iw,h/ih),tw=scale*iw,th=scale*ih;
    const x=(w-tw)/2,y=(h-th)/2;
    c.fillStyle=stock;
    if(l.slot&&!l.edge){
     const pad=l.border||0;
     if(pad)c.fillRect(x-pad,y-pad,tw+2*pad,th+2*pad)
    }else c.fillRect(0,0,w,h);
    c.drawImage(im,x,y,tw,th)
   }else{
    const sc=Math.max(w/iw,h/ih)*Math.max(1,l.zoom||1),sw=w/sc,sh=h/sc;
    c.drawImage(im,(iw-sw)*(l.fx??.5),(ih-sh)*(l.fy??.5),sw,sh,0,0,w,h)
   }
  }else c.drawImage(im,0,0,w,h)
 }
 function paint(c,l,art){
  const {w,h}=l;c.save();c.translate(l.x,l.y);c.rotate(l.angle*rad);c.translate(-w/2,-h/2);
  if(l.kind==='text')letters(c,l);
  else if(l.kind==='image'){
   const im=art.get(l.src);
   if(im)printPicture(c,l,im,'#fff6dc')
  }else if(['Torn','Halftone','Checks','Postmark'].includes(l.form))fieldOfInk(c,w,h,l);
  else if(l.form==='Circle'){
   c.beginPath();c.ellipse(w/2,h/2,w/2,h/2,0,0,2*Math.PI);c.fillStyle=l.color;c.fill()
  }else swatch(c,w,h,l.color,l.form==='Paper',false);
  c.restore()
 }
 return function print(c,doc,art){
  c.clearRect(0,0,doc.w,doc.h);
  if(doc.bg){c.fillStyle=doc.bg;c.fillRect(0,0,doc.w,doc.h)}
  c.imageSmoothingQuality='high';
  for(const layer of doc.layers)paint(c,layer,art)
 }

})();
