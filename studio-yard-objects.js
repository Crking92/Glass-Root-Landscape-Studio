/* MIT original generic everyday outdoor objects; dimensions in feet. */
(function(g){'use strict';
const rows=[
['streetcurb','Raised concrete street curb',8,.65,.5,'#c1beb4'],
['contextpickup','Generic light pickup truck (context)',6.7,18.5,6,'#d8d9d5'],
['contextsedan','Generic charcoal sedan (context)',6.2,15.5,4.8,'#4c565c'],
['fulltrampoline','Full-size round trampoline (concept)',12,12,8,'#426a84'],
['swingset','Two-seat backyard swing frame (concept)',12,7,8,'#84694d'],
['basketballhoop','Freestanding basketball hoop (concept)',4,5,10.7,'#59666b'],
['postmailbox','Post-mounted residential mailbox',1.5,2.2,4,'#53605f'],
['minitrampoline','Small round recreational trampoline',5,5,3.5,'#ae593d'],
['toddlerplayset','Small outdoor toddler play set',6,4,5,'#758f9d'],
['streetlight','Streetlight pole (context)',4,2.5,22,'#93999a'],
['trashcart','Wheeled trash can',2.2,2.6,3.7,'#414a42'],
['recyclingcart','Wheeled recycling bin',2.2,2.6,3.7,'#416b91'],
['roundtrashcan','Round outdoor trash can',2,2,2.8,'#68716b'],
['wheelbarrow','Garden wheelbarrow',2.3,4.8,2.2,'#617c48'],
['gardenwagon','Garden utility wagon',2.3,4.4,2.1,'#65764a'],
['hosereel','Garden hose reel',1.9,1.5,2.0,'#536d42'],
['wateringcan','Watering can',.9,1.7,1.05,'#658878'],
['gardenbucket','Utility bucket',1,1,1.2,'#a77b48'],
['deckbox','Outdoor storage box',4.5,2,2.1,'#786b54'],
['woodgate','Wood privacy gate (open)',4,4,6,'#b3956c'],
['treestakes','Young tree support stakes',3.4,.45,5,'#99805d'],
['hosebib','Outdoor water spigot / riser',.65,.65,1.8,'#89908b'],
['caststonefountain','Formal two-tier cast-stone fountain',4,4,4.5,'#c3b59a'],
['modernfountain','Rectangular architectural fountain',6,2.8,3.1,'#666e6b'],
['modernplanter','Charcoal rectangular architectural planter',5,1.8,1.8,'#424948'],
['slatscreen','Horizontal slat privacy screen',6,.45,6,'#8b7157'],
['tropicalpot','Tropical foliage in decorative pot (generic)',3.4,3.4,4.5,'#b77b5e']
];
const catalog=Object.fromEntries(rows.map(([k,name,w,h,height,color])=>[k,{name,w,h,height,color,side:'#42463e',...(k==='streetcurb'?{linear:true}:{})}])),kinds=Object.keys(catalog);
function parts(o,detail=true){const k=o.kind,a=catalog[k];if(!a)return [];const c=a.color,dark='#303632',metal='#89908b',out=[];
const p=(shape,color,x,y,z,w,h,d,turn=0)=>out.push({shape,color,x,y,z,w,h,d,turn}),b=(...a)=>p('box',...a),cy=(...a)=>p('cylinder',...a),wheel=(x,y,z,w,h,d)=>{p('yardwheel',dark,x,y,z,w,h,d);p('yardwheel',metal,x,y,z,w*1.08,h*.43,d*.43);};
if(k==='streetcurb'){
 b(c,0,.44,0,1,.88,1);b('#d5d2c8',0,.94,-.04,1,.12,.84);
}
else if(k==='contextpickup'||k==='contextsedan'){
 const truck=k==='contextpickup',glass='#33474e',bumper='#a4a8a7';
 b('#323739',0,.25,0,.86,.16,.90);
 b(c,0,.43,0,.92,.27,.97);
 b(c,0,.57,-.29,.88,.12,.36);
 b(c,0,.56,.38,.90,.13,.20);
 const cabZ=truck?-.12:0,cabD=truck?.38:.52;
 b(c,0,.69,cabZ,.86,.27,cabD);
 b(c,0,.88,cabZ,.76,.19,cabD*.70);
 b(glass,0,.79,cabZ-cabD*.50,.73,.22,.018);
 b(glass,0,.79,cabZ+cabD*.50,.73,.22,.018);
 for(const x of [-.434,.434]){b(glass,x,.79,cabZ,.018,.22,cabD*.82);if(detail){b(c,x,.79,cabZ,.025,.23,.022);b('#30393c',x,.55,cabZ+.08,.02,.02,.05);b(c,x*1.09,.71,cabZ-cabD*.34,.09,.07,.06);}}
 if(truck){b('#343c3e',0,.56,.31,.70,.025,.30);for(const x of [-.40,.40])b(c,x,.66,.31,.10,.20,.32);b(c,0,.65,.46,.88,.18,.06);}
 else b(c,0,.62,.33,.86,.15,.28);
 for(const x of [-.42,.42])for(const z of [-.32,.32])wheel(x,.23,z,.15,.43,.43*o.height/o.h);
 for(const z of [-.49,.49])b(bumper,0,.34,z,.88,.10,.035);
 for(const x of [-.32,.32]){b('#f0e5c9',x,.51,-.49,.17,.10,.018);b('#a94437',x,.51,.49,.17,.10,.018);}
 b('#41484a',0,.45,-.49,.42,.13,.02);
}
else if(k==='fulltrampoline'){
 cy('#333b3d',0,.25,0,.94,.035,.94);cy(c,0,.27,0,1,.04,1);cy('#30383a',0,.296,0,.86,.016,.86);
 for(let j=0;j<8;j++){const t=j*Math.PI/4,x=.43*Math.cos(t),z=.43*Math.sin(t);cy(metal,x,.12,z,.025,.24,.025);cy('#647077',x,.61,z,.019,.72,.019);}
 for(let j=0;j<16;j++){const t=(j+.5)*Math.PI/8,x=.43*Math.cos(t),z=.43*Math.sin(t);b('#3b515d',x,.96,z,.17,.019,.016,Math.PI/2-t);}
}
else if(k==='swingset'){
 for(const x of [-.43,.43])for(const z of [-.38,.38])b(c,x,.45,z,.045,.9,.065);
 b(c,0,.945,0,.95,.075,.09);
 for(const x of [-.22,.22]){for(const dx of [-.09,.09])b(metal,x+dx,.59,0,.009,.65,.013);b('#334c43',x,.255,0,.23,.035,.29);}
 for(const x of [-.43,.43])b(c,x,.86,0,.045,.055,.78);
}
else if(k==='basketballhoop'){
 b('#454e52',0,.035,.19,.65,.07,.52);cy(c,0,.43,.23,.075,.82,.065);b(c,0,.875,.03,.08,.055,.44);
 b('#c5cecc',0,.91,-.13,.93,.17,.055);b('#e2e5db',0,.89,-.165,.39,.08,.012);
 for(let j=0;j<12;j++){const t=(j+.5)*Math.PI/6;b('#c46b3b',.22*Math.cos(t),.835,-.35+.13*Math.sin(t),.12,.012,.018,Math.PI/2-t);}
}
else if(k==='postmailbox'){
 b('#8d795a',0,.36,.05,.17,.72,.13);b('#626d6b',0,.72,0,.72,.07,.88);b(c,0,.855,0,.84,.21,.96);b(c,0,.965,0,.64,.035,.96);b('#b9c1be',0,.86,-.49,.64,.15,.018);b('#bc6549',.43,.89,.16,.025,.035,.23);
}
else if(k==='minitrampoline'){cy('#323a3d',0,.32,0,.94,.045,.94);cy(c,0,.34,0,1,.05,1);cy('#353d40',0,.373,0,.85,.025,.85);for(let j=0;j<6;j++){const t=j*Math.PI/3,x=.38*Math.cos(t),z=.38*Math.sin(t);cy('#8d9696',x,.17,z,.045,.34,.045);cy('#596467',x,.68,z,.035,.64,.035);} }
else if(k==='toddlerplayset'){for(const x of [-.24,.24])for(const z of [-.29,.29])b('#718c9a',x,.31,z,.09,.62,.1);b('#d6b56d',0,.57,0,.57,.10,.73);for(const x of [-.29,.29])b('#708c9b',x,.77,0,.055,.36,.7);b('#a9c3c4',0,.96,0,.66,.08,.80);for(let j=0;j<5;j++){b('#9ba8a6',.31+j*.035,.49-j*.10,0,.16,.045,.40);} }
else if(k==='streetlight'){cy('#7f8686',-.28,.035,0,.14,.07,.24);cy(c,-.28,.49,0,.055,.92,.085);b(c,-.03,.94,0,.52,.018,.075);b('#646d70',.27,.925,0,.35,.025,.20);b('#eee8cf',.27,.91,0,.27,.008,.14);}
else if(k==='trashcart'||k==='recyclingcart'){b(c,0,.46,0,.82,.74,.80);b(c,0,.82,0,.92,.14,.86);b(dark,0,.925,0,.98,.07,.93);b(c,0,.975,0,.94,.035,.90);for(const x of [-.42,.42]){wheel(x,.12,.34,.11,.22,.31);b(dark,x,.77,.38,.065,.18,.08);}b(dark,0,.88,.46,.78,.045,.075);if(detail)for(const x of [-.29,-.15,.15,.29])b(c,x,.44,-.41,.035,.59,.035);b('#a3b1a3',0,.63,-.421,.23,.12,.02);}
else if(k==='roundtrashcan'){cy(c,0,.44,0,.87,.86,.87);for(const y of [.12,.43,.79])cy(metal,0,y,0,.91,.025,.91);cy(dark,0,.91,0,.98,.075,.98);cy(c,0,.965,0,.89,.055,.89);b(dark,0,.995,0,.33,.03,.13);for(const x of [-.47,.47])b(dark,x,.72,0,.075,.07,.23);}
else if(k==='wheelbarrow'){b(c,0,.59,-.13,.73,.09,.48);for(const x of [-.39,.39])b(c,x,.74,-.13,.09,.25,.57);for(const z of [-.43,.15])b(c,0,.74,z,.8,.25,.08);for(const x of [-.29,.29]){b(metal,x,.28,.14,.055,.50,.065);b(metal,x,.43,.22,.065,.06,.56);b(dark,x,.43,.46,.09,.09,.08);}wheel(0,.20,-.33,.17,.39,.22);}
else if(k==='gardenwagon'){b(c,0,.45,0,.88,.10,.68);for(const x of [-.44,.44])b(c,x,.65,0,.055,.32,.70);for(const z of [-.34,.34])b(c,0,.65,z,.92,.32,.045);for(const x of [-.45,.45])for(const z of [-.25,.25])wheel(x,.18,z,.11,.33,.18);b(dark,0,.38,-.42,.07,.06,.20);b(dark,0,.63,-.48,.06,.50,.04);}
else if(k==='hosereel'){for(const x of [-.39,.39]){b(metal,x,.39,0,.08,.70,.65);p('yardwheel',dark,x,.58,0,.08,.78,.88);}p('yardwheel',c,0,.58,0,.72,.67,.76);if(detail)for(let i=0;i<5;i++)p('yardwheel','#708c50',-.26+i*.13,.58,0,.035,.69,.78);b(dark,0,.91,0,.85,.06,.12);b(metal,.46,.62,0,.07,.05,.35);}
else if(k==='wateringcan'){cy(c,0,.35,.02,.79,.65,.52);cy(dark,0,.68,.02,.42,.03,.28);b(c,0,.73,.36,.14,.06,.22);b(c,0,.88,.32,.14,.25,.08);b(c,0,.96,.15,.14,.06,.31);b(c,0,.54,-.32,.15,.09,.36);b(c,0,.65,-.47,.18,.14,.06);}
else if(k==='gardenbucket'){cy(c,0,.40,0,.82,.78,.82);cy(c,0,.81,0,.96,.07,.96);cy(dark,0,.85,0,.80,.018,.80);for(const x of [-.43,.43])b(metal,x,.90,0,.04,.19,.04);b(metal,0,.985,0,.86,.03,.035);}
else if(k==='deckbox'){b(c,0,.47,0,.96,.90,.94);b(dark,0,.89,0,.98,.035,.96);b(c,0,.95,0,1,.09,1);if(detail)for(let i=0;i<8;i++)b('#5e5445',-.41+i*.117,.49,-.475,.012,.68,.012);b(dark,0,.80,-.49,.19,.06,.035);}
else if(k==='woodgate'){
 // Four-foot nominal opening, leaf swung 90 degrees inward. Local +Z is the fence line.
 for(const x of [-.455,.455])b('#94744d',x,.49,.455,.085,.98,.085);
 for(let j=0;j<8;j++)b(c,-.455,.5,.39-j*.109,.055,1,.105);
 for(const y of [.24,.72])b('#886a47',-.41,y,-.025,.04,.09,.88);
 for(const y of [.26,.74])b(dark,-.455,y,.38,.09,.045,.07);
 b(dark,-.40,.55,-.435,.045,.05,.08);
}
else if(k==='treestakes'){
 for(const x of [-.46,.46]){b(c,x,.48,0,.035,.96,.44);b('#665b40',x,.94,0,.04,.06,.49);}
 b('#55584a',0,.70,0,.92,.035,.16);b('#55584a',0,.76,0,.92,.035,.16);
}
else if(k==='hosebib'){
 cy(metal,0,.43,0,.15,.86,.15);b(metal,0,.83,-.18,.20,.10,.52);b(metal,0,.76,-.39,.20,.16,.18);
 b('#455f66',0,.93,-.04,.57,.06,.13);b('#455f66',0,.93,-.04,.13,.06,.45);
}
else if(k==='tropicalpot'){
 // Original broad-leaf foliage, integrated into its container.
 p('pot-shell',c,0,.20,0,.64,.40,.64);
 cy('#65513b',0,.365,0,.49,.018,.49);
 const colors=['#416d40','#527b45','#68924f','#7da35c','#335e3d'];
 for(let i=0;i<(detail?12:8);i++){
  const a=i*2.3999632297,outer=i<8,r=outer?.20:.115,y=outer?.67:.78;
  p('tropical-leaf',colors[i%colors.length],Math.cos(a)*r,y,Math.sin(a)*r,outer?.27:.22,outer?.56:.43,outer?.55:.37,a-Math.PI/2);
 }
 cy('#466d3e',0,.47,0,.035,.23,.035);
}
else if(k==='modernfountain'){
 // Original rectangular recirculating concept: open basin, dark cap, central
 // raised spillway and a static translucent water sheet. No hydraulic claims.
 const stone='#777f7b',cap='#bdbfb5',dark='#3d4442',water='#7199a3';
 b(dark,0,.035,0,1,.07,1);b(stone,0,.115,0,.98,.15,.98);
 for(const x of [-.46,.46])b(stone,x,.24,0,.08,.34,.98);
 for(const z of [-.46,.46])b(stone,0,.24,z,.84,.34,.08);
 for(const x of [-.46,.46])b(cap,x,.42,0,.08,.06,1);
 for(const z of [-.46,.46])b(cap,0,.42,z,.84,.06,.08);
 b(water,0,.36,0,.84,.018,.83);
 b(dark,0,.655,-.29,.65,.62,.23);b(cap,0,.975,-.29,.69,.05,.27);
 b('#a2c6ce',0,.65,-.159,.43,.57,.018);out.at(-1).opacity=.75;
 b('#a2c6ce',0,.945,-.20,.43,.012,.105);out.at(-1).opacity=.75;
}
else if(k==='modernplanter'){
 const c='#424948',rim='#69716d';
 b(c,0,.06,0,.94,.12,.92);for(const x of [-.46,.46])b(c,x,.51,0,.08,.90,1);
 for(const z of [-.46,.46])b(c,0,.51,z,.84,.90,.08);
 b('#514b3d',0,.91,0,.84,.03,.84);
 for(const x of [-.46,.46])b(rim,x,.97,0,.08,.06,1);
 for(const z of [-.46,.46])b(rim,0,.97,z,.84,.06,.08);
}
else if(k==='slatscreen'){
 const n=detail?13:9;
 for(let j=0;j<n;j++)b(j%3===0?'#a48665':'#8b7157',0,(j+.5)/n,0,.94,.78/n,.46);
 for(const x of [-.47,.47])b('#404745',x,.5,0,.055,1,1);
}
else if(k==='caststonefountain'){
 // Original generic classical fountain: plinth, turned pedestal, two hollow bowls,
 // finial, and a lightweight static water representation. All sizes normalized.
 const stone='#c3b59a',shadow='#a99b82',rim='#d0c3a9',water='#779ba2';
 const round=(shape,color,y,w,h)=>p(shape,color,0,y,0,w,h,w);
 round('cylinder',shadow,.035,.48,.07);
 round('cylinder',rim,.085,.42,.035);
 round('pedestal',stone,.205,.41,.21);
 round('bowl',stone,.395,1,.23);
 round('cylinder',water,.47,.77,.012);
 round('pedestal',stone,.56,.28,.25);
 round('bowl',rim,.735,.59,.16);
 round('cylinder',water,.787,.455,.009);
 round('pedestal',stone,.857,.125,.10);
 round('cylinder',stone,.914,.105,.03);
 round('cylinder',rim,.946,.075,.035);
 // Water spilling from the upper tier into the lower tier, no animation loop.
 for(let j=0;j<(detail?8:4);j++){
  const a=j*Math.PI*2/(detail?8:4);
  p('cylinder','#9cbfc3',.286*Math.cos(a),.637,.286*Math.sin(a),.009,.31,.009);
  out.at(-1).opacity=.78;
 }
 p('cylinder','#b2cdd0',0,.982,0,.016,.036,.016);out.at(-1).opacity=.78;
}
return out;}
function draw(ctx,o,project,is3d=false){ctx.save();for(const a of parts(o).sort((a,b)=>a.y-b.y)){const co=Math.cos(a.turn),si=Math.sin(a.turn),ring=(['cylinder','bowl','pedestal','pot-shell'].includes(a.shape)?Array.from({length:16},(_,i)=>[.5*Math.cos(i*Math.PI/8),.5*Math.sin(i*Math.PI/8)]):a.shape==='tropical-leaf'?[[0,-.5],[-.35,-.25],[-.5,.04],[-.28,.32],[0,.5],[.28,.32],[.5,.04],[.35,-.25]]:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]).map(([x,z])=>[a.x*o.w+x*a.w*o.w*co-z*a.d*o.h*si,a.z*o.h+x*a.w*o.w*si+z*a.d*o.h*co]);const poly=pts=>{ctx.beginPath();pts.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.fillStyle=a.color;ctx.fill();ctx.strokeStyle='#39372b66';ctx.lineWidth=.65;ctx.stroke();};const lo=(a.y-a.h/2)*o.height,hi=(a.y+a.h/2)*o.height,A=ring.map(v=>project(...v,is3d?lo:0)),B=ring.map(v=>project(...v,is3d?hi:0));if(is3d)for(let i=0;i<A.length;i++){const j=(i+1)%A.length;poly([A[i],A[j],B[j],B[i]]);}poly(B);}ctx.restore();}
g.StudioYardObjects={catalog,kinds,parts,draw};})(globalThis);
