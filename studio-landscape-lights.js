/* MIT original landscape fixtures and bounded conceptual lighting. Units: feet. */
(function(g){'use strict';
const rows=[['parkinglight','Commercial parking lot light',6,3,24],['pedestrianlantern','Decorative pedestrian lantern',1.6,1.6,12],['basketlantern','Decorative pedestrian lantern with two hanging baskets',5,2,12],['pathlight','Landscape path light',.8,.8,2],['uplight','Adjustable landscape uplight',.55,.65,.65],['welllight','Recessed in-ground well light',.65,.65,.12],['downlight','Mounted directional downlight',.7,.7,8],['steplight','Recessed step / wall light',.65,.25,.45],['bollardlight','Illuminated bollard',.7,.7,2.8],['wallwasher','Linear wall wash fixture',1.5,.5,.5],['decklight','Deck / post cap light',.5,.5,.35],['lanternlight','Outdoor post lantern',1.3,1.3,6]];
const catalog=Object.fromEntries(rows.map(([k,name,w,h,height])=>[k,{name,w,h,height,color:'#434c49',side:'#343a39'}])),kinds=Object.keys(catalog),finishes={charcoal:'#393f3f',bronze:'#79614a',steel:'#a5aaa5',black:'#252928',white:'#d9ded5'};
const ranges={temperature:[2200,6500],power:[0,10],range:[1,60],beam:[10,120],tilt:[-90,90],bearing:[-180,360]};
function defaults(k){const up=['uplight','welllight','wallwasher'].includes(k);return {enabled:true,finish:'charcoal',temperature:k==='parkinglight'?3000:2700,power:k==='parkinglight'?7:2,range:k==='parkinglight'?55:k==='pathlight'?7:k==='steplight'||k==='decklight'?5:15,beam:k==='parkinglight'?110:k==='wallwasher'?90:60,tilt:up?65:k==='downlight'?-65:k==='steplight'?-25:-85,bearing:0};}
function style(o){const a=defaults(o.kind);if(o.kind==='pathlight'&&o.furniture){a.enabled=o.furniture.lit===true;if(Object.hasOwn(finishes,o.furniture.finish))a.finish=o.furniture.finish;}return {...a,...o.landscapeLight};}
function valid(o){const a=o.landscapeLight;return a===undefined||o.type==='hard'&&kinds.includes(o.kind)&&a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>k==='enabled'?typeof a[k]==='boolean':k==='finish'?Object.hasOwn(finishes,a[k]):Object.hasOwn(ranges,k)&&Number.isFinite(a[k])&&a[k]>=ranges[k][0]&&a[k]<=ranges[k][1]);}
function color(k){const t=(Math.max(2200,Math.min(6500,k))-2200)/4300;return [255,Math.round(157+97*t),Math.round(81+173*t)].reduce((s,v)=>s+v.toString(16).padStart(2,'0'),'#');}
const omni=o=>['pathlight','bollardlight','lanternlight','pedestrianlantern','basketlantern','decklight'].includes(o.kind);
function direction(o){const a=style(o),b=((o.angle||0)+a.bearing)*Math.PI/180,t=a.tilt*Math.PI/180;return [Math.cos(b)*Math.cos(t),Math.sin(t),Math.sin(b)*Math.cos(t)];}
function parts(o){const a=style(o),f=finishes[a.finish]||finishes.charcoal,l=a.enabled?color(a.temperature):'#a4aca4',out=[],add=(shape,color,x,y,z,w,h,d,turn=0)=>out.push({shape,color,x,y,z,w,h,d,turn}),b=(...v)=>add('box',...v),c=(...v)=>add('cylinder',...v);
switch(o.kind){case 'parkinglight':c(f,0,.46,0,.09,.92,.17);c('#adaeaa',0,.025,0,.20,.05,.40);b(f,0,.935,0,.75,.023,.16);for(const x of [-.34,.34]){b(f,x,.968,0,.30,.043,.78);b(l,x,.943,0,.25,.008,.62);}break;
case 'pathlight':c(f,0,.05,0,.65,.1,.65);c(f,0,.42,0,.16,.74,.16);c(l,0,.79,0,.55,.2,.55);add('umbrella-cone',f,0,.94,0,1,.12,1);break;
case 'uplight':c(f,0,.19,0,.7,.38,.7);b(f,0,.52,0,.35,.3,.4);c(f,0,.72,0,.94,.42,.94);c(l,0,.94,0,.7,.06,.7);break;
case 'welllight':c(f,0,.46,0,1,.9,1);c(l,0,.95,0,.69,.1,.69);break;
case 'downlight':c(f,0,.43,0,.13,.86,.13);b(f,.18,.9,0,.44,.09,.14);c(f,.35,.84,0,.42,.15,.75);c(l,.35,.77,0,.32,.04,.58);break;
case 'steplight':b(f,0,.5,0,1,1,.8);b(l,0,.45,.43,.76,.22,.08);break;
case 'bollardlight':b(f,0,.4,0,.75,.8,.75);b(l,0,.85,0,.69,.15,.69);b(f,0,.97,0,.85,.06,.85);break;
case 'wallwasher':b(f,0,.46,0,1,.9,1);b(l,0,.94,0,.86,.1,.7);break;
case 'decklight':b(f,0,.55,0,.9,.9,.9);for(const z of [-.46,.46])b(l,0,.3,z,.65,.28,.06);break;
case 'pedestrianlantern':case 'basketlantern':{
 const wide=k=>k/o.w,deep=k=>k/o.h;
 c(f,0,.045,0,wide(.9),.09,deep(.9));c(f,0,.13,0,wide(.65),.15,deep(.65));c(f,0,.49,0,wide(.22),.67,deep(.22));
 c(f,0,.83,0,wide(.48),.035,deep(.48));b(f,0,.856,0,wide(.92),.025,deep(.92));b(l,0,.912,0,wide(.76),.10,deep(.76));
 for(const x of [-.40,.40])for(const z of [-.40,.40])b(f,wide(x),.91,deep(z),wide(.075),.12,deep(.075));
 add('umbrella-cone',f,0,.976,0,wide(1.22),.048,deep(1.22));
 if(o.kind==='basketlantern'){
 b(f,0,.72,0,wide(3.8),.012,deep(.12));for(const side of [-1,1]){const x=wide(side*1.65);c(f,x,.68,0,wide(.04),.065,deep(.04));c('#8f6848',x,.59,0,wide(1.4),.045,deep(1.4));c('#577b48',x,.626,0,wide(1.6),.045,deep(1.6));
 for(let j=0;j<8;j++){const t=j*Math.PI/4,dx=wide(.60*Math.cos(t)),dz=deep(.60*Math.sin(t));c(j%3?'#507a47':'#759950',x+dx,.59-(j%3)*.02,dz,wide(.38),.07,deep(.38));c(j%2?'#d0799f':'#e1c1d3',x+dx,.65,dz,wide(.23),.016,deep(.23));}}
 }break;}
case 'lanternlight':c(f,0,.36,0,.12,.72,.12);b(f,0,.73,0,.78,.04,.78);b(l,0,.84,0,.62,.19,.62);for(const x of [-.37,.37])for(const z of [-.37,.37])b(f,x,.84,z,.055,.22,.055);add('umbrella-cone',f,0,.97,0,1,.06,1);break;}
return out;}
function draw(ctx,o,project,technical=false){const a=style(o),p=project(0,0,0);ctx.save();if(technical){const d=direction({...o,angle:0}),q=project(d[0]*a.range,d[2]*a.range,0);ctx.strokeStyle='#a4772b';ctx.lineWidth=1.2;ctx.setLineDash([3,3]);if(!omni(o)){ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke();}ctx.setLineDash([]);ctx.beginPath();ctx.arc(...p,6,0,Math.PI*2);ctx.fillStyle='#fff1b5';ctx.fill();ctx.stroke();ctx.font='bold 8px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#5f4b25';ctx.fillText('L',...p);}else{ctx.beginPath();ctx.arc(...p,Math.max(2,Math.min(8,Math.hypot(...project(o.w/2,0,0).map((v,i)=>v-p[i])))),0,Math.PI*2);ctx.fillStyle=finishes[a.finish]||finishes.charcoal;ctx.fill();ctx.strokeStyle=a.enabled?color(a.temperature):'#777';ctx.stroke();}ctx.restore();}
function selectLights(objects,limit){const eligible=objects.filter(o=>o.type==='hard'&&kinds.includes(o.kind)&&style(o).enabled&&style(o).power>0),spots=eligible.filter(o=>!omni(o)),points=eligible.filter(omni),out=[];while(out.length<limit&&(spots.length||points.length)){if(spots.length)out.push(spots.shift());if(out.length<limit&&points.length)out.push(points.shift());}return out;}
function makeLighting(T,{scene,world,model,limit=12}){const fixtures=model.objects.filter(o=>o.type==='hard'&&kinds.includes(o.kind)),chosen=selectLights(fixtures,limit),entries=[];for(const o of chosen){const a=style(o),d=direction(o),p=world(o.x,o.y);if(o.deckMount&&g.StudioFurniture)p.y=g.StudioFurniture.base(model,o,(x,y)=>world(x,y).y);p.y+=o.height*(o.kind==='downlight'?.77:o.kind==='pathlight'?.79:.94)+.04;const l=omni(o)?new T.PointLight(color(a.temperature),0,a.range,2):new T.SpotLight(color(a.temperature),0,a.range,a.beam*Math.PI/360,.45,2);l.position.copy(p);l.castShadow=false;if(!omni(o)){l.target.position.set(p.x+d[0]*a.range,p.y+d[1]*a.range,p.z+d[2]*a.range);scene.add(l.target);}scene.add(l);entries.push({l,a});}return {count:entries.length,eligible:fixtures.filter(o=>style(o).enabled&&style(o).power>0).length,update(style){const scale=style==='night'?1:style==='dusk'?.72:0;for(const {l,a} of entries){l.visible=scale>0;l.intensity=a.power*35*scale;}}};}
g.StudioLandscapeLights={catalog,kinds,finishes,ranges,defaults,style,valid,color,omni,direction,parts,draw,selectLights,makeLighting};
})(globalThis);