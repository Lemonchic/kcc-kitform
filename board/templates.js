'use strict';
// A template is just the paper and its ordered cuttings, back to front.
// Measurements are in output pixels. Every item rotates about its own centre.
const layouts=(()=>{
 const black='#131711',ink='#082c22',fern='#035237',oat='#f6eed5',gold='#ffda12',flame='#ff781b';
 function photo(src,x,y,w,h,angle=0,locked=false,crop=false){
   return {kind:'image',src,name:find(src).name,x:x+w/2,y:y+h/2,w,h,angle,locked,crop}
 }
 const mark=find('cut-club')||find('cut-nameplate');
 const stamp=(x,y,w,angle=-4)=>{
  const flat=mark.id==='cut-club',width=flat?w*1.17:w;
  return photo(mark.id,x,y+(flat?w*.041:0),width,width*mark.h/mark.w,angle+(flat?4:0))
 };
 function type(text,x,y,w,h,angle=0,bg=black,color=oat,font='Bold',style='Cut paper'){
   return {kind:'text',text,x:x+w/2,y:y+h/2,w,h,angle,bg,color,font,style,align:'Center'}
 }
 function shape(x,y,w,h,angle,color,form='Paper'){
   return {kind:'shape',x:x+w/2,y:y+h/2,w,h,angle,color,form}
 }
 const portrait=(name,layers)=>({name,w:1080,h:1350,bg:oat,layers});
// Each photograph is a separate, replaceable, proportional image layer.
 const report=(name,bg,layers)=>({
   name,w:1080,h:1350,bg,report:true,
   layers:layers.map(l=>{
    if(l.kind!=='text')return l;
    const label=/^31 MA(Y|y)/i.test(l.text)?'Ride date':
     /^(Sunday spin|Ride report)$/.test(l.text)&&l.h<129?'Section':
     /^(Getting ready|Ring of Kerry$|Sunday spin ·)/.test(l.text)?'Caption':'Headline';
    return {...l,label}
   })
 });
 const slot=(src,x,y,w,h,angle=0,border=0,fy=.5)=>({
   ...photo(src,x,y,w,h,angle,false,true),slot:true,fit:'Fill',edge:true,border,fx:.5,fy,zoom:1,
   seed:Math.round(w+3*y)
 });
 const boardType=(t,x,y,w,h,angle,fg,font='Bold')=>type(t,x,y,w,h,angle,black,fg,font,'Plain');
 const base=(bg,stock=.145)=>[
   {...shape(-22,-22,1124,1394,0,bg,'Rectangle'),locked:true,name:'Stock'},
   {...photo('stock',0,0,1080,1350,0,true,true),alpha:stock}
 ];
 const checks=(x,y,n,col,angle=0)=>({...shape(x,y,n*6,n,angle,col,'Checks'),cols:12});
 const reportPhoto=(index)=>collection.shots?.[index-1]||['art-front','art-teammates','art-alone','art-cruise','art-crossing'][index-1];
 const special=(id,alt)=>find(id)?id:alt;
 const layoutsReports={
  report:report('Sunday spin',oat,[
   ...base(oat,.21),
   stamp(44,29,312,-5.7),
   type('Ride report',696,48,319,87,3.8,fern,oat,'Italic'),
   boardType('31 May 2026',710,152,290,50,1,black),
   slot(reportPhoto(1),-13,242,1106,814,-1.62,9,.48),
   type('Sunday spin',49,978,838,207,-4.3,gold,black,'Bold'),
   boardType('Getting ready for the Ring of Kerry',52,1224,868,74,-1.2,ink,'Italic'),
   checks(938,1233,16,ink,-1.2)
  ]),
  journal:report('Out together',fern,[
    ...base(fern,.09),
    stamp(49,33,296,-4),
    type('31 May 2026',697,64,320,81,3.6,gold,black),
    boardType('Sunday spin',744,156,257,55,2,oat,'Italic'),
    slot(collection.shots?.[4]||'art-ocean',47,246,986,548,1.3,12,collection.shots?.[4] ? .48 : .68),
    slot(reportPhoto(4),44,922,465,356,-2.5,12,.71),
    slot(reportPhoto(2),544,918,492,368,2.4,11,collection.shots?.[1] ? .5 : .85),
    type('Ring of Kerry prep',75,734,930,162,-3.5,oat,black,'Serif')
  ]),
  pass:report('Road to the Ring',oat,[
    slot(reportPhoto(4),-8,-74,1096,1460,0,0,.5),
    {...photo(special('hill-print','art-sun'),-40,-120,1160,672,-3.3,true,true),edge:true,border:9,fy:.65},
    stamp(36,24,268,-5),
    type('31 May 2026',742,54,277,73,3,oat,black),
    type('Road to',306,134,429,139,-3.6,ink,oat,'Italic'),
    type('the Ring',340,265,685,218,-4.4,gold,black),
    type('Sunday spin',48,1190,404,103,-5.7,ink,oat,'Italic')
  ]),
  weekly:report('Weekly frame',oat,[
    {...slot(reportPhoto(1),0,270,1080,810,0,0,.5),edge:false},
    photo('weekly',0,0,1080,1350,0,true)
  ]),
  postcard:report('Sunday postcard',oat,[
    ...base(oat,.14),
    stamp(43,38,343,-4.8),
    slot(reportPhoto(5),33,279,1014,760.5,-1.7,11,.5),
    {...photo(special('swallow-print','art-ocean'),760,50,253,189,7,false,true),stamp:true},
    {...shape(565,62,360,196,-6,ink,'Postmark'),locked:true},
    boardType('31 MAY 26',591,153,145,30,-6,ink,'Mono'),
    type('Sun’s out.',42,951,535,151,-4.1,fern,oat,'Italic'),
    type('Bikes out.',365,1072,642,149,-4.1,gold,black,'Bold'),
    boardType('Sunday spin · Ring of Kerry prep',60,1241,798,63,-1,ink,'Serif'),
    checks(897,1255,18,ink,-1)
  ]),
  coffee:report('Coffee stop',gold,[
    ...base(gold,.15),
    stamp(53,38,289,-5),
    type('Sunday spin',692,65,338,78,3.3,black,oat,'Italic'),
    boardType('31 May 2026',730,155,289,51,2,ink),
    slot(reportPhoto(3),0,313,1080,810,0,9,collection.shots?.[2] ? .5 : .88),
    type('Coffee stop',42,229,720,159,-4,fern,oat,'Serif'),
    {...shape(-60,1117,1220,305,-3.6,ink,'Torn'),locked:true},
    boardType('Getting ready for the',53,1150,480,65,-3.6,oat,'Italic'),
    boardType('Ring of Kerry',48,1220,581,94,-3.6,oat),
    {...photo(special('coffee-print','art-alone'),723,1005,302,302,7,false,true),round:true},
    checks(619,1167,14,gold,-3.6)
  ])
 };

// This contour was cut for the original group picture only. Replacing
 // it returns to a simple frame with the same space for the heading.
 const contour=collection.outline||null;
 const feature={
  bunch:report('A grand day out',oat,[
   ...base(oat,.14),
   {...photo('art-sun',0,210,1080,781,0,true,true),fy:.51},
   {...shape(-35,-60,1157,339,-3.6,oat,'Torn'),locked:true},
   stamp(43,38,309,-4),
   type('Sunday spin',694,59,321,98,3.2,fern,oat,'Italic'),
   boardType('31 May 2026',728,172,278,54,1.3,ink),
   type('A grand',62,240,535,152,-4.4,black,oat,'Serif'),
   type('day out',381,342,602,170,-4.5,gold,black),
   contour?{...slot(reportPhoto(1),-26,346,1132,849,0,7),edge:false,outline:contour,
     replacement:{x:540,y:841,w:1065,h:590,angle:-1.6,fy:.48,border:9}}:slot(collection.shots?.[0]||'art-teammates',8,546,1065,590,-1.6,9,.84),
   {...shape(-42,1129,1160,297,-3.4,fern,'Torn'),locked:true},
   boardType('Getting ready for the Ring of Kerry',43,1186,853,78,-3.4,oat,'Italic'),
   checks(933,1182,16,gold,-3.4)
  ])
 };

 // The illustration can bleed behind the headline. A member's photograph
 // gets its own clear rectangular space between the printed elements.
 const spaces={
  coffee:[[14,420,1052,576]],
  report:[[14,231,1052,714]],
  pass:[[0,614,1080,551]],
  bunch:[[14,552,1052,530]],
  journal:[[47,244,986,452],[44,935,465,356],[543,935,492,358]],
  postcard:[[33,288,1014,632]],
  weekly:[[0,270,1080,810]]
 };
 for(const [id,d] of Object.entries({...layoutsReports,...feature})){
  d.layers.filter(l=>l.slot).forEach((l,i)=>{
   const [x,y,w,h]=spaces[id][i];
   l.window={x:x+w/2,y:y+h/2,w,h};
  })
 }
 const book={
  ...layoutsReports,
  ...feature,
  ...collection.plates,
  event:portrait('Event poster',[
   photo('art-cruise',0,-44,1080,1434,0,true),
   stamp(55,60,315,-5.2),
   type('All welcome',686,74,327,76,3.8,fern,oat,'Italic'),
   type('Sunday',58,274,595,208,-5.6),
   type('Ride',96,467,368,172,-3.1),
   shape(-50,1082,1180,340,-2,oat),
   type('8.30am',66,1150,405,132,0,oat,black,'Bold','Plain'),
   shape(497,1152,4,125,0,ink,'Rectangle'),
   type('Killorglin',543,1142,283,66,0,oat,ink,'Bold','Plain'),
   type('Library Square',543,1217,481,74,0,oat,ink,'Bold','Plain')
  ]),
  news:portrait('Club announcement',[
   photo('art-alone',0,-24,1080,1434,0,true),
   stamp(61,56,310),
   type('Club news',716,77,298,78,3,gold,ink,'Italic'),
   type('Novice group',54,280,957,215,-4.5,oat,black,'Serif'),
   type('Lighter route available',176,484,790,103,-2.5,gold,black,'Italic'),
   type('Sunday Ride',550,993,459,107,-4,black,oat),
   type('8.30am',631,1101,342,112,-2.2,oat,ink),
   type('Killorglin Library Square',93,1203,878,94,-2.6,fern,oat)
  ]),
  invite:portrait('Ride invitation',[
    photo('art-face',0,-63,1080,1434,0,true),
    stamp(35,51,275,-6),
    type('Sunday Ride',720,100,309,83,4.5,gold,ink),
    type('All welcome',50,841,980,204,-4.2,fern,oat,'Italic'),
    type('8.30am',54,1082,358,132,-4.6,gold,black),
    type('Killorglin',438,1044,364,96,-3.4,oat,black),
    type('Library Square',456,1138,550,110,-3,black,oat)
  ]),
  banner:{name:'Event cover',w:1920,h:1005,bg:fern,layers:[
   photo('art-asphalt',748,-369,1208,1603,0,true),
   shape(-180,-200,1134,1480,7,oat),
   stamp(108,96,427),
   type('Sunday',104,390,793,241,-5,black,oat),
   type('Ride',198,606,472,221,-4.1,black,oat),
   type('All welcome',473,805,432,106,-3.1,fern,oat,'Italic'),
   type('8.30am',1188,521,503,178,-3.5,gold,black),
   type('Killorglin Library Square',984,703,838,119,-3.5,black,oat)
  ]},
  cover:{name:'The Crossing',w:3360,h:1440,bg:oat,layers:collection.cover}
 };
 return book
})();

// Switch once to a complete, undistorted photo. Later swaps keep any
// framing the owner has moved in Layers. Saved projects keep their edits.
function fitMemberPhoto(layer){
 if(layer.window)Object.assign(layer,layer.window,{angle:0});
 delete layer.window;
 delete layer.outline;
 delete layer.replacement;
 delete layer.traceable;
 Object.assign(layer,{fit:'Fit',edge:false,fx:.5,fy:.5,zoom:1});
}
