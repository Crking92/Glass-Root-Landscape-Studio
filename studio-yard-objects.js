/* MIT original generic everyday outdoor objects; dimensions in feet. */
(function(g){'use strict';
const rows=[
['trashcart','Wheeled trash can',2.2,2.6,3.7,'#414a42'],
['recyclingcart','Wheeled recycling bin',2.2,2.6,3.7,'#416b91'],
['roundtrashcan','Round outdoor trash can',2,2,2.8,'#68716b'],
['wheelbarrow','Garden wheelbarrow',2.3,4.8,2.2,'#617c48'],
['gardenwagon','Garden utility wagon',2.3,4.4,2.1,'#65764a'],
['hosereel','Garden hose reel',1.9,1.5,2.0,'#536d42'],
['wateringcan','Watering can',.9,1.7,1.05,'#658878'],
['gardenbucket','Utility bucket',1,1,1.2,'#a77b48'],
['deckbox','Outdoor storage box',4.5,2,2.1,'#786b54']
];
const catalog=Object.fromEntries(rows.map(([k,name,w,h,height,color])=>[k,{name,w,h,height,color,side:'#42463e'}])),kinds=Object.keys(catalog);
function parts(o,detail=true){const k=o.kind,a=catalog[k];if(!a)return [];const c=a.color,dark='#303632',metal='#89908b',out=[];
const p=(shape,color,x,y,z,w,h,d,turn=0)=>out.push({shape,color,x,y,z,w,h,d,turn}),b=(...a)=>p('box',...a),cy=(...a)=>p('cylinder',...a),wheel=(x,y,z,w,h,d)=>{p('yardwheel',dark,x,y,z,w,h,d);p('yardwheel',metal,x,y,z,w*1.08,h*.43,d*.43);};
if(k==='trashcart'||k==='recyclingcart'){b(c,0,.46,0,.82,.74,.80);b(c,0,.82,0,.92,.14,.86);b(dark,0,.925,0,.98,.07,.93);b(c,0,.975,0,.94,.035,.90);for(const x of [-.42,.42]){wheel(x,.12,.34,.11,.22,.31);b(dark,x,.77,.38,.065,.18,.08);}b(dark,0,.88,.46,.78,.045,.075);if(detail)for(const x of [-.29,-.15,.15,.29])b(c,x,.44,-.41,.035,.59,.035);b('#a3b1a3',0,.63,-.421,.23,.12,.02);}
else if(k==='roundtrashcan'){cy(c,0,.44,0,.87,.86,.87);for(const y of [.12,.43,.79])cy(metal,0,y,0,.91,.025,.91);cy(dark,0,.91,0,.98,.075,.98);cy(c,0,.965,0,.89,.055,.89);b(dark,0,.995,0,.33,.03,.13);for(const x of [-.47,.47])b(dark,x,.72,0,.075,.07,.23);}
else if(k==='wheelbarrow'){b(c,0,.59,-.13,.73,.09,.48);for(const x of [-.39,.39])b(c,x,.74,-.13,.09,.25,.57);for(const z of [-.43,.15])b(c,0,.74,z,.8,.25,.08);for(const x of [-.29,.29]){b(metal,x,.28,.14,.055,.50,.065);b(metal,x,.43,.22,.065,.06,.56);b(dark,x,.43,.46,.09,.09,.08);}wheel(0,.20,-.33,.17,.39,.22);}
else if(k==='gardenwagon'){b(c,0,.45,0,.88,.10,.68);for(const x of [-.44,.44])b(c,x,.65,0,.055,.32,.70);for(const z of [-.34,.34])b(c,0,.65,z,.92,.32,.045);for(const x of [-.45,.45])for(const z of [-.25,.25])wheel(x,.18,z,.11,.33,.18);b(dark,0,.38,-.42,.07,.06,.20);b(dark,0,.63,-.48,.06,.50,.04);}
else if(k==='hosereel'){for(const x of [-.39,.39]){b(metal,x,.39,0,.08,.70,.65);p('yardwheel',dark,x,.58,0,.08,.78,.88);}p('yardwheel',c,0,.58,0,.72,.67,.76);if(detail)for(let i=0;i<5;i++)p('yardwheel','#708c50',-.26+i*.13,.58,0,.035,.69,.78);b(dark,0,.91,0,.85,.06,.12);b(metal,.46,.62,0,.07,.05,.35);}
else if(k==='wateringcan'){cy(c,0,.35,.02,.79,.65,.52);cy(dark,0,.68,.02,.42,.03,.28);b(c,0,.73,.36,.14,.06,.22);b(c,0,.88,.32,.14,.25,.08);b(c,0,.96,.15,.14,.06,.31);b(c,0,.54,-.32,.15,.09,.36);b(c,0,.65,-.47,.18,.14,.06);}
else if(k==='gardenbucket'){cy(c,0,.40,0,.82,.78,.82);cy(c,0,.81,0,.96,.07,.96);cy(dark,0,.85,0,.80,.018,.80);for(const x of [-.43,.43])b(metal,x,.90,0,.04,.19,.04);b(metal,0,.985,0,.86,.03,.035);}
else if(k==='deckbox'){b(c,0,.47,0,.96,.90,.94);b(dark,0,.89,0,.98,.035,.96);b(c,0,.95,0,1,.09,1);if(detail)for(let i=0;i<8;i++)b('#5e5445',-.41+i*.117,.49,-.475,.012,.68,.012);b(dark,0,.80,-.49,.19,.06,.035);}
return out;}
function draw(ctx,o,project,is3d=false){ctx.save();for(const a of parts(o).sort((a,b)=>a.y-b.y)){const co=Math.cos(a.turn),si=Math.sin(a.turn),ring=(a.shape==='cylinder'?Array.from({length:16},(_,i)=>[.5*Math.cos(i*Math.PI/8),.5*Math.sin(i*Math.PI/8)]):[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]).map(([x,z])=>[a.x*o.w+x*a.w*o.w*co-z*a.d*o.h*si,a.z*o.h+x*a.w*o.w*si+z*a.d*o.h*co]);const poly=pts=>{ctx.beginPath();pts.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.fillStyle=a.color;ctx.fill();ctx.strokeStyle='#39372b66';ctx.lineWidth=.65;ctx.stroke();};const lo=(a.y-a.h/2)*o.height,hi=(a.y+a.h/2)*o.height,A=ring.map(v=>project(...v,is3d?lo:0)),B=ring.map(v=>project(...v,is3d?hi:0));if(is3d)for(let i=0;i<A.length;i++){const j=(i+1)%A.length;poly([A[i],A[j],B[j],B[i]]);}poly(B);}ctx.restore();}
g.StudioYardObjects={catalog,kinds,parts,draw};})(globalThis);
