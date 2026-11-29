/* Original terrain-relative rustic fence geometry. Local [along, across, height] feet. */
(function(g){
'use strict';
const kinds=['splitrail','cedarposts','ranchwire','hogpanel','wovenbranch','wirearch','boxtrellis'];
const palette=['#877257','#a28b6d','#73624f','#b09a7c','#927b5d'];
function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
function rng(s){let n=hash(s);return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);}
function style(o){const a=o.fence||{},num=(v,d,l,h)=>Number.isFinite(v)?Math.max(l,Math.min(h,v)):d;return {spacing:num(a.spacing,o.kind==='wovenbranch'?2.5:['ranchwire','hogpanel'].includes(o.kind)?8:6,1,20),rails:Math.round(num(a.rails,o.kind==='wovenbranch'?9:o.kind==='hogpanel'?8:o.kind==='ranchwire'?4:2,1,12)),wildness:[0,1,2].includes(a.wildness)?a.wildness:1,postMaterial:['wood','mixed'].includes(a.postMaterial)?a.postMaterial:'metal',gate:a.gate===true};}
function valid(o){const a=o.fence;return a===undefined||kinds.includes(o.kind)&&!!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>k==='spacing'?Number.isFinite(a[k])&&a[k]>=1&&a[k]<=20:k==='rails'?Number.isInteger(a[k])&&a[k]>=1&&a[k]<=12:k==='wildness'?[0,1,2].includes(a[k]):o.kind==='hogpanel'&&(k==='postMaterial'?['wood','metal','mixed'].includes(a[k]):k==='gate'&&typeof a[k]==='boolean'));}
function pieces(o,detail=true){if(!kinds.includes(o.kind)||![o.w,o.h,o.height].every(v=>Number.isFinite(v)&&v>0))return [];const a=style(o),r=rng(o.id+'-fence'),w=o.w,H=o.height,depth=o.h,amp=[.025,.15,.30][a.wildness],spans=Math.min(detail?160:36,Math.max(1,Math.ceil(w/a.spacing))),step=w/spans,wood=()=>palette[Math.floor(r()*palette.length)],out=[],posts=[],d=Math.max(.045,Math.min(depth*.40,.26,H*.10,step*.12)),add=(pts,radius,color,kind)=>out.push({pts,radius,color,kind,variant:Math.floor(r()*8)}),offset=()=> (r()-.5)*2;
 if(o.kind==='boxtrellis'){
  const c='#68736b',x=w/2-.045,z=depth/2-.045,top=H-.045;
  for(const side of [-1,1])for(const end of [-1,1])add([[side*x,end*z,0],[side*x,end*z,top]],.045,c,'post');
  for(const end of [-1,1])add([[-x,end*z,top],[x,end*z,top]],.045,c,'rail');
  for(const side of [-1,1]){add([[side*x,-z,top],[side*x,z,top]],.045,c,'rail');
   const n=detail?12:6,m=detail?6:3;for(let j=1;j<=n;j++){const y=H*j/(n+1);add([[side*x,-z,y],[side*x,z,y]],.016,c,'wire');}
   for(let j=1;j<m;j++){const p=-z+2*z*j/m;add([[side*x,p,.15],[side*x,p,top]],.016,c,'wire');}}
  for(let j=1;j<7;j++){const p=-x+2*x*j/7;add([[p,-z,top],[p,z,top]],.018,c,'wire');}
  for(let j=1;j<4;j++){const p=-z+2*z*j/4;add([[-x,p,top],[x,p,top]],.018,c,'wire');}
  return out;
 }
 if(o.kind==='wirearch'){
  const n=detail?18:10,rows=detail?9:5,spring=H*.62,arc=t=>[-w*.48*Math.cos(t),spring+(H-spring)*Math.sin(t)],c='#737e79';
  const points=z=>[[-w*.48,z,0],...Array.from({length:n+1},(_,j)=>{const [x,y]=arc(Math.PI*j/n);return [x,z,y]}),[w*.48,z,0]];
  for(let j=0;j<rows;j++)add(points(depth*(j/(rows-1)-.5)),.018,c,'wire');
  for(let i=0;i<=n;i++){const [x,y]=arc(Math.PI*i/n);add([[x,-depth/2,y],[x,depth/2,y]],.014,c,'wire');}
  for(const side of [-1,1])for(let j=1;j<=5;j++){const y=spring*j/6;add([[side*w*.48,-depth/2,y],[side*w*.48,depth/2,y]],.014,c,'wire');}
  return out;
 }
 if(o.kind==='hogpanel'){
  const color='#929b96',postColor=a.postMaterial==='wood'?'#967b59':'#626a65',rows=a.rails,cols=Math.min(detail?320:100,Math.max(2,Math.ceil(w/(detail?.5:1))));
  for(let j=0;j<=spans;j++){const x=-w/2+j*step,woodPost=a.postMaterial==='wood'||a.postMaterial==='mixed'&&(j===0||j===spans);add([[x,0,0],[x,0,H+(woodPost?.35:0)]],woodPost?.16:Math.min(.085,depth*.32),woodPost?'#967b59':postColor,'post');}
  for(let k=0;k<rows;k++){const y=H*(.08+.88*(rows===1?.5:k/(rows-1)));for(let j=0;j<spans;j++)add([[-w/2+j*step,0,y],[-w/2+(j+1)*step,0,y]],.014,color,'wire');}
  for(let j=0;j<=cols;j++){const x=-w/2+w*j/cols;add([[x,0,H*.08],[x,0,H*.96]],.014,color,'wire');}
  if(a.gate){const l=-w/2+.12,r=w/2-.12,b=H*.08,t=H*.96,rad=Math.min(.065,w*.02,H*.025),round=Math.min(.30,w*.10,H*.10),steel='#626b6b';if(r>l+round*2){add([[l,0,b],[l,0,t-round],[l+round,0,t],[r-round,0,t],[r,0,t-round],[r,0,b],[l,0,b]],rad,steel,'rail');for(let j=1;j<=4;j++){const y=b+(t-b)*j/5;add([[l,0,y],[r,0,y]],rad,steel,'rail');}}}
  return out;
 }
 for(let j=0;j<=spans;j++){const x=-w/2+j*step+(j&&j<spans?offset()*Math.min(step*.14,depth*.30)*amp:0),z=offset()*depth*.28*amp,y=H*(.94+offset()*amp*.22),lean=Math.min(.28,step*.16,H*.11)*amp*offset(),rad=d*(.8+r()*.38);posts.push({x,z,y,rad});add([[x,z,0],[x+lean*.2,z+amp*depth*.12,H*.35],[x+lean*.7,z-amp*depth*.10,H*.72],[x+lean,z+offset()*depth*.12,y]],rad,wood(),'post');}
 if(o.kind==='cedarposts')return out;
 if(o.kind==='wovenbranch'){const rows=detail?a.rails:Math.min(5,a.rails);for(let j=0;j<spans;j++){const A=posts[j],B=posts[j+1],len=B.x-A.x;for(let k=0;k<rows;k++){const y=H*(.10+.77*(k+.5)/rows),sg=(k+j)%2?1:-1,rad=Math.max(.018,Math.min(depth*.10,H*.27/rows,.09))*(.8+r()*.35),weave=Math.min(depth*.35,d*1.1),v=offset()*H*.026*amp;add([[A.x,A.z+sg*weave,y],[A.x+len*.32,A.z*(.68)+B.z*.32+sg*weave*.55,y+v],[A.x+len*.68,A.z*.32+B.z*.68-sg*weave*.55,y-v],[B.x,B.z-sg*weave,y]],rad,wood(),'branch');}}return out;}
 const rails=o.kind==='ranchwire'?Math.min(8,a.rails):Math.min(5,a.rails);
 for(let j=0;j<spans;j++){const A=posts[j],B=posts[j+1],len=B.x-A.x;for(let k=0;k<rails;k++){const y=H*(.23+.60*(rails===1?.5:k/(rails-1))),z=(A.z+B.z)/2,wire=o.kind==='ranchwire',rad=wire?Math.min(.018,depth*.045,H*.012):Math.max(.025,Math.min(depth*.23,H*.14/Math.max(1,rails/2),.16))*(.82+r()*.34),bend=wire?-Math.min(.10,len*.012):offset()*Math.min(H*.17,len*.065)*amp,side=wire?0:offset()*depth*.40*amp;add([[A.x,A.z,y],[A.x+len*.32,z+side,y+bend],[A.x+len*.70,z-side*.55,y+bend*.65],[B.x,B.z,y+(wire?0:offset()*H*.07*amp)]],rad,wire?'#777b76':wood(),wire?'wire':'rail');}}
 return out;}
function draw(ctx,o,project,scale=1){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';const parts=pieces(o,false);for(const a of parts.filter(v=>v.kind!=='post')){ctx.beginPath();a.pts.forEach((v,j)=>{const p=project(...v);j?ctx.lineTo(...p):ctx.moveTo(...p);});ctx.strokeStyle=a.color;ctx.lineWidth=Math.max(.8,a.radius*2*scale);ctx.stroke();}for(const a of parts.filter(v=>v.kind==='post')){const p=project(...a.pts.at(-1)),base=project(...a.pts[0]);ctx.beginPath();ctx.moveTo(...base);ctx.lineTo(...p);ctx.strokeStyle=a.color;ctx.lineWidth=Math.max(2,a.radius*2*scale);ctx.stroke();ctx.beginPath();ctx.arc(...p,Math.max(1,a.radius*scale),0,Math.PI*2);ctx.fillStyle=a.color;ctx.fill();ctx.strokeStyle='#544a3b';ctx.lineWidth=.65;ctx.stroke();}ctx.restore();}
function geometry(T,parts,place){const pos=[],colors=[];for(const a of parts){const color=new T.Color(a.color),pts=a.pts.map(p=>place(...p)),n=a.kind==='wire'?5:8,rings=[];for(let j=0;j<pts.length;j++){const dir=pts[Math.min(j+1,pts.length-1)].clone().sub(pts[Math.max(0,j-1)]).normalize(),ref=Math.abs(dir.y)>.90?new T.Vector3(1,0,0):new T.Vector3(0,1,0),u=ref.clone().cross(dir).normalize(),v=dir.clone().cross(u),taper=a.kind==='post'?(1-.31*j/(pts.length-1)):(1-.14*j/(pts.length-1));rings.push(Array.from({length:n},(_,k)=>{const ang=k*Math.PI*2/n,rad=a.radius*taper*(a.kind==='wire'?1:.88+.16*Math.sin(k*11.7+a.variant)+.07*Math.cos(j*3.8+k));return pts[j].clone().addScaledVector(u,Math.cos(ang)*rad).addScaledVector(v,Math.sin(ang)*rad).toArray();}));}
 const tri=(A,B,C,t)=>{for(const x of [A,B,C]){pos.push(...x);colors.push(color.r*t,color.g*t,color.b*t);}};for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){const l=(k+1)%n,t=a.kind==='wire'?1:.80+.19*(.5+.5*Math.sin(k*4.1+a.variant));tri(rings[j][k],rings[j][l],rings[j+1][k],t);tri(rings[j][l],rings[j+1][l],rings[j+1][k],t);}for(const j of [0,rings.length-1])for(let k=0;k<n;k++){const l=(k+1)%n;tri(pts[j].toArray(),rings[j][j===0?k:l],rings[j][j===0?l:k],a.kind==='wire'?1:1.12);}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();geo.computeBoundingSphere();return geo;}
g.StudioFences={kinds,style,valid,pieces,draw,geometry};
})(globalThis);
