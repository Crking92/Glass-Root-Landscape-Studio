// MIT — original engine-independent mesh primitives.
export function mesh(seed=42){
 let s=seed>>>0;const random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 const P=[],N=[],C=[],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 function tri(a,b,c,col){const n=cross(sub(b,a),sub(c,a));if(Math.hypot(...n)<1e-12)return;for(const v of [a,b,c]){P.push(...v);N.push(...unit(n));C.push(...col)}}
 function tube(a,b,r,t,col,k=6){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){const q=j=>add(mul(u,Math.cos(j*2*Math.PI/k)),mul(v,Math.sin(j*2*Math.PI/k))),x=q(i),y=q(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),D=add(b,mul(x,t)),E=add(b,mul(y,t));tri(A,B,D,col);tri(B,E,D,col)}}
 function leaf(a,d,l,w,col,segments=4){d=unit(d);const u=unit(cross(d,Math.abs(d[1])>.95?[1,0,0]:[0,1,0])),mid=add(a,mul(d,l*.5));for(const sign of [-1,1]){let prev=a;for(let i=1;i<=segments;i++){const t=i/segments,p=add(add(a,mul(d,l*t)),mul(u,sign*w*Math.sin(Math.PI*t)));tri(mid,prev,p,col);tri(mid,p,prev,col);prev=p}}}
 function berry(a,r,col,k=6){for(let i=0;i<k;i++){const q=j=>add(a,[r*Math.cos(j*2*Math.PI/k),0,r*Math.sin(j*2*Math.PI/k)]),b=q(i),c=q(i+1);tri(add(a,[0,r,0]),c,b,col);tri(add(a,[0,-r,0]),b,c,col)}}
 function pinnate(a,d,length,count,leafLength,width,col,segments=3){d=unit(d);const u=unit(cross(d,[0,1,0]));tube(a,add(a,mul(d,length)),.001,.0003,col,4);for(let i=0;i<count;i++){const t=(i+1)/(count+1),p=add(a,mul(d,length*t));for(const sign of [-1,1])leaf(p,add(mul(d,.55),mul(u,sign)),leafLength*(.65+.35*Math.sin(Math.PI*t)),width,col,segments)}leaf(add(a,mul(d,length)),d,leafLength,width,col,segments)}
 return {random,add,mul,sub,unit,tri,tube,leaf,berry,pinnate,finish:()=>({positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)})};
}
